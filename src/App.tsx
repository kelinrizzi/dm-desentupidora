import React, { useState } from "react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  MessageSquare, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Zap, 
  Video,
  ThumbsUp,
  CheckCircle,
  PhoneCall
} from "lucide-react";
import Header from "./components/Header";
import RotatingBanner from "./components/RotatingBanner";
import { TESTIMONIALS_DATA, GALLERY_DATA } from "./data";

export default function App() {
  // Navigation / UI States
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const whatsappUrl = "https://wa.me/5545991237494?text=Ol%C3%A1%2C%20estou%20com%20um%20problema%20de%20entupimento%20e%20preciso%20de%20um%20or%C3%A7amento%2C%20poderia%20me%20ajudar%3F";
  const phoneNumber = "(45) 99123-7494";
  const phoneCallHref = "tel:45991237494";

  // Filtering Gallery
  const categories = ["Todos", "Esgoto", "Caixa de Gordura", "Pias", "Vasos"];
  const filteredGallery = activeCategory === "Todos" 
    ? GALLERY_DATA 
    : GALLERY_DATA.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      
      {/* Header containing custom responsive brand & quick controls */}
      <Header />

      {/* SECTION 1: BOLD TYPOGRAPHY HERO INTRODUCTION */}
      <section className="service-banner relative min-h-[460px] flex items-center px-6 md:px-12 py-16 overflow-hidden shrink-0 text-white border-b border-sky-950 bg-slate-900">
        <div className="absolute inset-0 bg-[#0A2E50]/80 mix-blend-multiply"></div>
        {/* Abstract futuristic water pipelines vectors layout */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none hidden lg:block">
          <svg className="w-full h-full text-sky-400" fill="none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,20 C30,20 40,40 70,40 C80,40 90,60 100,60 M0,50 C30,50 30,70 70,70 C90,70 95,90 100,90" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
            <circle cx="70" cy="40" r="2" fill="currentColor" />
            <circle cx="70" cy="70" r="2" fill="currentColor" />
          </svg>
        </div>

        <div className="z-10 w-full lg:w-3/4 mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/20 border border-sky-400/40 rounded-full text-xs font-black uppercase text-sky-300 tracking-wider mb-6">
            <span className="inline-block h-2 w-2 animate-ping rounded-full bg-emerald-500"></span>
            ATENDIMENTO EM CASCAVEL - PR • PLANTÃO 24 HORAS
          </div>

          <h1 className="font-display text-5xl sm:text-[80px] md:text-[100px] text-white leading-[0.85] uppercase tracking-tighter -ml-1">
            DESENTUPIDORA<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-200">
              CASCAVEL PR
            </span>
          </h1>

          <p className="text-sky-100 mt-6 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
            Especialistas em desentupimento de pias, ralos, vasos sanitários, caixas de gordura e redes de esgoto. Equipamentos modernos que evitam o quebra-quebra de pisos e paredes!
          </p>

          {/* Quick numbers / Trust signals row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10 max-w-3xl">
            <div>
              <p className="text-2xl md:text-3.5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-white leading-none">Profissional</p>
              <p className="text-slate-300 text-xs mt-1 uppercase font-semibold tracking-wider">Equipe altamente qualificada</p>
            </div>
            <div>
              <p className="text-2xl md:text-3.5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-white leading-none">Plantão</p>
              <p className="text-slate-300 text-xs mt-1 uppercase font-semibold tracking-wider">Disponível Sábados e Domingos</p>
            </div>
            <div>
              <p className="text-2xl md:text-3.5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-white leading-none">Rápido</p>
              <p className="text-slate-300 text-xs mt-1 uppercase font-semibold tracking-wider">Chegada rápida no local</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl uppercase tracking-widest text-center text-sm shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <MessageSquare className="h-5 w-5" />
              Solicitar Orçamento no WhatsApp
            </a>
            <a 
              href={phoneCallHref}
              className="px-8 py-4 bg-transparent hover:bg-white/10 text-white font-black border-2 border-white/20 rounded-xl uppercase tracking-widest text-center text-sm transition-all flex items-center justify-center gap-2"
            >
              <Phone className="h-5 w-5 text-sky-400" />
              Ligar Agora: {phoneNumber}
            </a>
          </div>
        </div>

        {/* Dynamic giant background label emphasizing 24H service */}
        <div className="absolute right-[-40px] bottom-[-20px] opacity-[0.06] select-none pointer-events-none">
          <span className="font-display text-[260px] md:text-[380px] text-white leading-none">
            24H
          </span>
        </div>
      </section>

      {/* SECTION 2: ROTATING SERVICES BANNER */}
      <RotatingBanner />

      {/* SUB-SECTION: SERVIÇOS E PADRÃO DE EXCELÊNCIA */}
      <section className="bg-white py-16 px-6" id="sobre">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-black uppercase tracking-widest text-sky-600">Serviços Especializados</h2>
            <p className="text-3xl md:text-4.5xl font-extrabold text-[#0A2E50] tracking-tight mt-2">Soluções Completas com Garantia</p>
            <p className="text-slate-600 mt-3 text-base">Atendimento qualificado em toda a cidade de Cascavel - PR, com equipamentos modernos e técnicos especializados para resolver o seu problema rapidamente.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex gap-4">
              <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#0A2E50] text-lg">Documentação Ambiental e Fiscal</h3>
                <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">Fornecemos junto aos serviços prestados toda a documentação fiscal e ambiental necessária, como <strong>MTR (Manifesto de Transporte de Resíduos)</strong>, <strong>Nota Fiscal (NF)</strong>, <strong>Laudos Técnicos</strong> e <strong>Análises de Potabilidade</strong>.</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex gap-4">
              <div className="h-12 w-12 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                <Activity className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#0A2E50] text-lg">Reservatórios e Vazamentos</h3>
                <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">Limpeza e desinfecção profunda de reservatórios de água e caixas d'água. Oferecemos também manutenção especializada em vazamentos hidráulicos internos e em caixas d'água.</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex gap-4">
              <div className="h-12 w-12 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#0A2E50] text-lg">Fossas, Gordura e Desentupimento</h3>
                <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">Esvaziamento e manutenção completa de fossas sépticas, limpeza e raspagem de caixas de gordura com destinação ecológica, além de desentupimentos em geral de pias, vasos, ralos e redes de esgoto.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CONTENT LAYOUT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-12">
        
        {/* 1. PHOTO GALLERY SECTION WITH INTERACTIVE CATEGORIES */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-slate-100" id="galeria">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Trabalho Técnico de Qualidade</h2>
              <h3 className="text-3xl font-extrabold text-[#0A2E50] tracking-tight mt-1">Galeria de Resultados Reais</h3>
            </div>

            {/* Badges filter */}
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-tight transition-all cursor-pointer ${
                    activeCategory === cat 
                      ? "bg-sky-600 text-white" 
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div 
                key={item.id} 
                className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 transition-all hover:-translate-y-1 hover:shadow-md flex flex-col"
              >
                <div className="aspect-12/9 w-full relative overflow-hidden bg-slate-200">
                  <img 
                    referrerPolicy="no-referrer"
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 bg-black/70 text-sky-400 text-[9px] rounded-md uppercase font-extrabold tracking-wider">
                    {item.category}
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-sky-600 transition-colors">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredGallery.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm">
              Nenhum registro para esta categoria no momento. Fale com nossa equipe!
            </div>
          )}
        </div>

        {/* 2. TESTIMONIALS SECTION WITH RATING CARDS */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-slate-100" id="depoimentos">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Clientes Satisfeitos</h2>
              <h3 className="text-3xl font-extrabold text-[#0A2E50] mt-1 tracking-tight">Quem Já Usou, Comprova</h3>
            </div>
            <div className="flex gap-1.5">
              <button 
                onClick={() => setTestimonialIndex(prev => prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1)}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-sm hover:bg-slate-100 cursor-pointer transition-colors"
                title="Anterior"
              >
                ←
              </button>
              <button 
                onClick={() => setTestimonialIndex(prev => (prev + 1) % TESTIMONIALS_DATA.length)}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-sm hover:bg-slate-100 cursor-pointer transition-colors"
                title="Próximo"
              >
                →
              </button>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 relative">
            <div className="flex items-center gap-1 text-amber-500 mb-4">
              {[...Array(TESTIMONIALS_DATA[testimonialIndex].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-500" />
              ))}
            </div>

            <blockquote className="text-slate-700 italic text-base md:text-lg leading-relaxed">
              "{TESTIMONIALS_DATA[testimonialIndex].text}"
            </blockquote>

            <div className="flex items-center gap-3.5 mt-6 pt-6 border-t border-slate-150">
              <div className="h-12 w-12 rounded-full bg-slate-800 text-white font-extrabold flex items-center justify-center text-base shadow-xs">
                {TESTIMONIALS_DATA[testimonialIndex].avatar}
              </div>
              <div>
                <p className="text-sm font-black text-slate-950">{TESTIMONIALS_DATA[testimonialIndex].name}</p>
                <p className="text-xs font-bold text-sky-600 mt-0.5">
                  {TESTIMONIALS_DATA[testimonialIndex].role} • <span className="text-slate-400 font-normal">{TESTIMONIALS_DATA[testimonialIndex].serviceUsed}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. PREMIUM CENTRAL CALL TO ACTION (REPLACING THE FORMS AND CHATBOTS) */}
        <div className="bg-radial from-[#0c4a6e] to-[#0f172a] text-white rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-xl border border-sky-900" id="contato">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl"></div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Plantão Cascavel - Atendimento 24h</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Precisa de Orçamento para Desentupimento?
            </h2>
            
            <p className="text-base md:text-lg text-sky-100 max-w-xl mx-auto font-normal leading-relaxed">
              Fale diretamente conosco pelo WhatsApp ou Telefone. Respondemos na hora para agendar seu atendimento na cidade de Cascavel, PR!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4.5 text-base font-bold transition-all shadow-lg shadow-emerald-600/30 cursor-pointer hover:scale-[1.02]"
              >
                <MessageSquare className="h-5 w-5" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={phoneCallHref}
                className="flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl bg-sky-600 hover:bg-sky-500 text-white px-8 py-4.5 text-base font-bold transition-all shadow-lg shadow-sky-600/30 cursor-pointer hover:scale-[1.02]"
              >
                <PhoneCall className="h-5 w-5" />
                <span>Ligar: {phoneNumber}</span>
              </a>
            </div>

            <div className="pt-6 text-xs text-sky-300/80 flex items-center justify-center gap-6 flex-wrap">
              <span className="flex items-center gap-1.5">✓ Atendimento Rápido</span>
              <span className="flex items-center gap-1.5">✓ Equipe Especializada</span>
              <span className="flex items-center gap-1.5">✓ Suporte 24 Horas</span>
            </div>
          </div>
        </div>

      </main>

      {/* FLOAT CALLING CALL-TO-ACTION (Rapid phone touch screen control) */}
      <div className="fixed bottom-6 right-6 z-40">
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-5 py-4 rounded-full shadow-2xl transition-transform hover:scale-105"
        >
          <MessageSquare className="h-5 w-5 animate-pulse" />
          <span className="text-sm">WhatsApp Plantão</span>
        </a>
      </div>

      {/* D. FOOTER */}
      <footer className="bg-slate-900 border-t border-slate-950 pt-16 pb-8 px-6 md:px-12 text-slate-400">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display text-2xl text-white tracking-widest font-black">DM</span>
              <span className="text-sky-400 font-extrabold text-sm tracking-wide">DESENTUPIDORA</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Líder em atendimento técnico de desentupimento predial, residencial e comercial. Plantão emergencial 24 horas na cidade de Cascavel - PR e toda a região metropolitana.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
              <span className="text-xs font-semibold text-emerald-400 uppercase">Seguro e Garantido</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">Atendimento em Cascavel</h4>
            <ul className="space-y-2 text-xs">
              <li>📍 Centro e Áreas Comerciais</li>
              <li>📍 Região Norte / Floresta</li>
              <li>📍 Região Sul / Cascavel Velho</li>
              <li>📍 Região Leste / Brasília</li>
              <li>📍 Região Oeste / Coqueiral</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">Nossas Soluções</h4>
            <ul className="space-y-2 text-xs">
              <li>• Desentupimento de Pia</li>
              <li>• Desentupimento de Vaso Sanitário</li>
              <li>• Esgotamento de Caixa de Gordura</li>
              <li>• Raspagem Profunda de Esgotos</li>
              <li>• Hidrojateamento Pluvial</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">Contatos do Plantão</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2 text-emerald-400 font-extrabold py-1">
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp: {phoneNumber}</span>
              </li>
              <li className="flex items-center gap-2 py-1">
                <Clock className="h-4 w-4 text-sky-400" />
                <span>Atendimento 24 horas - 7 dias</span>
              </li>
              <li className="text-[10px] text-slate-500 leading-normal pt-2 border-t border-slate-800">
                DM Desentupidora Cascavel Ltda.<br />
                Atendimento Rápido e Seguro<br />
                Equipamento Rooter-Rotativo Profissional
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl border-t border-slate-800/80 mt-12 pt-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DM Desentupidora Cascavel. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
