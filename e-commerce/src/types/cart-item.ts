export interface CartItem {
  id: string;
  variantId?: number;
  name: string;
  size: string;
  color: string;
  price: number;
  image: string;
  quantity: number;
  sku?: string;
}
