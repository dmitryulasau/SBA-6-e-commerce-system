import type { ProductInfo } from "../models/Product.js";
import { Product } from "../models/Product.js";
import { APIError, handleError } from "../utils/errorHandler.js";

const url: string =
  "https://dummyjson.com/products?limit=4&select=title,description,category,thumbnail,price,discountPercentage";

interface ProductsResponse {
  products: ProductInfo[];
}

async function getProducts<G>(url: string): Promise<G> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new APIError("Could not load data", response.status);
  }

  return (await response.json()) as G;
}

export async function getProductList(): Promise<Product[]> {
  const data = await getProducts<ProductsResponse>(url);
  //   console.log(data);
  const productList = data.products.map((item) => new Product(item));

  return productList;
}

export async function getProductById(id: number): Promise<Product> {
  const item = await getProducts<ProductInfo>(`https://dummyjson.com/products/${id}`);
  return new Product(item);
}

// getProductList()
//   .then((products) => console.log(products))
//   .catch(handleError);
