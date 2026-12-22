import { Home, Flame, Wheat, Heart } from 'lucide-react';
import { HeartDivider } from './BakeryDecor';

const REASONS = [
  {
    title: '100% Homemade',
    description:
      'Handcrafted in small batches inside our home kitchen with genuine warmth and care.',
    icon: Home,
  },
  {
    title: 'Freshly Baked',
    description:
      'Every cookie, brownie, and cupcake is baked fresh to order for rich aroma and soft texture.',
    icon: Flame,
  },
  {
    title: 'Quality Ingredients',
    description:
      'Carefully selected cocoa, whole wheat, roasted nuts, and smooth chocolate in every recipe.',
    icon: Wheat,
  },
  {
    title: 'Made with Love',
    description:
      'Prepared and packed thoughtfully so every box delivers real taste and real happiness.',
    icon: Heart,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-[#1A0F0A] py-16 sm:py-24 border-t border-[#DAA544]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#F2B93B] tracking-wide mb-2">
            Our Promise
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#FBF3E4] leading-tight">
            Why Choose Us
          </h2>
          <HeartDivider className="mt-3" />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group rounded-2xl border border-[#DAA544]/28 bg-[#2B1810] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#F2B93B]/65 bakery-card-shadow"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DAA544]/35 bg-[#1A0F0A] text-[#F2B93B] transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </div>
                <h3 className="text-lg font-bold text-[#FBF3E4]">{reason.title}</h3>
                <p className="mt-2 text-sm text-[#D8C3A5] leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
