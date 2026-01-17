import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CallbackDialog } from "@/components/CallbackDialog";
import { Button } from "@/components/ui/button";

export default function Contacts() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-display text-4xl font-bold mb-12 text-center">Контакты</h1>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-card border rounded-2xl p-8 shadow-sm space-y-6">
            <h3 className="font-display text-2xl font-bold mb-6">Как с нами связаться</h3>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Офис</h4>
                <p className="text-muted-foreground">г. Москва, ул. Примерная, д. 10, оф. 205</p>
                <p className="text-sm text-muted-foreground mt-1">м. Технопарк</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Телефон</h4>
                <a href="tel:+79990000000" className="text-lg font-medium hover:text-primary transition-colors block">+7 (999) 000-00-00</a>
                <p className="text-sm text-muted-foreground mt-1">Многоканальный</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Email</h4>
                <a href="mailto:info@specmontage.ru" className="hover:text-primary transition-colors block">info@specmontage.ru</a>
                <a href="mailto:sales@specmontage.ru" className="hover:text-primary transition-colors block">sales@specmontage.ru</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Режим работы</h4>
                <p className="text-muted-foreground">Пн-Пт: 9:00 - 19:00</p>
                <p className="text-muted-foreground">Сб: 10:00 - 16:00</p>
                <p className="text-muted-foreground">Вс: Выходной</p>
              </div>
            </div>
            
            <div className="pt-6">
              <CallbackDialog trigger={
                <Button size="lg" className="w-full">Заказать обратный звонок</Button>
              } />
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="bg-muted rounded-2xl overflow-hidden min-h-[400px] lg:h-auto border">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2249.2618906371725!2d37.65985731608985!3d55.68453498053535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x414ab34c00000001%3A0x1234567890abcdef!2sMoscow!5e0!3m2!1sen!2sru!4v1620000000000!5m2!1sen!2sru" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Google Maps"
          />
        </div>
      </div>
    </div>
  );
}
