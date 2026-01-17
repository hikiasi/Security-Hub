import { ShieldCheck, Users, Trophy, Clock } from "lucide-react";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">О компании СпецМонтаж</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Мы занимаемся проектированием и монтажом слаботочных систем с 2015 года. 
          Наша миссия — обеспечить безопасность и комфорт с помощью современных технологий.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
        {[
          { label: "Лет на рынке", value: "8+", icon: Clock },
          { label: "Реализованных проектов", value: "500+", icon: Trophy },
          { label: "Штатных инженеров", value: "12", icon: Users },
          { label: "Гарантия на работы", value: "3 года", icon: ShieldCheck },
        ].map((stat, i) => (
          <div key={i} className="text-center p-6 bg-muted/30 rounded-2xl border">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="font-display text-3xl font-bold mb-1 text-foreground">{stat.value}</div>
            <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div className="order-2 md:order-1 space-y-6">
          <h2 className="font-display text-3xl font-bold">Почему выбирают нас</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">1</div>
              <div>
                <h4 className="font-bold text-lg">Комплексный подход</h4>
                <p className="text-muted-foreground">От проекта до обслуживания. Вам не нужно искать разных подрядчиков.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">2</div>
              <div>
                <h4 className="font-bold text-lg">Проверенное оборудование</h4>
                <p className="text-muted-foreground">Работаем только с сертифицированными брендами (Hikvision, Dahua, Sigur).</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">3</div>
              <div>
                <h4 className="font-bold text-lg">Прозрачные цены</h4>
                <p className="text-muted-foreground">Фиксируем смету в договоре. Никаких скрытых платежей в процессе работ.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          {/* server room / engineers working */}
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=1000" 
              alt="Engineers working" 
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
