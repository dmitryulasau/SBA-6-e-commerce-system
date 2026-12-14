import { Product } from "./models/Product.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { getProductList, getProductById } from "./services/apiService.js";
import { handleError } from "./utils/errorHandler.js";

function showProduct(product: Product): void {
  product.displayDetails();

  const tax = calculateTax(product.getPriceWithDiscount(), product.category);
  console.log(`Tax: $${tax.toFixed(2)}`);
}

async function main(): Promise<void> {
  try {
    const products = await getProductList();
    products.forEach(showProduct);
  } catch (error) {
    handleError(error);
  }

  try {
    showProduct(await getProductById(-1));
  } catch (error) {
    handleError(error);
  }
}

main();
