export type CartItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  brand?: string;
};

export type CartPayload = {
  items: Array<{
    product_id: number;
    quantity: number;
  }>;
};
