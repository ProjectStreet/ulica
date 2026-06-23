import type { ComponentType } from "react";
import Image from "next/image";
import {
  Building2,
  Coffee,
  Mail,
  Phone,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import CountdownSection from "@/components/CountdownSection";

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const contactLinks = {
  email: "mailto:web@street.ru",
  phone: "tel:+79669732121",
  telegram: "https://t.me/pstreet2801",
  whatsapp: "https://wa.me/79669732121",
};

function UlicaLogo({ height = 32, className }: { height?: number; className?: string }) {
  const width = Math.round((height / 48) * 117);

  return (
    <Image
      src="/logo.svg"
      alt="Улица"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ProductSection />
        <CountdownSection />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-sm text-ink-soft sm:gap-4">
          <a
            href={contactLinks.email}
            className="hidden items-center gap-1.5 transition-colors hover:text-pink md:flex"
          >
            <Mail className="h-4 w-4" />
            web@street.ru
          </a>
          <div className="flex items-center gap-2">
            <a
              href={contactLinks.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink-soft transition-all hover:bg-pink/10 hover:text-pink"
              aria-label="Telegram"
            >
              <TelegramIcon className="h-4 w-4" />
            </a>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink-soft transition-all hover:bg-pink/10 hover:text-pink"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <a href="#" className="flex justify-center transition-opacity hover:opacity-80">
          <UlicaLogo height={38} className="h-[38px] w-auto sm:h-10" />
        </a>

        <div className="flex items-center justify-end">
          <a
            href={contactLinks.phone}
            className="flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-pink"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">+7 (966) 973-21-21</span>
            <span className="sm:hidden">Позвонить</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero-mesh relative flex min-h-[calc(100vh-64px)] items-center overflow-x-hidden py-6 sm:min-h-[calc(100vh-72px)] sm:py-8 lg:min-h-[calc(100vh-80px)] lg:py-4">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[45%_55%] lg:gap-6 lg:px-8">
        <div className="animate-fade-up">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-[2.75rem] lg:leading-[1.1] xl:text-6xl">
            <span className="gradient-text">Проект Улица</span>
            <br />
            Экосистема Взаимной Прибыли
          </h1>
        </div>

        <div className="min-w-0">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  const merchants = [
    { label: "Кафе", icon: Coffee, earning: "+417 ₽" },
    { label: "Пекарня", icon: ShoppingBag, earning: "+714 ₽" },
    { label: "Магазин", icon: Store, earning: "+582 ₽" },
  ];

  const clientRewards = [
    { amount: "+108 ₽", pos: "left-0 top-[18%]", delay: "0s" },
    { amount: "+256 ₽", pos: "right-0 top-[42%]", delay: "1.2s" },
    { amount: "+360 ₽", pos: "left-2 bottom-0", delay: "2.4s" },
  ];

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute -right-6 top-8 h-40 w-40 bg-[radial-gradient(circle,rgba(255,45,138,0.1),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute -left-4 bottom-12 h-36 w-36 bg-[radial-gradient(circle,rgba(76,29,149,0.08),transparent_70%)] blur-3xl" />

      <div className="relative flex flex-col py-2 lg:py-3">
        <div className="relative z-20 text-center">
          <div className="inline-flex items-center rounded-full border border-ink/[0.06] bg-white/70 px-4 py-2.5 shadow-sm backdrop-blur-sm">
            <UlicaLogo height={22} className="h-[22px] w-auto" />
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-3 h-10 w-full max-w-[360px] lg:mt-4 lg:h-11">
          <HeroBusinessFlowStreams />
        </div>

        <div className="relative z-20 mt-2 lg:mt-3">
          <HeroSectionLabel text="Доход бизнеса" tone="purple" />

          <div className="relative mt-4 lg:mt-4">
            <HeroPartnerFlowLines />
            <div className="relative z-10 mx-auto grid max-w-[17.5rem] grid-cols-3 gap-2.5 pt-5 sm:max-w-[19rem] sm:gap-3 sm:pt-6 lg:max-w-[20rem] lg:pt-6">
              {merchants.map((merchant) => (
                <HeroMerchantCard key={merchant.label} {...merchant} />
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-4 h-10 w-full max-w-[360px] lg:mt-5 lg:h-11">
          <HeroClientFlowStreams />
        </div>

        <div className="relative z-20 mt-2 lg:mt-3">
          <HeroSectionLabel text="Доход клиента" tone="pink" />

          <div className="relative mx-auto mt-4 w-full max-w-[440px] sm:mt-4 lg:mt-5">
            <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center px-12 py-6 sm:px-14 sm:py-7">
              <div className="relative z-10 w-full">
                <HeroClientBalanceCard />
              </div>
              {clientRewards.map(({ amount, pos, delay }) => (
                <HeroRewardToast key={amount} amount={amount} className={`absolute ${pos}`} delay={delay} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSectionLabel({ text, tone }: { text: string; tone: "purple" | "pink" }) {
  const textColor = tone === "purple" ? "text-purple/70" : "text-pink/80";
  const lineColor = tone === "purple" ? "via-purple/20" : "via-pink/25";

  return (
    <div className="flex items-center gap-3">
      <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor} to-transparent`} />
      <p className={`shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] ${textColor}`}>
        {text}
      </p>
      <div className={`h-px flex-1 bg-gradient-to-l from-transparent ${lineColor} to-transparent`} />
    </div>
  );
}

function HeroBusinessFlowStreams() {
  return (
    <svg className="h-full w-full overflow-visible" viewBox="0 0 360 64" fill="none" aria-hidden>
      <defs>
        <linearGradient id="biz-stream" x1="180" y1="0" x2="180" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path d="M180 0 L180 64" stroke="url(#biz-stream)" strokeWidth="1.5" className="hero-flow-stream" />
      <path d="M180 10 C180 34 70 46 36 60" stroke="url(#biz-stream)" strokeWidth="1.25" className="hero-flow-stream-delayed" />
      <path d="M180 10 L180 60" stroke="url(#biz-stream)" strokeWidth="1.25" className="hero-flow-stream" opacity="0.6" />
      <path d="M180 10 C180 34 290 46 324 60" stroke="url(#biz-stream)" strokeWidth="1.25" className="hero-flow-stream-delayed" />
      <circle r="3" fill="#7c3aed" className="hero-flow-particle">
        <animateMotion dur="2.8s" repeatCount="indefinite" path="M180 0 L180 64" />
      </circle>
      <circle r="2.5" fill="#4c1d95" className="hero-flow-particle" opacity="0.85">
        <animateMotion dur="3.2s" repeatCount="indefinite" begin="0.8s" path="M180 10 C180 34 70 46 36 60" />
      </circle>
      <circle r="2.5" fill="#4c1d95" className="hero-flow-particle" opacity="0.85">
        <animateMotion dur="3.2s" repeatCount="indefinite" begin="1.2s" path="M180 10 C180 34 290 46 324 60" />
      </circle>
    </svg>
  );
}

function HeroPartnerFlowLines() {
  return (
    <svg
      className="pointer-events-none absolute left-0 right-0 top-0 h-16 w-full lg:h-[4.5rem]"
      viewBox="0 0 360 96"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="biz-branch" x1="180" y1="0" x2="180" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path d="M180 0 L180 44" stroke="url(#biz-branch)" strokeWidth="1.25" className="hero-flow-stream" />
      <path d="M180 44 C130 52 50 72 36 92" stroke="url(#biz-branch)" strokeWidth="1.15" className="hero-flow-stream-delayed" />
      <path d="M180 44 L180 92" stroke="url(#biz-branch)" strokeWidth="1.15" className="hero-flow-stream" opacity="0.65" />
      <path d="M180 44 C230 52 310 72 324 92" stroke="url(#biz-branch)" strokeWidth="1.15" className="hero-flow-stream-delayed" />
      <circle r="2.5" fill="#7c3aed" className="hero-flow-particle">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M180 0 L180 44" />
      </circle>
      <circle r="2" fill="#4c1d95" className="hero-flow-particle" opacity="0.85">
        <animateMotion dur="3s" repeatCount="indefinite" begin="0.5s" path="M180 44 C130 52 50 72 36 92" />
      </circle>
      <circle r="2" fill="#4c1d95" className="hero-flow-particle" opacity="0.85">
        <animateMotion dur="3s" repeatCount="indefinite" begin="1s" path="M180 44 C230 52 310 72 324 92" />
      </circle>
    </svg>
  );
}

function HeroClientFlowStreams() {
  return (
    <svg className="h-full w-full overflow-visible" viewBox="0 0 360 56" fill="none" aria-hidden>
      <defs>
        <linearGradient id="client-stream" x1="180" y1="0" x2="180" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ff2d8a" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path d="M60 0 C100 28 140 44 180 56" stroke="url(#client-stream)" strokeWidth="1.25" className="hero-flow-stream-delayed" />
      <path d="M180 0 L180 56" stroke="url(#client-stream)" strokeWidth="1.25" className="hero-flow-stream" opacity="0.55" />
      <path d="M300 0 C260 28 220 44 180 56" stroke="url(#client-stream)" strokeWidth="1.25" className="hero-flow-stream-delayed" />
      <circle r="2.5" fill="#ff2d8a" className="hero-flow-particle-pink">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M60 0 C100 28 140 44 180 56" />
      </circle>
      <circle r="2.5" fill="#ff2d8a" className="hero-flow-particle-pink" opacity="0.85">
        <animateMotion dur="2.8s" repeatCount="indefinite" begin="0.7s" path="M300 0 C260 28 220 44 180 56" />
      </circle>
      <circle r="2" fill="#ff6eb4" className="hero-flow-particle-pink" opacity="0.9">
        <animateMotion dur="2.4s" repeatCount="indefinite" begin="1.4s" path="M180 0 L180 56" />
      </circle>
    </svg>
  );
}

function HeroMerchantCard({
  label,
  icon: Icon,
  earning,
}: {
  label: string;
  icon: ComponentType<{ className?: string }>;
  earning: string;
}) {
  return (
    <div className="card-hover relative w-full rounded-xl border border-ink/[0.06] bg-white/90 px-2 py-3 shadow-[0_8px_28px_-12px_rgba(18,8,42,0.12)] backdrop-blur-sm sm:rounded-2xl sm:px-2.5 sm:py-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink/[0.05] bg-surface text-purple">
        <Icon className="h-4 w-4" />
      </div>
      <p className="mt-3 text-[15px] font-semibold leading-tight text-ink sm:text-base">{label}</p>
      <span className="mt-2.5 inline-flex rounded-lg bg-gradient-to-r from-purple to-ink-soft px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm shadow-purple/20 sm:px-2.5 sm:py-1 sm:text-[11px]">
        {earning}
      </span>
    </div>
  );
}

function HeroRewardToast({
  amount,
  className,
  delay,
}: {
  amount: string;
  className: string;
  delay: string;
}) {
  return (
    <div
      className={`hero-reward absolute z-30 rounded-xl border border-pink/20 bg-white/95 px-2 py-1 shadow-[0_8px_24px_-10px_rgba(255,45,138,0.4)] backdrop-blur-md sm:px-2.5 sm:py-1.5 ${className}`}
      style={{ animationDelay: delay }}
    >
      <p className="text-[10px] font-bold text-pink sm:text-xs">{amount}</p>
    </div>
  );
}

function HeroClientBalanceCard() {
  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute -inset-4 rounded-[1.75rem] bg-gradient-to-br from-pink/20 via-purple/10 to-pink/15 opacity-80 blur-2xl" />

      <div className="relative rounded-2xl bg-gradient-to-br from-pink/45 via-purple/30 to-pink/35 p-[1.5px] shadow-[0_20px_50px_-20px_rgba(255,45,138,0.28),0_12px_40px_-24px_rgba(76,29,149,0.18)]">
        <div className="rounded-[0.95rem] border border-white/60 bg-white/85 px-6 py-7 text-center backdrop-blur-2xl sm:rounded-[0.9rem] sm:px-8 sm:py-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-soft/55 sm:text-[11px]">
            Баланс
          </p>
          <p className="mt-4 text-[2.35rem] font-bold leading-none tracking-tight text-ink sm:mt-5 sm:text-[2.65rem]">
            12 480 ₽
          </p>
        </div>
      </div>
    </div>
  );
}

function ProblemSection() {
  return (
    <section id="problem" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Проблема
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          <ProblemCard
            title="Для бизнеса"
            icon={Building2}
            points={[
              "Все дороже и сложнее привлекать новых клиентов и удерживать существующих",
              "Бизнес не получает прибыли от трат своего лояльного клиента вне своей точки",
              "Стандартная программа лояльности больше не является эффективным инструментом взаимодействия с клиентами",
            ]}
          />
          <ProblemCard
            title="Для пользователя"
            icon={Users}
            points={[
              "Неудобно скачивать и использовать десятки разрозненных приложений и карт лояльности",
              "Низкий процент кэшбэка, который сложно вывести и потратить",
              "Бонусы сгорают, реальная ценность кэшбэка незначительна для потребителя",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function ProblemCard({
  title,
  icon: Icon,
  points,
}: {
  title: string;
  icon: ComponentType<{ className?: string }>;
  points: string[];
}) {
  return (
    <article className="card-hover rounded-3xl border border-ink/5 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink/5 text-ink">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-ink">{title}</h3>
      </div>
      <ul className="space-y-4">
        {points.map((point) => (
          <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

function SolutionSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Решение
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-ink-soft sm:text-lg">
          Экосистема, в которой каждая транзакция приносит дополнительный доход бизнесу и
          выгоду пользователю
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          <SolutionCard
            title="Для бизнеса"
            icon={TrendingUp}
            points={[
              "Вознаграждение за транзакции своих клиентов у других партнеров системы. Мы превращаем каждого клиента в актив, который приносит доход 24/7, независимо от места покупки",
              "Набор передовых инструментов для развития и управления бизнесом, повышающих средний чек, выручку, частоту посещений, лояльность",
              "Новых клиентов без затрат на рекламу",
            ]}
          />
          <SolutionCard
            title="Для пользователя"
            icon={Zap}
            points={[
              "Единое приложение для всех товаров и услуг, которыми он пользуется",
              "Повышенный «доходный кэшбэк»",
              "Возможность вывести или потратить кэшбэк в рублях, а не только в баллах",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function SolutionCard({
  title,
  icon: Icon,
  points,
}: {
  title: string;
  icon: ComponentType<{ className?: string }>;
  points: string[];
}) {
  return (
    <article className="card-hover relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-ink-soft to-purple p-8 text-white shadow-xl shadow-ink/20">
      <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-pink/20 blur-3xl" />
      <div className="relative">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-pink">
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold">{title}</h3>
        </div>
        <ul className="space-y-4">
          {points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/85 sm:text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ProductSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(255,45,138,0.04),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Продукт — Приложения «Улица»
        </h2>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto_auto_minmax(0,1fr)] lg:gap-6 xl:gap-10">
          <ProductDescription
            title="Бизнес"
            description="Мобильное приложение для бизнеса, аналитика, управление клиентской базой, контроль начислений и работа с партнёрской сетью"
            align="left"
            className="order-1 lg:order-none"
          />

          <AppScreenshot
            src="/business-app.png"
            alt="Приложение Улица для бизнеса — аналитика и управление"
            className="order-2 lg:order-none"
          />

          <AppScreenshot
            src="/client-app.png"
            alt="Приложение Улица для клиентов — поиск заведений и оплата"
            className="order-3 lg:order-none"
          />

          <ProductDescription
            title="Клиент"
            description="Приложение для поиска заведений и товаров, оплаты, накопления баллов и получения дополнительного дохода от партнёров экосистемы"
            align="right"
            className="order-4 lg:order-none"
          />
        </div>
      </div>
    </section>
  );
}

function ProductDescription({
  title,
  description,
  align,
  className,
}: {
  title: string;
  description: string;
  align: "left" | "right";
  className?: string;
}) {
  return (
    <div
      className={`max-w-sm ${align === "left" ? "lg:mr-auto lg:text-right" : "lg:ml-auto lg:text-left"} mx-auto text-center ${className ?? ""}`}
    >
      <span className="inline-flex items-center rounded-full border border-pink/15 bg-pink/[0.06] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-pink">
        {title}
      </span>
      <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">{description}</p>
    </div>
  );
}

function AppScreenshot({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`group relative flex items-center justify-center px-2 ${className ?? ""}`}>
      <div className="pointer-events-none absolute inset-0 -z-10 scale-90 bg-[radial-gradient(circle,rgba(255,45,138,0.12),transparent_70%)] opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <Image
        src={src}
        alt={alt}
        width={769}
        height={1602}
        className="h-auto w-full max-w-[260px] object-contain drop-shadow-[0_28px_56px_rgba(18,8,42,0.14)] transition-transform duration-500 group-hover:scale-[1.02] sm:max-w-[280px] lg:max-w-[300px] xl:max-w-[340px]"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-ink-soft">
          <a
            href={contactLinks.email}
            className="flex items-center gap-2 transition-colors hover:text-pink"
          >
            <Mail className="h-4 w-4" />
            web@street.ru
          </a>
          <a
            href={contactLinks.phone}
            className="flex items-center gap-2 transition-colors hover:text-pink"
          >
            <Phone className="h-4 w-4" />
            +7 (966) 973-21-21
          </a>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={contactLinks.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink-soft transition-all hover:bg-pink/10 hover:text-pink"
            aria-label="Telegram"
          >
            <TelegramIcon className="h-5 w-5" />
          </a>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink-soft transition-all hover:bg-pink/10 hover:text-pink"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
        <p className="text-sm text-ink-soft/70">
          © 2026 Улица. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
