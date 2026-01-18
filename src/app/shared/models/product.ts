export interface Product {
  _id: string;
  title: string;
  seller_name: string;
  brand: string;
  description: string;
  initial_price: number;
  final_price: number;
  currency: string;
  availability: string;
  reviews_count: number;
  categories: string[];
  asin: string;
  buybox_seller: string;
  number_of_sellers: number;
  root_bs_rank: number;
  answered_questions: number;
  domain: string;
  images_count: number;
  url: string;
  video_count: number;
  image_url: string;
  item_weight: string;
  rating: number;
  product_dimensions: string;
  seller_id: string;
  date_first_available: string;
  discount: string | null;
  model_number: string | null;
  manufacturer: string;
  department: string;
  plus_content: boolean;
  upc: string | null;
  video: boolean;
  top_review: string;
  variations: ProductVariation[];
  delivery: string[];
  features: string[];
  buybox_prices: BuyBoxPrices;
  parent_asin: string;
  bought_past_month: number | null;
  is_available: boolean;
  root_bs_category: string;
  bs_category: string;
  bs_rank: number;
  badge: string | null;
  subcategory_rank: SubCategoryRank[];
  amazon_choice: boolean;
  images: string[];
  product_details: ProductDetail[];
  prices_breakdown: PricesBreakdown;
  country_of_origin: string | null;
  from_the_brand: string[];
  product_description: ProductDescription[];
  seller_url: string;
  customer_says: string;
  sustainability_features: SustainabilityFeature[] | null;
  climate_pledge_friendly: boolean;
  videos: string[];
  other_sellers_prices: OtherSellerPrice[] | null;
  downloadable_videos: string[];
  sponsered: boolean;
  store_url: string;
}

export interface ProductVariation {
  asin: string;
  color: string;
  currency: string;
  image: string | null;
  name: string;
  price: number | null;
  size: string | null;
  unit_price: number | null;
}

export interface BuyBoxPrices {
  discount?: string;
  final_price: number;
  initial_price?: number;
  unit_price: number | null;
  sns_price?: {
    base_price: number;
    tiered_price: number;
  };
}

export interface SubCategoryRank {
  subcategory_name: string;
  subcategory_rank: number;
}

export interface ProductDetail {
  type: string;
  value: string;
}

export interface PricesBreakdown {
  deal_type: string | null;
  list_price: number | null;
  typical_price: number | null;
}

export interface ProductDescription {
  type: 'image';
  url: string;
}

export interface SustainabilityFeature {
  title: string;
  description: string;
  links: string[] | null;
}

export interface OtherSellerPrice {
  delivery: string;
  num_of_ratings: number;
  price: number;
  price_per_unit: number | null;
  seller_name: string;
  seller_rating: number;
  seller_url: string;
  ships_from: string;
  unit: string | null;
}

