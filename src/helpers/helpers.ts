import { DataItemType, DictItemType, DraftFilters, FiltersDataType, TabKey } from '../types/types';
const data = require('../assets/data/data.json');

const transliterate = (text: string): string => {
  const map: Record<string, string> = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'g',
    д: 'd',
    е: 'e',
    ё: 'e',
    ж: 'zh',
    з: 'z',
    и: 'i',
    й: 'y',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ф: 'f',
    х: 'h',
    ц: 'ts',
    ч: 'ch',
    ш: 'sh',
    щ: 'sch',
    ъ: '',
    ы: 'y',
    ь: '',
    э: 'e',
    ю: 'yu',
    я: 'ya',
  };

  return text
    .toLowerCase()
    .split('')
    .map(char => map[char] ?? char)
    .join('')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
};

type ProductLike = {
  category?: string;
  categoryItem?: string;
};

export const buildCategoriesDictionary = (data: ProductLike[], options: { sort?: boolean; slugify?: (s: string) => string } = {}): DictItemType[] => {
  const { sort = true, slugify = transliterate } = options;

  const seen = new Set<string>();
  const result: DictItemType[] = [];

  const add = (text?: string) => {
    if (!text) return;
    const trimmed = text.trim();
    if (!trimmed) return;
    if (seen.has(trimmed)) return;
    seen.add(trimmed);
    result.push({ text: trimmed, slug: slugify(trimmed) });
  };

  // сначала категории, потом подкатегории
  data.forEach(item => add(item.category));
  data.forEach(item => add(item.categoryItem));

  if (sort) {
    result.sort((a, b) => a.text.localeCompare(b.text, 'ru'));
  }

  return result;
};

export const bySlug = (dict: Array<DictItemType>, slug: string) => {
  const result = dict.find(c => c.slug === slug)?.text;
  return result;
};

export const byText = (dict: Array<DictItemType>, text: string) => {
  const result = dict.find(c => c.text === text)?.slug;
  return result;
};

export const filterProducts = (products: DataItemType[], filters: FiltersDataType, tab: TabKey): DataItemType[] => {
  const { category, size, color, price, sort } = filters;

  // нормализация: трим + нижний регистр (в данных есть пробелы и разный регистр)
  const norm = (s: string) => s.trim().toLowerCase();
  const normSizes = size.map(norm);
  const normColors = color.map(norm);

  // 1) отбор
  const result = products.filter(p => {
    // вкладка (men/women/kids)
    if (p.tab !== tab) return false;

    // цена
    if (price && (p.price < price.from || p.price > price.to)) return false;

    // подкатегория: ИЛИ внутри группы
    if (category.length > 0 && !category.includes(p.categoryItem)) return false;

    // цвет: ИЛИ, с нормализацией (в данных есть " блестящий золотой")
    if (normColors.length > 0 && !normColors.includes(norm(p.color))) return false;

    // размер: ИЛИ, с нормализацией ("STD" / "Единый" / "единый" / "One size")
    if (normSizes.length > 0 && !p.sizeArr.some(s => normSizes.includes(norm(s)))) {
      return false;
    }

    return true;
  });

  // 2) сортировка (копию уже получили через filter — исходный массив не мутируем)
  switch (sort) {
    case 'По возрастанию цены':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'По убыванию цены':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'По новизне':
      result.sort((a, b) => {
        const aNew = a.kind === 'new' ? 1 : 0;
        const bNew = b.kind === 'new' ? 1 : 0;
        return bNew - aNew;
      });
      break;
    case 'По популярности':
    default:
      // оставляем исходный порядок
      break;
  }

  return result;
};

export const getAllColors = (products: DataItemType[]): string[] => {
  const set = new Set<string>();

  for (const p of products) {
    const color = p.color?.trim();
    if (color) set.add(color);
  }

  return Array.from(set).sort((a, b) => a.localeCompare(b, 'ru'));
};

export const getMaxPrice = (products: DataItemType[]): number => {
  if (products.length === 0) return 0;
  return Math.max(...products.map(p => p.price));
};

export const getMinPrice = (products: DataItemType[]): number => {
  if (products.length === 0) return 0;
  return Math.min(...products.map(p => p.price));
};
export const getAllSizes = (products: DataItemType[]): string[] => {
  const map = new Map<string, string>(); // normalized → original для отображения

  const normalize = (s: string): string => {
    const t = s.trim();
    const lower = t.toLowerCase();
    // универсальные размеры сводим к одному написанию
    if (lower === 'единый' || lower === 'one size' || lower === 'onesize') {
      return 'Единый';
    }
    if (lower === 'std') return 'STD';
    // буквенные — в верхний регистр
    if (/^[a-zA-Z]+$/i.test(t)) return t.toUpperCase();
    // числовые — как есть
    return t;
  };

  for (const p of products) {
    for (const raw of p.sizeArr ?? []) {
      const size = normalize(raw);
      if (size && !map.has(size)) map.set(size, size);
    }
  }

  return Array.from(map.values()).sort(compareSizes);
};

/** Сортировка размеров: буквенные по порядку XS→XL, числовые по возрастанию */
function compareSizes(a: string, b: string): number {
  const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
  const ia = order.indexOf(a);
  const ib = order.indexOf(b);

  const aIsLetter = ia !== -1;
  const bIsLetter = ib !== -1;

  // оба буквенные — по порядку
  if (aIsLetter && bIsLetter) return ia - ib;
  // буквенные раньше числовых
  if (aIsLetter) return -1;
  if (bIsLetter) return 1;

  // числа — по возрастанию
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;

  // прочее (Единый, STD) — в конец, по алфавиту
  const aSpecial = a === 'Единый' || a === 'STD';
  const bSpecial = b === 'Единый' || b === 'STD';
  if (aSpecial && bSpecial) return a.localeCompare(b, 'ru');
  if (aSpecial) return 1;
  if (bSpecial) return -1;

  return a.localeCompare(b, 'ru');
}

export const PRICE_MIN = getMinPrice(data as DataItemType[]);
export const PRICE_MAX = getMaxPrice(data as DataItemType[]);

// export const getDefaultFilters = (data: DataItemType[]): DraftFilters => ({
//   sort: 'По популярности',
//   category: [],
//   size: [],
//   color: [],
//   price: { from: getMinPrice(data), to: getMaxPrice(data) },
// });
export const getDefaultFilters = (): DraftFilters => ({
  sort: 'По популярности',
  category: [],
  size: [],
  color: [],
  price: { from: PRICE_MIN, to: PRICE_MAX },
});
