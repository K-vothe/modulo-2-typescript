import type { Product } from "./models/product.js";
import type { Customer } from "./models/customer.js";
import { PaymentMethod, type OrderItem } from "./models/order.js";
import type { ServiceResponse } from "./types/response.js";
import { findProductById, updateStock, hasStock } from "./services/product.service.js";
import { calculateOrderTotal } from "./services/order.service.js";

const products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    description: "Equipo portátil de 16 GB de RAM",
    price: 2800000,
    stock: 5,
    available: true
  },
  { id: 2, name: "Monitor", price: 850000, stock: 8, available: true },
  { id: 3, name: "Mouse", price: 80000, stock: 0, available: false }
];

console.table(products);

const selectedProduct = findProductById(products, 2);
if (selectedProduct) {
  console.log("Producto encontrado:", selectedProduct.name);
} else {
  console.log("Producto no encontrado");
}

console.log("¿Hay stock para 2 mouses?", hasStock(products[2], 2));
console.log("Método de pago:", PaymentMethod.CARD);

const productResponse: ServiceResponse<Product> = {
  success: true,
  message: "Producto encontrado",
  data: products[0]!
};

console.log("Respuesta de producto:", productResponse);