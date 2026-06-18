import { SuperCategory } from '../../category/models/category.models';
import { Product } from '../../product/models/product.model';

export interface HomeData {
  categories: SuperCategory[];
  newArrivals: Product[];
  topRated: Product[];
  deals: Product[];
  featuredCategories: SuperCategory[];
}
