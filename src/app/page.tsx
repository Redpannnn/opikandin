"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Heart,
  MapPin,
  Calendar,
  Clock,
  Music,
  VolumeX,
  Gift,
  Send,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import GuestManager from "@/components/guest-manager";
import { WEDDING_DATA } from "@/lib/wedding-data";

// ==================== ANIMATION VARIANTS ====================
const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

// ==================== SECTION DIVIDER ====================
function SectionDivider({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className={`h-px w-10 ${light ? "bg-white/30" : "bg-black/15"}`} />
      <span className="text-2xl text-black/40">&#10022;</span>
      <span className={`h-px w-10 ${light ? "bg-white/30" : "bg-black/15"}`} />
    </div>
  );
}

// ==================== SECTION LABEL ====================
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-10 bg-black/15" />
      <p className="section-label">{children}</p>
      <span className="h-px w-10 bg-black/15" />
    </div>
  );
}

// ==================== ANIMATED SECTION WRAPPER ====================
function AnimatedSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ==================== COVER PAGE ====================
function CoverPage({ onOpen }: { onOpen: () => void }) {
  // Nama tamu di-resolve dari URL ?to=<code>:
  //   • ?to=budi       → lookup ke DB → "Budi Santoso" (jika terdaftar)
  //   • ?to=Budi+Sapo  → tidak terdaftar → tampil "Budi Sapo" literal
  //   • (tanpa ?to=)   → default "Tamu Undangan"
  const [guestName, setGuestName] = useState(WEDDING_DATA.guest.name);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (!to) return;
    const decoded = decodeURIComponent(to.replace(/\+/g, " ")).trim();
    if (!decoded) return;

    // Tampilkan dulu nama literal dari URL, lalu cek database.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGuestName(decoded);
    fetch(`/api/guests/lookup?code=${encodeURIComponent(decoded)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data?.name) {
          setGuestName(data.name);
        }
      })
      .catch(() => {
        // Biarkan nama literal dari URL.
      });
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-warm-gradient">
      <div className="absolute inset-0 opacity-80 bg-radial-overlay" />

      {/* Decorative floral corners */}
      <div className="absolute top-0 left-0 w-40 h-40 opacity-20">
        <img
          src="/images/wedding/floral-bouquet.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute bottom-0 right-0 w-40 h-40 opacity-20 rotate-180">
        <img
          src="/images/wedding/floral-bouquet.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-[560px] mx-auto px-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="glass-card rounded-[34px] px-7 py-10 text-center">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            The Wedding Of
          </motion.p>

          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <p className="heading-serif text-[42px] leading-[1.05] font-light">
              {WEDDING_DATA.couple.bride.firstName}
            </p>
            <p className="heading-serif text-[46px] leading-none text-black/70 my-1 font-light">
              &amp;
            </p>
            <p className="heading-serif text-[42px] leading-[1.05] font-light">
              {WEDDING_DATA.couple.groom.firstName}
            </p>
          </motion.div>

          <motion.div
            className="mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {/* Satu baris penuh: "Sabtu, 9 Januari 2027" (muat di phone & desktop) */}
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px w-10 bg-black/20 sm:block" />
              <p className="section-label whitespace-nowrap text-[11px] tracking-[0.18em] text-black/65 sm:text-[12px] sm:tracking-[0.3em]">
                {WEDDING_DATA.event.dayName}, {WEDDING_DATA.event.dateStr}
              </p>
              <span className="hidden h-px w-10 bg-black/20 sm:block" />
            </div>
          </motion.div>

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <p className="section-label text-black/60 mb-1">Kepada Yth.</p>
            <p className="heading-serif text-[26px] text-[#8B6F47] font-medium">
              {guestName}
            </p>
          </motion.div>

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <button
              onClick={onOpen}
              className="group relative w-full overflow-hidden rounded-full bg-[#111827] text-white py-[14px] px-8 text-sm font-normal transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 tracking-[0.22em] uppercase text-[12px]">
                Buka Undangan
                <span className="inline-block translate-y-[1px] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
            </button>
            <p className="mt-3 text-[11px] text-black/50">
              Ketuk untuk membuka undangan
            </p>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="flex justify-center mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1.8 }}
        >
          <div className="rounded-full border border-black/10 bg-white/70 px-4 py-2">
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4 text-black/50" />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// ==================== MUSIC PLAYER ====================
function MusicPlayer({ autoPlay = false }: { autoPlay?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [isPlaying]);

  /* Auto play saat undangan dibuka (masuk slide 2) */
  useEffect(() => {
    if (!autoPlay || !audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  }, [autoPlay]);

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/Gunslinger.mp3"
        loop
        preload="auto"
        className="hidden"
      />
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-white/70 border border-black/10 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
      >
        {isPlaying ? (
          <Music className="w-4 h-4 text-[#8B6F47]" />
        ) : (
          <VolumeX className="w-4 h-4 text-black/40" />
        )}
      </button>
    </>
  );
}

// ==================== BLESSING SECTION ====================
function BlessingSection() {
  return (
    <AnimatedSection className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-85 bg-radial-overlay" />
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_0%,rgba(0,0,0,0.06),transparent_55%)]" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="relative overflow-hidden glass-card rounded-[34px] px-7 py-10 text-center">
          <div className="pointer-events-none absolute inset-0 opacity-18 inner-shadow-overlay" />

          <motion.div variants={fadeInUp} className="relative">
            <SectionLabel>Blessing</SectionLabel>
            <p className="heading-serif mt-6 text-[32px] sm:text-[36px] leading-[1.12] font-light">
              Endless Love
            </p>
          </motion.div>

          <motion.div variants={fadeIn}>
            <SectionDivider />
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="mt-5 text-[13px] leading-7 text-black/70 font-light"
          >
            Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
            pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung
            dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa
            kasih dan sayang. Sungguh, pada yang demikian itu benar-benar
            terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.
          </motion.p>

          <motion.div variants={fadeIn} className="mt-7 flex items-center justify-center">
            <span className="h-px w-10 bg-black/15" />
            <p className="mx-4 text-[11px] tracking-[0.24em] uppercase text-black/55">
              (QS. Ar-Rum: 21)
            </p>
            <span className="h-px w-10 bg-black/15" />
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

// ==================== COUPLE SECTION ====================
function CoupleSection() {
  return (
    <AnimatedSection className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-80 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div variants={fadeInUp} className="text-center">
          <SectionLabel>Bride &amp; Groom</SectionLabel>
          <p className="heading-serif mt-6 text-[32px] sm:text-[36px] leading-[1.1] font-light">
            Meet the Happy Couple
          </p>
          <p className="mt-3 text-[13px] text-[#4B5563] font-light">
            Dengan penuh cinta, kami memperkenalkan diri.
          </p>
        </motion.div>

        <motion.div variants={staggerContainer} className="mt-10 flex flex-col gap-9">
          {/* Bride Card */}
          <motion.div variants={fadeInUp} className="relative w-full glass-card-strong rounded-[30px] px-7 py-9 text-center">
            <div className="pointer-events-none absolute inset-0 opacity-18 inner-shadow-overlay" />
            <div className="relative">
              <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-[#8B6F47]/20 mb-4">
                <img
                  src={WEDDING_DATA.couple.bride.photo}
                  alt={WEDDING_DATA.couple.bride.firstName}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="heading-serif text-[34px] sm:text-[38px] leading-[1.05] font-light">
                {WEDDING_DATA.couple.bride.firstName}
              </p>
              <p className="mt-3 text-[14px] text-[#374151]">
                {WEDDING_DATA.couple.bride.fullName}
              </p>
              <p className="mt-4 text-[13px] leading-6 text-[#4B5563] font-light">
                {WEDDING_DATA.couple.bride.parent}
                <br />
                {WEDDING_DATA.couple.bride.parentNames}
              </p>
            </div>
          </motion.div>

          {/* Ampersand */}
          <motion.div variants={fadeIn} className="flex justify-center">
            <p className="heading-serif text-[60px] sm:text-[72px] leading-none text-black/70 font-light">
              &amp;
            </p>
          </motion.div>

          {/* Groom Card */}
          <motion.div variants={fadeInUp} className="relative w-full glass-card-strong rounded-[30px] px-7 py-9 text-center">
            <div className="pointer-events-none absolute inset-0 opacity-18 inner-shadow-overlay" />
            <div className="relative">
              <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-[#8B6F47]/20 mb-4">
                <img
                  src={WEDDING_DATA.couple.groom.photo}
                  alt={WEDDING_DATA.couple.groom.firstName}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="heading-serif text-[34px] sm:text-[38px] leading-[1.05] font-light">
                {WEDDING_DATA.couple.groom.firstName}
              </p>
              <p className="mt-3 text-[14px] text-[#374151]">
                {WEDDING_DATA.couple.groom.fullName}
              </p>
              <p className="mt-4 text-[13px] leading-6 text-[#4B5563] font-light">
                {WEDDING_DATA.couple.groom.parent}
                <br />
                {WEDDING_DATA.couple.groom.parentNames}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// ==================== EVENT SECTION ====================
function EventSection() {
  return (
    <AnimatedSection id="event" className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-85 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div variants={fadeInUp} className="text-center">
          <SectionLabel>Event</SectionLabel>
          <p className="heading-serif mt-6 text-[32px] sm:text-[36px] leading-[1.12] font-light">
            Save the Date
          </p>
          <SectionDivider />
        </motion.div>

        <motion.div variants={staggerContainer} className="mt-10 flex flex-col gap-6">
          {/* Akad Nikah */}
          <motion.div variants={fadeInUp} className="glass-card rounded-[24px] p-7 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#8B6F47]/10 mb-4">
              <Heart className="w-6 h-6 text-[#8B6F47]" />
            </div>
            <p className="heading-serif text-[26px] font-light">Akad Nikah</p>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-center gap-2 text-[13px] text-black/70">
                <Calendar className="w-4 h-4 text-[#8B6F47]" />
                <span>{WEDDING_DATA.event.akad.dayName}, {WEDDING_DATA.event.akad.dateStr}</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-[13px] text-black/70">
                <Clock className="w-4 h-4 text-[#8B6F47]" />
                <span>{WEDDING_DATA.event.akad.time}</span>
              </div>
              <div className="flex items-start justify-center gap-2 text-[13px] text-black/70">
                <MapPin className="w-4 h-4 text-[#8B6F47] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">{WEDDING_DATA.event.akad.venue}</p>
                  <p className="text-black/50 text-[12px]">{WEDDING_DATA.event.akad.address}</p>
                </div>
              </div>
            </div>
            <a
              href={WEDDING_DATA.event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8B6F47]/30 bg-white/70 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#8B6F47] shadow-sm transition hover:scale-[1.04] hover:bg-[#8B6F47] hover:text-white"
            >
              <MapPin className="w-3.5 h-3.5" />
              Lihat Lokasi
            </a>
          </motion.div>

          {/* Resepsi */}
          <motion.div variants={fadeInUp} className="glass-card rounded-[24px] p-7 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#8B6F47]/10 mb-4">
              <Heart className="w-6 h-6 text-[#8B6F47]" />
            </div>
            <p className="heading-serif text-[26px] font-light">Resepsi</p>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-center gap-2 text-[13px] text-black/70">
                <Calendar className="w-4 h-4 text-[#8B6F47]" />
                <span>{WEDDING_DATA.event.dayName}, {WEDDING_DATA.event.dateStr}</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-[13px] text-black/70">
                <Clock className="w-4 h-4 text-[#8B6F47]" />
                <span>{WEDDING_DATA.event.resepsi.time}</span>
              </div>
              <div className="flex items-start justify-center gap-2 text-[13px] text-black/70">
                <MapPin className="w-4 h-4 text-[#8B6F47] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">{WEDDING_DATA.event.resepsi.venue}</p>
                  <p className="text-black/50 text-[12px]">{WEDDING_DATA.event.resepsi.address}</p>
                </div>
              </div>
            </div>
            <a
              href={WEDDING_DATA.event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8B6F47]/30 bg-white/70 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#8B6F47] shadow-sm transition hover:scale-[1.04] hover:bg-[#8B6F47] hover:text-white"
            >
              <MapPin className="w-3.5 h-3.5" />
              Lihat Lokasi
            </a>
          </motion.div>
        </motion.div>

      </div>
    </AnimatedSection>
  );
}

// ==================== COUNTDOWN SECTION ====================
function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = WEDDING_DATA.event.date.getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const units = [
    { value: timeLeft.days, label: "Hari" },
    { value: timeLeft.hours, label: "Jam" },
    { value: timeLeft.minutes, label: "Menit" },
    { value: timeLeft.seconds, label: "Detik" },
  ];

  return (
    <AnimatedSection className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-85 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div variants={fadeInUp} className="text-center">
          <SectionLabel>Countdown</SectionLabel>
          <p className="heading-serif mt-6 text-[32px] sm:text-[34px] leading-[1.12] font-light">
            Menghitung Hari
          </p>
          <SectionDivider />
        </motion.div>

        <motion.div
          variants={scaleIn}
          className="mt-10 relative overflow-hidden glass-card rounded-[34px] px-6 py-8"
        >
          <div className="pointer-events-none absolute inset-0 opacity-18 inner-shadow-overlay" />
          <div className="relative grid grid-cols-4 gap-2 sm:gap-3">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl border border-black/10 bg-white/70 px-3 py-4 text-center shadow-sm"
              >
                <p className="heading-serif text-[28px] sm:text-[34px] leading-none font-light">
                  {String(unit.value).padStart(2, "0")}
                </p>
                <p className="mt-2 text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-black/55">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mt-7 text-center">
            <p className="text-[13px] leading-7 text-black/70 font-light">
              Merupakan kebahagiaan dan kehormatan bagi kami, jika Anda berkenan
              hadir dan memberikan restu kepada kami.
            </p>
            <p className="heading-serif mt-5 text-[24px] sm:text-[26px] font-light">
              {WEDDING_DATA.couple.bride.firstName}{" "}
              <span className="text-[28px] sm:text-[30px] text-black/75">&amp;</span>{" "}
              {WEDDING_DATA.couple.groom.firstName}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// ==================== LOVE STORY SECTION ====================
function LoveStorySection() {
  const story = WEDDING_DATA.loveStory;

  return (
    <AnimatedSection className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-80 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div variants={fadeInUp} className="text-center">
          <SectionLabel>{story.label}</SectionLabel>
          <p className="heading-serif mt-6 text-[32px] sm:text-[36px] leading-[1.12] font-light">
            {story.title}
          </p>
          <SectionDivider />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="mt-10 flex flex-col gap-6"
        >
          {story.items.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="glass-card rounded-[24px] p-7 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8B6F47]/10">
                  <Heart className="w-4 h-4 text-[#8B6F47]" />
                </div>
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#8B6F47]">
                  {item.title}
                </p>
              </div>
              <p className="mt-4 text-[13px] leading-7 text-black/70 font-light">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-10 text-center">
          <p className="heading-serif text-[16px] sm:text-[18px] leading-8 text-black/60 font-light italic">
            &ldquo;{story.quote}&rdquo;
          </p>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// ==================== GALLERY SECTION ====================
function GallerySection() {
  // Konsep: 1 preview besar (panah next/prev) + strip thumbnail 1 baris scroll samping (4 terlihat).
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stripRef = useRef<HTMLDivElement | null>(null);

  /* Pastikan thumbnail aktif terlihat saat pindah foto.
     PENTING: jangan pakai scrollIntoView() — ia ikut meng-scroll seluruh
     halaman (ancestor) sehingga undangan langsung lompat ke gallery saat
     dibuka. Cukup geser strip thumbnail secara horizontal saja. */
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[active];
    if (!strip || !thumb) return;
    const stripRect = strip.getBoundingClientRect();
    const thumbRect = thumb.getBoundingClientRect();
    const offsetInStrip =
      thumbRect.left - stripRect.left + strip.scrollLeft;
    const target =
      offsetInStrip - (strip.clientWidth - thumbRect.width) / 2;
    strip.scrollTo({
      left: Math.max(0, target),
      behavior: "smooth",
    });
  }, [active]);

  return (
    <AnimatedSection className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-80 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div variants={fadeInUp} className="text-center">
          <SectionLabel>Gallery</SectionLabel>
          <p className="heading-serif mt-6 text-[32px] sm:text-[36px] leading-[1.12] font-light">
            Momen Bahagia
          </p>
          <SectionDivider />
        </motion.div>

        {/* Preview besar dengan panah next/previous */}
        <motion.div
          variants={scaleIn}
          className="group relative mt-10 aspect-[4/5] cursor-pointer overflow-hidden rounded-[26px]"
          onClick={() => setLightbox(active)}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={WEDDING_DATA.gallery[active]}
              alt={`Preview foto ${active + 1}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />
          <button
            type="button"
            aria-label="Foto sebelumnya"
            onClick={(e) => {
              e.stopPropagation();
              setActive(
                (prev) =>
                  (prev - 1 + WEDDING_DATA.gallery.length) %
                  WEDDING_DATA.gallery.length
              );
            }}
            className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Foto berikutnya"
            onClick={(e) => {
              e.stopPropagation();
              setActive(
                (prev) => (prev + 1) % WEDDING_DATA.gallery.length
              );
            }}
            className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Thumbnail kecil — 1 baris, 4 terlihat, sisanya scroll ke samping */}
        <motion.div
          ref={stripRef}
          variants={staggerContainer}
          className="mt-3.5 flex gap-2.5 overflow-x-auto pb-1 no-scrollbar"
        >
          {WEDDING_DATA.gallery.map((img, index) => (
            <motion.button
              key={index}
              ref={(el) => {
                thumbRefs.current[index] = el;
              }}
              variants={scaleIn}
              type="button"
              aria-label={`Tampilkan foto ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`relative aspect-square w-[calc(25%-7.5px)] shrink-0 overflow-hidden rounded-xl border transition-all duration-300 ${
                active === index
                  ? "scale-[1.04] border-[#8B6F47] opacity-100 ring-2 ring-[#8B6F47]/50 ring-offset-1"
                  : "border-black/5 opacity-65 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail foto ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {lightbox !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightbox(null)}
            >
              <motion.img
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={WEDDING_DATA.gallery[lightbox ?? 0]}
                alt="Full size"
                className="max-w-full max-h-[85vh] object-contain rounded-xl"
              />
              <button
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition"
                onClick={() => setLightbox(null)}
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatedSection>
  );
}

// ==================== GIFT SECTION ====================
function GiftSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyAccount = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  return (
    <AnimatedSection id="gift" className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-85 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div variants={fadeInUp} className="text-center">
          <SectionLabel>Wedding Gift</SectionLabel>
          <p className="heading-serif mt-6 text-[32px] sm:text-[36px] leading-[1.12] font-light">
            Amplop Digital
          </p>
          <SectionDivider />
          <p className="mt-4 text-[13px] leading-7 text-black/65 font-light">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun
            jika Anda ingin memberikan tanda kasih, kami menyediakan amplop digital.
          </p>
        </motion.div>

        <motion.div variants={staggerContainer} className="mt-10 flex flex-col gap-4">
          {WEDDING_DATA.accounts.map((account, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="glass-card rounded-[20px] p-6 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#8B6F47]/10 mb-3">
                <Gift className="w-5 h-5 text-[#8B6F47]" />
              </div>
              <p className="text-[13px] font-medium text-[#374151]">{account.bank}</p>
              <p className="heading-serif mt-1 text-[20px] font-light tracking-wide">
                {account.number}
              </p>
              <p className="mt-1 text-[12px] text-black/50">a.n. {account.name}</p>
              <button
                onClick={() => copyAccount(account.number, index)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-4 py-1.5 text-[11px] tracking-[0.2em] uppercase text-black/60 hover:bg-black/5 transition"
              >
                {copiedIndex === index ? (
                  <>
                    <Check className="w-3 h-3 text-green-600" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Salin
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// ==================== RSVP & WISHES SECTION ====================
function RsvpWishesSection() {
  const [form, setForm] = useState({
    name: "",
    attendance: "" as "hadir" | "tidak" | "",
    guests: "1",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [wishes, setWishes] = useState<
    { name: string; message: string; time: string; attendance?: string }[]
  >([]);

  const fetchWishes = useCallback(async () => {
    try {
      const res = await fetch("/api/wishes");
      if (res.ok) {
        const data = await res.json();
        setWishes(data.wishes || []);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchWishes();
  }, [fetchWishes]);

  const canSubmit =
    form.name.trim().length > 0 &&
    (form.attendance !== "" || form.message.trim().length > 0);

  const submitForm = async () => {
    if (!canSubmit) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm({ name: "", attendance: "", guests: "1", message: "" });
        setIsSent(true);
        setTimeout(() => setIsSent(false), 4000);
        fetchWishes();
      }
    } catch {
      // ignore
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatedSection id="rsvp" className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-85 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div variants={fadeInUp} className="text-center">
          <SectionLabel>RSVP &amp; Wishes</SectionLabel>
          <p className="heading-serif mt-6 text-[32px] sm:text-[36px] leading-[1.12] font-light">
            Konfirmasi &amp; Ucapan
          </p>
          <SectionDivider />
          <p className="mt-4 text-[13px] leading-7 text-black/65 font-light">
            Mohon konfirmasi kehadiran Anda dan tinggalkan ucapan serta doa
            terbaik untuk kedua mempelai.
          </p>
        </motion.div>

        {/* Merged Form: RSVP + Wishes */}
        <motion.div variants={fadeInUp} className="mt-10">
          <div className="glass-card rounded-[24px] p-7 space-y-5">
            <div>
              <label className="text-[11px] tracking-[0.2em] uppercase text-black/55 mb-2 block">
                Nama
              </label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Masukkan nama Anda"
                className="rounded-xl border-black/10 bg-white/70 focus:ring-[#8B6F47]/30"
              />
            </div>
            <div>
              <label className="text-[11px] tracking-[0.2em] uppercase text-black/55 mb-2 block">
                Konfirmasi Kehadiran{" "}
                <span className="normal-case tracking-normal text-black/35">
                  (opsional)
                </span>
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setForm({ ...form, attendance: "hadir" })}
                  className={`flex-1 py-3 rounded-xl text-[13px] font-medium transition-all ${
                    form.attendance === "hadir"
                      ? "bg-[#8B6F47] text-white shadow-md"
                      : "bg-white/70 text-black/60 border border-black/10 hover:bg-white/70"
                  }`}
                >
                  Hadir
                </button>
                <button
                  onClick={() => setForm({ ...form, attendance: "tidak" })}
                  className={`flex-1 py-3 rounded-xl text-[13px] font-medium transition-all ${
                    form.attendance === "tidak"
                      ? "bg-black/80 text-white shadow-md"
                      : "bg-white/70 text-black/60 border border-black/10 hover:bg-white/70"
                  }`}
                >
                  Tidak Hadir
                </button>
              </div>
            </div>
            {form.attendance === "hadir" && (
              <div>
                <label className="text-[11px] tracking-[0.2em] uppercase text-black/55 mb-2 block">
                  Jumlah Tamu
                </label>
                <Input
                  type="number"
                  min="1"
                  max="5"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="rounded-xl border-black/10 bg-white/70 focus:ring-[#8B6F47]/30"
                />
              </div>
            )}
            <div>
              <label className="text-[11px] tracking-[0.2em] uppercase text-black/55 mb-2 block">
                Ucapan &amp; Doa{" "}
                <span className="normal-case tracking-normal text-black/35">
                  (opsional)
                </span>
              </label>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tulis ucapan & doa untuk kedua mempelai"
                rows={3}
                className="rounded-xl border-black/10 bg-white/70 focus:ring-[#8B6F47]/30 resize-none"
              />
            </div>
            <button
              onClick={submitForm}
              disabled={isSubmitting || !canSubmit}
              className="w-full group relative overflow-hidden rounded-full bg-[#111827] text-white py-3.5 text-[12px] tracking-[0.22em] uppercase transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 mx-auto animate-spin" />
              ) : (
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Kirim
                  <Send className="w-3.5 h-3.5" />
                </span>
              )}
            </button>
            {isSent && (
              <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#8B6F47]">
                <Check className="w-3.5 h-3.5" />
                Terkirim! Terima kasih atas konfirmasi &amp; ucapannya.
              </p>
            )}
          </div>
        </motion.div>

        {/* Wishes List */}
        <motion.div variants={fadeInUp} className="mt-8">
          <p className="section-label text-center">
            Ucapan &amp; Doa{wishes.length > 0 ? ` (${wishes.length})` : ""}
          </p>
          <div className="mt-4 space-y-3 max-h-[400px] overflow-y-auto pr-1">
            {wishes.length === 0 && (
              <div className="text-center py-8 text-black/40 text-[13px]">
                Belum ada ucapan. Jadilah yang pertama!
              </div>
            )}
            {wishes.map((wish, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card-strong rounded-2xl p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#8B6F47]/10 flex items-center justify-center shrink-0">
                    <Heart className="w-3.5 h-3.5 text-[#8B6F47]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-[#374151] truncate">
                      {wish.name}
                    </p>
                    <p className="text-[11px] text-black/40">{wish.time}</p>
                  </div>
                  {wish.attendance === "hadir" && (
                    <span className="shrink-0 rounded-full bg-[#8B6F47]/15 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase text-[#8B6F47]">
                      Hadir
                    </span>
                  )}
                  {wish.attendance === "tidak" && (
                    <span className="shrink-0 rounded-full bg-black/10 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase text-black/50">
                      Tidak Hadir
                    </span>
                  )}
                </div>
                {wish.message && (
                  <p className="mt-3 text-[13px] leading-6 text-black/65 font-light">
                    {wish.message}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// ==================== CLOSING SECTION ====================
function ClosingSection() {
  return (
    <AnimatedSection className="relative w-full py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient" />
      <div className="absolute inset-0 opacity-80 bg-radial-overlay" />

      <div className="relative mx-auto w-full max-w-[560px]">
        <motion.div
          variants={fadeInUp}
          className="relative overflow-hidden glass-card rounded-[34px] px-7 py-10 text-center"
        >
          <div className="pointer-events-none absolute inset-0 opacity-18 inner-shadow-overlay" />

          <div className="relative">
            <p className="heading-serif text-[28px] sm:text-[32px] leading-[1.12] font-light">
              Terima Kasih
            </p>
            <SectionDivider />
            <p className="mt-5 text-[13px] leading-7 text-black/70 font-light">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
              Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
              kepada kami.
            </p>
            <p className="mt-4 text-[13px] leading-7 text-black/70 font-light">
              Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.
            </p>

            <p className="heading-serif mt-8 whitespace-nowrap uppercase text-[length:min(9.5px,2.7vw)] tracking-normal text-black/60 sm:text-[14px] sm:tracking-[0.2em]">
              Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
            </p>

            <p className="heading-serif mt-8 text-[28px] font-light">
              {WEDDING_DATA.couple.bride.firstName}{" "}
              <span className="text-[32px] text-black/70">&amp;</span>{" "}
              {WEDDING_DATA.couple.groom.firstName}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// ==================== FOOTER ====================
function FooterSection() {
  return (
    <footer className="bg-[#2a2a2a] py-12 px-6">
      <div className="max-w-[560px] mx-auto flex flex-col items-center gap-6">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-white/20" />
          <p className="heading-serif text-[20px] text-white font-light">
            {WEDDING_DATA.couple.bride.firstName.charAt(0)} &amp;{" "}
            {WEDDING_DATA.couple.groom.firstName.charAt(0)}
          </p>
          <span className="h-px w-8 bg-white/20" />
        </div>
        <p className="text-[12px] text-white/50 text-center">
          Celebrete With Memoraa&apos;
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://wa.me/6285731219074"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp Memoraa Inviation"
            className="transition-transform hover:scale-110"
          >
            <img
              src="/images/wedding/icon-wa.png"
              alt="WhatsApp"
              className="h-[50px] w-[50px]"
            />
          </a>
          <a
            href="https://www.instagram.com/memoraainvitation/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Memoraa Inviation"
            className="transition-transform hover:scale-110"
          >
            <img
              src="/images/wedding/icon-ig.png"
              alt="Instagram"
              className="w-9 h-9"
            />
          </a>
          <a
            href="https://www.tiktok.com/@memoraainvtitation._"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok Memoraa Inviation"
            className="transition-transform hover:scale-110"
          >
            <img
              src="/images/wedding/icon-tiktok.png"
              alt="TikTok"
              className="h-[30px] w-[30px]"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

// ==================== MAIN PAGE ====================
export default function WeddingPage() {
  const [isOpen, setIsOpen] = useState(false);

  // ?manage → tampilkan halaman admin kelola tamu (bukan undangan).
  const [isManage, setIsManage] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsManage(
      new URLSearchParams(window.location.search).has("manage")
    );
  }, []);

  if (isManage) {
    return <GuestManager />;
  }

  return (
    <main className="bg-warm-gradient min-h-screen">
      <AnimatePresence>
        {!isOpen && (
          <CoverPage
            onOpen={() => {
              setIsOpen(true);
              // Pastikan undangan selalu dibuka dari paling atas (slide pertama).
              window.scrollTo({ top: 0, behavior: "auto" });
            }}
          />
        )}
      </AnimatePresence>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Main content area with decorative image */}
          <div className="relative w-full py-20 px-6 overflow-hidden">
            <div className="absolute inset-0 bg-warm-gradient" />
            <div className="absolute inset-0 opacity-80 bg-radial-overlay" />

            <div className="relative mx-auto w-full max-w-[560px] text-center">
              <motion.p
                className="section-label"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                The Wedding Of
              </motion.p>
              <motion.div
                className="mt-5"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <p className="heading-serif text-[36px] sm:text-[42px] leading-[1.05] font-light">
                  {WEDDING_DATA.couple.bride.firstName}
                </p>
                <p className="heading-serif text-[40px] sm:text-[46px] leading-none text-black/70 my-1 font-light">
                  &amp;
                </p>
                <p className="heading-serif text-[36px] sm:text-[42px] leading-[1.05] font-light">
                  {WEDDING_DATA.couple.groom.firstName}
                </p>
              </motion.div>
              <motion.div
                className="mt-5 flex items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <span className="hidden h-px w-10 bg-black/20 sm:block" />
                <p className="whitespace-nowrap text-[11px] tracking-[0.3em] uppercase font-normal text-black/65 sm:text-[12px] sm:tracking-[0.38em]">
                  {WEDDING_DATA.event.dayName}, {WEDDING_DATA.event.dateStr}
                </p>
                <span className="hidden h-px w-10 bg-black/20 sm:block" />
              </motion.div>

              {/* Decorative image */}
              <motion.div
                className="mt-8 mx-auto w-full max-w-[300px]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <div className="img-deco-border rounded-2xl overflow-hidden">
                  <img
                    src={WEDDING_DATA.mainPhoto}
                    alt={`${WEDDING_DATA.couple.bride.firstName} & ${WEDDING_DATA.couple.groom.firstName}`}
                    className="w-full h-auto object-cover rounded-xl"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          <BlessingSection />
          <CoupleSection />
          <EventSection />
          <CountdownSection />
          <LoveStorySection />
          <GallerySection />
          <GiftSection />
          <RsvpWishesSection />
          <ClosingSection />
          <FooterSection />
        </motion.div>
      )}

      <MusicPlayer autoPlay={isOpen} />

    </main>
  );
}
