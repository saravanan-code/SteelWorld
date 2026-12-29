export type ProductCategory =
  | 'All'
  | 'Long Products'
  | 'Structural'
  | 'Flat Products'
  | 'Pipes & Tubes';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface SteelProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  image: string;
  grade: string;
  standard: string;
  sizeRange: string;
  finish: string;
  specifications: ProductSpecification[];
  applications: string[];
}

export interface QuoteFormData {
  customerName: string;
  mobileNumber: string;
  email: string;
  product: string;
  quantity: string;
  specifications: string;
  message: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  keyProducts: string[];
  image: string;
}
