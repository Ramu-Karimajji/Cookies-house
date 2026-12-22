import { BookOpen, ShoppingBag, MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../data/bakeryData';
import { HeartDivider } from './BakeryDecor';

const STEPS = [
  {
    number: '01',
    title: 'Explore Our Menu',
    description:
      'Browse our homemade cookies, rich brownies, cupcakes, and handcrafted chocolates.',
    icon: BookOpen,
  },
  {
    number: '02',
    title: 'Choose Your Treats',
    description:
      'Select your preferred weights and quantities, or add multiple items to your order bag.',
    icon: ShoppingBag,
  },
  {
    number: '03',
    title: 'Order on WhatsApp',
    description:
      'Tap to open WhatsApp with your pre-filled order message and confirm your fresh batch.',
    icon: MessageCircle,
  },
];

export function HowToOrder() {
  return (
    <section className="bg-[#1A0F0A] py-16 sm:py-24 border-t border-[#DAA544]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#F2B93B] tracking-wide mb-2">
            Simple &amp; Personal
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#FBF3E4] leading-tight">
            How to Order
          </h2>
          <HeartDivider className="mt-3" />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-[#DAA544]/28 bg-[#2B1810] p-7 text-center bakery-card-shadow"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2B93B] text-[#1A0F0A]">
                  <Icon className="h-6 w-6" strokeWidth={2.1} />
                </div>
                <p className="text-xs font-semibold tracking-widest text-[#F2B93B] mb-1.5">
                  Step {step.number}
                </p>
                <h3 className="text-xl font-bold text-[#FBF3E4]">{step.title}</h3>
                <p className="mt-2.5 text-sm text-[#D8C3A5] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F2B93B] px-7 py-3.5 text-base font-semibold text-[#1A0F0A] hover:bg-[#F9D876] active:scale-[0.98] transition-all whitespace-nowrap bakery-glow"
          >
            <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.2} />
            <span>Start Your Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
