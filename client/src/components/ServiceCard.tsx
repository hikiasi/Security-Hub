import type { Service } from "@shared/schema";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import * as Icons from "lucide-react";

interface Props {
  service: Service;
}

export function ServiceCard({ service }: Props) {
  // Dynamically render icon
  const Icon = (Icons as any)[service.icon] || Icons.Wrench;

  return (
    <Card className="h-full border-border/50 hover:border-primary hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <CardHeader>
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-display font-bold text-xl">{service.title}</h3>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {service.description}
        </p>
        {service.priceRange && (
          <div className="inline-block px-3 py-1 bg-secondary rounded-lg text-sm font-medium text-secondary-foreground">
            {service.priceRange}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
