export interface ProductDetails {
  id: string;
  title: string;
  slug: string;

  description?: {
    root: any;
  } | null;

  thumbnail?: {
    url: string;
    alt?: string | null;
  } | null;

  category: {
    title: string;
    slug: string;
  };

  brand?: {
    title: string;
    slug: string;
  } | null;

  audience?: string[] | null;
  tags?: string[] | null;

  ratingAverage?: number | null;
  ratingCount?: number | null;

  attributes?: {
    material?: string | null;
    warranty?: string | null;
    weight?: string | null;
    dimensions?: string | null;
    screen_size?: string | null;
    author?: string | null;
    language?: string | null;
    isbn?: string | null;
    expiryDate?: string | null;
  };

  gallery?: ProductImage[] | null;

  variants: VariantSummary[];
}

export interface ProductImage {
  url: string;
  alt?: string | null;
}

export interface VariantSummary {
  sku: string;
  price: number;

  discount?: {
    type?: 'percentage' | 'flat' | null;
    value?: number | null;
  };

  attributes?: {
    color?: string | null;
    size?: string | null;
    storage?: string | null;
    ram?: string | null;
    flavor?: string | null;
    model?: string | null;
    format?: string | null;
    volume?: string | null;
  };

  inventory: {
    type: 'single' | 'sizeBased';
    stock?: number | null;
    sizes?:
      | {
          size: string;
          stock: number;
        }[]
      | null;
  };

  images?: ProductImage[] | null;

  description?: {
    root: any;
  } | null;
}
