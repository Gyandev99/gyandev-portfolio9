"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Box,
  Smartphone,
  Bot,
  Monitor,
  User,
  MessageSquare,
  Send,
  Home,
  FolderKanban,
  Award,
  Mail,
  Compass,
  Check,
  X,
  Type,
  Palette,
  ExternalLink,
  GitBranch,
  Sparkles,
  ArrowRight,
  Code2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";

const scopeOptions = [
  "Web Application",
  "Android App",
  "AI Automation",
  "3D Interactive UI",
  "API & Database",
  "Full-Time Role",
];

function Card3DContainer({ children, theme, className = "" }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 260,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="pointer-events-auto ml-0 sm:ml-3">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          backgroundColor: theme.cardBg,
          borderColor: `rgba(${theme.glowRgb}, 0.48)`,
          boxShadow: `0 22px 50px rgba(0,0,0,0.75), 0 0 28px rgba(${theme.glowRgb}, 0.16)`,
        }}
        className={`relative rounded-2xl border backdrop-blur-2xl transition-colors ${className}`}
      >
        <div
          style={{
            background: `linear-gradient(90deg, transparent, rgba(${theme.glowRgb}, 0.6), transparent)`,
          }}
          className="absolute top-0 left-6 right-6 h-[1.5px] rounded-full pointer-events-none"
        />
        {children}
      </motion.div>
    </div>
  );
}

export default function HudOverlay({
  currentTheme,
  onSelectTheme,
  currentFont,
  onSelectFont,
  activeStation,
  onSelectStation,
  selectedProject,
  onCloseProject,
  compassAngle = 0,
}) {
  const theme = siteConfig.themes[currentTheme] || siteConfig.themes.blackGoldPro;
  const fontObj = siteConfig.fonts[currentFont] || siteConfig.fonts.poppins;

  const [serviceId, setServiceId] = useState("web");
  const [selectedScopes, setSelectedScopes] = useState(["Web Application"]);
  const [clientName, setClientName] = useState("");
  const [clientVision, setClientVision] = useState("");
  const [showSideStudio, setShowSideStudio] = useState(true);

  // Mobile-specific states (Desktop keeps full view untouched)
  const [isMobile, setIsMobile] = useState(false);
  const [mobileCardExpanded, setMobileCardExpanded] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setShowSideStudio(false);
      } else {
        setShowSideStudio(true);
      }
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const currentService =
    siteConfig.services.find((s) => s.id === serviceId) || siteConfig.services[0];

  const toggleScope = (label) => {
    setSelectedScopes((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const scopesText = selectedScopes.join(", ") || "General Discussion";
    const msg = `Hi GyanDev! I visited your 3D Portfolio and would like to connect.%0A%0A*Name / Company:* ${clientName}%0A*Primary Interest:* ${currentService.title}%0A*Scope:* ${scopesText}%0A*Details:* ${clientVision}`;
    window.open(`https://wa.me/${siteConfig.profile.whatsappNumber}?text=${msg}`, "_blank");
  };

  const renderServiceIcon = (iconType) => {
    switch (iconType) {
      case "android":
        return <Smartphone className="w-4 h-4 text-lime-400" />;
      case "bot":
        return <Bot className="w-4 h-4 text-sky-400" />;
      case "screen":
        return <Monitor className="w-4 h-4 text-indigo-300" />;
      default:
        return <Box className="w-4 h-4" style={{ color: theme.primary }} />;
    }
  };

  const navItems = [
    { id: "home", label: "Home", icon: <Home className="w-3.5 h-3.5" /> },
    { id: "skills", label: "Skills & Milestones", icon: <Award className="w-3.5 h-3.5" /> },
    { id: "projects", label: "3D Projects", icon: <FolderKanban className="w-3.5 h-3.5" /> },
    { id: "contact", label: "Hire / Contact", icon: <Mail className="w-3.5 h-3.5" /> },
  ];

  const hasCompactMobileCard =
    isMobile &&
    !selectedProject &&
    !mobileCardExpanded &&
    (activeStation.id === "home" ||
      activeStation.id === "skills" ||
      activeStation.id === "contact");

  return (
    <div
      style={{ fontFamily: fontObj.family }}
      className="fixed inset-0 pointer-events-none z-30 flex flex-col justify-between p-3 md:p-5 overflow-hidden"
    >
      {/* TOP UNIFIED NAVIGATION BAR + MOBILE STUDIO DROPDOWN */}
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-2 pointer-events-auto z-50">
        <header
          style={{
            backgroundColor: theme.cardBg,
            borderColor: "rgba(255,255,255,0.12)",
          }}
          className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl border backdrop-blur-xl flex items-center justify-between gap-2 shadow-2xl"
        >
          <button
            type="button"
            onClick={() => {
              onCloseProject();
              onSelectStation("home");
              setMobileCardExpanded(false);
            }}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer"
          >
            <span
              style={{
                borderColor: theme.primary,
                boxShadow: `0 0 12px rgba(${theme.glowRgb}, 0.45)`,
              }}
              className="w-8 h-8 rounded-lg border flex items-center justify-center bg-black/60 font-black text-sm"
            >
              <span style={{ color: theme.primary }}>&#9651;</span>
            </span>
            <span className="text-base font-extrabold tracking-tight text-white">
              Gyan<span style={{ color: theme.primary }}>Dev</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1.5 text-xs font-semibold">
            {navItems.map((tab) => {
              const active = activeStation.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    onCloseProject();
                    onSelectStation(tab.id);
                  }}
                  style={{
                    backgroundColor: active ? `rgba(${theme.glowRgb}, 0.16)` : "transparent",
                    borderColor: active ? `rgba(${theme.glowRgb}, 0.55)` : "transparent",
                    color: active ? theme.primary : "#cbd5e1",
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border transition-all cursor-pointer hover:text-white"
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setShowSideStudio((prev) => !prev)}
              style={{
                borderColor: `rgba(${theme.glowRgb}, 0.55)`,
                color: theme.primary,
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border bg-black/70 text-[11px] font-bold cursor-pointer active:scale-95 transition-transform"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{showSideStudio ? "Hide Studio" : "Theme & Font"}</span>
            </button>

            <div
              style={{
                borderColor: theme.primary,
                color: theme.primary,
              }}
              className="w-8 h-8 rounded-full border-2 bg-black/70 flex items-center justify-center text-xs font-black"
            >
              {siteConfig.profile.initials}
            </div>
          </div>
        </header>

        {/* MOBILE-ONLY TOUCH-FRIENDLY THEME & FONT BAR */}
        {isMobile && showSideStudio && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              backgroundColor: theme.cardBg,
              borderColor: `rgba(${theme.glowRgb}, 0.45)`,
            }}
            className="w-full p-3 rounded-2xl border backdrop-blur-2xl shadow-2xl space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-300">
                <Palette className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                <span>3D Color:</span>
                <span style={{ color: theme.primary }}>{theme.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowSideStudio(false)}
                className="p-1 rounded-lg bg-white/10 text-zinc-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {Object.entries(siteConfig.themes).map(([key, val]) => {
                const isSelected = key === currentTheme;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectTheme(key)}
                    style={{
                      borderColor: isSelected ? "#ffffff" : "rgba(255,255,255,0.18)",
                      backgroundColor: isSelected ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.5)",
                    }}
                    className="px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 shrink-0 active:scale-95 transition-transform"
                  >
                    <span
                      style={{
                        backgroundColor: val.swatch,
                        boxShadow: isSelected ? `0 0 10px ${val.swatch}` : "none",
                      }}
                      className="w-3.5 h-3.5 rounded-full block"
                    />
                    <span className="text-[10px] font-bold text-white">{val.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pt-1 border-t border-white/10">
              <Type className="w-3.5 h-3.5 shrink-0 mr-1" style={{ color: theme.primary }} />
              {Object.entries(siteConfig.fonts).map(([fKey, fVal]) => {
                const isActiveFont = fKey === currentFont;
                return (
                  <button
                    key={fKey}
                    type="button"
                    onClick={() => onSelectFont(fKey)}
                    style={{
                      fontFamily: fVal.family,
                      backgroundColor: isActiveFont
                        ? `rgba(${theme.glowRgb}, 0.25)`
                        : "rgba(255,255,255,0.05)",
                      borderColor: isActiveFont ? theme.primary : "rgba(255,255,255,0.12)",
                      color: isActiveFont ? theme.primary : "#e4e4e7",
                    }}
                    className="px-2.5 py-1 rounded-lg border text-[10px] font-bold shrink-0 active:scale-95 transition-transform"
                  >
                    {fVal.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      {/* MIDDLE WORKSPACE */}
      <div
        className={`w-full max-w-7xl mx-auto flex justify-between gap-4 ${
          hasCompactMobileCard ? "mt-1 mb-auto items-start" : "my-auto items-center"
        }`}
      >
        <AnimatePresence mode="wait">
          {/* =========================================================
              ZONE 01: HOME HERO 3D CARD
             ========================================================= */}
          {activeStation.id === "home" && !selectedProject && (
            <motion.div
              key="zone-home"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28 }}
              className={isMobile ? "w-full" : ""}
            >
              {isMobile && !mobileCardExpanded ? (
                <div
                  onClick={() => setMobileCardExpanded(true)}
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: `rgba(${theme.glowRgb}, 0.55)`,
                    boxShadow: `0 12px 30px rgba(0,0,0,0.7), 0 0 18px rgba(${theme.glowRgb}, 0.2)`,
                  }}
                  className="pointer-events-auto w-full p-3.5 rounded-2xl border backdrop-blur-xl flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-transform"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                      <span
                        style={{ color: theme.primary }}
                        className="text-[10px] font-extrabold uppercase tracking-wider truncate"
                      >
                        {siteConfig.profile.roleBadge}
                      </span>
                    </div>
                    <h2 className="text-base font-black text-white leading-tight mt-0.5 truncate">
                      Hi, I&apos;m <span style={{ color: theme.primary }}>{siteConfig.profile.brandName}</span>
                    </h2>
                    <p className="text-[11px] text-zinc-300 truncate">{siteConfig.profile.headline}</p>
                  </div>

                  <button
                    type="button"
                    style={{
                      backgroundColor: `rgba(${theme.glowRgb}, 0.18)`,
                      borderColor: theme.primary,
                      color: theme.primary,
                    }}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[10px] font-black"
                  >
                    <span>Details</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <Card3DContainer theme={theme} className="w-full max-w-[420px] p-4 sm:p-5 md:p-6 space-y-3.5 sm:space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      style={{
                        color: theme.primary,
                        borderColor: `rgba(${theme.glowRgb}, 0.45)`,
                        backgroundColor: `rgba(${theme.glowRgb}, 0.1)`,
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold tracking-wider"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{siteConfig.profile.roleBadge}</span>
                    </div>

                    {isMobile && (
                      <button
                        type="button"
                        onClick={() => setMobileCardExpanded(false)}
                        style={{
                          borderColor: `rgba(${theme.glowRgb}, 0.45)`,
                          color: theme.primary,
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border bg-black/50 text-[10px] font-bold"
                      >
                        <span>Minimize</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div>
                    <h1 className="text-2xl md:text-3xl font-black text-white leading-tight">
                      Hi, I&apos;m <span style={{ color: theme.primary }}>{siteConfig.profile.brandName}</span>
                    </h1>
                    <p className="text-xs md:text-sm font-semibold text-zinc-200 mt-1">
                      {siteConfig.profile.headline}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                      {siteConfig.profile.subHeadline}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{siteConfig.profile.availability}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileCardExpanded(false);
                        onSelectStation("projects");
                      }}
                      style={{
                        backgroundColor: theme.primary,
                        color: "#09090b",
                        boxShadow: `0 0 20px rgba(${theme.glowRgb}, 0.5)`,
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black cursor-pointer hover:scale-105 transition-transform"
                    >
                      <span>Explore 3D Projects</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMobileCardExpanded(false);
                        onSelectStation("contact");
                      }}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold text-white border border-white/20 hover:bg-white/10 cursor-pointer transition-all"
                    >
                      Hire / Contact Me
                    </button>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-white/10 text-xs text-zinc-400">
                    <a
                      href={siteConfig.profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <GitBranch className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                      <span>GitHub</span>
                    </a>
                    <span>&bull;</span>
                    <a
                      href={`mailto:${siteConfig.profile.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: theme.primary }} />
                      <span className="truncate">{siteConfig.profile.email}</span>
                    </a>
                  </div>
                </Card3DContainer>
              )}
            </motion.div>
          )}

          {/* =========================================================
              ZONE 02: SKILLS & MILESTONES 3D CARD
             ========================================================= */}
          {activeStation.id === "skills" && !selectedProject && (
            <motion.div
              key="zone-skills"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28 }}
              className={isMobile ? "w-full" : "w-full max-w-[430px]"}
            >
              {isMobile && !mobileCardExpanded ? (
                <div
                  onClick={() => setMobileCardExpanded(true)}
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: `rgba(${theme.glowRgb}, 0.55)`,
                    boxShadow: `0 12px 30px rgba(0,0,0,0.7), 0 0 18px rgba(${theme.glowRgb}, 0.2)`,
                  }}
                  className="pointer-events-auto w-full p-3.5 rounded-2xl border backdrop-blur-xl flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-transform"
                >
                  <div className="min-w-0">
                    <div
                      style={{ color: theme.primary }}
                      className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider"
                    >
                      <Code2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Core Stack &amp; Milestones</span>
                    </div>
                    <h2 className="text-base font-black text-white leading-tight mt-0.5 truncate">
                      Skills &amp; Key Achievements
                    </h2>
                    <p className="text-[11px] text-zinc-300 truncate">
                      {siteConfig.skillsList.slice(0, 4).join(" • ")}...
                    </p>
                  </div>

                  <button
                    type="button"
                    style={{
                      backgroundColor: `rgba(${theme.glowRgb}, 0.18)`,
                      borderColor: theme.primary,
                      color: theme.primary,
                    }}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[10px] font-black"
                  >
                    <span>Details</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <Card3DContainer theme={theme} className="w-full max-w-[430px] p-4 sm:p-5 space-y-3 sm:space-y-3.5 max-h-[68vh] overflow-y-auto">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      style={{ color: theme.primary }}
                      className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest"
                    >
                      <Code2 className="w-4 h-4" />
                      <span>Core Stack &amp; Milestones</span>
                    </div>

                    {isMobile && (
                      <button
                        type="button"
                        onClick={() => setMobileCardExpanded(false)}
                        style={{
                          borderColor: `rgba(${theme.glowRgb}, 0.45)`,
                          color: theme.primary,
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border bg-black/50 text-[10px] font-bold"
                      >
                        <span>Minimize</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {siteConfig.skillsList.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          borderColor: `rgba(${theme.glowRgb}, 0.35)`,
                          backgroundColor: "rgba(0,0,0,0.45)",
                        }}
                        className="px-2.5 py-1 rounded-lg border text-[10px] font-semibold text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {siteConfig.achievements.map((item) => (
                      <div
                        key={item.title}
                        className="p-2.5 rounded-xl bg-black/50 border border-white/10"
                      >
                        <div style={{ color: theme.primary }} className="text-[10px] font-extrabold">
                          {item.metric}
                        </div>
                        <div className="text-xs font-bold text-white mt-0.5">{item.title}</div>
                        <p className="text-[10px] text-zinc-400 mt-1 leading-snug">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </Card3DContainer>
              )}
            </motion.div>
          )}

          {/* =========================================================
              ZONE 03: 3D PROJECTS
             ========================================================= */}
          {activeStation.id === "projects" && !selectedProject && (
            <div key="zone-projects-spacer" className="w-1" />
          )}

          {/* =========================================================
              ZONE 04: HIRE & CONTACT 3D CARD
             ========================================================= */}
          {activeStation.id === "contact" && !selectedProject && (
            <motion.div
              key="zone-contact"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28 }}
              className={isMobile ? "w-full" : "w-full max-w-[425px]"}
            >
              {isMobile && !mobileCardExpanded ? (
                <div
                  onClick={() => setMobileCardExpanded(true)}
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: `rgba(${theme.glowRgb}, 0.55)`,
                    boxShadow: `0 12px 30px rgba(0,0,0,0.7), 0 0 18px rgba(${theme.glowRgb}, 0.2)`,
                  }}
                  className="pointer-events-auto w-full p-3.5 rounded-2xl border backdrop-blur-xl flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-transform"
                >
                  <div className="min-w-0">
                    <div
                      style={{ color: theme.primary }}
                      className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider"
                    >
                      <span>&#128640;</span>
                      <span>Direct Launchpad</span>
                    </div>
                    <h2 className="text-base font-black text-white leading-tight mt-0.5 truncate">
                      Start a Project or Hire Me
                    </h2>
                    <p className="text-[11px] text-zinc-300 truncate">
                      Connect via WhatsApp or Email &bull; Fast Response
                    </p>
                  </div>

                  <button
                    type="button"
                    style={{
                      backgroundColor: `rgba(${theme.glowRgb}, 0.18)`,
                      borderColor: theme.primary,
                      color: theme.primary,
                    }}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[10px] font-black"
                  >
                    <span>Details</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <Card3DContainer theme={theme} className="w-full max-w-[425px] p-4 md:p-5 space-y-2.5 sm:space-y-3 max-h-[68vh] overflow-y-auto">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-base font-extrabold text-white">
                        <span style={{ color: theme.primary }}>&#128640;</span>
                        <span>Start a Project or Hire Me</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Select your requirement to connect directly via WhatsApp or Email
                      </p>
                    </div>

                    {isMobile && (
                      <button
                        type="button"
                        onClick={() => setMobileCardExpanded(false)}
                        style={{
                          borderColor: `rgba(${theme.glowRgb}, 0.45)`,
                          color: theme.primary,
                        }}
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border bg-black/50 text-[10px] font-bold"
                      >
                        <span>Minimize</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleInquirySubmit} className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      {siteConfig.services.map((srv) => {
                        const active = srv.id === serviceId;
                        return (
                          <button
                            type="button"
                            key={srv.id}
                            onClick={() => setServiceId(srv.id)}
                            style={{
                              backgroundColor: active
                                ? `rgba(${theme.glowRgb}, 0.15)`
                                : "rgba(255,255,255,0.03)",
                              borderColor: active ? theme.primary : "rgba(255,255,255,0.12)",
                              boxShadow: active
                                ? `0 0 16px rgba(${theme.glowRgb}, 0.25)`
                                : "none",
                            }}
                            className="relative p-2.5 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-2.5"
                          >
                            {active && (
                              <span
                                style={{ backgroundColor: theme.primary, color: "#09090b" }}
                                className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center"
                              >
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                            )}
                            <div className="shrink-0">{renderServiceIcon(srv.icon)}</div>
                            <div className="min-w-0 pr-3">
                              <div className="text-[11px] font-bold text-white leading-tight truncate">
                                {srv.title}
                              </div>
                              <div className="text-[9px] text-zinc-400 mt-0.5 truncate">
                                {srv.subtitle}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {scopeOptions.map((label) => {
                        const checked = selectedScopes.includes(label);
                        return (
                          <button
                            type="button"
                            key={label}
                            onClick={() => toggleScope(label)}
                            style={{
                              borderColor: checked ? theme.primary : "rgba(255,255,255,0.12)",
                              backgroundColor: checked
                                ? `rgba(${theme.glowRgb}, 0.18)`
                                : "rgba(255,255,255,0.03)",
                              color: checked ? theme.primary : "#d4d4d8",
                            }}
                            className="px-2.5 py-1 rounded-full border text-[10px] font-semibold cursor-pointer transition-all"
                          >
                            {checked ? "✓ " : "+ "}
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Your Name / Company / Recruiter *"
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-black/55 border border-white/12 text-xs text-white placeholder-zinc-500 focus:outline-none"
                      />
                    </div>

                    <div className="relative">
                      <MessageSquare className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5" />
                      <textarea
                        rows={2}
                        required
                        value={clientVision}
                        onChange={(e) => setClientVision(e.target.value)}
                        placeholder="Tell me about your project idea, timeline, or job role... *"
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-black/55 border border-white/12 text-xs text-white placeholder-zinc-500 focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t border-white/10">
                      <div className="text-[11px] text-zinc-300 font-semibold">
                        Fast Response &bull; Direct Chat
                      </div>

                      <button
                        type="submit"
                        style={{
                          backgroundColor: theme.primary,
                          color: "#09090b",
                          boxShadow: `0 0 22px rgba(${theme.glowRgb}, 0.55)`,
                        }}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer hover:scale-105 transition-transform"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Inquiry</span>
                      </button>
                    </div>
                  </form>
                </Card3DContainer>
              )}
            </motion.div>
          )}

          {/* PROJECT INSPECTOR 3D MODAL */}
          {selectedProject && (
            <motion.div
              key="project-modal"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="mx-auto w-full max-w-[440px]"
            >
              <Card3DContainer theme={theme} className="w-full p-4 sm:p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span style={{ color: theme.primary }} className="text-[10px] font-bold uppercase">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-white mt-0.5">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onCloseProject}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">{selectedProject.summary}</p>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-black/55 border border-white/10 text-[10px] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      onCloseProject();
                      onSelectStation("contact");
                    }}
                    style={{ backgroundColor: theme.primary, color: "#09090b" }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-black cursor-pointer"
                  >
                    <span>Build Similar</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Card3DContainer>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DESKTOP RIGHT SIDE FLOATING COLOR & FONT CUSTOMIZER DOCK */}
        {!isMobile && showSideStudio && (
          <aside
            style={{
              backgroundColor: theme.cardBg,
              borderColor: `rgba(${theme.glowRgb}, 0.35)`,
            }}
            className="pointer-events-auto hidden md:flex flex-col gap-3 p-3 rounded-2xl border backdrop-blur-2xl shadow-2xl w-44 shrink-0"
          >
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                <Palette className="w-3 h-3" style={{ color: theme.primary }} />
                <span>3D Colors</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {Object.entries(siteConfig.themes).map(([key, val]) => {
                  const isSelected = key === currentTheme;
                  return (
                    <button
                      key={key}
                      type="button"
                      title={val.name}
                      onClick={() => onSelectTheme(key)}
                      style={{
                        borderColor: isSelected ? "#ffffff" : "rgba(255,255,255,0.15)",
                        backgroundColor: "rgba(0,0,0,0.5)",
                      }}
                      className="p-1.5 rounded-lg border flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                    >
                      <span
                        style={{
                          backgroundColor: val.swatch,
                          boxShadow: isSelected ? `0 0 10px ${val.swatch}` : "none",
                        }}
                        className="w-4 h-4 rounded-full block"
                      />
                    </button>
                  );
                })}
              </div>
              <div
                style={{ color: theme.primary }}
                className="text-[10px] font-bold mt-1.5 truncate"
              >
                {theme.name}
              </div>
            </div>

            <div className="h-px bg-white/10" />

            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                <Type className="w-3 h-3" style={{ color: theme.primary }} />
                <span>Font Style</span>
              </div>
              <div className="flex flex-col gap-1">
                {Object.entries(siteConfig.fonts).map(([fKey, fVal]) => {
                  const isActiveFont = fKey === currentFont;
                  return (
                    <button
                      key={fKey}
                      type="button"
                      onClick={() => onSelectFont(fKey)}
                      style={{
                        fontFamily: fVal.family,
                        backgroundColor: isActiveFont
                          ? `rgba(${theme.glowRgb}, 0.2)`
                          : "rgba(255,255,255,0.03)",
                        borderColor: isActiveFont
                          ? theme.primary
                          : "rgba(255,255,255,0.08)",
                        color: isActiveFont ? theme.primary : "#d4d4d8",
                      }}
                      className="px-2.5 py-1 rounded-lg border text-[11px] font-semibold text-left cursor-pointer transition-all"
                    >
                      {fVal.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* BOTTOM DOCK */}
      <footer className="w-full max-w-6xl mx-auto flex items-center justify-between gap-3 pointer-events-auto z-50">
        <div
          style={{
            backgroundColor: theme.cardBg,
            borderColor: `rgba(${theme.glowRgb}, 0.55)`,
            boxShadow: `0 0 16px rgba(${theme.glowRgb}, 0.25)`,
          }}
          className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border backdrop-blur-xl text-xs font-black shrink-0"
        >
          <span
            style={{
              color: theme.primary,
              transform: `rotate(${compassAngle}deg)`,
            }}
            className="transition-transform duration-150"
          >
            N
          </span>
        </div>

        <div
          style={{
            backgroundColor: theme.cardBg,
            borderColor: "rgba(255,255,255,0.12)",
          }}
          className="flex-1 max-w-3xl mx-auto flex items-center justify-between gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl border backdrop-blur-xl shadow-2xl overflow-x-auto"
        >
          <div className="hidden md:flex items-center gap-1.5 text-[11px] font-bold text-zinc-400 pr-2">
            <Compass className="w-4 h-4" style={{ color: theme.primary }} />
            <span>3D ZONES:</span>
          </div>

          {siteConfig.stations.map((station) => {
            const isCurrent = activeStation.id === station.id;
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => {
                  onCloseProject();
                  onSelectStation(station.id);
                  setMobileCardExpanded(false);
                }}
                style={{
                  backgroundColor: isCurrent ? theme.primary : "transparent",
                  color: isCurrent ? "#09090b" : "#e4e4e7",
                  boxShadow: isCurrent
                    ? `0 0 18px rgba(${theme.glowRgb}, 0.5)`
                    : "none",
                }}
                className="px-3 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer hover:bg-white/10"
              >
                {station.label}
              </button>
            );
          })}
        </div>
      </footer>
    </div>
  );
}