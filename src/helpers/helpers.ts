export const transliterate = (text: string): string => {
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
    .replace(/\s+/g, '-') // пробелы → дефисы
    .replace(/[^a-z0-9-]/g, '') // убираем всё лишнее
    .replace(/-+/g, '-') // схлопываем повторные дефисы
    .replace(/^-|-$/g, ''); // обрезаем дефисы по краям
};

export const decodeSlug = (slug: string): string => {
  return decodeURIComponent(slug).replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
};
