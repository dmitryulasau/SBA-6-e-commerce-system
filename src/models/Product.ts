import { calculateDiscount } from "../utils/discountCalculator.js";
import { calculateTax } from "../utils/taxCalculator.js";

export interface ProductInfo {
  id: number;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;
}

export class Product {
  id: number;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;

  constructor(info: ProductInfo) {
    this.id = info.id;
    this.title = info.title;
    this.description = info.description;
    this.category = info.category;
    this.thumbnail = info.thumbnail;
    this.price = info.price;
    this.discountPercentage = info.discountPercentage;
  }
  displayDetails(): void {
    console.log(
      `ID: ${this.id} | TITLE: ${this.title} | CATEGORY: ${this.category} | PRICE: ${this.price} | DISCOUNTED: $${this.getPriceWithDiscount().toFixed(2)} | TOTAL: $${this.getFinalPrice().toFixed(2)}`,
    );
  }

  getPriceWithDiscount(): number {
    return this.price - calculateDiscount(this.price, this.discountPercentage);
  }

  getFinalPrice(): number {
    const dicountedPrice = this.getPriceWithDiscount();

    const taxAmount: number = calculateTax(dicountedPrice, this.category);

    return dicountedPrice + taxAmount;
  }
}
