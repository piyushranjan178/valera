"use client";
import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Calculator,
  Coffee,
  Facebook,
  HandHeart,
  Instagram,
  Linkedin,
  Landmark,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { BANKS, INVENTORY, emi, inr, type Inventory } from "@/lib/data";
import {
  OTP_DEMO,
  sendOtp,
  useHouse,
  verifyOtp,
  type Enquiry,
} from "@/lib/store";
import { Eyebrow, GoldButton, LineChart, Monogram, Reveal } from "@/components/ui";

const ThreeModel = dynamic(() => import("@/components/ThreeModel"), {
  ssr: false,
  loading: () => <div className="flex h-[340px] items-center justify-center text-cream-200/70">Raising the model…</div>,
});
const SatelliteMap = dynamic(() => import("@/components/SatelliteMap"), {
  ssr: false,
  loading: () => <div className="flex h-[340px] items-center justify-center text-cream-200/70">Opening the satellite eye…</div>,
});

type View =
  | { name: "home" }
  | { name: "inventory" }
  | { name: "detail"; id: string }
  | { name: "roi"; id?: string }
  | { name: "together" }
  | { name: "profile" };

/* Every image is matched to its subject and graded to the house palette
   (deep forest green / warm cream / champagne gold) via .house-img. */
const HERO_IMG =
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2400&auto=format&fit=crop"; // twin towers at dusk, golden skyline
const STORY_IMGS = {
  yoga: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1400&auto=format&fit=crop", // stillness at dawn
  ganga: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1400&auto=format&fit=crop", // boat on still river water at dawn
  family: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1400&auto=format&fit=crop", // family holding hands at sunset
  coffee: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1400&auto=format&fit=crop", // coffee, poured slowly
  land: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1800&auto=format&fit=crop", // golden land at sunset
};
const ROOM_IMGS = {
  inventory:
    "https://www.m3mhome.in/img/Banner/b3.webp", // dark glass towers
  roi: "https://prateekgroup.com/wp-content/uploads/2026/05/Prateek-Canary-%E2%80%93-Sector-150-Noida-2.webp", // residences with balconies
  together:
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1400&auto=format&fit=crop", // families together
};

export default function Page() {
  const house = useHouse();
  const [view, setView] = useState<View>({ name: "home" });
  const [enterOpen, setEnterOpen] = useState(false);
  const [enquiryFor, setEnquiryFor] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3600);
  };
  const go = (v: View) => {
    setView(v);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const requireMember = (v: View) => {
    if (!house.member) {
      setEnterOpen(true);
      say("Enter the House first — the inventory opens for members.");
    } else go(v);
  };
  const scrollTo = (id: string) => {
    setMenuOpen(false);
    if (view.name !== "home") {
      setView({ name: "home" });
      setTimeout(
        () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
        120
      );
    } else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-forest-950 text-cream-50">
      <Header
        member={!!house.member}
        onHome={() => go({ name: "home" })}
        onStory={() => scrollTo("story")}
        onPhilosophy={() => scrollTo("philosophy")}
        onHouse={() => scrollTo("the-house")}
        onCoffee={() => setEnquiryFor("Coffee with the House")}
        onEnter={() =>
          house.member ? go({ name: "inventory" }) : setEnterOpen(true)
        }
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {view.name === "home" && (
        <Home
          member={!!house.member}
          onEnter={() =>
            house.member ? go({ name: "inventory" }) : setEnterOpen(true)
          }
          onCoffee={() => setEnquiryFor("Coffee with the House")}
          onInventory={() => requireMember({ name: "inventory" })}
          onRoi={() => requireMember({ name: "roi" })}
          onTogether={() => requireMember({ name: "together" })}
        />
      )}
      {view.name === "inventory" && (
        <InventoryView
          saved={house.saved}
          onToggleSaved={house.toggleSaved}
          onOpen={(id) => go({ name: "detail", id })}
          onEnquire={(name) => setEnquiryFor(name)}
        />
      )}
      {view.name === "detail" && (
        <DetailView
          item={INVENTORY.find((i) => i.id === view.id) ?? INVENTORY[0]}
          saved={house.saved.includes(view.id)}
          onToggleSaved={() => house.toggleSaved(view.id)}
          onBack={() => go({ name: "inventory" })}
          onRoi={() => go({ name: "roi", id: view.id })}
          onTogether={() => go({ name: "together" })}
          onEnquire={(name) => setEnquiryFor(name)}
        />
      )}
      {view.name === "roi" && <RoiLab initialId={view.id} />}
      {view.name === "together" && (
        <BuyTogether
          groups={house.groups}
          onToggle={(id) => {
            house.toggleGroup(id);
            say(
              house.groups.includes(id)
                ? "You stepped out of the group."
                : "Welcome to the group. Strength in numbers."
            );
          }}
        />
      )}
      {view.name === "profile" && house.member && (
        <Profile
          house={house}
          onOpen={(id) => go({ name: "detail", id })}
          onLogout={() => {
            house.logout();
            go({ name: "home" });
            say("You have stepped out of the House. The door stays open.");
          }}
        />
      )}

      <Footer
        onCoffee={() => setEnquiryFor("Coffee with the House")}
        onEnter={() =>
          house.member ? go({ name: "inventory" }) : setEnterOpen(true)
        }
      />

      {/* Mobile tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid w-full grid-cols-5 border-t border-gold-500/25 bg-forest-950/95 backdrop-blur lg:hidden">
        {(
          [
            ["Home", () => go({ name: "home" })],
            ["Inventory", () => requireMember({ name: "inventory" })],
            ["ROI Lab", () => requireMember({ name: "roi" })],
            ["Together", () => requireMember({ name: "together" })],
            [
              house.member ? "Profile" : "Enter",
              () =>
                house.member ? go({ name: "profile" }) : setEnterOpen(true),
            ],
          ] as [string, () => void][]
        ).map(([label, fn]) => (
          <button
            key={label}
            onClick={fn}
            className="py-3 text-[10px] font-medium uppercase tracking-[0.14em] text-cream-100/85 active:text-gold-300"
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="h-12 lg:hidden" />

      {enterOpen && (
        <EnterModal
          onClose={() => setEnterOpen(false)}
          onDone={(m) => {
            house.login(m);
            setEnterOpen(false);
            go({ name: "inventory" });
            say(`Welcome to the House, ${m.name.split(" ")[0]}.`);
          }}
        />
      )}
      {enquiryFor && (
        <EnquiryModal
          interest={enquiryFor}
          member={house.member}
          onClose={() => setEnquiryFor(null)}
          onSubmit={(e) => {
            house.addEnquiry(e);
            setEnquiryFor(null);
            say("Received with gratitude. We will call you ourselves.");
          }}
        />
      )}
      {toast && (
        <div className="fixed bottom-16 left-1/2 z-[70] w-[92%] max-w-md -translate-x-1/2 border border-gold-500/50 bg-forest-900 px-5 py-3.5 text-center text-sm text-cream-50 shadow-2xl lg:bottom-8">
          {toast}
        </div>
      )}
    </div>
  );
}

/* ---------------- Header ---------------- */
function Header(p: {
  member: boolean;
  onHome: () => void;
  onStory: () => void;
  onPhilosophy: () => void;
  onHouse: () => void;
  onCoffee: () => void;
  onEnter: () => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  const links: [string, () => void][] = [
    ["Story", p.onStory],
    ["Philosophy", p.onPhilosophy],
    ["The House", p.onHouse],
    ["Coffee", p.onCoffee],
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-gold-500/15 bg-forest-950/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button onClick={p.onHome} className="flex min-w-0 items-center gap-3 text-left">
          <Monogram size={42} />
          <span className="min-w-0">
            <span className="font-display block truncate text-[17px] leading-tight text-cream-50 sm:text-xl">
              The House of Luxmi &amp; Raadha
            </span>
            <span className="block text-[9px] uppercase tracking-[0.42em] text-gold-400">
              Land · Love · Legacy
            </span>
          </span>
        </button>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, fn]) => (
            <button
              key={label}
              onClick={fn}
              className="text-[11px] font-medium uppercase tracking-[0.3em] text-cream-100/85 transition hover:text-gold-300"
            >
              {label}
            </button>
          ))}
          <button
            onClick={p.onEnter}
            className="bg-gradient-to-b from-gold-300 to-gold-500 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-forest-950 transition hover:brightness-110"
          >
            {p.member ? "Inside the House" : "Enter the House"}
          </button>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={p.onEnter}
            className="bg-gradient-to-b from-gold-300 to-gold-500 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-950"
          >
            Enter
          </button>
          <button
            onClick={() => p.setMenuOpen(!p.menuOpen)}
            aria-label="Menu"
            className="p-2 text-cream-50"
          >
            {p.menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {p.menuOpen && (
        <nav className="border-t border-gold-500/15 bg-forest-950 px-6 py-4 lg:hidden">
          {links.map(([label, fn]) => (
            <button
              key={label}
              onClick={fn}
              className="block w-full py-2.5 text-left text-[12px] font-medium uppercase tracking-[0.3em] text-cream-100"
            >
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ---------------- Home / Hero ---------------- */
function Home(p: {
  member: boolean;
  onEnter: () => void;
  onCoffee: () => void;
  onInventory: () => void;
  onRoi: () => void;
  onTogether: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const [par, setPar] = useState({ x: 0, y: 0 });
  const dust = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        bottom: `${(i * 13) % 30}%`,
        size: 2 + ((i * 7) % 3),
        dur: 11 + ((i * 5) % 12),
        delay: (i % 9) * 1.4,
      })),
    []
  );
  return (
    <main className="w-full">
      {/* HERO — exact composition */}
      <section
        ref={heroRef}
        onMouseMove={(e) => {
          const r = heroRef.current?.getBoundingClientRect();
          if (!r) return;
          setPar({
            x: ((e.clientX - r.left) / r.width - 0.5) * 14,
            y: ((e.clientY - r.top) / r.height - 0.5) * 10,
          });
        }}
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-forest-800 via-forest-900 to-forest-950 px-4 pb-20 pt-28"
      >
        <div
          className="absolute inset-0"
          style={{ transform: `translate(${par.x * -0.6}px, ${par.y * -0.6}px)` }}
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_IMG}
            alt=""
            className="house-img kenburns h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-900/55 to-forest-950" />
        </div>
        {dust.map((d, i) => (
          <span
            key={i}
            aria-hidden
            className="dust pointer-events-none absolute rounded-full bg-gold-300"
            style={{
              left: d.left,
              bottom: d.bottom,
              width: d.size,
              height: d.size,
              animationDuration: `${d.dur}s`,
              animationDelay: `${d.delay}s`,
              opacity: 0,
            }}
          />
        ))}
        {/* Gold arch */}
        <svg
          aria-hidden
          viewBox="0 0 600 760"
          preserveAspectRatio="xMidYMax meet"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[92%] w-[94%] max-w-[640px] -translate-x-1/2"
        >
          <path
            className="arch-path"
            d="M40 760 L40 330 A260 300 0 0 1 560 330 L560 760"
            fill="none"
            stroke="#c6a15b"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            className="arch-path"
            d="M70 760 L70 340 A230 268 0 0 1 530 340 L530 760"
            fill="none"
            stroke="#c6a15b"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </svg>

        <div
          className="relative z-10 mx-auto w-full max-w-3xl text-center"
          style={{ transform: `translate(${par.x * 0.35}px, ${par.y * 0.35}px)` }}
        >
          <div className="flex justify-center">
            <Monogram size={92} />
          </div>
          <p className="mt-7 text-[11px] font-medium uppercase tracking-[0.55em] text-gold-300">
            Est. on a Blessing
          </p>
          <h1 className="font-display mt-5 text-[44px] font-medium leading-[1.04] text-cream-50 sm:text-6xl lg:text-7xl">
            The House of
            <span className="gold-shimmer block italic">Luxmi &amp; Raadha</span>
          </h1>
          <div className="mx-auto mt-7 flex max-w-md items-center gap-4">
            <span className="h-px flex-1 bg-gold-500/60" />
            <p className="text-[12px] font-medium uppercase tracking-[0.5em] text-cream-100">
              Land · Love · Legacy
            </p>
            <span className="h-px flex-1 bg-gold-500/60" />
          </div>
          <p className="font-display mx-auto mt-7 max-w-xl text-xl italic leading-relaxed text-cream-100/90 sm:text-2xl">
            Come, sit with us. There is no pitch in our house — there is coffee,
            there is conversation, and there is ground waiting for your
            family&apos;s next hundred years.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <GoldButton onClick={p.onCoffee} className="w-full sm:w-auto">
              <Coffee size={15} /> Come for Coffee
            </GoldButton>
            <GoldButton
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() =>
                document
                  .getElementById("story")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Our Story
            </GoldButton>
          </div>
          <button
            onClick={p.onEnter}
            className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.34em] text-gold-300 transition hover:text-gold-200"
          >
            {p.member ? "Step inside the House" : "Enter the House"} <ArrowRight size={14} />
          </button>
        </div>
        <button
          onClick={() =>
            document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })
          }
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center"
          aria-label="Begin"
        >
          <span className="block text-[10px] uppercase tracking-[0.5em] text-cream-200/70">
            Begin
          </span>
          <span className="mx-auto mt-2 block h-8 w-px animate-pulse bg-gold-400/80" />
        </button>
      </section>

      {/* Values marquee */}
      <div className="overflow-hidden border-y border-gold-500/20 bg-forest-900 py-3.5" aria-hidden>
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.42em] text-gold-300/90">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">
              {[
                "Pehle Shubh, phir Labh",
                "Hisaab saaf, niyat saaf",
                "Prosperity with devotion",
                "Land · Love · Legacy",
                "No pitch. Just coffee.",
                "Ancestors first",
              ].map((v) => (
                <span key={v}>{v} ✦</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <Story />
      <Philosophy />
      <TheHousePeople />
      <FoundingMember onEnter={p.onEnter} />
      <InsidePreview
        member={p.member}
        onInventory={p.onInventory}
        onRoi={p.onRoi}
        onTogether={p.onTogether}
        onEnter={p.onEnter}
      />
      <Closing onCoffee={p.onCoffee} onEnter={p.onEnter} />
    </main>
  );
}

function Chapter({
  img,
  alt,
  eyebrow,
  children,
  flip = false,
}: {
  img: string;
  alt: string;
  eyebrow: string;
  children: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <div
      className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
        flip ? "" : ""
      }`}
    >
      <Reveal className={flip ? "lg:order-2" : ""}>
        <div className="relative overflow-hidden border border-gold-500/40 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] outline outline-1 outline-offset-8 outline-gold-500/20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt={alt} loading="lazy" className="house-img h-72 w-full object-cover sm:h-96" />
          <div className="house-veil absolute inset-0" />
          <p className="absolute bottom-4 left-5 text-[10px] uppercase tracking-[0.34em] text-cream-100/85">{alt}</p>
        </div>
      </Reveal>
      <Reveal delay={120} className={flip ? "lg:order-1" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="font-display mt-4 space-y-4 text-[21px] leading-relaxed text-cream-100/95">
          {children}
        </div>
      </Reveal>
    </div>
  );
}

function Story() {
  return (
    <section id="story" className="w-full bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto w-full max-w-6xl space-y-20 lg:space-y-28">
        <Reveal className="text-center">
          <Eyebrow>Our Story</Eyebrow>
          <h2 className="font-display mx-auto mt-4 max-w-3xl text-4xl leading-tight text-cream-50 sm:text-5xl">
            Every great house begins with two names.
          </h2>
        </Reveal>
        <Chapter img={STORY_IMGS.yoga} alt="Stillness at dawn" eyebrow="Chapter I — The Names">
          <p>
            Ours began in the land of yoga, with our ancestors{" "}
            <strong className="text-gold-300">Luxmi</strong> and{" "}
            <strong className="text-gold-300">Raadha</strong>.
          </p>
          <p>
            They were not rich in the way the world counts. They were rich in
            the way that lasts — a clean ledger, an open door, a word that
            never needed a witness. We did not create this house. We inherited
            it, as one inherits land: with gratitude, and with duty.
          </p>
        </Chapter>
        <Chapter img={STORY_IMGS.ganga} alt="The Ganga at dawn" eyebrow="Chapter II — The Wisdom" flip>
          <p>
            Their names carry an older wisdom. <em>Lakshmi</em> teaches
            prosperity with dharma — wealth that stays only where there is
            honest work. <em>Radha</em> teaches devotion — love that asks for
            nothing.
          </p>
          <p className="text-gold-300">
            Prosperity and devotion: that is the whole philosophy of this
            house.
          </p>
          <p>
            <strong>Pehle Shubh, phir Labh.</strong> First the blessing, then
            the profit. Hisaab saaf, niyat saaf.
          </p>
        </Chapter>
        <Chapter img={STORY_IMGS.family} alt="A family in conversation" eyebrow="Chapter III — The Work">
          <p>
            We work with land and the homes that rise above it, as authorised
            channel partners for residences like Trump Tower. But we have never
            sold a plot or an apartment.
          </p>
          <p>
            We hand over the ground on which a family&apos;s next hundred years
            will stand.
          </p>
        </Chapter>
        <Chapter img={STORY_IMGS.coffee} alt="Coffee, poured slowly" eyebrow="Chapter IV — The Welcome" flip>
          <p>
            There is no pitch in our house. There is coffee. There is
            conversation. You walk in as a buyer; you walk out as family.
          </p>
          <p>
            From the banks of the Ganga to the skylines of a new India, the
            addresses have changed. The values have not.
          </p>
          <p className="italic text-gold-300">
            Named for Luxmi, who taught us prosperity. For Raadha, who taught
            us devotion.
          </p>
        </Chapter>
      </div>
    </section>
  );
}

function Philosophy() {
  const pillars = [
    {
      icon: Landmark,
      title: "Prosperity with Dharma",
      body: "Wealth that stays only where there is honest work. Every number we show you can be checked; every promise is put in writing before it is tested.",
    },
    {
      icon: HandHeart,
      title: "Devotion, Not Transaction",
      body: "Love that asks for nothing. We would rather lose a deal than lose a family's trust — a house that carries its ancestors' names cannot afford otherwise.",
    },
    {
      icon: Sparkles,
      title: "Pehle Shubh, Phir Labh",
      body: "First the blessing, then the profit. Hisaab saaf, niyat saaf — clean accounts, clean intent. It is not a slogan. It is how we were raised.",
    },
  ];
  return (
    <section id="philosophy" className="w-full bg-cream-50 px-4 py-20 text-forest-950 sm:px-6 lg:py-28">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-gold-600">
            Philosophy
          </p>
          <h2 className="font-display mt-4 text-4xl leading-tight sm:text-5xl">
            Three pillars hold this house
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((pl, i) => (
            <Reveal key={pl.title} delay={i * 120}>
              <article className="h-full border border-gold-500/40 bg-cream-100 p-8 shadow-[0_18px_50px_-24px_rgba(11,46,37,0.45)] transition hover:-translate-y-1">
                <pl.icon className="text-gold-600" size={30} strokeWidth={1.4} />
                <h3 className="font-display mt-5 text-2xl">{pl.title}</h3>
                <p className="mt-3 leading-relaxed text-forest-900/80">{pl.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TheHousePeople() {
  const people = [
    {
      initials: "P",
      name: "Piyush",
      role: "Founder",
      line: "Land is the oldest wealth. We simply guard its manners.",
    },
    {
      initials: "S",
      name: "Saurav Kumar",
      role: "Co-founder & Analyst",
      line: "I don't sell homes. I open doors my ancestors would be proud of.",
    },
  ];
  return (
    <section id="the-house" className="w-full bg-gradient-to-b from-forest-950 to-forest-900 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto w-full max-w-5xl">
        <Reveal className="text-center">
          <Eyebrow>The House</Eyebrow>
          <h2 className="font-display mt-4 text-4xl text-cream-50 sm:text-5xl">
            The people who keep the door
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {people.map((person, i) => (
            <Reveal key={person.name} delay={i * 120}>
              <article className="h-full border border-gold-500/30 bg-forest-900/70 p-9 text-center">
                <span className="font-display mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold-500/80 text-3xl text-gold-300">
                  {person.initials}
                </span>
                <h3 className="font-display mt-6 text-3xl text-cream-50">{person.name}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.34em] text-gold-400">
                  {person.role}
                </p>
                <p className="font-display mx-auto mt-5 max-w-sm text-xl italic leading-relaxed text-cream-100/90">
                  “{person.line}”
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FoundingMember({ onEnter }: { onEnter: () => void }) {
  const perks = [
    "First sight of new inventory, before it reaches any portal",
    "Private gallery coffee with the developer's own team",
    "Buy Together groups — collective strength, negotiated discounts",
    "ROI Lab and financing counsel, member-only",
    "A founding number that stays yours for life",
  ];
  return (
    <section className="relative w-full overflow-hidden px-4 py-20 sm:px-6 lg:py-28">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={STORY_IMGS.land} alt="" loading="lazy" className="house-img absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-900/85 to-forest-950" />
      <div className="relative mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <Eyebrow>Founding Member Programme</Eyebrow>
          <h2 className="font-display mt-4 text-4xl leading-tight text-cream-50 sm:text-5xl">
            The first families write the first page
          </h2>
          <ul className="mx-auto mt-10 max-w-2xl space-y-3.5 text-left">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-cream-100/95">
                <BadgeCheck className="mt-0.5 shrink-0 text-gold-400" size={19} />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
          <div className="mt-11">
            <GoldButton onClick={onEnter}>
              Enter the House <ArrowRight size={15} />
            </GoldButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InsidePreview(p: {
  member: boolean;
  onInventory: () => void;
  onRoi: () => void;
  onTogether: () => void;
  onEnter: () => void;
}) {
  const cards = [
    {
      img: ROOM_IMGS.inventory,
      alt: "Dark glass towers rising at dusk",
      title: "Private Inventory",
      body: "Residences and land we hold as authorised channel partners — with costing, satellite views and 3D walkarounds.",
      fn: p.onInventory,
    },
    {
      img: ROOM_IMGS.roi,
      alt: "Residences with deep green balconies",
      title: "ROI Lab",
      body: "What it truly costs to own: EMI, cash flow, liquidity, break-even — and which bank treats you best.",
      fn: p.onRoi,
    },
    {
      img: ROOM_IMGS.together,
      alt: "Families together at sunset",
      title: "Buy Together",
      body: "Families who arrive together negotiate together. Group strength, developer discounts, shared in the open.",
      fn: p.onTogether,
    },
  ];
  return (
    <section className="w-full bg-cream-50 px-4 py-20 text-forest-950 sm:px-6 lg:py-28">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-gold-600">
            Inside the House
          </p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl">
            {p.member ? "The rooms are open to you" : "Beyond this door, three rooms"}
          </h2>
          {!p.member && (
            <p className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-2 text-forest-900/75">
              <Lock size={15} className="text-gold-600" /> Members only — entry
              takes a phone number and a minute.
            </p>
          )}
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <button
                onClick={c.fn}
                className="group h-full w-full overflow-hidden border border-gold-500/40 bg-cream-100 text-left shadow-[0_18px_50px_-24px_rgba(11,46,37,0.45)] transition hover:-translate-y-1"
              >
                <span className="relative block overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.alt} loading="lazy" className="house-img h-44 w-full object-cover transition duration-700 group-hover:scale-[1.05]" />
                  <span className="house-veil absolute inset-0" />
                </span>
                <span className="block p-8">
                <h3 className="font-display text-2xl">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-forest-900/80">{c.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-600">
                  {p.member ? "Open" : "Enter to open"} <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing(p: { onCoffee: () => void; onEnter: () => void }) {
  return (
    <section className="w-full bg-gradient-to-b from-forest-900 to-forest-950 px-4 py-24 text-center sm:px-6">
      <Reveal>
        <div className="flex justify-center">
          <Monogram size={72} />
        </div>
        <h2 className="font-display mx-auto mt-8 max-w-2xl text-4xl leading-tight text-cream-50 sm:text-5xl">
          You walk in as a buyer.
          <span className="block italic text-gold-300">You walk out as family.</span>
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <GoldButton onClick={p.onCoffee} className="w-full sm:w-auto">
            <Coffee size={15} /> Come for Coffee
          </GoldButton>
          <GoldButton variant="outline" onClick={p.onEnter} className="w-full sm:w-auto">
            Enter the House
          </GoldButton>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Inventory ---------------- */
const FILTERS = ["All", "Vrindavan", "Noida", "Land & Plots", "Luxury Residences"] as const;

function InventoryView(p: {
  saved: string[];
  onToggleSaved: (id: string) => void;
  onOpen: (id: string) => void;
  onEnquire: (name: string) => void;
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const items = useMemo(() => {
    let list = INVENTORY.filter((i) => {
      if (filter === "All") return true;
      return i.theme.includes(filter);
    });
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((i) =>
        `${i.name} ${i.location} ${i.config} ${i.developer}`.toLowerCase().includes(q)
      );
    }
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "growth") list = [...list].sort((a, b) => b.baseCagr - a.baseCagr);
    return list;
  }, [filter, query, sort]);

  return (
    <main className="w-full bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 px-4 pb-24 pt-32 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Eyebrow>Inside the House</Eyebrow>
        <h1 className="font-display mt-3 text-4xl text-cream-50 sm:text-5xl">Private Inventory</h1>
        <p className="mt-3 max-w-2xl text-cream-100/80">
          Held quietly, shown personally. Prices are indicative and confirmed
          with the developer before any commitment.
        </p>

        <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                  filter === f
                    ? "border-gold-400 bg-gold-500/20 text-gold-200"
                    : "border-gold-500/30 text-cream-100/80 hover:border-gold-400"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <label className="flex flex-1 items-center gap-2 border border-gold-500/30 bg-forest-900 px-3 py-2 lg:w-56">
              <Search size={16} className="shrink-0 text-gold-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search homes, land…"
                className="w-full bg-transparent text-sm text-cream-50 outline-none placeholder:text-cream-200/50"
              />
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gold-500/30 bg-forest-900 px-3 py-2 text-sm text-cream-50 outline-none"
              aria-label="Sort inventory"
            >
              <option value="featured">Featured</option>
              <option value="low">Price · low first</option>
              <option value="high">Price · high first</option>
              <option value="growth">Growth outlook</option>
            </select>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-16 border border-gold-500/25 bg-forest-900/60 p-10 text-center">
            <p className="font-display text-2xl text-cream-50">Nothing here yet — and we will not pretend otherwise.</p>
            <p className="mx-auto mt-3 max-w-lg text-cream-100/80">
"Try another search, or tell us what your family seeks."
            </p>
            <div className="mt-7">
              <GoldButton onClick={() => p.onEnquire(`${filter} enquiry`)}>
                <Coffee size={15} /> Come for Coffee
              </GoldButton>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {items.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden border border-gold-500/25 bg-forest-900/70 transition hover:border-gold-400/60"
              >
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} loading="lazy" style={{objectPosition:item.name.includes("Trump")?"left center":"center"}} className="house-img h-64 w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <div className="house-veil absolute inset-0" />
                  <span className="absolute left-4 top-4 bg-forest-950/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-gold-300">
                    {item.theme}
                  </span>
                  <button
                    onClick={() => p.onToggleSaved(item.id)}
                    aria-label={p.saved.includes(item.id) ? "Remove from saved" : "Save"}
                    className="absolute right-4 top-4 rounded-full bg-forest-950/80 p-2.5 text-gold-300 transition hover:scale-110"
                  >
                    <Bookmark size={17} fill={p.saved.includes(item.id) ? "#e6c98a" : "none"} />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300">{item.imageCaption}</p>
                    <p className="font-display mt-1 text-xl italic text-cream-50">{item.tagline}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-display text-[28px] leading-tight text-cream-50">{item.name}</h2>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-cream-200/75">
                    <MapPin size={14} className="text-gold-400" /> {item.location}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[item.config, item.sizeLabel, item.possession].map((pill) => (
                      <span key={pill} className="border border-gold-500/35 bg-forest-950/60 px-3 py-1.5 text-[11px] tracking-wide text-cream-100/90">{pill}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-gold-500/20 pt-5">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-cream-200/60">Indicative</p>
                      <p className="font-display text-2xl text-gold-300">{item.priceLabel}</p>
                    </div>
                    <div className="flex gap-2.5">
                      <GoldButton variant="outline" onClick={() => p.onEnquire(item.name)} className="!px-4 !py-2.5">
                        Enquire
                      </GoldButton>
                      <GoldButton onClick={() => p.onOpen(item.id)} className="!px-4 !py-2.5">
                        Open
                      </GoldButton>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

/* ---------------- Detail ---------------- */
function DetailView(p: {
  item: Inventory;
  saved: boolean;
  onToggleSaved: () => void;
  onBack: () => void;
  onRoi: () => void;
  onTogether: () => void;
  onEnquire: (name: string) => void;
}) {
  const [tab, setTab] = useState<"costing" | "growth" | "satellite" | "model">("costing");
  const item = p.item;
  const years = [0, 2, 4, 6, 8, 10];
  const scenarios = [
    { name: "Conservative", color: "#9fd8c0", cagr: Math.max(item.baseCagr - 4, 2) },
    { name: "Base case", color: "#e6c98a", cagr: item.baseCagr },
    { name: "Optimistic", color: "#f3dfae", cagr: item.baseCagr + 4 },
  ].map((s) => ({
    ...s,
    values: years.map((y) => item.price * Math.pow(1 + s.cagr / 100, y)),
  }));
  const stamp = Math.round(item.price * 0.07);
  const reg = Math.round(item.price * 0.01);

  return (
    <main className="w-full bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <button onClick={p.onBack} className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300 hover:text-gold-200">
          ← Private Inventory
        </button>
        <div className="relative mt-6 overflow-hidden border border-gold-500/25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.name} style={{objectPosition:item.name.includes("Trump")?"left center":"center"}} className="house-img h-[320px] w-full object-cover sm:h-[440px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9">
            <p className="text-[11px] uppercase tracking-[0.4em] text-gold-300">
              {item.theme} · {item.location}
            </p>
            <h1 className="font-display mt-2 text-4xl leading-tight text-cream-50 sm:text-6xl">{item.name}</h1>
            <p className="font-display mt-2 max-w-2xl text-xl italic text-cream-100/90">{item.tagline}</p>
          </div>
          <button
            onClick={p.onToggleSaved}
            aria-label="Save this home"
            className="absolute right-5 top-5 rounded-full bg-forest-950/80 p-3 text-gold-300"
          >
            <Bookmark size={19} fill={p.saved ? "#e6c98a" : "none"} />
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Configuration", `${item.config} · ${item.sizeLabel}`],
            ["Indicative price", item.priceLabel],
            ["Developer", item.developer],
            ["Possession", item.possession],
            ["Payment plan", item.paymentPlan],
            ["RERA", item.rera],
            ["Growth outlook", `~${item.baseCagr}% p.a. base case, indicative`],
            ["Amenities", item.amenities.join(" · ")],
          ].map(([k, v]) => (
            <div key={k} className="border border-gold-500/20 bg-forest-900/70 p-5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-400">{k}</p>
              <p className="mt-2 leading-relaxed text-cream-50">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-cream-200/70">{item.note}</p>

        <div className="mt-10 flex flex-wrap gap-2">
          {(
            [
              ["costing", "Costing"],
              ["growth", "Future Appreciation"],
              ["satellite", "Satellite View"],
              ["model", "3D Model"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition ${
                tab === key
                  ? "border-gold-400 bg-gold-500/20 text-gold-200"
                  : "border-gold-500/30 text-cream-100/80 hover:border-gold-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-5 border border-gold-500/25 bg-forest-900/70">
          {tab === "costing" && (
            <div className="p-6 sm:p-8">
              <h2 className="font-display text-3xl text-cream-50">What it takes to own</h2>
              <dl className="mt-6 space-y-3.5">
                {[
                  ["Indicative price", inr(item.price)],
                  ["Stamp duty (est. 7%)", inr(stamp)],
                  ["Registration (est. 1%)", inr(reg)],
                  ["All-in, before club/PLC/GST", inr(item.price + stamp + reg)],
                ].map(([k, v], i, arr) => (
                  <div
                    key={k}
                    className={`flex items-baseline justify-between gap-4 ${
                      i === arr.length - 1 ? "border-t border-gold-500/30 pt-4" : ""
                    }`}
                  >
                    <dt className="text-cream-100/85">{k}</dt>
                    <dd className={`font-display text-2xl ${i === arr.length - 1 ? "text-gold-300" : "text-cream-50"}`}>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-cream-200/70">
                Payment plan: {item.paymentPlan}. Final costing sheet is shared
                by the developer&apos;s team at your gallery coffee — in writing.
              </p>
            </div>
          )}
          {tab === "growth" && (
            <div className="p-6 sm:p-8">
              <h2 className="font-display text-3xl text-cream-50">Future appreciation, honestly drawn</h2>
              <p className="mt-2 max-w-2xl text-cream-100/80">
                Three scenarios over ten years. Indicative modelling, not a
                promise — land rewards patience, and we will show you the
                assumptions over coffee.
              </p>
              <div className="mt-6">
                <LineChart
                  labels={years.map((y) => (y === 0 ? "Today" : `+${y}y`))}
                  series={scenarios.map((s) => ({
                    name: `${s.name} · ${s.cagr}% p.a. → ${inr(s.values[s.values.length - 1])}`,
                    color: s.color,
                    values: s.values,
                  }))}
                />
              </div>
            </div>
          )}
          {tab === "satellite" && (
            <SatelliteMap lat={item.lat} lng={item.lng} label={item.name} />
          )}
          {tab === "model" && <ThreeModel kind={item.kind} />}
        </div>

        <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
          <GoldButton onClick={() => p.onEnquire(item.name)} className="w-full sm:w-auto">
            <Coffee size={15} /> Come for Coffee
          </GoldButton>
          <GoldButton variant="outline" onClick={p.onRoi} className="w-full sm:w-auto">
            <Calculator size={15} /> ROI Lab for this home
          </GoldButton>
          <GoldButton variant="outline" onClick={p.onTogether} className="w-full sm:w-auto">
            <Users size={15} /> Buy Together
          </GoldButton>
        </div>
      </div>
    </main>
  );
}

/* ---------------- ROI Lab ---------------- */
function Slider(p: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-cream-200/75">{p.label}</span>
        <span className="font-display text-xl text-gold-300">
          {p.value}
          {p.unit}
        </span>
      </span>
      <input
        type="range"
        min={p.min}
        max={p.max}
        step={p.step}
        value={p.value}
        onChange={(e) => p.onChange(Number(e.target.value))}
        className="mt-2 w-full"
      />
    </label>
  );
}

function RoiLab({ initialId }: { initialId?: string }) {
  const [itemId, setItemId] = useState(initialId ?? INVENTORY[0].id);
  const item = INVENTORY.find((i) => i.id === itemId) ?? INVENTORY[0];
  const [customCr, setCustomCr] = useState(0);
  const price = customCr > 0 ? customCr * 1e7 : item.price;
  const [downPct, setDownPct] = useState(30);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(8.6);
  const [cagr, setCagr] = useState(item.baseCagr);
  const [yieldPct, setYieldPct] = useState(item.rentalYield);
  const [hold, setHold] = useState(7);

  const down = (price * downPct) / 100;
  const loan = price - down;
  const monthlyEmi = emi(loan, rate, years);
  const rent = (price * yieldPct) / 100 / 12;
  const cashflow = rent - monthlyEmi;
  const upfront = down + price * 0.08;
  const exitValue = price * Math.pow(1 + cagr / 100, hold);
  const monthsPaid = Math.min(hold * 12, years * 12);
  const r = rate / 1200;
  const balance =
    r === 0
      ? Math.max(loan - monthlyEmi * monthsPaid, 0)
      : Math.max(
          loan * Math.pow(1 + r, monthsPaid) -
            (monthlyEmi * (Math.pow(1 + r, monthsPaid) - 1)) / r,
          0
        );
  const equity = exitValue - balance;
  const invested = upfront + monthlyEmi * monthsPaid - rent * monthsPaid;
  const breakEvenCagr =
    hold > 0
      ? (Math.pow(Math.max(invested + balance, 1) / price, 1 / hold) - 1) * 100
      : 0;
  const liquidity = Math.max(
    5,
    Math.min(
      98,
      Math.round(
        55 +
          (downPct - 20) * 0.7 -
          Math.max(0, -cashflow / 20000) +
          (item.kind === "plot" ? -8 : 10)
      )
    )
  );
  const chartYears = Array.from({ length: hold + 1 }, (_, i) => i);
  const bankRows = BANKS.map((b) => ({ ...b, emi: emi(loan, b.rate, years) }));
  const bestBank = bankRows.reduce((a, b) => (b.emi < a.emi ? b : a), bankRows[0]);

  return (
    <main className="w-full bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 px-4 pb-24 pt-32 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Eyebrow>Inside the House</Eyebrow>
        <h1 className="font-display mt-3 text-4xl text-cream-50 sm:text-5xl">ROI Lab</h1>
        <p className="mt-3 max-w-2xl text-cream-100/80">
          How a family truly owns a home: costing, cash flow, liquidity and the
          financing that treats you best. Indicative modelling — final numbers
          in writing, always.
        </p>

        <div className="mt-9 grid gap-7 lg:grid-cols-[380px_1fr]">
          <div className="space-y-6 border border-gold-500/25 bg-forest-900/70 p-6 sm:p-7">
            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-cream-200/75">Home</span>
              <select
                value={itemId}
                onChange={(e) => {
                  setItemId(e.target.value);
                  const next = INVENTORY.find((i) => i.id === e.target.value);
                  if (next) {
                    setCagr(next.baseCagr);
                    setYieldPct(next.rentalYield);
                  }
                }}
                className="mt-2 w-full border border-gold-500/30 bg-forest-950 px-3 py-3 text-cream-50 outline-none"
              >
                {INVENTORY.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name} · {i.priceLabel}
                  </option>
                ))}
              </select>
            </label>
            <Slider label="Custom price (0 = list)" value={customCr} min={0} max={30} step={0.25} unit=" Cr" onChange={setCustomCr} />
            <Slider label="Down payment" value={downPct} min={10} max={80} step={5} unit="%" onChange={setDownPct} />
            <Slider label="Loan tenure" value={years} min={5} max={30} step={1} unit=" yrs" onChange={setYears} />
            <Slider label="Interest rate" value={rate} min={7.5} max={11} step={0.05} unit="%" onChange={setRate} />
            <Slider label="Appreciation" value={cagr} min={2} max={20} step={0.5} unit="% p.a." onChange={setCagr} />
            <Slider label="Rental yield" value={yieldPct} min={0} max={6} step={0.1} unit="%" onChange={setYieldPct} />
            <Slider label="Holding period" value={hold} min={1} max={15} step={1} unit=" yrs" onChange={setHold} />
          </div>

          <div className="space-y-7">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["Total costing", inr(price * 1.08), "Price + est. 8% stamp & registration"],
                ["Cash needed upfront", inr(upfront), `${downPct}% down + charges`],
                ["Monthly EMI", inr(monthlyEmi), `${inr(loan)} over ${years} years at ${rate}%`],
                ["Monthly cash flow", inr(cashflow), `Rent ${inr(rent)} − EMI`],
                ["Liquidity score", `${liquidity} / 100`, liquidity >= 65 ? "Comfortable to hold" : liquidity >= 45 ? "Hold with discipline" : "Stretch — talk to us first"],
                ["Break-even appreciation", `${breakEvenCagr.toFixed(1)}% p.a.`, `To recover all cash in ${hold} years`],
                [`Value in ${hold} years`, inr(exitValue), `At ${cagr}% p.a. appreciation`],
                ["Loan balance then", inr(balance), "What the bank still holds"],
                ["Your equity at exit", inr(equity), "Value minus balance"],
              ].map(([k, v, sub]) => (
                <div key={k} className="border border-gold-500/20 bg-forest-900/70 p-5">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold-400">{k}</p>
                  <p className="font-display mt-2 text-[26px] leading-none text-cream-50">{v}</p>
                  <p className="mt-2 text-[13px] text-cream-200/70">{sub}</p>
                </div>
              ))}
            </div>

            <div className="border border-gold-500/25 bg-forest-900/70 p-6 sm:p-7">
              <h2 className="font-display text-2xl text-cream-50">The journey of your equity</h2>
              <div className="mt-5">
                <LineChart
                  labels={chartYears.map((y) => (y === 0 ? "Today" : `+${y}y`))}
                  series={[
                    {
                      name: "Home value",
                      color: "#e6c98a",
                      values: chartYears.map((y) => price * Math.pow(1 + cagr / 100, y)),
                    },
                    {
                      name: "Loan balance",
                      color: "#9fd8c0",
                      values: chartYears.map((y) => {
                        const m = Math.min(y * 12, years * 12);
                        return r === 0
                          ? Math.max(loan - monthlyEmi * m, 0)
                          : Math.max(
                              loan * Math.pow(1 + r, m) -
                                (monthlyEmi * (Math.pow(1 + r, m) - 1)) / r,
                              0
                            );
                      }),
                    },
                  ]}
                />
              </div>
            </div>

            <div className="border border-gold-500/25 bg-forest-900/70 p-6 sm:p-7">
              <h2 className="font-display text-2xl text-cream-50">Financing, compared honestly</h2>
              <p className="mt-1.5 text-sm text-cream-200/70">
                Indicative rates for {inr(loan)} over {years} years. Verify with
                the bank; we will sit beside you when you do.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-gold-500/25 text-[11px] uppercase tracking-[0.2em] text-gold-400">
                      <th className="py-3 pr-4 font-medium">Bank</th>
                      <th className="py-3 pr-4 font-medium">Rate</th>
                      <th className="py-3 pr-4 font-medium">EMI</th>
                      <th className="py-3 font-medium">Known for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bankRows.map((b) => (
                      <tr
                        key={b.name}
                        className={`border-b border-gold-500/10 ${
                          b.name === bestBank.name ? "bg-gold-500/10 text-gold-200" : "text-cream-100/90"
                        }`}
                      >
                        <td className="py-3.5 pr-4 font-medium">
                          {b.name}
                          {b.name === bestBank.name && (
                            <span className="ml-2 bg-gold-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-950">
                              Best for you
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pr-4">{b.rate.toFixed(2)}%</td>
                        <td className="py-3.5 pr-4">{inr(b.emi)}</td>
                        <td className="py-3.5">{b.tag}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ---------------- Buy Together ---------------- */
const GROUP_SEED: Record<string, number> = {
  "trump-tower": 3,
  "prateek-canary": 4,
  "rwa-144-plot": 2,
  "rwa-145-plot": 5,
};
const TIERS = [
  { size: 3, off: 2 },
  { size: 5, off: 4 },
  { size: 10, off: 6 },
];

function BuyTogether(p: { groups: string[]; onToggle: (id: string) => void }) {
  return (
    <main className="w-full bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 px-4 pb-24 pt-32 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Eyebrow>Inside the House</Eyebrow>
        <h1 className="font-display mt-3 text-4xl text-cream-50 sm:text-5xl">Buy Together</h1>
        <p className="mt-3 max-w-2xl text-cream-100/80">
          One family negotiates. Ten families command. Join a group and we take
          collective strength to the developer — discounts indicative, negotiated
          by the House, shared in the open.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {TIERS.map((t) => (
            <span key={t.size} className="border border-gold-500/35 bg-forest-900/70 px-4 py-2.5 text-sm text-cream-100">
              {t.size} buyers → <strong className="text-gold-300">{t.off}% indicative discount</strong>
            </span>
          ))}
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {INVENTORY.map((item) => {
            const joined = p.groups.includes(item.id);
            const members = (GROUP_SEED[item.id] ?? 0) + (joined ? 1 : 0);
            const tier = [...TIERS].reverse().find((t) => members >= t.size);
            const next = TIERS.find((t) => members < t.size);
            const saving = tier ? (item.price * tier.off) / 100 : 0;
            return (
              <article key={item.id} className="overflow-hidden border border-gold-500/25 bg-forest-900/70">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} loading="lazy" style={{objectPosition:item.name.includes("Trump")?"left center":"center"}} className="house-img h-44 w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 to-transparent" />
                  <h2 className="font-display absolute bottom-4 left-5 right-5 text-[26px] text-cream-50">{item.name}</h2>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-cream-100/90">
                      <Users size={17} className="text-gold-400" /> {members} families in
                    </p>
                    <p className="text-sm text-gold-300">
                      {tier ? `${tier.off}% tier unlocked` : next ? `${next.size - members} more for ${next.off}%` : ""}
                    </p>
                  </div>
                  <div className="mt-4 h-2 w-full bg-forest-950">
                    <div
                      className="h-full bg-gradient-to-r from-gold-600 to-gold-300 transition-all duration-700"
                      style={{ width: `${Math.min((members / 10) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-cream-100/80">
                    {tier
                      ? `Indicative saving at this tier: ${inr(saving)} on ${item.priceLabel}.`
                      : `Reach ${next?.size} families to unlock ${next?.off}% — about ${inr((item.price * (next?.off ?? 0)) / 100)} on ${item.priceLabel}.`}
                  </p>
                  <div className="mt-6">
                    <GoldButton
                      variant={joined ? "outline" : "solid"}
                      onClick={() => p.onToggle(item.id)}
                      className="w-full sm:w-auto"
                    >
                      {joined ? "Leave this group" : "Join this group"}
                    </GoldButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-sm text-cream-200/65">
          Group counts include founding families already in conversation.
          Discounts are negotiated case-by-case and confirmed by the developer
          in writing before booking.
        </p>
      </div>
    </main>
  );
}

/* ---------------- Profile ---------------- */
function Profile(p: {
  house: ReturnType<typeof useHouse>;
  onOpen: (id: string) => void;
  onLogout: () => void;
}) {
  const { member, saved, enquiries, groups } = p.house;
  if (!member) return null;
  return (
    <main className="w-full bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950 px-4 pb-24 pt-32 sm:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="border border-gold-500/30 bg-forest-900/70 p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-6">
            <span className="font-display flex h-20 w-20 items-center justify-center rounded-full border border-gold-500/80 text-3xl text-gold-300">
              {member.name.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] uppercase tracking-[0.36em] text-gold-400">
                Founding Member · No. {String(member.foundingNo).padStart(4, "0")}
              </p>
              <h1 className="font-display mt-1.5 text-4xl text-cream-50">{member.name}</h1>
              <p className="mt-1 text-cream-200/75">
                +91 {member.phone} · {member.city} · with the House since{" "}
                {new Date(member.joinedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <GoldButton variant="outline" onClick={p.onLogout}>
              <LogOut size={15} /> Step out
            </GoldButton>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-cream-50">Saved homes</h2>
          {saved.length === 0 ? (
            <p className="mt-3 text-cream-100/75">Nothing saved yet. The inventory is waiting.</p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {INVENTORY.filter((i) => saved.includes(i.id)).map((i) => (
                <button
                  key={i.id}
                  onClick={() => p.onOpen(i.id)}
                  className="border border-gold-500/25 bg-forest-900/70 p-5 text-left transition hover:border-gold-400/60"
                >
                  <p className="font-display text-2xl text-cream-50">{i.name}</p>
                  <p className="mt-1 text-sm text-cream-200/75">{i.location} · {i.priceLabel}</p>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-cream-50">Your groups</h2>
          {groups.length === 0 ? (
            <p className="mt-3 text-cream-100/75">No Buy Together group yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {INVENTORY.filter((i) => groups.includes(i.id)).map((i) => (
                <li key={i.id} className="flex items-center gap-3 border border-gold-500/20 bg-forest-900/70 px-5 py-4 text-cream-100">
                  <Users size={17} className="text-gold-400" /> {i.name} group
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-cream-50">Your enquiries</h2>
          {enquiries.length === 0 ? (
            <p className="mt-3 text-cream-100/75">No enquiries yet. Coffee is always on.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {enquiries.map((e) => (
                <li key={e.id} className="border border-gold-500/20 bg-forest-900/70 px-5 py-4">
                  <p className="text-cream-50">{e.interest}</p>
                  <p className="mt-1 text-sm text-cream-200/70">
                    {new Date(e.at).toLocaleString("en-IN")} · {e.budget} · {e.time}
                  </p>
                  {e.message && <p className="mt-1.5 text-sm text-cream-100/85">{e.message}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

/* ---------------- Enter the House ---------------- */
function ModalShell(p: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-forest-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="max-h-[94svh] w-full max-w-lg overflow-y-auto border border-gold-500/35 bg-forest-900 p-7 shadow-2xl sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Monogram size={44} />
            <h2 className="font-display text-[28px] leading-tight text-cream-50">{p.title}</h2>
          </div>
          <button onClick={p.onClose} aria-label="Close" className="p-1.5 text-cream-200/80 hover:text-gold-300">
            <X size={22} />
          </button>
        </div>
        {p.children}
      </div>
    </div>
  );
}

const inputCls =
  "w-full border border-gold-500/30 bg-forest-950 px-4 py-3.5 text-cream-50 outline-none placeholder:text-cream-200/45 focus:border-gold-400";
const labelCls = "mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-cream-200/75";

function EnterModal(p: {
  onClose: () => void;
  onDone: (m: { phone: string; name: string; city: string; foundingNo: number; joinedAt: string }) => void;
}) {
  const [step, setStep] = useState<"phone" | "otp" | "profile">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const requestOtp = async () => {
    const clean = phone.replace(/\D/g, "").slice(-10);
    if (clean.length !== 10) {
      setError("Please enter a 10-digit mobile number.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await sendOtp(clean);
      setPhone(clean);
      setDemoCode(res.demoCode ?? "");
      setStep("otp");
    } catch {
      setError("Could not send the code. Please try again, or come for coffee instead.");
    } finally {
      setBusy(false);
    }
  };
  const checkOtp = async () => {
    setBusy(true);
    setError("");
    const ok = await verifyOtp(phone, code);
    setBusy(false);
    if (ok) setStep("profile");
    else setError("That code does not match. Check and try again.");
  };
  const finish = () => {
    if (name.trim().length < 2) {
      setError("Please tell us your name — the House greets people properly.");
      return;
    }
    let foundingNo = 1;
    try {
      const prev = Number(localStorage.getItem("holr_founding_counter") ?? "0");
      foundingNo = prev + 1;
      localStorage.setItem("holr_founding_counter", String(foundingNo));
    } catch {}
    p.onDone({
      phone,
      name: name.trim(),
      city: city.trim() || "India",
      foundingNo,
      joinedAt: new Date().toISOString(),
    });
  };

  return (
    <ModalShell title="Enter the House" onClose={p.onClose}>
      <p className="mt-4 leading-relaxed text-cream-100/85">
        A phone number, a code, and the door opens — private inventory, ROI Lab
        and Buy Together, as a founding member.
      </p>
      {step === "phone" && (
        <div className="mt-7 space-y-5">
          <div>
            <label className={labelCls} htmlFor="phone">Mobile number</label>
            <div className="flex">
              <span className="flex items-center border border-r-0 border-gold-500/30 bg-forest-950 px-3.5 text-cream-200/80">+91</span>
              <input
                id="phone"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && requestOtp()}
                placeholder="98XXX XXXXX"
                className={inputCls}
              />
            </div>
          </div>
          {error && <p className="text-sm text-red-300">{error}</p>}
          <GoldButton onClick={requestOtp} className="w-full">
            {busy ? "Sending…" : "Send OTP"}
          </GoldButton>
          <p className="flex items-start gap-2 text-[13px] leading-relaxed text-cream-200/65">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold-400" />
            Your number stays with the House. No spam, no selling of data — a
            house that carries its ancestors&apos; names does not break trust.
          </p>
        </div>
      )}
      {step === "otp" && (
        <div className="mt-7 space-y-5">
          <p className="text-cream-100/85">
            Code sent to <strong className="text-gold-300">+91 {phone}</strong>.
          </p>
          {OTP_DEMO && demoCode && (
            <p className="border border-dashed border-gold-500/50 bg-forest-950 px-4 py-3 text-sm text-cream-100">
              Demo mode — SMS provider not yet connected. Your code is{" "}
              <strong className="tracking-[0.3em] text-gold-300">{demoCode}</strong>.
              It becomes a real SMS once the provider is wired in.
            </p>
          )}
          <div>
            <label className={labelCls} htmlFor="otp">One-time code</label>
            <input
              id="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              onKeyDown={(e) => e.key === "Enter" && checkOtp()}
              placeholder="6-digit code"
              className={`${inputCls} text-center text-xl tracking-[0.45em]`}
            />
          </div>
          {error && <p className="text-sm text-red-300">{error}</p>}
          <GoldButton onClick={checkOtp} className="w-full">
            {busy ? "Checking…" : "Verify & Enter"}
          </GoldButton>
          <button onClick={() => setStep("phone")} className="w-full text-center text-sm text-cream-200/70 hover:text-gold-300">
            Use a different number
          </button>
        </div>
      )}
      {step === "profile" && (
        <div className="mt-7 space-y-5">
          <p className="text-cream-100/85">Verified. Now, how shall the House greet you?</p>
          <div>
            <label className={labelCls} htmlFor="name">Your name</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={inputCls} />
          </div>
          <div>
            <label className={labelCls} htmlFor="city">Your city</label>
            <input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Noida" className={inputCls} />
          </div>
          {error && <p className="text-sm text-red-300">{error}</p>}
          <GoldButton onClick={finish} className="w-full">
            Become a Founding Member
          </GoldButton>
        </div>
      )}
    </ModalShell>
  );
}

/* ---------------- Enquiry ---------------- */
function EnquiryModal(p: {
  interest: string;
  member: { name: string; phone: string } | null;
  onClose: () => void;
  onSubmit: (e: Enquiry) => void;
}) {
  const [name, setName] = useState(p.member?.name ?? "");
  const [phone, setPhone] = useState(p.member?.phone ?? "");
  const [interest, setInterest] = useState(p.interest);
  const [budget, setBudget] = useState("₹3–5 Cr");
  const [time, setTime] = useState("Weekend morning");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (name.trim().length < 2) return setError("Please tell us your name.");
    if (phone.replace(/\D/g, "").slice(-10).length !== 10)
      return setError("Please enter a 10-digit mobile number.");
    p.onSubmit({
      id: `${Date.now()}`,
      name: name.trim(),
      phone: phone.replace(/\D/g, "").slice(-10),
      interest,
      budget,
      time,
      message: message.trim(),
      at: new Date().toISOString(),
    });
  };
  const mailto = `mailto:info@theholr.in?subject=${encodeURIComponent(
    `Come for Coffee — ${interest}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: +91 ${phone}\nInterest: ${interest}\nBudget: ${budget}\nPreferred time: ${time}\n${message}`
  )}`;

  return (
    <ModalShell title="Come for Coffee" onClose={p.onClose}>
      <p className="mt-4 leading-relaxed text-cream-100/85">
        No pitch, no pressure. Tell us where to reach you and we will call
        ourselves to fix a coffee.
      </p>
      <div className="mt-7 space-y-5">
        <div>
          <label className={labelCls} htmlFor="e-name">Your name</label>
          <input id="e-name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Full name" />
        </div>
        <div>
          <label className={labelCls} htmlFor="e-phone">Mobile number</label>
          <input id="e-phone" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} placeholder="10-digit number" />
        </div>
        <div>
          <label className={labelCls} htmlFor="e-interest">I am interested in</label>
          <select id="e-interest" value={interest} onChange={(e) => setInterest(e.target.value)} className={inputCls}>
            <option>Coffee with the House</option>
            {INVENTORY.map((i) => (
              <option key={i.id}>{i.name}</option>
            ))}
            <option>Land, generally</option>
            <option>Buy Together groups</option>
            <option>Something else</option>
          </select>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="e-budget">Budget range</label>
            <select id="e-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={inputCls}>
              {["Under ₹3 Cr", "₹3–5 Cr", "₹5–10 Cr", "₹10–20 Cr", "₹20 Cr+", "Still deciding"].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="e-time">Preferred time</label>
            <select id="e-time" value={time} onChange={(e) => setTime(e.target.value)} className={inputCls}>
              {["Weekday morning", "Weekday evening", "Weekend morning", "Weekend evening", "Call me first"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="e-msg">Anything we should know</label>
          <textarea id="e-msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} className={inputCls} placeholder="Optional — family size, timeline, questions…" />
        </div>
        {error && <p className="text-sm text-red-300">{error}</p>}
        <GoldButton onClick={submit} className="w-full">
          <Coffee size={15} /> Come for Coffee
        </GoldButton>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-sm">
          <a href={mailto} className="inline-flex items-center gap-1.5 text-cream-100/85 hover:text-gold-300">
            <Mail size={15} /> info@theholr.in
          </a>
          <a href="tel:+917303676258" className="inline-flex items-center gap-1.5 text-cream-100/85 hover:text-gold-300">
            <Phone size={15} /> +91 73036 76258
          </a>
          <a
            href="https://wa.me/917303676258?text=Namaste%2C%20I%20would%20like%20to%20come%20for%20coffee%20with%20The%20House%20of%20Luxmi%20%26%20Raadha."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-cream-100/85 hover:text-gold-300"
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
        </div>
      </div>
    </ModalShell>
  );
}

/* ---------------- Footer ---------------- */
function Footer(p: { onCoffee: () => void; onEnter: () => void }) {
  return (
    <footer className="w-full border-t border-gold-500/20 bg-forest-950 px-4 pb-28 pt-16 sm:px-6 lg:pb-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Monogram size={46} />
              <div>
                <p className="font-display text-xl text-cream-50">The House of Luxmi &amp; Raadha</p>
                <p className="text-[9px] uppercase tracking-[0.42em] text-gold-400">Land · Love · Legacy</p>
              </div>
            </div>
            <p className="font-display mt-5 max-w-xs text-lg italic leading-relaxed text-cream-100/85">
              Named for Luxmi, who taught us prosperity. For Raadha, who taught
              us devotion.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { href: "https://www.instagram.com/theholr", label: "Instagram", Icon: Instagram },
                { href: "https://www.facebook.com/theholr.in/", label: "Facebook", Icon: Facebook },
                { href: "https://www.linkedin.com/company/145558386", label: "LinkedIn", Icon: Linkedin },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/30 text-cream-100/85 transition hover:border-gold-400 hover:text-gold-300"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-gold-400">Reach the House</p>
            <ul className="mt-5 space-y-3 text-cream-100/90">
              <li>
                <a href="mailto:info@theholr.in" className="inline-flex items-center gap-2 hover:text-gold-300">
                  <Mail size={16} /> info@theholr.in
                </a>
              </li>
              <li>
                <a href="tel:+917303676258" className="inline-flex items-center gap-2 hover:text-gold-300">
                  <Phone size={16} /> +91 73036 76258
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917303676258"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-gold-300"
                >
                  <MessageCircle size={16} /> WhatsApp the House
                </a>
              </li>
              <li className="text-cream-200/70">theholr.in</li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-gold-400">Begin</p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <GoldButton onClick={p.onCoffee}>
                <Coffee size={15} /> Come for Coffee
              </GoldButton>
              <GoldButton variant="outline" onClick={p.onEnter}>
                Enter the House
              </GoldButton>
            </div>
          </div>
        </div>
        <div className="mt-14 space-y-3 border-t border-gold-500/15 pt-8 text-[13px] leading-relaxed text-cream-200/60">
          <p>
            The House of Luxmi &amp; Raadha (HOLR), a venture of Luxmi Raadha
            &amp; Sons Infra Private Limited, acts as an authorised channel
            partner / advisor for the residences and land shown. Project names,
            RERA numbers and developer details are given for identification;
            verify current registration on the UP RERA portal before booking.
          </p>
          <p>
            Prices, payment plans, appreciation scenarios, rental yields, bank
            rates and group discounts on this site are indicative modelling
            only — not offers, guarantees or financial advice. Final costing,
            availability and terms are confirmed by the developer in writing.
            Images are representative / artistic impressions unless stated.
            Satellite coordinates are approximate.
          </p>
          <p>
            © {new Date().getFullYear()} The House of Luxmi &amp; Raadha. Pehle
            Shubh, phir Labh.
          </p>
        </div>
      </div>
    </footer>
  );
}
