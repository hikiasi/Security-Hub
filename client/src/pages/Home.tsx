import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Shield, Video, Key, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useServices } from "@/hooks/use-services";
import { ServiceCard } from "@/components/ServiceCard";
import { CallbackDialog } from "@/components/CallbackDialog";

export default function Home() {
  const { data: services } = useServices();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-24 lg:py-32">
        <div className="absolute inset-0 z-0 opacity-20">
          {/* network cabling abstract background */}
          <img 
            src="https://pixabay.com/get/g88801b3f4025babbee0b37ec70528f2a64105aaf28b87bc2a1ab3e97ce849fa0c6ac858e372d6e965679b10a672dbccc24a62b042d8b9c24c7a5c1966f1e0a1a_1280.jpg"
            alt="Server Room Cables"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/20 text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Безопасность вашего дома и бизнеса</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Профессиональный монтаж <span className="text-primary">слаботочных систем</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
              Установка видеонаблюдения, домофонов, СКУД и умного дома под ключ. 
              Надежное оборудование, гарантия на работы и техническая поддержка.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="text-lg px-8 h-14 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25">
                  Перейти в магазин
                </Button>
              </Link>
              <CallbackDialog trigger={
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-white/20 text-white hover:bg-white/10 hover:text-white">
                  Консультация
                </Button>
              } />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Video, title: "Видеонаблюдение", text: "Контроль периметра 24/7 с удаленным доступом со смартфона." },
              { icon: Key, title: "Контроль доступа", text: "СКУД, биометрия и домофония для безопасности офиса и дома." },
              { icon: Wrench, title: "Обслуживание", text: "Регулярная диагностика и ремонт существующих систем." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-background p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Наши услуги</h2>
              <p className="text-muted-foreground max-w-2xl">
                Полный спектр работ от проектирования до пуско-наладки
              </p>
            </div>
            <Link href="/services">
              <Button variant="ghost" className="gap-2 hidden md:flex">
                Все услуги <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services?.slice(0, 3).map((service) => (
              <motion.div key={service.id} variants={item}>
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </motion.div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/services">
              <Button variant="outline" className="w-full">
                Все услуги
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">Нужен индивидуальный проект?</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Оставьте заявку, и наш инженер бесплатно приедет на объект для оценки и составления сметы.
          </p>
          <CallbackDialog trigger={
            <Button size="lg" className="text-lg px-10 h-16 bg-white text-slate-900 hover:bg-white/90 font-bold">
              Вызвать инженера
            </Button>
          } />
        </div>
      </section>
    </div>
  );
}
