import { 
  products, services, callbackRequests, orders, orderItems,
  type Product, type InsertProduct,
  type Service, type InsertService,
  type CallbackRequest, type InsertCallbackRequest,
  type Order, type InsertOrder,
  type OrderItem, type InsertOrderItem
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(category?: string): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Services
  getServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;

  // Callbacks
  createCallbackRequest(request: InsertCallbackRequest): Promise<CallbackRequest>;
  
  // Orders
  createOrder(order: InsertOrder, items: { productId: number; quantity: number }[]): Promise<Order>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(category?: string): Promise<Product[]> {
    if (category) {
      return await db.select().from(products).where(eq(products.category, category));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async createService(insertService: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(insertService).returning();
    return service;
  }

  async createCallbackRequest(request: InsertCallbackRequest): Promise<CallbackRequest> {
    const [callback] = await db.insert(callbackRequests).values(request).returning();
    return callback;
  }

  async createOrder(insertOrder: InsertOrder, items: { productId: number; quantity: number }[]): Promise<Order> {
    // Transaction to ensure order and items are created together
    return await db.transaction(async (tx) => {
      const [order] = await tx.insert(orders).values(insertOrder).returning();
      
      for (const item of items) {
        // Fetch product price for the record
        const [product] = await tx.select().from(products).where(eq(products.id, item.productId));
        if (!product) throw new Error(`Product ${item.productId} not found`);

        await tx.insert(orderItems).values({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: product.price,
        });
      }
      
      return order;
    });
  }
}

export const storage = new DatabaseStorage();
