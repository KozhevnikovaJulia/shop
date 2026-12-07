export type DataItemType = {
  src2?: string;
  src: string;
  tab: string;
  price: number;
  color: string;
  sizeArr: Array<string>;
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
  size: string;
  sku: string;
  name: string;
  count: number;
  isSelect: boolean;
};
