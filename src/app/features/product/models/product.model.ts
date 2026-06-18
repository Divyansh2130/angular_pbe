export type BaseCategoryData = {
  title: string;
  slug: string;
};

export interface BaseProductDetails {
  id: string;
  title: string;
  slug: string;
  thumbnail?: {
    url: string;
    alt: string;
  };
  category: BaseCategoryData & {
    subCategory?: BaseCategoryData[];
    superCategory?: BaseCategoryData[];
  };
  brand?: {
    title: string;
    slug: string;
  };
  rating?: number;
  ratingCount?: number;
  discount?: {
    type: string;
    value: number;
  };
  price: number;
  sku?: string;
  stock?: number;
}

export interface Product extends BaseProductDetails {}
