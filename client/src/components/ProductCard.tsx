import type { Product } from "@shared/schema";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useState } from "react";
import { motion } from "framer-motion";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const addItem = useCart((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="group h-full flex flex-col overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-muted/20">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <Badge className="absolute top-3 right-3 bg-background/80 backdrop-blur text-foreground shadow-sm">
          {product.category === 'camera' ? 'Видео' : 
           product.category === 'intercom' ? 'Домофон' : 
           product.category === 'access_control' ? 'СКУД' : 'Другое'}
        </Badge>
      </div>
      
      <CardContent className="p-5 flex-grow">
        <h3 className="font-display font-bold text-lg mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {product.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {product.features?.slice(0, 3).map((feature, i) => (
            <span key={i} className="text-xs bg-secondary px-2 py-1 rounded-md text-secondary-foreground">
              {feature}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 mt-auto flex items-center justify-between border-t bg-muted/5 p-4">
        <span className="font-bold text-xl text-primary">
          {formatPrice(product.price)}
        </span>
        <Button
          size="sm"
          onClick={handleAddToCart}
          variant={added ? "secondary" : "default"}
          className={`transition-all duration-300 ${added ? "bg-green-500 text-white hover:bg-green-600" : ""}`}
        >
          {added ? (
            <motion.div 
              initial={{ scale: 0.5 }} 
              animate={{ scale: 1 }}
              className="flex items-center gap-2"
            >
              <Check className="h-4 w-4" />
              <span>Добавлено</span>
            </motion.div>
          ) : (
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              <span>В корзину</span>
            </div>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
