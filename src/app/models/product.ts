// app/models/product.model.ts
export interface Product {
  id: number;
  category: string;
  productCode: string;
  name: string;
  imagePath: string; // FIXED: Added imagePath property
  price: number;
  minimumQuantity: number;
  discountRate: number;
  finalPrice: number;
}

export interface CreateProductRequest {
  category: string;
  name: string;
  price: number;
  minimumQuantity: number;
  discountRate: number;
}