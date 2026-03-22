import { useNavigate, useSearch } from "@tanstack/react-router";
import { Crown, Eye, Home, MessageCircle, Send } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

function EyeIcon({
  size = 16,
  className = "",
}: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="16"
        cy="16"
        rx="14"
        ry="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="16" cy="16" r="5" fill="currentColor" opacity="0.9" />
      <circle
        cx="16"
        cy="16"
        r="2.5"
        fill="none"
        stroke="rgba(0,0,0,0.5)"
        strokeWidth="1"
      />
    </svg>
  );
}

const PARTICLES = [
  { id: "p1", top: "12%", left: "8%", size: 1.5, delay: 0 },
  { id: "p2", top: "18%", left: "75%", size: 1, delay: 1.2 },
  { id: "p3", top: "35%", left: "15%", size: 1, delay: 2.5 },
  { id: "p4", top: "25%", left: "90%", size: 1.5, delay: 0.8 },
  { id: "p5", top: "60%", left: "5%", size: 1, delay: 3.1 },
  { id: "p6", top: "50%", left: "85%", size: 1.5, delay: 1.7 },
  { id: "p7", top: "78%", left: "30%", size: 1, delay: 0.3 },
  { id: "p8", top: "85%", left: "88%", size: 1, delay: 2.0 },
  { id: "p9", top: "42%", left: "55%", size: 1, delay: 1.5 },
  { id: "p10", top: "70%", left: "65%", size: 1.5, delay: 3.5 },
];

export default function ThankYou() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          navigate({ to: "/" });
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(201,168,76,0.07) 0%, #050505 65%)",
      }}
    >
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              background: "#c9a84c",
              animation: `twinkle ${4 + p.delay}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(201,168,76,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Nav */}
      <header
        className="absolute top-0 left-0 right-0 px-6 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid oklch(0.72 0.12 85 / 10%)" }}
      >
        <div className="flex items-center gap-2">
          <EyeIcon size={13} className="text-gold opacity-70" />
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] font-semibold text-gold">
            Illuminati Society
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="flex items-center gap-1.5 font-cinzel text-[11px] uppercase tracking-[0.2em] text-gold/60 hover:text-gold transition-colors duration-200"
        >
          <Home className="w-3.5 h-3.5" />
          Home
        </button>
      </header>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl"
      >
        {/* Eye symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="animate-float mb-8"
        >
          <img
            src="/assets/uploads/IMG_2304-1-1.jpeg"
            alt="Illuminati All-Seeing Eye"
            className="eye-symbol-glow"
            style={{ width: "clamp(100px, 14vw, 160px)", height: "auto" }}
          />
        </motion.div>

        {/* Welcome badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
          style={{
            background: "rgba(201,168,76,0.1)",
            border: "1px solid rgba(201,168,76,0.35)",
          }}
        >
          <Crown className="w-3.5 h-3.5 text-gold" />
          <span className="font-cinzel text-[11px] uppercase tracking-[0.3em] text-gold">
            Application Received
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-gradient-gold mb-5"
        >
          Welcome to
          <br />
          The Society
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg mb-4"
        >
          Your application has been successfully submitted. Our team will review
          your payment and reach out to you shortly with your membership
          details.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.9 }}
          className="text-sm leading-relaxed max-w-md mb-10"
          style={{ color: "oklch(0.72 0.12 85 / 70%)" }}
        >
          Check your email for a confirmation. In the meantime, join our
          community channels to connect with fellow members.
        </motion.p>

        {/* Gold divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="w-24 h-px mb-10"
          style={{
            background:
              "linear-gradient(90deg, transparent, #c9a84c, transparent)",
          }}
        />

        {/* Community links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-sm mb-10"
        >
          <a
            href="https://t.me/illuminati_hiddensociety"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded font-cinzel text-[11px] uppercase tracking-[0.18em] font-bold text-black transition-all duration-300 animate-shimmer-btn"
          >
            <Send className="w-3.5 h-3.5" />
            Join Telegram
          </a>
          <a
            href="https://www.instagram.com/illuminati_hiddensociety"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded font-cinzel text-[11px] uppercase tracking-[0.18em] font-medium text-gold transition-all duration-300 hover:bg-white/5"
            style={{ border: "1px solid oklch(0.72 0.12 85 / 40%)" }}
          >
            <Eye className="w-3.5 h-3.5" />
            Follow Us
          </a>
        </motion.div>

        {/* Countdown */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="text-xs text-muted-foreground opacity-50"
        >
          Returning to home in {countdown}s
        </motion.p>
      </motion.div>
    </div>
  );
}
