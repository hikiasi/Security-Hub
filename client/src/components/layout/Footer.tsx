import { Link } from "wouter";
import { ShieldCheck, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="font-display font-bold text-xl text-white">СпецМонтаж</span>
            </Link>
            <p className="text-sm text-slate-400">
              Профессиональная установка систем безопасности, видеонаблюдения и контроля доступа.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4">Меню</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-primary transition-colors">Услуги</Link></li>
              <li><Link href="/shop" className="hover:text-primary transition-colors">Магазин</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">О компании</Link></li>
              <li><Link href="/contacts" className="hover:text-primary transition-colors">Контакты</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4">Категории</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop?category=camera" className="hover:text-primary transition-colors">Видеонаблюдение</Link></li>
              <li><Link href="/shop?category=intercom" className="hover:text-primary transition-colors">Домофоны</Link></li>
              <li><Link href="/shop?category=access_control" className="hover:text-primary transition-colors">СКУД</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Монтаж</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4">Контакты</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>г. Москва, ул. Примерная, д. 10, оф. 205</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:+79990000000" className="hover:text-primary transition-colors">+7 (999) 000-00-00</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:info@specmontage.ru" className="hover:text-primary transition-colors">info@specmontage.ru</a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} СпецМонтаж. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
