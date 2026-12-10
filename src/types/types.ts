import { categoryData } from '../assets/data/data';

export type DataItemType = {
  src2?: string;
  src: string;
  tab: string;
  price: number;
  color: string;
  sizeArr: Array<string>;
  currentSize: string;
  specifications: string;
  care: Array<string>;
  kind: string;
  name: string;
  otherPhotos: Array<OtherPhotos>;
  sku: string;
  category: string;
  categoryItem: string;
};
type OtherPhotos = {
  src: string;
};

export type LooksDataItemType = {
  src: string;
  tab: string;
  goods: GoodType;
};
type GoodType = {
  src: string;
  price: number;
  name: string;
  sku: string;
};
export type BasketType = {
  src: string;
  price: number;
  color: string;
  sizeArr: Array<string>;
  currentSize: string;
  sku: string;
  name: string;
  kind: string;

  count: number;
  isSelect: boolean;

  src2?: string;
  tab: string;
  specifications: string;
  care: Array<string>;
  otherPhotos: Array<OtherPhotos>;
  category: string;
  categoryItem: string;
};
export type FavoritesType = {
  src: string;
  price: number;
  color: string;
  sizeArr: Array<string>;
  currentSize: string;
  sku: string;
  name: string;
  kind: string;

  src2?: string;
  tab: string;
  specifications: string;
  care: Array<string>;
  otherPhotos: Array<OtherPhotos>;
  category: string;
  categoryItem: string;
};
export type DictItemType = { text: string; slug: string };
export type CategoryObj = {
  [key: string]: string[];
};
export type TabKey = keyof typeof categoryData;
export type CategoryKey = keyof (typeof categoryData)[TabKey];

// export type PriceRange = {
//   from: number;
//   to: number;
// };

export type FiltersDataType = {
  sort: string;
  category: string[];
  size: string[];
  color: string[];
  price: { from: number; to: number } | null;
};
export type DraftFilters = Omit<FiltersDataType, 'price'> & {
  price: { from: number; to: number };
};
