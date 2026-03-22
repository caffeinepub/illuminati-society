import { Toaster } from "@/components/ui/sonner";
import {
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  Crown,
  Mail,
  Send,
  Shield,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { SiInstagram } from "react-icons/si";
import BenefitCard from "../components/BenefitCard";
import PaymentModal from "../components/PaymentModal";

/* 8 particles — sparse, barely visible, cinematic not disco */
const PARTICLES = [
  { id: "p1", top: "8%", left: "9%", size: 1, delay: 0 },
  { id: "p2", top: "14%", left: "72%", size: 1.5, delay: 1.4 },
  { id: "p3", top: "28%", left: "18%", size: 1, delay: 2.8 },
  { id: "p4", top: "22%", left: "88%", size: 1, delay: 0.7 },
  { id: "p5", top: "55%", left: "6%", size: 1.5, delay: 3.2 },
  { id: "p6", top: "48%", left: "82%", size: 1, delay: 1.9 },
  { id: "p7", top: "72%", left: "35%", size: 1, delay: 0.4 },
  { id: "p8", top: "82%", left: "91%", size: 1.5, delay: 2.1 },
];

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
      <line
        x1="16"
        y1="2"
        x2="16"
        y2="8"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
      <line
        x1="16"
        y1="24"
        x2="16"
        y2="30"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
      <line
        x1="2"
        y1="16"
        x2="6"
        y2="16"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
      />
      <line
        x1="26"
        y1="16"
        x2="30"
        y2="16"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
      />
    </svg>
  );
}

function PyramidEyeWatermark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width="560"
      height="560"
      aria-hidden="true"
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: 0.035,
        pointerEvents: "none",
        color: "#c9a84c",
      }}
    >
      <polygon
        points="100,10 190,170 10,170"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <polygon
        points="100,40 165,155 35,155"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <ellipse
        cx="100"
        cy="105"
        rx="28"
        ry="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="100" cy="105" r="9" fill="currentColor" />
      <circle
        cx="100"
        cy="105"
        r="4"
        fill="none"
        stroke="rgba(0,0,0,0.3)"
        strokeWidth="1.5"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="100"
          y1="105"
          x2={100 + 42 * Math.cos((deg * Math.PI) / 180)}
          y2={105 + 42 * Math.sin((deg * Math.PI) / 180)}
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.35"
        />
      ))}
    </svg>
  );
}

/* Simple 1px gold line divider — no eye clutter between every section */
function GoldDivider() {
  return (
    <div
      aria-hidden="true"
      style={{ height: "1px", background: "oklch(0.72 0.12 85 / 18%)" }}
    />
  );
}

const BENEFITS = [
  {
    icon: Brain,
    title: "Mindset Transformation",
    description:
      "Rewire your thinking for elite performance. Unlock mental frameworks used by the world's most successful individuals.",
  },
  {
    icon: BookOpen,
    title: "Exclusive Knowledge",
    description:
      "Access curated wisdom unavailable to the general public — distilled from centuries of esoteric and modern philosophy.",
  },
  {
    icon: Star,
    title: "Personal Guidance",
    description:
      "Personalized mentorship tailored specifically to your path, goals, and aspirations.",
  },
  {
    icon: Users,
    title: "Powerful Community",
    description:
      "Connect with driven individuals who share your ambition and push each other toward greatness.",
  },
];

const PLANS = [
  {
    id: "adept",
    name: "Adept's Path",
    price: "₹399",
    badge: null,
    icon: Shield,
    features: [
      { text: "Digital Certificate", special: false },
      { text: "Digital Secret Kit", special: false },
      { text: "Access to Society Portal", special: false },
    ],
    isSupreme: false,
    disclaimer: null,
  },
  {
    id: "inner",
    name: "Inner Circle Path",
    price: "₹699",
    badge: "Popular",
    icon: Star,
    features: [
      { text: "Physical Secret Kit (Delivered)", special: false },
      { text: "Certificate + Identity Card", special: false },
      { text: "Personalized Guidance", special: false },
      { text: "All Adept Benefits", special: false },
    ],
    isSupreme: false,
    disclaimer: null,
  },
  {
    id: "ultimate",
    name: "Ultimate Membership",
    price: "₹1,999",
    badge: null,
    icon: Zap,
    features: [
      { text: "Everything in Inner Circle", special: false },
      { text: "Exclusive Elite Sessions", special: false },
      { text: "Priority Support", special: false },
    ],
    isSupreme: false,
    disclaimer: null,
  },
  {
    id: "supreme",
    name: "Supreme Membership",
    price: "₹6,666",
    badge: "Supreme",
    icon: Crown,
    features: [
      { text: "All Previous Tier Benefits", special: false },
      { text: "VIP Access & Special Platform Recognition", special: false },
      { text: "Direct Contact Support", special: false },
      { text: "Fame & Exclusive Opportunities", special: false },
      { text: "Financial Rewards up to ₹10,00,000 *", special: true },
    ],
    isSupreme: true,
    disclaimer:
      "* Financial rewards subject to participation milestones and society terms.",
  },
];

const CONTACT_LINKS = [
  {
    id: "email",
    label: "Email Us",
    value: "illuminati.eyesociety@gmail.com",
    href: "mailto:illuminati.eyesociety@gmail.com",
    description: "For inquiries & support",
    external: false,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@illuminati_hiddensociety",
    href: "https://www.instagram.com/illuminati_hiddensociety",
    description: "Exclusive insights & updates",
    external: true,
  },
  {
    id: "telegram",
    label: "Join on Telegram",
    value: "t.me/illuminati_hiddensociety",
    href: "https://t.me/illuminati_hiddensociety",
    description: "Private channel for inner members",
    external: true,
  },
];

function ContactIcon({ id }: { id: string }) {
  if (id === "email") return <Mail className="w-5 h-5 text-gold" />;
  if (id === "instagram") return <SiInstagram className="w-5 h-5 text-gold" />;
  return <Send className="w-5 h-5 text-gold" />;
}

export default function Home() {
  const membershipRef = useRef<HTMLElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Adept's Path");

  const openModal = (planName: string) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  const scrollToMembership = () => {
    membershipRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" />

      {/* ============ NAV — ultra minimal ============ */}
      <header
        className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between"
        style={{
          background: "rgba(5,5,5,0.92)",
          borderBottom: "1px solid oklch(0.72 0.12 85 / 12%)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div className="flex items-center gap-2">
          <EyeIcon size={13} className="text-gold opacity-70" />
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] font-semibold text-gold">
            Illuminati Society
          </span>
        </div>
        <button
          type="button"
          onClick={scrollToMembership}
          className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-gold/60 hover:text-gold transition-colors duration-200"
          data-ocid="nav.primary_button"
        >
          Join Now
        </button>
      </header>

      {/* ============ HERO ============ */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/68 pointer-events-none" />

        {/* Very soft centered radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 48%, rgba(201,168,76,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Bottom fade to page bg */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, #050505)",
          }}
        />

        {/* 8 sparse star particles */}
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center gap-6 max-w-3xl"
        >
          {/* Eye — THE focal point */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="animate-float"
          >
            <img
              src="/assets/uploads/IMG_2304-1-1.jpeg"
              alt="Illuminati All-Seeing Eye"
              className="eye-symbol-glow"
              style={{ width: "clamp(150px, 18vw, 220px)", height: "auto" }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="font-cinzel text-4xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] tracking-tight text-gradient-gold"
          >
            Unlock Your
            <br />
            True Potential
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="max-w-xl text-muted-foreground text-base md:text-lg leading-relaxed"
          >
            Join an exclusive network of visionaries dedicated to personal
            mastery and the hidden knowledge that separates the ordinary from
            the extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9 }}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <button
              type="button"
              onClick={scrollToMembership}
              className="px-9 py-3.5 font-cinzel text-xs uppercase tracking-[0.2em] font-bold text-black rounded animate-shimmer-btn"
              data-ocid="hero.primary_button"
            >
              Join Now
            </button>
            <button
              type="button"
              onClick={scrollToMembership}
              className="px-9 py-3.5 font-cinzel text-xs uppercase tracking-[0.2em] font-medium text-gold rounded transition-all duration-300 hover:bg-white/5"
              style={{ border: "1px solid oklch(0.72 0.12 85 / 40%)" }}
              data-ocid="hero.secondary_button"
            >
              Explore Paths
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-5 h-5 text-gold/35 animate-bounce" />
          </motion.div>
        </motion.div>
      </section>

      <GoldDivider />

      {/* ============ BENEFITS ============ */}
      <section
        className="py-24 px-4 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.04) 0%, #080808 65%)",
        }}
      >
        <PyramidEyeWatermark />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-gradient-gold tracking-wide">
              Why Join The Society
            </h2>
            <div
              className="w-16 h-px mx-auto mt-5"
              style={{ background: "oklch(0.72 0.12 85 / 50%)" }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {BENEFITS.map((benefit, i) => (
              <BenefitCard key={benefit.title} {...benefit} index={i} />
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ============ MEMBERSHIP ============ */}
      <section
        id="membership"
        ref={membershipRef}
        className="py-24 px-4 relative overflow-hidden"
        style={{
          background: "#080808",
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(201,168,76,0.02) 0px, rgba(201,168,76,0.02) 1px, transparent 1px, transparent 56px)",
        }}
      >
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-gradient-gold tracking-wide">
              Choose Your Path
            </h2>
            <div
              className="w-16 h-px mx-auto mt-5"
              style={{ background: "oklch(0.72 0.12 85 / 50%)" }}
            />
            <p className="text-muted-foreground mt-4 max-w-md mx-auto text-sm">
              Each tier unlocks deeper access to the society's teachings,
              resources, and network.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {PLANS.map((plan, i) => {
              const Icon = plan.icon;
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="flex flex-col"
                  data-ocid={`membership.item.${i + 1}`}
                >
                  <div
                    className={`relative rounded-lg p-6 flex flex-col flex-1 transition-transform duration-300 hover:-translate-y-1 ${
                      plan.isSupreme ? "supreme-animated" : "card-gold-border"
                    }`}
                    style={{
                      background: plan.isSupreme
                        ? "linear-gradient(165deg, #141208, #110a0a)"
                        : plan.badge === "Popular"
                          ? "#131108"
                          : "#0f0f0f",
                    }}
                  >
                    {/* Popular badge */}
                    {plan.badge && (
                      <div
                        className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full text-[10px] font-cinzel uppercase tracking-wider font-bold whitespace-nowrap"
                        style={{
                          background: plan.isSupreme
                            ? "linear-gradient(135deg, #c9a84c, #6b0000, #c9a84c)"
                            : "#c9a84c",
                          backgroundSize: plan.isSupreme
                            ? "200% auto"
                            : undefined,
                          animation: plan.isSupreme
                            ? "supreme-gradient 5s ease infinite"
                            : undefined,
                          color: "#0a0a0a",
                        }}
                      >
                        {plan.badge}
                      </div>
                    )}

                    {/* Tier icon */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center mb-5"
                      style={{
                        background: "rgba(201,168,76,0.08)",
                        border: "1px solid rgba(201,168,76,0.3)",
                      }}
                    >
                      <Icon className="w-5 h-5 text-gold" />
                    </div>

                    {/* Name */}
                    <p className="font-cinzel text-xs uppercase tracking-widest text-muted-foreground mb-1">
                      {plan.name}
                    </p>

                    {/* Price — most dominant element */}
                    <p className="text-3xl font-cinzel font-bold text-gradient-gold mb-5 leading-none">
                      {plan.price}
                    </p>

                    <div
                      className="w-full h-px mb-5"
                      style={{ background: "rgba(201,168,76,0.15)" }}
                    />

                    {/* Features */}
                    <ul className="space-y-2.5 flex-1 mb-6">
                      {plan.features.map((feature) => (
                        <li
                          key={feature.text}
                          className="flex items-start gap-2"
                        >
                          <Check
                            className="w-3.5 h-3.5 shrink-0 mt-0.5"
                            style={{
                              color: feature.special
                                ? "#e8c96a"
                                : "rgba(201,168,76,0.7)",
                            }}
                          />
                          {feature.special ? (
                            <span className="text-[13px] font-semibold text-shimmer-gold">
                              {feature.text}
                            </span>
                          ) : (
                            <span className="text-[13px] text-muted-foreground">
                              {feature.text}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <button
                      type="button"
                      onClick={() => openModal(plan.name)}
                      className="w-full py-2.5 rounded font-cinzel text-[11px] uppercase tracking-[0.18em] font-bold transition-all duration-300"
                      style={{
                        background: plan.isSupreme
                          ? "linear-gradient(135deg, #c9a84c, #6b0000)"
                          : "transparent",
                        border: plan.isSupreme
                          ? "none"
                          : "1px solid rgba(201,168,76,0.4)",
                        color: plan.isSupreme ? "#0a0a0a" : "#c9a84c",
                      }}
                      onMouseEnter={(e) => {
                        if (!plan.isSupreme) {
                          e.currentTarget.style.background = "#c9a84c";
                          e.currentTarget.style.color = "#0a0a0a";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!plan.isSupreme) {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = "#c9a84c";
                        }
                      }}
                      data-ocid={`membership.button.${i + 1}`}
                    >
                      Choose Plan
                    </button>
                  </div>

                  {plan.disclaimer && (
                    <p className="text-[11px] text-muted-foreground mt-3 px-1 leading-relaxed opacity-60">
                      {plan.disclaimer}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ============ CONTACT ============ */}
      <section
        className="py-24 px-4"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,168,76,0.035) 0%, #060606 65%)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-gradient-gold tracking-wide">
              Connect With The Society
            </h2>
            <div
              className="w-16 h-px mx-auto mt-5"
              style={{ background: "oklch(0.72 0.12 85 / 50%)" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CONTACT_LINKS.map((link, i) => (
              <motion.a
                key={link.id}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col items-center text-center rounded-lg px-6 py-8 transition-all duration-300 hover:-translate-y-0.5 card-gold-border"
                style={{ background: "#0d0d0d" }}
                data-ocid={`contact.link.${i + 1}`}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center mb-4"
                  style={{
                    background: "rgba(201,168,76,0.08)",
                    border: "1px solid rgba(201,168,76,0.3)",
                  }}
                >
                  <ContactIcon id={link.id} />
                </div>
                <p className="font-cinzel text-[11px] uppercase tracking-widest font-semibold text-gold mb-1">
                  {link.label}
                </p>
                <p className="text-muted-foreground text-xs mb-3">
                  {link.description}
                </p>
                <span className="text-gold/60 text-xs font-mono group-hover:text-gold/90 transition-colors break-all">
                  {link.value}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer
        className="py-10 px-6 text-center"
        style={{ borderTop: "1px solid oklch(0.72 0.12 85 / 12%)" }}
      >
        <EyeIcon size={22} className="text-gold opacity-25 mx-auto mb-5" />

        <div className="flex flex-wrap items-center justify-center gap-8 mb-6">
          <a
            href="mailto:illuminati.eyesociety@gmail.com"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold transition-colors"
            data-ocid="footer.link.1"
          >
            <Mail className="w-3 h-3" />
            illuminati.eyesociety@gmail.com
          </a>
          <a
            href="https://www.instagram.com/illuminati_hiddensociety"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold transition-colors"
            data-ocid="footer.link.2"
          >
            <SiInstagram className="w-3 h-3" />
            @illuminati_hiddensociety
          </a>
          <a
            href="https://t.me/illuminati_hiddensociety"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold transition-colors"
            data-ocid="footer.link.3"
          >
            <Send className="w-3 h-3" />
            Join on Telegram
          </a>
        </div>

        <p className="text-[11px] text-muted-foreground opacity-60">
          © {new Date().getFullYear()} Illuminati Society. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold/70 hover:text-gold transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      <PaymentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultPlan={selectedPlan}
      />
    </div>
  );
}
