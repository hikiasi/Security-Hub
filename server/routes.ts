import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Products
  app.get(api.products.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const products = await storage.getProducts(category);
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const id = Number(req.params.id);
    const product = await storage.getProduct(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  // Services
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  // Callbacks
  app.post(api.callbacks.create.path, async (req, res) => {
    try {
      const input = api.callbacks.create.input.parse(req.body);
      await storage.createCallbackRequest(input);
      res.status(201).json({ success: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Orders
  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const { items, ...orderData } = input;
      
      // Calculate total (backend verification ideally, but for now trusting the logic)
      let total = 0;
      for (const item of items) {
        const product = await storage.getProduct(item.productId);
        if (product) {
          total += product.price * item.quantity;
        }
      }

      const order = await storage.createOrder({
        ...orderData,
        total,
      }, items);
      
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({
      title: "Монтаж видеонаблюдения",
      description: "Профессиональная установка камер видеонаблюдения для дома и офиса. Удаленный доступ, архив записи.",
      icon: "Video",
      priceRange: "от 5000 ₽",
    });
    await storage.createService({
      title: "Установка домофонов",
      description: "Видеодомофоны для квартир и частных домов. Подключение к электрозамкам, переадресация на смартфон.",
      icon: "Phone", // Or 'Bell'
      priceRange: "от 3500 ₽",
    });
    await storage.createService({
      title: "Системы контроля доступа",
      description: "СКУД для офисов и предприятий. Турникеты, карты доступа, учет рабочего времени.",
      icon: "Key",
      priceRange: "от 15000 ₽",
    });
    await storage.createService({
      title: "Умный дом",
      description: "Интеграция датчиков протечки, дыма, управления светом и климатом в единую систему.",
      icon: "Home",
      priceRange: "по запросу",
    });
  }

  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    // Cameras
    await storage.createProduct({
      name: "IP-камера HiWatch DS-I200",
      description: "Уличная IP-камера 2Мп с ИК-подсветкой до 30м. Защита IP67, угол обзора 112°.",
      price: 4500,
      category: "camera",
      imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&q=80",
      features: ["2 Мп разрешение", "ИК-подсветка 30м", "IP67 защита", "PoE питание"],
    });
    await storage.createProduct({
      name: "IP-камера Dome Pro 4MP",
      description: "Купольная вандалозащищенная камера для помещений. Высокое разрешение и широкий угол обзора.",
      price: 6200,
      category: "camera",
      imageUrl: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80",
      features: ["4 Мп разрешение", "Антивандальная", "Микрофон", "Слот для SD карты"],
    });

    // Intercoms
    await storage.createProduct({
      name: "Видеодомофон Tantos Amelie",
      description: "Цветной видеодомофон 7 дюймов. Сенсорные кнопки, поддержка 2 вызывных панелей.",
      price: 8900,
      category: "intercom",
      imageUrl: "https://images.unsplash.com/photo-1558002038-109177381795?w=800&q=80",
      features: ["Экран 7\"", "Hands-Free", "Подключение 2 панелей", "Интерком"],
    });
    await storage.createProduct({
      name: "Вызывная панель iPanel 2",
      description: "Антивандальная вызывная панель с широким углом обзора и ИК-подсветкой.",
      price: 3500,
      category: "intercom",
      imageUrl: "https://images.unsplash.com/photo-1596740926401-80c6c800f536?w=800&q=80", // Placeholder tech image
      features: ["Угол 110°", "IP66 защита", "Ночная съемка", "Металлический корпус"],
    });

    // Access Control
    await storage.createProduct({
      name: "Электромагнитный замок ML-295",
      description: "Усилие удержания 280кг. Подходит для деревянных и металлических дверей.",
      price: 1800,
      category: "access_control",
      imageUrl: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=800&q=80", // Placeholder tech image
      features: ["Усилие 280кг", "12/24В питание", "Светодиодная индикация"],
    });
  }
}
