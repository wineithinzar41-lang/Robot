
import { useEffect, useRef, useState, type MouseEvent } from 'react';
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
  ChevronRight, 
  Info,
  Phone,
  Mail,
  MapPin,
  Globe,
  SendHorizontal,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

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
  { label: "အခြားအကြောင်းများ", id: "information" },
  { label: "အမေးအဖြေများ", id: "faq" },
  { label: "ဆက်သွယ်ရန်", id: "contact" },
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
        if (keyboardEvent.key === " " && target?.closest("a, button, summary, input, textarea")) {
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
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* 1. Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 lg:px-12 py-3 flex items-center justify-between gap-2 shadow-sm">
        <div className="flex items-center space-x-2 min-w-0">
          <div className="w-8 h-8 shrink-0 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            🤖
          </div>
          <span className="font-bold text-sm sm:text-xl lg:text-lg xl:text-xl text-slate-800 min-w-0 truncate">
            Tourism Assistant Robot
          </span>
        </div>

        <nav className="hidden lg:flex items-center lg:space-x-4 xl:space-x-6 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => handleNavClick(event, item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={
                activeSection === item.id
                  ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1 whitespace-nowrap"
                  : "text-slate-600 hover:text-blue-600 whitespace-nowrap"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#register"
            onClick={(event) => handleNavClick(event, "register")}
            aria-current={activeSection === "register" ? "true" : undefined}
            className={`bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 sm:px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              activeSection === "register"
                ? "ring-2 ring-blue-300 ring-offset-2"
                : ""
            }`}
          >
            <Send className="w-4 h-4" />
            <span className="hidden xl:inline">QR ဖြင့် Register</span>
            <span className="sr-only xl:hidden">QR ဖြင့် Register</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            className="lg:hidden absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-lg px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleNavClick(event, item.id)}
                aria-current={activeSection === item.id ? "page" : undefined}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? "bg-blue-50 text-blue-600 font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#register"
              onClick={(event) => handleNavClick(event, "register")}
              className="mt-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 rounded-lg flex items-center justify-center space-x-2 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>QR ဖြင့် Register</span>
            </a>
          </nav>
        )}
      </header>

   

      {/* Hero section3 */}
      <div
   id="home"
   className="hero relative min-h-screen scroll-mt-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage:
      "url(/photo_2026-08-29_20-42-30.jpg)",
  }}
>  {/* Background Overlay */}
  <div className="absolute min-h-screen inset-0 bg-linear-to-r from-white/95 via-white/25 to-white/1"></div>

 
  {/* <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div> */}
  <section className="relative  px-4 lg:px-12 py-12 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-tight">
              Tourism Assistant Robot
            </h1>
            <p className="text-lg md:text-xl text-[#0F172A] leading-relaxed font-medium">
              သင်၏ ခရီးသွားမှုကို အကောင်းဆုံးနှင့် အဆင်ပြေစေရန် ဝန်ဆောင်မှုပေးနေပါသည်။
            </p>
            <p className="text-sm md:text-base text-[#0F172A] max-w-lg">
              QR Code စကန်ဖတ်ပြီး Register လုပ်ပြီး၊ မိမိခရီးစဉ်အတွက် ဝန်ဆောင်မှုများကို ရယူနိုင်ပါသည်။
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#register"
                onClick={(event) => handleNavClick(event, "register")}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl flex items-center space-x-2 shadow-lg shadow-blue-500/20 transition-all"
              >
                <Send className="w-5 h-5" />
                <span className='cursor-pointer'>QR ဖြင့် Register</span>
              </a>
              <a
                href="#information"
                onClick={(event) => handleNavClick(event, "information")}
                className="border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-medium px-6 py-3 rounded-xl flex items-center space-x-2 shadow-sm transition-all"
              >
                <Info className="w-5 h-5 text-slate-500" />
                <span className='cursor-pointer'>အသေးစိတ်ကြည့်ရှုရန်</span>
              </a>
            </div>

            <div className="pt-4">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Location</p>
              <p className="text-sm font-semibold text-amber-600">UNIVERSITY OF COMPUTER STUDIES (PYAY)</p>
            </div>
          </div>

          {/* Right Image Box */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md bg-slate-200/60 rounded-3xl p-4 overflow-hidden shadow-xl">
            <img 
                src="/photo_2026-08-29_19-26-10-removebg-preview.png" 
                alt="Tourism Assistant Robot" 
                className="w-full h-auto object-cover rounded-2xl"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-blue-600/90 backdrop-blur-md text-white p-4 rounded-xl shadow-lg">
                <p className="text-xs opacity-80">မင်္ဂလာပါ၊ ကျွန်ုပ်တို့၏</p>
                <p className="font-bold text-sm">Tourism Assistant Robot</p>
                <p className="text-xs mt-1 text-blue-100">မှ ကြိုဆိုပါတယ်။</p>
              </div>
            </div>
          </div>

        </div>
      </section>
       <div className="hero-overlay"></div>
</div>

      {/* 3. How it Works / Registration Step Section */}
      <section id="register" className="px-4 lg:px-12 py-12 max-w-7xl mx-auto scroll-mt-20">
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              QR Code စကန်ဖတ် <br />
              <span className="text-blue-600">အလွယ်တကူ Register ဝင်ပါ</span>
            </h2>

            {/* Steps Flow */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
              {[
                { icon: QrCode, label: "QR Code စကန်ဖတ်ပါ" },
                { icon: Send, label: "Bot နှင့် ဆက်သွယ်ပါ" },
                { icon: Calendar, label: "Register လုပ်ပါ" },
                { icon: Luggage, label: "ဝန်ဆောင်မှုများကို ရွေးချယ်ပါ" }
              ].map((step, idx) => (
                <div key={idx} className="flex items-center">
                  <div className="flex flex-col items-center text-center space-y-2 w-full">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                      <step.icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{step.label}</span>
                  </div>
                  {idx < 3 && <ChevronRight className="hidden md:block w-5 h-5 text-slate-300 ml-2" />}
                </div>
              ))}
            </div>
          </div>

          {/* Telegram QR Display Box */}
          <div className="bg-linear-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 flex flex-col items-center text-center shadow-lg">
            <div className="bg-white p-3 rounded-xl mb-3 shadow-inner">
              {/* <QrCode className="w-32 h-32 text-slate-800" /> */}
              <img className="w-32 h-42 text-slate-800" src="/photo_2026-08-29_19-26-16-removebg-preview (1).png" alt="img" />
            </div>
            <p className="font-bold text-lg">@PYAE_1_BOT</p>
            <p className="text-xs text-blue-100 mt-1">Telegram Bot မှတစ်ဆင့် တိုက်ရိုက်ချိတ်ဆက်နိုင်ပါသည်။</p>
          </div>

        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="px-4 lg:px-12 py-12 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">ဝန်ဆောင်မှုများ</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { title: "ခရီးသွား မိတ်ဆွေ", desc: "နေရာဒေသဆိုင်ရာ အချက်အလက်များကို သိရှိနိုင်ခြင်း", icon: Plane, bg: "bg-blue-600", active: true ,Image:"/photo_2026-08-29_21-10-59.jpg"},
            { title: "လေယာဉ်ဧည့်ကြို", desc: "လေယာဉ်ခရီးစဉ်အချက်အလက်များနှင့် လမ်းညွှန်မှုပေးခြင်း", icon: Car, bg: "bg-blue-600", active: true ,Image:"/photo_2026-08-29_20-11-46.jpg"},
            { title: "University of Computer Studies (Pyay)", desc: "ကျောင်းတွင်း လမ်းညွှန်မှုများနှင့် သတင်းအချက်အလက်များ", icon: Building2,  active: true,bg: "bg-blue-600", Image:"/photo_2026-08-29_19-39-20.jpg" },
            { title: "Tourist Guide", desc: "ခရီးစဉ်ဆိုင်ရာ လမ်းညွှန်မှုများပေးခြင်း", icon: Compass, bg: "bg-blue-600", active: true ,Image:"/photo_2026-08-29_20-37-22.jpg"},
            { title: "General Assistance", desc: "အထွေထွေအကူအညီများ ပေးအပ်ခြင်း", icon: User, bg: "bg-blue-600", active: true, Image:"https://th.bing.com/th/id/OIP.serBYchfF6NI0GX2BRsj3wHaE8?w=231&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
            ].map((service, i) => (
            <div 
              key={i} 
              className={`rounded-2xl p-4 bg-white border object-cover bg-cover ${
                service.active ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-lg' : 'border-slate-100 shadow-sm'
              } hover:shadow-md transition-all flex flex-col justify-between`}
            >
              <div>
                <div className="relative md:h-50 h-50 object-cover rounded-xl overflow-hidden mb-4 bg-slate-100">
                  <img src={service.Image} alt={service.title} className="w-full h-full object-cover" />
                  <div className={`absolute top-2 left-2 p-2 rounded-lg text-white ${service.bg}`}>
                    <service.icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="font-bold text-sm text-slate-800 mb-2">{service.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
  </section>

      {/* 5. Features Grid (Dark Blue Banner) */}
      <section id="information" className="bg-slate-900 text-white py-8 px-4 lg:px-12 my-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: "လုံခြုံစိတ်ချရမှု", desc: "အချက်အလက်များကို လုံခြုံစွာ ထိန်းသိမ်းပေးခြင်း" },
            { icon: Clock, title: "အချိန်ကုန်သက်သာသော", desc: "လျှင်မြန်စွာ ဝန်ဆောင်မှုပေးခြင်း" },
            { icon: Headphones, title: "24/7 အချိန်မရွေး", desc: "အမြဲတမ်း အကူအညီပေးခြင်း" },
            { icon: Star, title: "အရည်အသွေးမြင့်မား", desc: "အကောင်းဆုံး ဝန်ဆောင်မှု ပေးအပ်ခြင်း" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start space-x-3">
              <div className="p-2 bg-slate-800 rounded-lg text-blue-400 shrink-0">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{item.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Stats Section */}
      <section className="px-4 lg:px-12 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: Users, stat: "10,000+", label: "ကျေနပ်မှုရှိသော အသုံးပြုသူများ" },
            { icon: Briefcase, stat: "5,000+", label: "တောင်ပြုခဲ့သော ခရီးစဉ်များ" },
            { icon: Award, stat: "50+", label: "ဝန်ဆောင်မှုအမျိုးအစားများ" },
            { icon: Star, stat: "4.9/5", label: "အသုံးပြုသူ သုံးသပ်ချက်များ" },
          ].map((stat, idx) => (
            <div key={idx} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center">
              <stat.icon className="w-6 h-6 text-blue-600 mb-2" />
              <span className="text-2xl font-extrabold text-slate-800">{stat.stat}</span>
              <span className="text-xs text-slate-500 mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Bottom Call to Action Banner */}
      <section className="px-4 lg:px-12 py-8 max-w-7xl mx-auto">
        <div className="bg-linear-to-r from-blue-600 to-blue-700 rounded-3xl p-6 md:p-10 text-white flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden">
          <div className="space-y-2 z-10 text-center md:text-left mb-6 md:mb-0">
            <h3 className="text-2xl md:text-3xl font-bold">အခုပဲ Tourism Assistant Robot</h3>
           <p className="text-blue-100 text-sm">QR Code စကန်ဖတ်ပြီး ဝန်ဆောင်မှုများကို ရယူလိုက်ပါ။</p>
            <div className="pt-2">
              <a
                href="#register"
                onClick={(event) => handleNavClick(event, "register")}
                className="bg-white text-blue-600 font-semibold px-5 py-2.5 rounded-xl shadow hover:bg-blue-50 transition-all inline-flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>QR ဖြင့် Register</span>
              </a>
            </div>
          </div>
          <div className="relative z-10 w-32 h-32 bg-white/10 rounded-2xl p-2 flex items-center justify-center backdrop-blur-sm border border-white/20">
            {/* <QrCode className="w-24 h-24 text-white" /> */}
              <img className="w-42 h-42 text-slate-800" src="/photo_2026-08-29_19-26-16-removebg-preview (1).png" alt="img" />

          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section id="faq" className="px-4 lg:px-12 py-12 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">အမေးအဖြေများ</h2>
          <p className="text-sm text-slate-500 mt-2">
            Tourism Assistant Robot အသုံးပြုခြင်းနှင့် ပတ်သက်သော မေးခွန်းများ
          </p>
        </div>

        <div className="space-y-3 max-w-3xl mx-auto">
          {FAQS.map((faq, idx) => (
            <details
              key={idx}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm open:shadow-md transition-shadow"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-4">
                <span className="font-semibold text-sm text-slate-800">
                  {faq.question}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-4 text-xs leading-relaxed text-slate-500">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 9. Footer */}
      <footer id="contact" className="bg-slate-950 text-slate-400 py-12 px-4 lg:px-12 border-t border-slate-800 text-xs scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-white font-bold text-base">
              <span>🤖 Tourism Assistant Robot</span>
            </div>
            <p className="leading-relaxed">
              ခရီးသွားများအတွက် အဆင်ပြေဆုံး ဝန်ဆောင်မှုများကို ဖန်တီးပေးနေပါသည်။
            </p>
            <div className="flex space-x-3 pt-2">
              {/* <a href="#" className="p-2 bg-slate-900 rounded-full hover:text-white"><Facebook className="w-4 h-4" /></a> */}
              <span className="p-2 bg-slate-900 rounded-full hover:text-white"><Globe className="w-4 h-4" /></span>
              {/* <a href="#" className="p-2 bg-slate-900 rounded-full hover:text-white"><Youtube className="w-4 h-4" /></a> */}
              <span className="p-2 bg-slate-900 rounded-full hover:text-white"><SendHorizontal className="w-4 h-4" /></span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">ဝန်ဆောင်မှုများ</h4>
            <ul className="space-y-2">
              <li>
                <a href="#register" onClick={(event) => handleNavClick(event, "register")} className="hover:text-white">
                  အသုံးပြုပုံလမ်းညွှန်
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(event) => handleNavClick(event, "faq")} className="hover:text-white">
                  မကြာခဏမေးလေ့ရှိသော မေးခွန်းများ
                </a>
              </li>
              <li>
                <a href="#information" onClick={(event) => handleNavClick(event, "information")} className="hover:text-white">
                  သတင်းအချက်အလက်များ
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(event) => handleNavClick(event, "contact")} className="hover:text-white">
                  ဆက်သွယ်ရန်
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">ကျောင်းဆင်းဝန်းကျင်</h4>
            <p className="mb-2">University of Computer Studies (Pyay)</p>
            <p className="leading-relaxed text-slate-500">
              ကွန်ပျူတာတက္ကသိုလ်(ပြည်)၏ ဝန်ဆောင်မှုများနှင့် အချက်အလက်များ
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">ဆက်သွယ်ရန်</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-500" />
                <span>09 662 488 138</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <span>myintmyatthu11.2011@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-500" />
                <span>မြန်မာနိုင်ငံ, ပြည်မြို့</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-slate-500">
          <p>© 2024 Tourism Assistant Robot. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}