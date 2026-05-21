import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Sparkles,
  Calendar,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Volume2,
  VolumeX,
  Plus,
  X,
  Settings,
  Baby,
  Users,
  Image as ImageIcon,
  HeartHandshake
} from "lucide-react";

// ==========================================
// Heart & Cherry Petals Floating Canvas
// ==========================================
function HeartParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      wiggle: number;
      wiggleSpeed: number;
      type: "heart" | "petal";
    }> = [];

    const colors = ["#dba39a", "#eedad1", "#f0dbdb", "#f5e1da", "#ffffff"];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const createParticle = (isInit = false) => {
      return {
        x: Math.random() * canvas.width,
        y: isInit ? Math.random() * canvas.height : canvas.height + 20,
        size: Math.random() * 8 + 6,
        speedY: -(Math.random() * 0.7 + 0.3),
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.4 + 0.2,
        wiggle: Math.random() * 360,
        wiggleSpeed: Math.random() * 0.02 + 0.005,
        type: Math.random() > 0.45 ? ("heart" as const) : ("petal" as const),
      };
    };

    // Populate particles
    for (let i = 0; i < 35; i++) {
      particles.push(createParticle(true));
    }

    const drawPetal = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
      c.beginPath();
      c.ellipse(x, y, r, r / 1.7, Math.PI / 4, 0, 2 * Math.PI);
      c.fill();
    };

    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      c.moveTo(x, y + size / 4);
      c.quadraticCurveTo(x, y, x + size / 2, y);
      c.quadraticCurveTo(x + size, y, x + size, y + size / 3);
      c.quadraticCurveTo(x + size, y + size * (2 / 3), x, y + size);
      c.quadraticCurveTo(x - size, y + size * (2 / 3), x - size, y + size / 3);
      c.quadraticCurveTo(x - size, y, x - size / 2, y);
      c.quadraticCurveTo(x, y, x, y + size / 4);
      c.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.y += p.speedY;
        p.wiggle += p.wiggleSpeed;
        p.x += p.speedX + Math.sin(p.wiggle) * 0.35;

        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = p.opacity;

        if (p.type === "heart") {
          drawHeart(ctx, p.x, p.y, p.size * 0.82);
        } else {
          drawPetal(ctx, p.x, p.y, p.size);
        }

        // Recycle particles when floating out of the window top
        if (p.y < -30) {
          particles[i] = createParticle(false);
        }
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      id="love-particles-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20 pointer-events-none"
    />
  );
}

// ==========================================
// Default Premium Aesthetics Media URLs
// ==========================================
const DEFAULT_IMAGES = {
  heroBg: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200", // Soft pink sunset wedding scene
  meeting: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800", // Soft lit school building morning sun ray
  dating: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=800", // Sweet couple silhouette
  longdistance: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800", // Sunset shore connection
  reunion: "https://images.unsplash.com/photo-1464306311099-3181090308d6?auto=format&fit=crop&q=80&w=800", // Sweet ice cream walking trip
  marriage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800", // Cozy bride wedding dress couple
  daughter: "https://images.unsplash.com/photo-1519689680058-324335c77ebe?auto=format&fit=crop&q=80&w=800", // Tender holding child hand close-up
  slideRedHat: "https://images.unsplash.com/photo-1482531007909-192ac913980a?auto=format&fit=crop&q=80&w=800", // Cute cozy hats couple
  slideCoupleClothe: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800", // Fun retro film vibe polaroid
  slideHanfu: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800", // Cozy oriental/folk warm outfit aesthetics
  slideBabyHug: "https://images.unsplash.com/photo-1581579438747-1dc8d1e0ca96?auto=format&fit=crop&q=80&w=800"  // Tender parents cradling family moments
};

const DEFAULT_MUSIC_URL = "https://assets.mixkit.co/music/preview/mixkit-tender-affection-114.mp3";

const DEFAULT_STORY_LETTER = `亲爱的小兔子，我的小猴子：

从高四那个美丽的早晨开始，你就闯进了我的世界，把我的青春染成了最温柔的粉色。

感谢你陪我走过了压力如山的备考时光，感谢你用大学四年的异地守望教会我什么是恒久与思念，感谢你在生病时不离不弃的温暖照顾，更感谢你愿意把手交给我，成为我的妻子、我们乖巧宝贝的妈妈。

因为有你，我从一个青涩、有些固执、不善表达的少年，成长为一个愿意为你撑起风雨、守护整个家庭的男人。你教会我珍惜，教会我坚持，教会我如何在风暴中保持温柔。

今天，我想在这本专属于我们的时光册里，对你写下最诚挚的告白：
无论走过多少个四季，无论容颜如何随岁月改变，你永远都是我初见那天清晨里、最可爱也最美丽的小兔子。

我愿用余生所有的时间和温柔，继续紧紧牵着你的手，写完这个世界上最甜最温暖的爱情故事。
—— 从高四到白头，岁岁相守，永远团圆，永远爱你。

你的丈夫，小猴子 Wei
写于五月情人节纪念日`;

// ==========================================
// Config Structures and Storage Keys
// ==========================================
interface AppConfig {
  loveStartDateString: string; // "2013-09-01"
  weddingDateString: string;   // "2022-10-10"
  rabbitNickname: string;      // "小兔子"
  monkeyNickname: string;      // "小猴子"
  husbandName: string;         // "Wei"
  romanticTitle: string;       // "从高四到永远"
  letterContent: string;       // Rich text
  musicUrl: string;
  images: Record<string, string>;
}

const LOCAL_STORAGE_KEY = "romantic-love-anniversary-config";

const INITIAL_CONFIG: AppConfig = {
  loveStartDateString: "2013-09-01",
  weddingDateString: "2022-10-10",
  rabbitNickname: "小兔子",
  monkeyNickname: "小猴子",
  husbandName: "Wei",
  romanticTitle: "从高四到永远",
  letterContent: DEFAULT_STORY_LETTER,
  musicUrl: DEFAULT_MUSIC_URL,
  images: { ...DEFAULT_IMAGES }
};

export default function App() {
  // Config & customization states
  const [config, setConfig] = useState<AppConfig>(INITIAL_CONFIG);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  
  // App interactive states
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isLetterModalOpen, setIsLetterModalOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Audio elements
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Timers
  const [timeElapsedSinceMet, setTimeElapsedSinceMet] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [timeRemainingToWedding, setTimeRemainingToWedding] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    nextAnniversaryYear: new Date().getFullYear()
  });

  // Load configuration from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Clean merge with fallback keys to avoid version breaks
        setConfig({
          ...INITIAL_CONFIG,
          ...parsed,
          images: {
            ...INITIAL_CONFIG.images,
            ...(parsed.images || {})
          }
        });
      }
    } catch (e) {
      console.error("Failed to load local romantic configuration", e);
    }
  }, []);

  // Set up audio ref & state sync
  useEffect(() => {
    audioRef.current = new Audio(config.musicUrl);
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [config.musicUrl]);

  // Handle Play/Pause
  const togglePlayMusic = (forcePlay?: boolean) => {
    const playState = forcePlay !== undefined ? forcePlay : !isPlayingMusic;
    if (audioRef.current) {
      if (playState) {
        audioRef.current.play().catch((err) => {
          console.warn("Autoplay block or audio load error:", err);
        });
        setIsPlayingMusic(true);
      } else {
        audioRef.current.pause();
        setIsPlayingMusic(false);
      }
    }
  };

  // Start journey, trigger play and smooth scroll/remove splash
  const startRomanticChapter = () => {
    setIsIntroActive(false);
    // Play sound on user interaction securely bypassing browsers autoplay restrictions
    setTimeout(() => {
      togglePlayMusic(true);
    }, 150);
  };

  // Timers calculating ticking loop
  useEffect(() => {
    const calculateTicking = () => {
      const now = new Date();

      // Met / Love start Date count-up
      const metDate = new Date(config.loveStartDateString);
      const loveDiff = now.getTime() - metDate.getTime();
      if (loveDiff > 0) {
        const d = Math.floor(loveDiff / (1000 * 60 * 60 * 24));
        const h = Math.floor((loveDiff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((loveDiff / (1000 * 60)) % 60);
        const s = Math.floor((loveDiff / 1000) % 60);
        setTimeElapsedSinceMet({ days: d, hours: h, minutes: m, seconds: s });
      } else {
        setTimeElapsedSinceMet({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }

      // Next Wedding Anniversary countdown
      const wedDate = new Date(config.weddingDateString);
      let targetAnniversaryYear = now.getFullYear();
      let nextAnniv = new Date(targetAnniversaryYear, wedDate.getMonth(), wedDate.getDate());

      // If already passed in current year, target the next year's anniversary
      if (nextAnniv.getTime() < now.getTime()) {
        targetAnniversaryYear += 1;
        nextAnniv = new Date(targetAnniversaryYear, wedDate.getMonth(), wedDate.getDate());
      }

      const countdownDiff = nextAnniv.getTime() - now.getTime();
      if (countdownDiff > 0) {
        const d = Math.floor(countdownDiff / (1000 * 60 * 60 * 24));
        const h = Math.floor((countdownDiff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((countdownDiff / (1000 * 60)) % 60);
        const s = Math.floor((countdownDiff / 1000) % 60);
        setTimeRemainingToWedding({
          days: d,
          hours: h,
          minutes: m,
          seconds: s,
          nextAnniversaryYear: targetAnniversaryYear
        });
      } else {
        setTimeRemainingToWedding({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          nextAnniversaryYear: targetAnniversaryYear
        });
      }
    };

    calculateTicking();
    const intervalRef = setInterval(calculateTicking, 1000);
    return () => clearInterval(intervalRef);
  }, [config.loveStartDateString, config.weddingDateString]);

  // Gallery slider list configuration mapping
  const galleryItems = [
    {
      title: "戴红帽子的冬天 ❄️",
      url: config.images.slideRedHat,
      desc: "回忆起你戴着可爱红帽子的笑容，那是我们在冬天里最温暖的存在。小猴子陪着小兔子，度过每一个浪漫的寒冬。"
    },
    {
      title: "穿情侣装的日子 👚👕",
      url: config.images.slideCoupleClothe,
      desc: "配上专属情侣装，走在校园的大街小巷，连空气中都弥漫着香甜的味道。那时的我们纯粹、心动、充满憧憬。"
    },
    {
      title: "唯美民族风/汉服记忆 🏮",
      url: config.images.slideHanfu,
      desc: "执子之手，换上最浪漫的传统盛装。每一次对视，流逝的时光仿佛在这一瞬停伫成了永恒的一幅画卷。"
    },
    {
      title: "温柔小公主的加入 👶🏻",
      url: config.images.slideBabyHug,
      desc: "看你温柔得把红彤小女儿贴在心窝抚摸着，那是属于一个妈妈闪亮的母爱，也是属于我们‘一家人’最自豪的印章。"
    }
  ];

  const handleNextPhoto = () => {
    setGalleryIndex((prev) => (prev + 1) % galleryItems.length);
  };
  const handlePrevPhoto = () => {
    setGalleryIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  // Image Upload Handler converting file directly inside web browser space to private base64 strings
  const handleLocalImageUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64Url = event.target.result as string;
          const updated = {
            ...config,
            images: {
              ...config.images,
              [key]: base64Url
            }
          };
          setConfig(updated);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Reset config back to pristine template default
  const resetToTemplates = () => {
    if (window.confirm("确定要将所有照片和恋期配置恢复为暖心初始模版吗？")) {
      setConfig(INITIAL_CONFIG);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_CONFIG));
    }
  };

  // Save textual details
  const updateTextValue = (key: keyof AppConfig, val: string) => {
    const updated = { ...config, [key]: val };
    setConfig(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen paper-texture font-serif text-[#5b4b49] relative overflow-x-hidden selection:bg-romantic-accent selection:text-[#5b4b49] pb-20">
      {/* Delicate floating background canvas */}
      <HeartParticles />

      {/* ==========================================
          INTERACTIVE INTRO SCREEN (Autoplay workaround)
          ========================================== */}
      <AnimatePresence>
        {isIntroActive && (
          <motion.div
            id="splash-intro-modal"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-[#fdfaf6] text-center overflow-hidden font-serif"
          >
            {/* Blurry glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#dba39a]/10 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-60 h-60 rounded-full bg-[#eedad1]/20 blur-[80px] pointer-events-none" />

            <div className="max-w-md w-full flex flex-col items-center space-y-8 z-10">
              {/* Couple illustration header */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                className="relative flex items-center space-x-4 bg-white/70 backdrop-blur px-6 py-4 rounded-full border border-[#eedad1] shadow-sm animate-pulse-slow"
              >
                <div className="text-4xl">🐰</div>
                <div className="flex flex-col items-center">
                  <Heart className="w-6 h-6 text-romantic-primary animate-pulse py-0.5" />
                  <span className="text-[10px] font-sans tracking-widest text-[#dba39a] font-bold">SOULMATE</span>
                </div>
                <div className="text-4xl">🐒</div>
              </motion.div>

              <div className="space-y-4">
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-4xl font-serif font-light leading-[1.2] tracking-wide text-[#4a4a4a]"
                >
                  {config.rabbitNickname} <br />
                  <span className="text-romantic-primary font-normal italic">&amp;</span> <br />
                  我的<span className="text-romantic-primary">{config.monkeyNickname}</span>
                </motion.h1>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-[11px] font-sans tracking-[0.2em] text-[#a8928e] uppercase font-bold"
                >
                  SINCE {config.loveStartDateString.replace(/-/g, " . ")}
                </motion.p>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-[#a8928e] text-sm italic font-serif leading-relaxed"
                >
                  “从青涩的高四清晨开始，直到余生的漫天白首”
                </motion.div>
              </div>

              {/* Magical Enter button to trigger music context securely */}
              <motion.button
                id="enter-romantic-book-btn"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ delay: 0.8 }}
                onClick={startRomanticChapter}
                className="relative overflow-hidden group px-10 py-4.5 bg-[#5b4b49] text-white font-sans text-xs tracking-widest font-bold uppercase rounded-full shadow-lg shadow-[#eedad1] hover:bg-[#4a3b39] transition-all duration-300 flex items-center space-x-3 cursor-pointer"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
                <BookOpen className="w-4 h-4 text-white/80 group-hover:rotate-6 transition-transform" />
                <span>开启浪漫回忆录 🌸</span>
              </motion.button>
            </div>

            <span className="absolute bottom-8 text-[#a8928e]/60 text-[10px] tracking-[0.2em] font-sans font-bold uppercase pointer-events-none">
              LOVING YOU FOREVER AND BEYOND
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          VINTAGE SOUND & CONFIG NAV CONTROLLERS
          ========================================== */}
      <header className="sticky top-0 w-full bg-[#fdfaf6]/80 backdrop-blur-md border-b border-[#eedad1]/50 z-40 px-4 md:px-8 py-3.5 flex items-center justify-between">
        <a href="#hero-section" className="flex items-center space-x-2 hover:opacity-85 transition-opacity">
          <span className="font-serif font-light text-xl tracking-wider text-[#4a4a4a]">
            {config.romanticTitle}
          </span>
          <span className="text-[10px] px-2 py-0.5 bg-[#f5e1da]/50 text-[#dba39a] rounded-full border border-[#eedad1] font-sans font-bold tracking-widest">
            COUPLE
          </span>
        </a>

        {/* Floating action cluster */}
        <div className="flex items-center space-x-2.5">
          {/* Audio controller */}
          <button
            id="music-control-nav-btn"
            onClick={() => togglePlayMusic()}
            className="p-2 w-10 h-10 flex items-center justify-center rounded-full bg-white/90 border border-[#eedad1] text-[#dba39a] shadow-sm hover:bg-[#eedad1]/20 transition-all duration-300 relative group"
            title={isPlayingMusic ? "静音背景乐" : "播放背景乐"}
          >
            {isPlayingMusic ? (
              <>
                <Volume2 className="w-4 h-4 animate-bounce" />
                <span className="absolute -bottom-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-romantic-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-romantic-primary"></span>
                </span>
              </>
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          {/* Quick letter button */}
          <button
            id="open-letter-nav-btn"
            onClick={() => setIsLetterModalOpen(true)}
            className="px-4 py-2 bg-white text-[#5b4b49] hover:bg-[#fcf3f2] rounded-full border border-[#eedad1] text-xs font-sans font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all shadow-sm"
          >
            <Heart className="w-3.5 h-3.5 fill-[#dba39a] text-[#dba39a]" />
            <span>读情书</span>
          </button>

          {/* Dynamic Configuration trigger (Secret heart gear) */}
          <button
            id="settings-trigger-btn"
            onClick={() => setIsCustomizerOpen(true)}
            className="p-2 w-10 h-10 flex items-center justify-center rounded-full bg-[#5b4b49] text-white hover:bg-[#4a3b39] transition-all shadow-md group border border-[#5b4b49]"
            title="定制这本相册"
          >
            <Settings className="w-4.5 h-4.5 group-hover:rotate-45 transition-transform duration-300" />
          </button>
        </div>
      </header>

      {/* ==========================================
          HERO COVER COMPONENT (Wedding dress + Tickers)
          ========================================== */}
      <section
        id="hero-section"
        className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 py-16 text-center select-none"
      >
        {/* Soft elegant Wedding Picture with premium lightweight blur */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 opacity-20 filter blur-[2px]"
          style={{ backgroundImage: `url(${config.images.heroBg})` }}
        />
        
        {/* Light color wash gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdfaf6]/60 via-[#fdfaf6]/90 to-[#fdfaf6]/40" />

        <div className="max-w-4xl w-full flex flex-col items-center space-y-10 z-30 px-2">
          {/* Aesthetic frame badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm border border-[#eedad1] px-5 py-2 rounded-full text-[#a8928e] text-[10px] tracking-[0.2em] font-sans font-bold uppercase shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#dba39a] animate-spin-slow" />
            <span>我们的故事 • 时 光 守 护 者</span>
            <Sparkles className="w-3.5 h-3.5 text-[#dba39a] animate-spin-slow" />
          </motion.div>

          {/* Title with Chinese serif layout and Gold frame accent */}
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-lg md:text-xl font-serif text-[#a8928e] tracking-wider italic font-light"
            >
              我的{config.rabbitNickname}，你的{config.monkeyNickname}。
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl font-serif font-light text-[#4a4a4a] leading-tight"
            >
              小兔子，<br/>
              <span className="text-romantic-primary italic">我的小猴子。</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-[10px] font-sans text-[#a8928e] tracking-[0.2em] mt-2 uppercase font-bold"
            >
              Since {config.loveStartDateString} | 执手相随，朝夕白首
            </motion.p>
          </div>

          {/* Timers section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl mt-4">
            {/* Countdown-Up (Loved count) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="bg-white/90 backdrop-blur border border-[#eedad1] p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#f0dbdb]/40 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />
              <div className="flex flex-col items-center space-y-3 relative">
                <span className="p-2.5 bg-[#f0dbdb] text-[#dba39a] rounded-full">
                  <Heart className="w-5 h-5 fill-[#dba39a] text-[#dba39a]" />
                </span>
                <span className="text-[#a8928e] text-[10px] font-sans uppercase font-bold tracking-widest">我们在一起已经</span>
                <div className="flex items-baseline space-x-1.5 justify-center">
                  <span className="text-4xl md:text-5xl font-serif font-light text-[#dba39a]">
                    {timeElapsedSinceMet.days}
                  </span>
                  <span className="text-xs font-serif text-[#a8928e] italic">天</span>
                </div>
                <div className="grid grid-cols-3 gap-2 w-full max-w-[180px] text-center pt-2 border-t border-[#eedad1] text-xs">
                  <div>
                    <div className="font-serif text-md font-light text-[#5b4b49]">{timeElapsedSinceMet.hours}</div>
                    <div className="text-[10px] text-[#a8928e] font-sans font-bold uppercase tracking-wider">小时</div>
                  </div>
                  <div>
                    <div className="font-serif text-md font-light text-[#5b4b49]">{timeElapsedSinceMet.minutes}</div>
                    <div className="text-[10px] text-[#a8928e] font-sans font-bold uppercase tracking-wider">分</div>
                  </div>
                  <div>
                    <div className="font-serif text-md font-light text-romantic-primary font-bold">{timeElapsedSinceMet.seconds}</div>
                    <div className="text-[10px] text-[#a8928e] font-sans font-bold uppercase tracking-wider">秒</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Wedding Countdown-Down */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="bg-white/90 backdrop-blur border border-[#eedad1] p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-24 h-24 bg-[#fcf3f2] rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />
              <div className="flex flex-col items-center space-y-3 relative">
                <span className="p-2.5 bg-[#f5e1da] text-[#dba39a] rounded-full">
                  <Calendar className="w-5 h-5 text-[#dba39a]" />
                </span>
                <span className="text-[#a8928e] text-[10px] font-sans uppercase font-bold tracking-widest text-center truncate w-full">
                  距离下个纪念日 ({timeRemainingToWedding.nextAnniversaryYear}年)
                </span>
                <div className="flex items-baseline space-x-1.5 justify-center">
                  <span className="text-4xl md:text-5xl font-serif font-light text-[#dba39a]">
                    {timeRemainingToWedding.days}
                  </span>
                  <span className="text-xs font-serif text-[#a8928e] italic">天</span>
                </div>
                <div className="grid grid-cols-3 gap-2 w-full max-w-[180px] text-center pt-2 border-t border-[#eedad1] text-xs">
                  <div>
                    <div className="font-serif text-md font-light text-[#5b4b49]">{timeRemainingToWedding.hours}</div>
                    <div className="text-[10px] text-[#a8928e] font-sans font-bold uppercase tracking-wider">小时</div>
                  </div>
                  <div>
                    <div className="font-serif text-md font-light text-[#5b4b49]">{timeRemainingToWedding.minutes}</div>
                    <div className="text-[10px] text-[#a8928e] font-sans font-bold uppercase tracking-wider">分</div>
                  </div>
                  <div>
                    <div className="font-serif text-md font-light text-romantic-primary font-bold">{timeRemainingToWedding.seconds}</div>
                    <div className="text-[10px] text-[#a8928e] font-sans font-bold uppercase tracking-wider">秒</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick core scroll triggers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-4 items-center justify-center pt-4 z-30"
          >
            <a
              href="#timeline-section"
              className="px-6 py-3 bg-white text-[#5b4b49] hover:bg-white/90 rounded-full border border-[#eedad1] shadow-sm text-xs font-sans font-bold uppercase tracking-widest transition-all duration-300 flex items-center space-x-1.5 hover:shadow-md"
            >
              <span>时光时间轴</span>
              <ChevronRight className="w-4 h-4 text-[#dba39a]" />
            </a>
            <button
              id="hero-modal-trigger-btn"
              onClick={() => setIsLetterModalOpen(true)}
              className="px-8 py-3 bg-[#5b4b49] hover:bg-[#4a3b39] font-sans text-xs tracking-widest font-bold uppercase text-white rounded-full shadow-md transition-all duration-300 flex items-center space-x-2 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>打开告白情书</span>
            </button>
            <a
              href="#gallery-section"
              className="px-6 py-3 bg-white text-[#5b4b49] hover:bg-white/90 rounded-full border border-[#eedad1] shadow-sm text-xs font-sans font-bold uppercase tracking-widest transition-all duration-300 flex items-center space-x-1.5 hover:shadow-md"
            >
              <span>精美影集</span>
              <ChevronRight className="w-4 h-4 text-[#dba39a]" />
            </a>
          </motion.div>
        </div>

        {/* Delicate scrolling cue indicator */}
        <div className="absolute bottom-6 flex flex-col items-center text-[#a8928e] pointer-events-none animate-bounce mt-4">
          <span className="text-[10px] tracking-[0.2em] font-sans font-bold mb-1">SCROLL DOWN</span>
          <ChevronRight className="w-4 h-4 rotate-90 text-[#dba39a]" />
        </div>
      </section>

      {/* ==========================================
          VERTICAL ROMANTIC TIMELINE SECTION
          ========================================== */}
      <section id="timeline-section" className="py-24 max-w-5xl mx-auto px-4 relative">
        {/* Soft background light */}
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#eedad1]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="text-center space-y-3 mb-20">
          <span className="text-[10px] font-sans tracking-[0.2em] text-[#dba39a] font-bold uppercase">
            OUR MEMORY LANE
          </span>
          <h2 className="text-3xl md:text-3xl font-serif font-light text-[#4a4a4a] tracking-wider">
            时间长河里的足迹
          </h2>
          <div className="w-16 h-[1px] bg-[#eedad1] mx-auto mt-2" />
          <p className="text-stone-400 text-xs font-serif italic max-w-md mx-auto">
            从那一个美丽的晨曦相遇，我们一步步走过青春，结为连理，到如今幸福的一家三口。
          </p>
        </div>

        {/* The Vertical Pathway */}
        <div className="relative border-l border-[#eedad1] pl-4 md:pl-10 ml-2 md:ml-12 space-y-16">
          {/* Milestone 1: High School Morning */}
          <div id="timeline-node-1" className="relative group">
            {/* Pulsating timeline indicator icon */}
            <span className="absolute -left-[27px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white border border-[#eedad1] flex items-center justify-center text-xs shadow-sm z-20 group-hover:scale-110 transition-transform">
              <Sparkles className="w-3 h-3 text-[#dba39a]" />
            </span>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Content text */}
              <div className="md:col-span-7 bg-white/50 border border-[#eedad1] p-6 rounded-2xl shadow-sm hover:border-[#dba39a]/40 transition-all duration-350 relative">
                <span className="text-[11px] font-sans font-bold tracking-widest text-[#a8928e] uppercase">
                  2013年 秋 🍂
                </span>
                <h3 className="text-lg font-serif font-light text-[#4a4a4a] tracking-wide mt-1.5 mb-3 flex items-center gap-2">
                  <span>高四清晨 • 美丽的邂逅</span>
                  <span className="text-xs font-sans tracking-widest text-[#dba39a] font-bold ml-auto">#01</span>
                </h3>
                <p className="text-[#5b4b49] text-sm leading-relaxed mb-4">
                  在高四那个美丽的早晨，阳光穿过教学楼的窗户，洒在走廊上。Wei背着书包匆匆赶往教室，却在转角处遇见了她——一个扎着马尾、笑容像小兔子一样温柔的女孩。她正踮着脚把黑板报最后一张彩纸贴好，阳光落在她脸上，整个世界都安静又明亮。
                </p>
                <div className="text-[#a8928e] text-xs italic border-t border-[#eedad1]/50 pt-3">
                  那是我们命运线的第一次交叠，我记住了你清澈的眼眸。
                </div>
              </div>

              {/* Photo frame */}
              <div className="md:col-span-5 relative group overflow-hidden rounded-2xl border-4 border-white shadow-sm max-h-[220px]">
                <img
                  src={config.images.meeting}
                  alt="高四相遇"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5b4b49]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-serif italic">转角那一抹温暖的阳光</span>
                </div>
              </div>
            </div>
          </div>

          {/* Milestone 2: Senior Four Love Confirmation */}
          <div id="timeline-node-2" className="relative group">
            <span className="absolute -left-[27px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white border border-[#eedad1] flex items-center justify-center text-xs shadow-sm z-20 group-hover:scale-110 transition-transform">
              <Heart className="w-3 h-3 text-[#dba39a]" />
            </span>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Content text */}
              <div className="md:col-span-7 bg-white/50 border border-[#eedad1] p-6 rounded-2xl shadow-sm hover:border-[#dba39a]/40 transition-all duration-350 relative">
                <span className="text-[11px] font-sans font-bold tracking-widest text-[#a8928e] uppercase">
                  2014年 夏 🎓
                </span>
                <h3 className="text-lg font-serif font-light text-[#4a4a4a] tracking-wide mt-1.5 mb-3 flex items-center gap-2">
                  <span>高考完结 • 执手确恋爱起步</span>
                  <span className="text-xs font-sans tracking-widest text-[#dba39a] font-bold ml-auto">#02</span>
                </h3>
                <p className="text-[#5b4b49] text-sm leading-relaxed mb-4">
                  高四的备考生活无比艰辛，但也因为有你，空气里总是带着一丝甜蜜。晚自习后一起回家的林荫小道、抽屉里互相勉励的温馨纸条、还有偷偷分享的甜零食。我们在苦涩中互相取暖，在高考结束的那个夏天，勇敢大声地表达爱意，正式成为了彼此的依靠。
                </p>
                <div className="text-[#a8928e] text-xs italic border-t border-[#eedad1]/50 pt-3">
                  小猴子正式牵到了他的小兔子，幸福在那个夏天开出了花。
                </div>
              </div>

              {/* Photo frame */}
              <div className="md:col-span-5 relative group overflow-hidden rounded-2xl border-4 border-white shadow-sm max-h-[220px]">
                <img
                  src={config.images.dating}
                  alt="确定恋爱"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5b4b49]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-serif italic">许下我们的第一个夏天</span>
                </div>
              </div>
            </div>
          </div>

          {/* Milestone 3: Love across 1000 Kilometers */}
          <div id="timeline-node-3" className="relative group">
            <span className="absolute -left-[27px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white border border-[#eedad1] flex items-center justify-center text-xs shadow-sm z-20 group-hover:scale-110 transition-transform">
              <Sparkles className="w-3 h-3 text-[#dba39a]" />
            </span>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Content text */}
              <div className="md:col-span-7 bg-white/50 border border-[#eedad1] p-6 rounded-2xl shadow-sm hover:border-[#dba39a]/40 transition-all duration-350 relative">
                <span className="text-[11px] font-sans font-bold tracking-widest text-[#a8928e] uppercase">
                  2014年 ~ 2018年 🚂
                </span>
                <h3 className="text-lg font-serif font-light text-[#4a4a4a] tracking-wide mt-1.5 mb-3 flex items-center gap-2">
                  <span>四年异地 • 千里的笃定与思念</span>
                  <span className="text-xs font-sans tracking-widest text-[#dba39a] font-bold ml-auto">#03</span>
                </h3>
                <p className="text-[#5b4b49] text-sm leading-relaxed mb-4">
                  大学四年，我们分属异地，相隔着一千多公里。我们用沉甸甸的绿皮火车票、每晚聊到深夜烫手的电话，以及每日的早安、晚安维持着纯粹的爱意。异地恋很累、很难，有些时候隔着屏幕只能落泪，但正因这些波折，我们学会了毫无保留的信任和对彼此未来最坚实的笃定。
                </p>
                <div className="text-[#a8928e] text-xs italic border-t border-[#eedad1]/50 pt-3">
                  火车票攒了一大叠，每一张都记下了想拥抱你的长路。
                </div>
              </div>

              {/* Photo frame */}
              <div className="md:col-span-5 relative group overflow-hidden rounded-2xl border-4 border-white shadow-sm max-h-[220px]">
                <img
                  src={config.images.longdistance}
                  alt="远隔千里异地恋"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5b4b49]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-serif italic">虽然相离阻隔，两心永相随</span>
                </div>
              </div>
            </div>
          </div>

          {/* Milestone 4: Graduate Reunion */}
          <div id="timeline-node-4" className="relative group">
            <span className="absolute -left-[27px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white border border-[#eedad1] flex items-center justify-center text-xs shadow-sm z-20 group-hover:scale-110 transition-transform">
              <Sparkles className="w-3 h-3 text-[#dba39a]" />
            </span>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Content text */}
              <div className="md:col-span-7 bg-white/50 border border-[#eedad1] p-6 rounded-2xl shadow-sm hover:border-[#dba39a]/40 transition-all duration-350 relative">
                <span className="text-[11px] font-sans font-bold tracking-widest text-[#a8928e] uppercase">
                  2018年 ~ 2021年 🏫
                </span>
                <h3 className="text-lg font-serif font-light text-[#4a4a4a] tracking-wide mt-1.5 mb-3 flex items-center gap-2">
                  <span>同读研究生 • 团聚在有你的城市</span>
                  <span className="text-xs font-sans tracking-widest text-[#dba39a] font-bold ml-auto">#04</span>
                </h3>
                <p className="text-[#5b4b49] text-sm leading-relaxed mb-4">
                  拼尽全力考研，我们终于相聚在同一座美丽的城市。依旧专注科研的小猴子有了最温柔的港湾，小兔子总是陪在他身边。我们在小公园吃着同一支冰淇淋，你送给我定做有合照的大靠枕，还有那次我感染高烧全身无力时，你心疼地抱着我，没日没夜喂粥煮汤、温柔哼歌照顾我。
                </p>
                <div className="text-[#a8928e] text-xs italic border-t border-[#eedad1]/50 pt-3">
                  你就像一阵最甜的风，吹散了我治学路上所有的焦虑。
                </div>
              </div>

              {/* Photo frame */}
              <div className="md:col-span-5 relative group overflow-hidden rounded-2xl border-4 border-white shadow-sm max-h-[220px]">
                <img
                  src={config.images.reunion}
                  alt="同城读研"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5b4b49]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-serif italic">生病时抱在心口的暖茶</span>
                </div>
              </div>
            </div>
          </div>

          {/* Milestone 5: We Got Married */}
          <div id="timeline-node-5" className="relative group">
            <span className="absolute -left-[27px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white border border-[#eedad1] flex items-center justify-center text-xs shadow-sm z-20 group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-3.5 h-3.5 text-[#dba39a]" />
            </span>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Content text */}
              <div className="md:col-span-7 bg-white/50 border border-[#eedad1] p-6 rounded-2xl shadow-sm hover:border-[#dba39a]/40 transition-all duration-350 relative">
                <span className="text-[11px] font-sans font-bold tracking-widest text-[#a8928e] uppercase">
                  2022年 💒
                </span>
                <h3 className="text-lg font-serif font-light text-[#4a4a4a] tracking-wide mt-1.5 mb-3 flex items-center gap-2">
                  <span>结为良缘 • 携手迈入婚礼神圣的早晨</span>
                  <span className="text-xs font-sans tracking-widest text-[#dba39a] font-bold ml-auto">#05</span>
                </h3>
                <p className="text-[#5b4b49] text-sm leading-relaxed mb-4">
                  所有的异地路途与执守等待，在这一天得到了最美的兑现。我们的新娘穿着长长尾纱、美得像童话一样，她双手微微叉腰、露出最美的浅浅笑。红纸上写满了我们余生到白头一辈子的诺言，我终于在神圣的聚光灯下，郑重地把你娶回了家。
                </p>
                <div className="text-[#a8928e] text-xs italic border-t border-[#eedad1]/50 pt-3">
                  小兔子成为了我法定一辈子受宠爱的小娇妻。
                </div>
              </div>

              {/* Photo frame */}
              <div className="md:col-span-5 relative group overflow-hidden rounded-2xl border-4 border-white shadow-sm max-h-[220px]">
                <img
                  src={config.images.marriage}
                  alt="结婚照"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5b4b49]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-serif italic">双手叉腰歪着头的小娇妻</span>
                </div>
              </div>
            </div>
          </div>

          {/* Milestone 6: Little Daughter */}
          <div id="timeline-node-6" className="relative group">
            <span className="absolute -left-[27px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white border border-[#eedad1] flex items-center justify-center text-xs shadow-sm z-20 group-hover:scale-110 transition-transform">
              <Baby className="w-3.5 h-3.5 text-[#dba39a]" />
            </span>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Content text */}
              <div className="md:col-span-7 bg-white/50 border border-[#eedad1] p-6 rounded-2xl shadow-sm hover:border-[#dba39a]/40 transition-all duration-350 relative">
                <span className="text-[11px] font-sans font-bold tracking-widest text-[#a8928e] uppercase">
                  见证结晶 🧸
                </span>
                <h3 className="text-lg font-serif font-light text-[#4a4a4a] tracking-wide mt-1.5 mb-3 flex items-center gap-2">
                  <span>小公主诞生 • 升级圆满的一家人</span>
                  <span className="text-xs font-sans tracking-widest text-[#dba39a] font-bold ml-auto">#06</span>
                </h3>
                <p className="text-[#5b4b49] text-sm leading-relaxed mb-4">
                  现在，我们有了一个眼睛明亮长得极像你的漂亮小公主，我们的生命在这里有了神圣的延续。看着你抱着怀里的女儿，在灯光下摇晃、细细唱歌轻抚她的温柔样子，我感到此生最无憾的知足。
                </p>
                <div className="text-[#a8928e] text-xs italic border-t border-[#eedad1]/50 pt-3">
                  高中相遇的小兔子，现在成为了最伟大、也最让我宠爱依靠的好老婆。
                </div>
              </div>

              {/* Photo frame */}
              <div className="md:col-span-12 md:col-span-5 relative group overflow-hidden rounded-2xl border-4 border-white shadow-sm max-h-[220px]">
                <img
                  src={config.images.daughter}
                  alt="女儿诞生"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5b4b49]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-serif italic">宝贝，和妈妈一起团圆</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          INTERACTIVE FULLSCREEN PHOTO SLIDESHOW GALLERY
          ========================================== */}
      <section id="gallery-section" className="py-24 bg-[#fdfaf6] select-none relative">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center space-y-3 mb-16">
            <span className="text-[10px] font-sans tracking-[0.2em] text-[#dba39a] font-bold uppercase">
              DEAR PICTORIAL MEMORIES
            </span>
            <h2 className="text-3xl md:text-3xl font-serif font-light text-[#4a4a4a] tracking-wider">
              倾心生活影集
            </h2>
            <div className="w-16 h-[1px] bg-[#eedad1] mx-auto mt-2" />
            <p className="text-stone-400 text-xs font-serif italic max-w-sm mx-auto">
              装满我们一路走来的欢笑瞬间：红帽子、情侣衫、漂亮的民族服饰。
            </p>
          </div>

          {/* Majestic Interactive Polaroid Swiper */}
          <div id="gallery-slider" className="max-w-xl mx-auto bg-white p-4.5 pb-8 rounded-2xl border border-[#eedad1] shadow-sm relative">
            {/* Slide showcase area */}
            <div className="relative overflow-hidden aspect-[4/5] rounded-lg bg-stone-50">
              <AnimatePresence mode="wait">
                <motion.div
                  key={galleryIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <img
                    src={galleryItems[galleryIndex].url}
                    alt={galleryItems[galleryIndex].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 px-3.5 py-1.5 bg-white/90 border border-[#eedad1] text-[#dba39a] text-[10px] font-sans font-bold tracking-widest rounded-full shadow-sm">
                    {galleryIndex + 1} / {galleryItems.length}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Polaroid border labeling */}
            <div className="pt-6 px-2 space-y-2 text-center">
              <h3 className="text-lg font-serif font-light text-[#4a4a4a] tracking-wide">
                {galleryItems[galleryIndex].title}
              </h3>
              <p className="text-[#5b4b49] text-xs leading-relaxed font-serif italic min-h-[50px] max-w-sm mx-auto">
                {galleryItems[galleryIndex].desc}
              </p>
            </div>

            {/* Control triggers */}
            <button
              id="gallery-prev-pic-btn"
              onClick={handlePrevPhoto}
              aria-label="Previous memory"
              className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white text-[#5b4b49] hover:bg-neutral-50 border border-[#eedad1] shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer z-30"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              id="gallery-next-pic-btn"
              onClick={handleNextPhoto}
              aria-label="Next memory"
              className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white text-[#5b4b49] hover:bg-neutral-50 border border-[#eedad1] shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer z-30"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Quick interactive dots indicator */}
          <div className="flex items-center justify-center space-x-2.5 mt-8 select-none">
            {galleryItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setGalleryIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  galleryIndex === idx ? "bg-[#dba39a] w-6" : "bg-[#eedad1] hover:bg-[#dba39a]/60"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          VINTAGE LETTER BOX & CONFESSION REVEAL TRIGGER
          ========================================== */}
      <section className="py-24 text-center px-4 relative max-w-4xl mx-auto overflow-hidden">
        {/* Decorative blurry halo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#f5e1da]/40 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-slow" />

        <div className="space-y-6 relative z-10">
          <div className="text-5xl animate-bounce mb-2">✉️</div>
          <h2 className="text-3xl font-serif font-light text-[#4a4a4a] tracking-wide mt-2">
            写给你的话
          </h2>
          <p className="text-stone-500 text-sm italic font-serif max-w-md mx-auto leading-relaxed">
            “千言万语，思念成行。这是我亲手写给你的告白信。不求轰轰烈烈，只愿在余生的平凡中，将所有温柔都交给你。”
          </p>
          <div className="pt-4">
            <motion.button
              id="open-confession-btn"
              onClick={() => setIsLetterModalOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-[#5b4b49] text-white font-sans font-bold text-xs uppercase tracking-widest rounded-full shadow-md flex items-center space-x-3.5 mx-auto group cursor-pointer hover:bg-[#4a3b39] transition-all duration-300"
            >
              <Heart className="w-4 h-4 fill-white text-white" />
              <span>展开告白信件</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* ==========================================
          GLORIOUS FULL-SCREEN FLIP LETTER MODAL
          ========================================== */}
      <AnimatePresence>
        {isLetterModalOpen && (
          <motion.div
            id="love-letter-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto px-4 pt-10 pb-20 bg-[#5b4b49]/40 backdrop-blur-sm flex items-center justify-center p-4"
          >
            {/* Click backdrop to exit */}
            <div className="fixed inset-0 pointer-events-auto" onClick={() => setIsLetterModalOpen(false)} />

            {/* Letter container envelope block */}
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-2xl bg-[#fdfaf6] rounded-2xl border border-[#eedad1] shadow-2xl overflow-hidden z-20 flex flex-col max-h-[85vh]"
            >
              {/* Floral top accent */}
              <div className="h-1.5 bg-[#dba39a]" />

              {/* Close trigger button */}
              <button
                id="close-letter-modal-btn"
                onClick={() => setIsLetterModalOpen(false)}
                className="absolute top-6 right-6 p-2 bg-white hover:bg-[#eedad1]/20 rounded-full text-[#a8928e] hover:text-[#5b4b49] transition-all z-30 border border-[#eedad1]"
                aria-label="Close letter"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 md:p-12 overflow-y-auto font-serif space-y-6 flex-1 text-[#5b4b49] select-text pb-16 paper-texture">
                {/* Stamp design */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 border border-dashed border-[#dba39a] rounded p-1.5 flex items-center justify-center text-3xl font-mono text-center">
                    💍
                  </div>
                  <div className="text-right space-y-1 text-[10px] text-[#a8928e] tracking-widest font-sans uppercase font-bold">
                    <div>相守时间</div>
                    <div className="font-serif text-[#dba39a] italic lowercase font-light text-[11px] mt-0.5">{config.loveStartDateString}</div>
                    <div className="text-[9px] text-[#dba39a] mt-0.5">★ FOREVER LOVE ★</div>
                  </div>
                </div>

                <div className="space-y-6 font-serif">
                  {/* Confession body wrapper with custom calligraphy text render styling */}
                  <div className="whitespace-pre-wrap leading-relaxed text-[#5b4b49] text-md md:text-md font-serif text-justify font-normal pr-2">
                    {config.letterContent}
                  </div>
                </div>
              </div>

              {/* Wooden stamp back panel seal */}
              <div className="px-8 py-5 bg-white border-t border-[#eedad1]/50 flex flex-wrap gap-4 items-center justify-between text-[11px] text-[#a8928e] font-sans font-bold uppercase z-[25] tracking-widest">
                <span className="text-[10px] tracking-widest text-[#dba39a]">小猴子 &amp; 小兔子 • 终生契约封印</span>
                <span className="text-[#a8928e]">一家人在一起，就是全世界 🌸</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          INTUITIVE CUSTOMIZER SIDEBAR DRAWER (Hidden preset)
          ========================================== */}
      <AnimatePresence>
        {isCustomizerOpen && (
          <motion.div
            id="customizer-admin-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#5b4b49]/30 backdrop-blur-sm flex justify-end"
          >
            {/* Sidebar backdrop */}
            <div className="absolute inset-0 pointer-events-auto" onClick={() => setIsCustomizerOpen(false)} />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-[#fdfaf6] border-l border-[#eedad1] text-[#5b4b49] shadow-2xl h-full flex flex-col z-20"
            >
              {/* Header */}
              <div className="p-5 border-b border-[#eedad1]/50 flex items-center justify-between bg-[#5b4b49] text-white">
                <div className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-[#dba39a] animate-spin-slow" />
                  <span className="font-serif font-light text-md tracking-wider">
                    专属浪漫回忆定制器
                  </span>
                </div>
                <button
                  id="close-customizer-btn"
                  onClick={() => setIsCustomizerOpen(false)}
                  className="p-1 px-1.5 hover:bg-[#423533] rounded-full text-[#eedad1] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Options panel body */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6 select-none bg-[#fdfaf6]">
                <div className="p-3.5 bg-white border border-[#eedad1] rounded-xl text-xs text-[#a8928e] space-y-1">
                  <div className="font-bold flex items-center space-x-1 font-serif italic text-[#dba39a]">
                    <span>💡 温馨提示：</span>
                  </div>
                  <div className="leading-relaxed opacity-90 text-[11px]">
                    您可以在此处修改您们的称呼、相恋/结婚日期、信件，甚至<strong>直接上传您的个人生活/婚纱照首版文件</strong>！修改后页面会立即更新，相片并安全保存在您的本地浏览器中。
                  </div>
                </div>

                {/* Nicknames */}
                <div className="space-y-3">
                  <h4 className="text-xs font-sans tracking-widest text-[#dba39a] uppercase font-bold border-b border-[#eedad1] pb-1.5">
                    1. 昵称与标题设定
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] text-[#a8928e] tracking-wider font-sans uppercase font-bold block mb-1">
                        女友昵称
                      </label>
                      <input
                        type="text"
                        value={config.rabbitNickname}
                        onChange={(e) => updateTextValue("rabbitNickname", e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#eedad1] rounded-xl focus:border-[#dba39a] focus:outline-none transition-all placeholder:text-neutral-300 font-sans text-[#5b4b49]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-[#a8928e] tracking-wider font-sans uppercase font-bold block mb-1">
                        您的昵称（男）
                      </label>
                      <input
                        type="text"
                        value={config.monkeyNickname}
                        onChange={(e) => updateTextValue("monkeyNickname", e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#eedad1] rounded-xl focus:border-[#dba39a] focus:outline-none transition-all placeholder:text-neutral-300 font-sans text-[#5b4b49]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] text-[#a8928e] tracking-wider font-sans uppercase font-bold block mb-1">
                        丈夫真实签名 (Wei)
                      </label>
                      <input
                        type="text"
                        value={config.husbandName}
                        onChange={(e) => updateTextValue("husbandName", e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#eedad1] rounded-xl focus:border-[#dba39a] focus:outline-none transition-all placeholder:text-neutral-300 font-sans text-[#5b4b49]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-[#a8928e] tracking-wider font-sans uppercase font-bold block mb-1">
                        主页面经典大标题
                      </label>
                      <input
                        type="text"
                        value={config.romanticTitle}
                        onChange={(e) => updateTextValue("romanticTitle", e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#eedad1] rounded-xl focus:border-[#dba39a] focus:outline-none transition-all placeholder:text-neutral-300 font-sans text-[#5b4b49]"
                      />
                    </div>
                  </div>
                </div>

                {/* Memory dates calendar */}
                <div className="space-y-3">
                  <h4 className="text-xs font-sans tracking-widest text-[#dba39a] uppercase font-bold border-b border-[#eedad1] pb-1.5">
                    2. 纪念日期设置 (高四遇见 & 婚礼日)
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] text-[#a8928e] tracking-wider font-sans uppercase font-bold block mb-1">
                        相识恋爱起点
                      </label>
                      <input
                        type="date"
                        value={config.loveStartDateString}
                        onChange={(e) => updateTextValue("loveStartDateString", e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#eedad1] rounded-xl focus:border-[#dba39a] focus:outline-none transition-all placeholder:text-neutral-300 font-sans text-[#5b4b49]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-[#a8928e] tracking-wider font-sans uppercase font-bold block mb-1">
                        结婚纪念日
                      </label>
                      <input
                        type="date"
                        value={config.weddingDateString}
                        onChange={(e) => updateTextValue("weddingDateString", e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#eedad1] rounded-xl focus:border-[#dba39a] focus:outline-none transition-all placeholder:text-neutral-300 font-sans text-[#5b4b49]"
                      />
                    </div>
                  </div>
                </div>

                {/* Private Photos config */}
                <div className="space-y-4">
                  <h4 className="text-xs font-sans tracking-widest text-[#dba39a] uppercase font-bold border-b border-[#eedad1] pb-1.5">
                    3. 上传真实相片 (可替换模版图片)
                  </h4>

                  <div className="space-y-3">
                    {/* Hero background */}
                    <div className="flex items-center justify-between p-3 bg-white border border-[#eedad1] rounded-xl text-xs">
                      <div className="flex items-center space-x-2">
                        <ImageIcon className="w-4 h-4 text-[#dba39a]" />
                        <div>
                          <div className="font-semibold text-[#5b4b49]">1. 婚礼大合照 (首页背景)</div>
                          <div className="text-[10px] text-[#a8928e]">背景图轻微虚化显示</div>
                        </div>
                      </div>
                      <label className="px-3 py-1.5 bg-[#f5e1da]/40 hover:bg-[#eedad1]/50 text-[#dba39a] rounded-lg cursor-pointer font-sans text-[10px] tracking-wider uppercase font-bold transition-colors border border-[#eedad1]/40">
                        <span>点击上传</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleLocalImageUpload("heroBg", e)}
                        />
                      </label>
                    </div>

                    {/* Timeline photos uploads cluster */}
                    <div className="space-y-2 mt-2">
                      <div className="text-[10px] tracking-widest text-[#a8928e] font-sans uppercase font-bold block mb-1">
                        时间轴节点配图
                      </div>

                      {[
                        { key: "meeting", label: "高四相遇晨曦配图" },
                        { key: "dating", label: "高考恋爱确定配图" },
                        { key: "longdistance", label: "四年异地恋配图" },
                        { key: "reunion", label: "同城读研重逢配图" },
                        { key: "marriage", label: "步入婚姻结婚照片" },
                        { key: "daughter", label: "女儿诞生/三口合影" }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between p-3 bg-white border border-[#eedad1] rounded-xl text-xs">
                          <span className="text-[#5b4b49] font-medium text-xs">{item.label}</span>
                          <label className="px-3 py-1 bg-[#f5e1da]/20 hover:bg-[#f5e1da]/40 text-[#dba39a] rounded-lg cursor-pointer text-[10px] font-bold border border-[#eedad1]/35 transition-colors">
                            <span>替换</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleLocalImageUpload(item.key, e)}
                            />
                          </label>
                        </div>
                      ))}
                    </div>

                    {/* Full gallery photo uploads */}
                    <div className="space-y-2 mt-4">
                      <div className="text-[10px] tracking-widest text-[#a8928e] font-sans uppercase font-bold block mb-1">
                        生活影集配图 (红帽子/情侣衫/汉服/抱娇女)
                      </div>

                      {[
                        { key: "slideRedHat", label: "影集1 (戴红帽子照片)" },
                        { key: "slideCoupleClothe", label: "影集2 (穿情侣衫照片)" },
                        { key: "slideHanfu", label: "影集3 (穿汉服/民族服照片)" },
                        { key: "slideBabyHug", label: "影集4 (妈妈抱女儿照片)" }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between p-3 bg-white border border-[#eedad1] rounded-xl text-xs">
                          <span className="text-[#5b4b49] font-medium text-xs">{item.label}</span>
                          <label className="px-3 py-1 bg-[#f5e1da]/20 hover:bg-[#f5e1da]/40 text-[#dba39a] rounded-lg cursor-pointer text-[10px] font-bold border border-[#eedad1]/35 transition-colors">
                            <span>替换</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleLocalImageUpload(item.key, e)}
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Confession text config mb-6 */}
                <div className="space-y-3">
                  <h4 className="text-xs font-sans tracking-widest text-[#dba39a] uppercase font-bold border-b border-[#eedad1] pb-1.5">
                    4. 告白情书撰写
                  </h4>
                  <div>
                    <textarea
                      rows={8}
                      value={config.letterContent}
                      onChange={(e) => updateTextValue("letterContent", e.target.value)}
                      className="w-full text-xs p-3 bg-white border border-[#eedad1] rounded-2xl focus:border-[#dba39a] focus:outline-none font-serif leading-relaxed text-[#5b4b49] transition-all"
                    />
                  </div>
                </div>

                {/* Music url input */}
                <div className="space-y-2">
                  <label className="text-[10px] text-[#a8928e] tracking-wider font-sans uppercase font-bold block mb-1">
                    5. 背景音乐自定义 MP3 链接
                  </label>
                  <input
                    type="text"
                    value={config.musicUrl}
                    onChange={(e) => updateTextValue("musicUrl", e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#eedad1] rounded-xl focus:border-[#dba39a] focus:outline-none font-mono text-[#5b4b49]"
                  />
                </div>
              </div>

              {/* Sidebar Footer options - clean restore values */}
              <div className="p-4 border-t border-[#eedad1]/50 bg-white flex items-center justify-between gap-2.5">
                <button
                  id="reset-config-btn"
                  onClick={resetToTemplates}
                  className="px-4 py-2.5 bg-[#f5e1da]/20 hover:bg-[#f5e1da]/40 text-[#dba39a] border border-[#eedad1]/30 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  恢复初始模版
                </button>
                <button
                  id="close-customizer-drawer-btn"
                  onClick={() => setIsCustomizerOpen(false)}
                  className="px-6 py-2.5 bg-[#5b4b49] hover:bg-[#4a3b39] text-white rounded-xl text-xs font-sans font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  保存并关闭
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          CLASSY FOOTER CREDITS BRANDING
          ========================================== */}
      <footer className="text-center py-16 mt-20 space-y-3 border-t border-[#eedad1]/50 bg-[#fefdfb]">
        <Heart className="w-4 h-4 mx-auto text-[#dba39a] fill-[#dba39a] animate-pulse" />
        <p className="text-xs font-serif tracking-wider text-[#a8928e] italic">
          {config.husbandName} 与 {config.rabbitNickname} 的甜蜜小站
        </p>
        <p className="text-[10px] font-sans text-[#dba39a] tracking-[0.2em] font-bold uppercase font-sans">
          FOREVER &amp; ALWAYS TOGETHER SINCE {config.loveStartDateString}
        </p>
      </footer>
    </div>
  );
}
