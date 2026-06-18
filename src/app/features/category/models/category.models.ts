export interface SuperCategory {
  id: string;
  title: string;
  slug: string;
  image?: {
    alt: string;
    url: string;
  };
  webDisplayOptions?: {
    span?: number;
    homeBackgroundColor?: string;
    order: number;
  };
}
