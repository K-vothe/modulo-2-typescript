import type { OrderItem } from "../models/order.js";
import type { Order, OrderStatus } from "../models/order.js";

export function calculateSubtotal(unitPrice: number, quantity: number): number {
  return unitPrice * quantity;
}

export function calculateOrderTotal(items: OrderItem[]): number {
  return items.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  );
}

export function updateOrderStatus(order: Order, status: OrderStatus): Order {
  return {
    ...order,
    status,
  };
}