import { Banknote, BriefcaseBusiness, Car, Cpu, GraduationCap, HeartPulse, House, KeyRound, Newspaper, Plane, Shirt, ShoppingBag, Tag, Truck, Utensils, Wrench, Zap, Camera, type LucideIcon } from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  business: BriefcaseBusiness, health: HeartPulse, technology: Cpu, 'real-estate': KeyRound, 'home-improvement': House,
  automotive: Car, travel: Plane, blog: Newspaper, news: Newspaper, shopping: ShoppingBag, service: Wrench, food: Utensils,
  finance: Banknote, fashion: Shirt, education: GraduationCap, photography: Camera, electric: Zap, 'shipping-transportation': Truck,
}

export function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = icons[slug] || Tag
  return <Icon className={className} aria-hidden="true" />
}
