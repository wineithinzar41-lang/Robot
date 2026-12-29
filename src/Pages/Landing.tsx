import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  Plane,
  Car,
  Building2,
  Compass,
  User,
  ShieldCheck,
  Clock,
  Headphones,
  Star,
  Users,
  Briefcase,
  Award,
  QrCode,
  Send,
  Calendar,
  Luggage,
  Info,
  Phone,
  Mail,
  MapPin,
  Globe,
  SendHorizontal,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const SECTION_IDS = [
  "home",
  "register",
  "services",
  "information",
  "faq",
  "contact",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

const NAV_ITEMS: { label: string; id: SectionId }[] = [
  { label: "ပင်မစာမျက်နှာ", id: "home" },
  { label: "ဝန်ဆောင်မှုများ", id: "services" },
  { label: "အခြားအကြောင်းအရာများ", id: "information" },
  { label: "အမေးအဖြေများ", id: "faq" },
  { label: "ဆက်သွယ်ရန်", id: "contact" },
];

const SERVICES = [
  {
    title: "ခရီးသွား မိတ်ဆွေ",
    desc: "နေရာဒေသဆိုင်ရာ အချက်အလက်များကို သိရှိနိုင်ခြင်း",
    icon: Plane,
    image: "/photo_2026-08-29_21-10-59.jpg",
  },
  {
    title: "လေယာဉ်ဧည့်ကြို",
    desc: "လေယာဉ်ခရီးစဉ်အချက်အလက်များနှင့် လမ်းညွှန်မှုပေးခြင်း",
    icon: Car,
    image: "/photo_2026-08-29_20-11-46.jpg",
  },
  {
    title: "University of Computer Studies (Pyay)",
    desc: "ကျောင်းတွင်း လမ်းညွှန်မှုများနှင့် သတင်းအချက်အလက်များ",
    icon: Building2,
    image: "/photo_2026-08-29_19-39-20.jpg",
  },
  {
    title: "Tourist Guide",
    desc: "ခရီးစဉ်ဆိုင်ရာ လမ်းညွှန်မှုများပေးခြင်း",
    icon: Compass,
    image: "/photo_2026-08-29_20-37-22.jpg",
  },
  {
    title: "General Assistance",
    desc: "အထွေထွေအကူအညီများ ပေးအပ်ခြင်း",
    icon: User,
    image:
      "https://th.bing.com/th/id/OIP.serBYchfF6NI0GX2BRsj3wHaE8?w=231&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
];

const REGISTRATION_STEPS = [
  { icon: QrCode, label: "QR Code စကန်ဖတ်ပါ" },
  { icon: Send, label: "Bot နှင့် ဆက်သွယ်ပါ" },
  { icon: Calendar, label: "Register လုပ်ပါ" },
  { icon: Luggage, label: "ဝန်ဆောင်မှုများကို ရွေးချယ်ပါ" },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "လုံခြုံစိတ်ချရမှု",
    desc: "အချက်အလက်များကို လုံခြုံစွာ ထိန်းသိမ်းပေးခြင်း",
  },
  {
    icon: Clock,
    title: "အချိန်ကုန်သက်သာသော",
    desc: "လျှင်မြန်စွာ ဝန်ဆောင်မှုပေးခြင်း",
  },
  {
    icon: Headphones,
    title: "24/7 အချိန်မရွေး",
    desc: "အမြဲတမ်း အကူအညီပေးခြင်း",
  },
  {
    icon: Star,
    title: "အရည်အသွေးမြင့်မား",
    desc: "အကောင်းဆုံး ဝန်ဆောင်မှု ပေးအပ်ခြင်း",
  },
];

const STATS = [
  { icon: Users, stat: "10,000+", label: "ကျေနပ်မှုရှိသော အသုံးပြုသူများ" },
  { icon: Briefcase, stat: "5,000+", label: "တောင်ပြုခဲ့သော ခရီးစဉ်များ" },
  { icon: Award, stat: "50+", label: "ဝန်ဆောင်မှုအမျိုးအစားများ" },
  { icon: Star, stat: "4.9/5", label: "အသုံးပြုသူ သုံးသပ်ချက်များ" },
];

const FAQS = [
  {
    question: "Tourism Assistant Robot ကို ဘယ်လိုစတင်အသုံးပြုရမလဲ။",
    answer:
      "QR Code ကို စကန်ဖတ်ပြီး Telegram Bot (@PYAE_1_BOT) နှင့် ဆက်သွယ်ကာ Register လုပ်ပြီးနောက် မိမိခရီးစဉ်အတွက် ဝန်ဆောင်မှုများကို ရွေးချယ်နိုင်ပါသည်။",
  },
  {
    question: "မည်သည့်ဝန်ဆောင်မှုများကို ရယူနိုင်ပါသလဲ။",
    answer:
      "ခရီးသွား မိတ်ဆွေ၊ လေယာဉ်ဧည့်ကြို၊ University of Computer Studies (Pyay) လမ်းညွှန်မှု၊ Tourist Guide နှင့် General Assistance ဝန်ဆောင်မှုများကို ရယူနိုင်ပါသည်။",
  },
  {
    question: "ဝန်ဆောင်မှုများကို အချိန်မရွေး အသုံးပြုနိုင်ပါသလဲ။",
    answer: "ဟုတ်ကဲ့၊ 24/7 အချိန်မရွေး အကူအညီပေးနေပါသည်။",
  },
  {
    question: "ဆက်သွယ်ရန် နည်းလမ်းများ မည်သည့်အရာများရှိပါသလဲ။",
    answer:
      "ဖုန်း 09 662 488 138၊ အီးမေးလ် myintmyatthu11.2011@gmail.com သို့မဟုတ် မြန်မာနိုင်ငံ၊ ပြည်မြို့ရှိ University of Computer Studies (Pyay) မှတစ်ဆင့် ဆက်သွယ်နိုင်ပါသည်။",
  },
];

export default function Landing() {
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    const hash = window.location.hash.slice(1);
    return (SECTION_IDS as readonly string[]).includes(hash)
      ? (hash as SectionId)
      : "home";
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const clickedSectionRef = useRef<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;

      if (clickedSectionRef.current) return;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        setActiveSection("contact");
        return;
      }

      const offset = 96;
      let current: SectionId = "home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;

        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= window.scrollY + offset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.slice(1);
      if (!(SECTION_IDS as readonly string[]).includes(hash)) return;

      const id = hash as SectionId;
      setActiveSection(id);
      clickedSectionRef.current = id;

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const timer = window.setTimeout(scrollToHash, 0);
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  useEffect(() => {
    const scrollKeys = [
      "ArrowUp",
      "ArrowDown",
      "PageUp",
      "PageDown",
      "Home",
      "End",
      " ",
    ];

    const releaseClickLock = (event: Event) => {
      if (event.type === "pointerdown") {
        const target = event.target as Element | null;
        if (target?.closest("header")) return;
      }

      if (event.type === "keydown") {
        const keyboardEvent = event as KeyboardEvent;
        if (!scrollKeys.includes(keyboardEvent.key)) return;

        const target = keyboardEvent.target as Element | null;
        if (
          keyboardEvent.key === " " &&
          target?.closest("a, button, summary, input, textarea")
        ) {
          return;
        }
      }

      clickedSectionRef.current = null;
    };

    window.addEventListener("wheel", releaseClickLock, { passive: true });
    window.addEventListener("touchstart", releaseClickLock, { passive: true });
    window.addEventListener("pointerdown", releaseClickLock);
    window.addEventListener("keydown", releaseClickLock);

    return () => {
      window.removeEventListener("wheel", releaseClickLock);
      window.removeEventListener("touchstart", releaseClickLock);
      window.removeEventListener("pointerdown", releaseClickLock);
      window.removeEventListener("keydown", releaseClickLock);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: SectionId,
  ) => {
    setActiveSection(id);
    clickedSectionRef.current = id;
    setMobileMenuOpen(false);

    const target = document.getElementById(id);
    if (!target) return;

    if (window.location.hash === `#${id}`) {
      event.preventDefault();

      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-[#172033]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 shadow-[0_1px_20px_rgba(15,23,42,0.04)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/75">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-base shadow-lg shadow-blue-600/25">
              🤖
            </div>
            <span className="min-w-0 truncate text-sm font-bold tracking-tight text-slate-900 sm:text-base lg:text-[15px] xl:text-base">
              Tourism Assistant Robot
            </span>
          </div>

          <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => handleNavClick(event, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap py-2 text-[13px] font-medium transition-colors duration-200 xl:text-sm ${
                    isActive
                      ? "font-semibold text-blue-600"
                      : "text-slate-600 hover:text-blue-600"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-blue-600 transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#register"
              onClick={(event) => handleNavClick(event, "register")}
              aria-current={activeSection === "register" ? "true" : undefined}
              className={`flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-blue-700 sm:px-4 ${
                activeSection === "register"
                  ? "ring-2 ring-blue-300 ring-offset-2"
                  : ""
              }`}
            >
              <Send className="h-4 w-4" />
              <span className="hidden xl:inline">QR ဖြင့် Register</span>
              <span className="sr-only xl:hidden">QR ဖြင့် Register</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            className="menu-enter absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-slate-200 bg-white px-4 py-3 shadow-xl shadow-slate-900/10 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(event) => handleNavClick(event, item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 font-semibold text-blue-600"
                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#register"
                onClick={(event) => handleNavClick(event, "register")}
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Send className="h-4 w-4" />
                <span>QR ဖြင့် Register</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      <section
        id="home"
        className="relative isolate scroll-mt-20 overflow-hidden bg-[#101B35]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(/photo_2026-08-29_20-42-30.jpg)" }}
          aria-hidden="true"
        />
        <div className="hero-gradient absolute inset-0" aria-hidden="true" />
        <div
          className="bg-grid bg-grid-fade absolute inset-0 opacity-25"
          aria-hidden="true"
        />
        <div
          className="glow-float absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Smart Tourism
            </span>

            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Tourism Assistant <span className="text-sky-400">Robot</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg font-medium leading-[1.9] text-slate-200 md:text-xl">
              သင်၏ ခရီးသွားမှုကို အကောင်းဆုံးနှင့် အဆင်ပြေစေရန်
              ဝန်ဆောင်မှုပေးနေပါသည်။
            </p>
            <p className="mt-4 max-w-xl text-sm leading-[1.9] text-slate-400 md:text-base">
              QR Code စကန်ဖတ်ပြီး Register လုပ်ပြီး၊ မိမိခရီးစဉ်အတွက်
              ဝန်ဆောင်မှုများကို ရယူနိုင်ပါသည်။
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#register"
                onClick={(event) => handleNavClick(event, "register")}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500"
              >
                <Send className="h-4 w-4" />
                <span>QR ဖြင့် Register</span>
              </a>
              <a
                href="#information"
                onClick={(event) => handleNavClick(event, "information")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10"
              >
                <Info className="h-4 w-4 text-sky-300" />
                <span>အသေးစိတ်ကြည့်ရှုရန်</span>
              </a>
            </div>

            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/20 text-sky-300">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Location
                </p>
                <p className="text-xs font-semibold text-white sm:text-sm">
                  UNIVERSITY OF COMPUTER STUDIES (PYAY)
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex w-full items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-lg">
              <div
                className="glow-float absolute -inset-7 rounded-[3rem] bg-blue-500/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="robot-card-float relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-3 shadow-2xl shadow-blue-950/50 backdrop-blur-sm">
                <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#0B1224] p-4 sm:min-h-[400px]">
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(56,189,248,0.22),transparent_58%)]"
                    aria-hidden="true"
                  />
                  <div
                    className="bg-grid bg-grid-fade absolute inset-0 opacity-30"
                    aria-hidden="true"
                  />
                  <img
                    src="/photo_2026-08-29_19-26-10-removebg-preview.png"
                    alt="Tourism Assistant Robot"
                    className="relative z-10 max-h-[320px] w-auto max-w-full object-contain sm:max-h-[390px]"
                  />
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base">
                    🤖
                  </span>
                  <div>
                    <p className="text-[11px] text-slate-400">
                      မင်္ဂလာပါ၊ ကျွန်ုပ်တို့၏
                    </p>
                    <p className="text-sm font-bold text-white">
                      Tourism Assistant Robot
                    </p>
                    <p className="text-[11px] text-slate-400">
                      မှ ကြိုဆိုပါတယ်။
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="register"
        className="relative scroll-mt-20 overflow-hidden bg-white py-16 md:py-24"
      >
        <div
          className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-50 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              QR Registration
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl">
              QR Code စကန်ဖတ် <br />
              <span className="text-blue-600">
                အလွယ်တကူ Register ဝင်ပါ
              </span>
            </h2>

            <ol className="mt-8 space-y-5">
              {REGISTRATION_STEPS.map((step, idx) => (
                <li key={idx} className="relative flex items-center gap-4">
                  {idx < REGISTRATION_STEPS.length - 1 && (
                    <span
                      className="absolute left-6 top-12 h-[calc(100%-0.5rem)] w-px bg-gradient-to-b from-blue-200 to-blue-100"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-500">
                      Step {idx + 1}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">
                      {step.label}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div
              className="absolute -inset-5 rounded-[2.5rem] bg-blue-100/80 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-blue-500/20 bg-gradient-to-br from-[#1D4ED8] via-blue-600 to-blue-700 p-6 text-center text-white shadow-2xl shadow-blue-600/25 sm:p-8">
              <div
                className="bg-grid absolute inset-0 opacity-10"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-50 ring-1 ring-white/20">
                  <QrCode className="h-3.5 w-3.5" />
                  Scan to Register
                </span>

                <div className="mx-auto mt-6 w-fit rounded-3xl bg-white p-4 shadow-xl">
                  <img
                    src="/photo_2026-08-29_19-26-16-removebg-preview (1).png"
                    alt="Telegram Bot QR Code"
                    className="h-40 w-auto object-contain sm:h-48"
                  />
                </div>

                <p className="mt-5 text-xl font-bold tracking-tight">
                  @PYAE_1_BOT
                </p>
                <p className="mx-auto mt-2 max-w-xs text-xs leading-[1.8] text-blue-100 sm:text-sm">
                  Telegram Bot မှတစ်ဆင့် တိုက်ရိုက်ချိတ်ဆက်နိုင်ပါသည်။
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="relative scroll-mt-20 bg-slate-50 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our Services
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              ဝန်ဆောင်မှုများ
            </h2>
            <p className="mt-3 text-sm leading-[1.9] text-slate-500">
              ခရီးသွားများအတွက် အဆင်ပြေဆုံး ဝန်ဆောင်မှုများကို
              ဖန်တီးပေးနေပါသည်။
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {SERVICES.map((service, idx) => (
              <article
                key={idx}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                    <service.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-sm font-bold leading-snug text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.8] text-slate-500">
                    {service.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="information"
        className="relative scroll-mt-20 overflow-hidden bg-[#101B35] py-16 text-white md:py-24"
      >
        <div
          className="bg-grid bg-grid-fade absolute inset-0 opacity-30"
          aria-hidden="true"
        />
        <div
          className="glow-float absolute -right-20 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              Information
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              အခြားအကြောင်းအရာများ
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, idx) => (
              <div
                key={idx}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-white/[0.07]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-sky-400 ring-1 ring-sky-400/20 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.8] text-slate-400">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-label="Statistics">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Statistics
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="group rounded-3xl border border-slate-200/80 bg-slate-50/80 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-900/5"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
                  {stat.stat}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-600 to-blue-800 p-8 shadow-2xl shadow-blue-900/20 md:p-12">
            <div
              className="bg-grid absolute inset-0 opacity-10"
              aria-hidden="true"
            />
            <div
              className="glow-float absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                  အခုပဲ Tourism Assistant Robot
                </h2>
                <p className="mt-3 text-sm leading-[1.9] text-blue-100 md:text-base">
                  QR Code စကန်ဖတ်ပြီး ဝန်ဆောင်မှုများကို
                  ရယူလိုက်ပါ။
                </p>
                <div className="mt-6">
                  <a
                    href="#register"
                    onClick={(event) => handleNavClick(event, "register")}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    <Send className="h-4 w-4" />
                    <span>QR ဖြင့် Register</span>
                  </a>
                </div>
              </div>

              <div className="mx-auto rounded-3xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
                <div className="rounded-2xl bg-white p-3 shadow-xl">
                  <img
                    src="/photo_2026-08-29_19-26-16-removebg-preview (1).png"
                    alt="Telegram Bot QR Code"
                    className="h-36 w-auto object-contain sm:h-40"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-20 bg-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              အမေးအဖြေများ
            </h2>
            <p className="mt-3 text-sm leading-[1.9] text-slate-500">
              Tourism Assistant Robot အသုံးပြုခြင်းနှင့် ပတ်သက်သော
              မေးခွန်းများ
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-blue-200 bg-blue-50/40 shadow-lg shadow-blue-900/5"
                      : "border-slate-200 bg-white hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-button-${idx}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="text-sm font-semibold leading-[1.8] text-slate-900">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-button-${idx}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-xs leading-[1.9] text-slate-600 sm:px-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="relative scroll-mt-20 overflow-hidden bg-[#0B1224] text-slate-400"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/70 to-transparent" />
        <div
          className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-base shadow-lg shadow-blue-600/25">
                  🤖
                </span>
                <span className="text-sm font-bold tracking-tight">
                  Tourism Assistant Robot
                </span>
              </div>
              <p className="max-w-xs text-xs leading-[1.9] text-slate-400">
                ခရီးသွားများအတွက် အဆင်ပြေဆုံး ဝန်ဆောင်မှုများကို
                ဖန်တီးပေးနေပါသည်။
              </p>
              <div className="flex gap-2.5 pt-1">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-400 ring-1 ring-white/10"
                  aria-hidden="true"
                >
                  <Globe className="h-4 w-4" />
                </span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-400 ring-1 ring-white/10"
                  aria-hidden="true"
                >
                  <SendHorizontal className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">
                ဝန်ဆောင်မှုများ
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <a
                    href="#register"
                    onClick={(event) => handleNavClick(event, "register")}
                    className="inline-block transition-colors hover:text-white"
                  >
                    အသုံးပြုပုံလမ်းညွှန်
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    onClick={(event) => handleNavClick(event, "faq")}
                    className="inline-block transition-colors hover:text-white"
                  >
                    မကြာခဏမေးလေ့ရှိသော မေးခွန်းများ
                  </a>
                </li>
                <li>
                  <a
                    href="#information"
                    onClick={(event) =>
                      handleNavClick(event, "information")
                    }
                    className="inline-block transition-colors hover:text-white"
                  >
                    သတင်းအချက်အလက်များ
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(event) => handleNavClick(event, "contact")}
                    className="inline-block transition-colors hover:text-white"
                  >
                    ဆက်သွယ်ရန်
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">
                ကျောင်းဆင်းဝန်းကျင်
              </h4>
              <p className="mt-4 text-sm font-medium text-slate-200">
                University of Computer Studies (Pyay)
              </p>
              <p className="mt-2 text-xs leading-[1.9] text-slate-500">
                ကွန်ပျူတာတက္ကသိုလ်(ပြည်)၏ ဝန်ဆောင်မှုများနှင့်
                အချက်အလက်များ
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">
                ဆက်သွယ်ရန်
              </h4>
              <ul className="mt-4 space-y-3 text-xs">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <a
                    href="tel:09662488138"
                    className="pt-1.5 text-slate-300 transition-colors hover:text-white"
                  >
                    09 662 488 138
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href="mailto:myintmyatthu11.2011@gmail.com"
                    className="break-all pt-1.5 text-slate-300 transition-colors hover:text-white"
                  >
                    myintmyatthu11.2011@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="pt-1.5 text-slate-300">
                    မြန်မာနိုင်ငံ, ပြည်မြို့
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2024 Tourism Assistant Robot. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
