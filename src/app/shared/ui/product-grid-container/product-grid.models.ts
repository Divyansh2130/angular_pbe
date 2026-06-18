export type ProductGridHeaderSortByOption =
  | { title: 'Relevance'; value: 'relevance' }
  | { title: 'Price: Low to High'; value: 'price-asc' }
  | { title: 'Price: High to Low'; value: 'price-desc' }
  | { title: 'Rating'; value: 'rating' };

export const ProductGridHeaderSortByOptions: ProductGridHeaderSortByOption[] = [
  { title: 'Relevance', value: 'relevance' },
  { title: 'Price: Low to High', value: 'price-asc' },
  { title: 'Price: High to Low', value: 'price-desc' },
  { title: 'Rating', value: 'rating' }
];