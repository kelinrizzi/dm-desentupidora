import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Droplet, Layers, TriangleAlert, Wrench, Sparkles, MessageSquare } from "lucide-react";
import { SERVICES_DATA } from "../data";

// Helper to map string names to Lucide Icon components
function getIconComponent(iconName: string) {
  switch (iconName) {
    case "Layers":
      return <Layers className="h-6 w-6 text-brand-blue" />;
    case "ShieldAlert":
      return <TriangleAlert className="h-6 w-6 text-brand-blue" />;
    case "Wrench":
      return <Wrench className="h-6 w-6 text-brand-blue" />;
    case "Droplets":
    default:
      return <Droplet className="h-6 w-6 text-brand-blue" />;
  }
}

export default function RotatingBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const whatsappUrl = "https://wa.me/5545991237494?text=Ol%C3%A1%2C%20estou%20com%20um%20problema%20de%20entupimento%20e%20preciso%20de%20um%20or%C3%A7amento%2C%20poderia%20me%20ajudar%3F";

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex, isHovered]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SERVICES_DATA.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SERVICES_DATA.length) % SERVICES_DATA.length);
  };

  const currentService = SERVICES_DATA[currentIndex];

  return (
    <section 
      id="hero-banner"
      className="relative w-full overflow-hidden bg-radial from-slate-900 to-slate-950 py-16 md:py-24 text-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Absolute clean geometric accent lines for corporate technical atmosphere */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0ea5e9_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-blue/20 blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-brand-slate/20 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-1.5 w-6 rounded bg-brand-blue"></div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-sky-400 flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> Nossos Serviços Especializados em Cascavel PR e Região
          </span>
        </div>

        <div className="min-h-[420px] md:min-h-[380px] lg:min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/10">
                    {getIconComponent(currentService.icon)}
                  </div>
                  <span className="text-sm font-bold tracking-wide text-zinc-300">
                    Atendimento Rápido 24h
                  </span>
                </div>

                <h1 className="text-3.5xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-300">
                    {currentService.title}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
                  {currentService.longDescription}
                </p>

                {/* Benefits Badges */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue/15 border border-brand-blue/30 px-3 py-1 text-xs font-semibold text-sky-300">
                    ✓ Atendimento 24h
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                    ✓ Equipe Especializada
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-300">
                    ✓ Sem Quebra-Quebra
                  </span>
                </div>

                {/* Call-to-actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-4.5 text-base font-bold transition-all shadow-lg shadow-emerald-600/20 cursor-pointer hover:scale-[1.02]"
                    id="hero-whatsapp-btn"
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span>Chamar no WhatsApp</span>
                  </a>

                  <a
                    href="tel:45991237494"
                    className="flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white px-6 py-4.5 text-base font-semibold transition-all cursor-pointer"
                  >
                    <span>Ligar (45) 99123-7494</span>
                  </a>
                </div>
              </div>

              {/* Dynamic Image frame */}
              <div className="lg:col-span-5 relative">
                <div className="aspect-16/10 lg:aspect-4/3 w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/5 relative z-10">
                  <img
                    referrerPolicy="no-referrer"
                    src={currentService.image}
                    alt={currentService.title}
                    className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-xl">
                    <p className="text-xs font-semibold text-sky-400">Serviço com Laudo Técnico</p>
                    <p className="text-sm font-extrabold text-white">Cascavel - PR e Região</p>
                  </div>
                </div>

                {/* Shadow decoration behind image */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-500 opacity-20 blur-xl"></div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Indicator dots & Buttons */}
        <div className="flex items-center justify-between mt-12 pt-6 border-t border-white/10">
          {/* Navigation dots */}
          <div className="flex gap-2">
            {SERVICES_DATA.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-8 bg-brand-blue" : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
                title={`Ir para ${service.title}`}
              />
            ))}
          </div>

          {/* Stepper controls */}
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              className="flex items-center justify-center h-10 w-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
              title="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="flex items-center justify-center h-10 w-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
              title="Próximo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

