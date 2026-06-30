import React, { useState } from "react";
import { Phone, Clock, MessageSquare, Menu, X } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = "https://wa.me/5545991237494?text=Ol%C3%A1%2C%20estou%20com%20um%20problema%20de%20entupimento%20e%20preciso%20de%20um%20or%C3%A7amento%2C%20poderia%20me%20ajudar%3F";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sky-100 bg-white/95 backdrop-blur-md">
      {/* Top emergency topbar */}
      <div className="bg-brand-slate-dark py-2 text-white px-4 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-500"></span>
            <span className="font-semibold tracking-wide uppercase">Emergência 24 Horas</span>
            <span className="hidden md:inline text-brand-slate-light">| Cascavel - PR e Região</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-bold text-sky-300 hover:text-sky-200 transition-colors">
              <Phone className="h-4.5 w-4.5" />
              <span>(45) 99123-7494</span>
            </a>
            <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <Clock className="h-4.5 w-4.5 text-sky-400" />
              <span>Atendimento Domingos e Feriados</span>
            </div>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 px-4 md:p-5 md:px-8" aria-label="Global">
        {/* DM DESENTUPIDORA LOGO */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="flex items-center h-12">
            <svg 
              viewBox="0 0 500 130" 
              className="h-10 sm:h-12 w-auto" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              id="dm-logo-svg"
            >
              {/* Droplet + Pipe Logo Mark */}
              <g transform="translate(10, 0)">
                {/* Outer Droplet Outline */}
                <path 
                  d="M48 110C16 110 5 85 5 56C5 30 25 10 38 2C40 0.5 42 1 42 3C32 20 40 45 40 56C40 68 45 72 49 72C50 72 50.5 73 50 74C49 78 48 95 48 110Z" 
                  fill="#0ea5e9" 
                  opacity="0.85" 
                />
                {/* Main Droplet with internal Flanged Pipe profile */}
                <path 
                  d="M75 110C42 110 35 84 35 55C35 25 58 10 74 2C76 0.5 77.5 1.5 77 3C68 22 75 42 75 55C75 70 82 74 86 74C87 74 87.5 75.5 86.5 76C82.5 80.5 75 92 75 110Z" 
                  fill="#0ea5e9" 
                />
                {/* Flanged pipe spacer connection */}
                <rect x="48" y="74" width="28" height="5" rx="1.5" fill="white" />
                <rect x="58" y="70" width="8" height="13" rx="1" fill="white" />
              </g>

              {/* Lowercase 'dm' Typography */}
              {/* 'd' in sky blue */}
              <path 
                d="M175 20V60C175 68.8 171.4 75 158 75C144.6 75 140 67 140 56C140 45 145.4 36 158 36C163.6 36 166.5 38 168.5 40V23C168.5 17 172.5 13 179 13C185 13 189 17 189 23V88C189 94 185 98 179 98C173 98 169 94 169 88V84C165 91 155 96 142 96C118 96 102 78 102 54C102 30 118 12 142 12C155 12 165 17 169 24V20C169 15 172.5 10.5 177.5 10.5C182.5 10.5 175 15 175 20Z" 
                fill="#0ea5e9"
              />
              
              {/* 'm' in slate blue-gray */}
              <path 
                d="M208 44C208 34 216.5 28.5 225.5 28.5C235.5 28.5 241 34.5 242 45V88C242 94 238 98 232 98C226 98 222 94 222 88V49C222 44.5 219 41.5 214.5 41.5C210 41.5 206 45 206 50V88C206 94 202 98 196 98C190 98 186 94 186 88V34C186 28 190.5 24.5 196.5 24.5C202.5 24.5 206 28 206 34V38C211.5 29.5 221.5 24.5 231.5 24.5C241.5 24.5 251.5 30 256.5 41C262 29.5 273.5 24.5 283.5 24.5C304 24.5 316.5 38.5 316.5 60V88C316.5 94 312.5 98 306.5 98C300.5 98 296.5 94 296.5 88V63C296.5 48.5 288.5 41.5 277.5 41.5C266.5 41.5 258 48.5 258 63V88C258 94 254 98 248 98C242 98 238 94 238 88V49C238 44.5 238 44.5 238 49Z" 
                fill="#5c7e91"
              />

              {/* Spaced "DESENTUPIDORA" Subtitle */}
              <text 
                x="102" 
                y="125" 
                fill="#5c7e91" 
                fontFamily="system-ui, -apple-system, sans-serif" 
                fontWeight="bold" 
                fontSize="27" 
                letterSpacing="10.5"
              >
                DESENTUPIDORA
              </text>
            </svg>
          </div>
        </a>

        {/* Desktop actions and links */}
        <div className="hidden lg:flex items-center gap-8">
          <a href="#servicos" className="text-sm font-semibold leading-6 text-slate-600 hover:text-brand-blue transition-colors">
            Serviços
          </a>
          <a href="#sobre" className="text-sm font-semibold leading-6 text-slate-600 hover:text-brand-blue transition-colors">
            Quem Somos
          </a>
          <a href="#galeria" className="text-sm font-semibold leading-6 text-slate-600 hover:text-brand-blue transition-colors">
            Galeria de Fotos
          </a>
          <a href="#depoimentos" className="text-sm font-semibold leading-6 text-slate-600 hover:text-brand-blue transition-colors">
            Depoimentos
          </a>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <a
            id="header-chat-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-600 shadow-xs hover:bg-emerald-100 transition-all cursor-pointer border border-emerald-200/50"
          >
            <MessageSquare className="h-4.5 w-4.5" />
            <span>Falar no WhatsApp</span>
          </a>
          
          <a
            id="header-phone-btn"
            href={`tel:5545991237494`}
            className="rounded-xl bg-brand-blue px-4 py-2.5 text-sm font-bold text-white shadow-md hover:bg-brand-blue-dark transition-all cursor-pointer"
          >
            Ligar Agora
          </a>
        </div>

        {/* Hamburger menu */}
        <div className="flex lg:hidden gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-xl bg-emerald-50 p-2.5 text-emerald-600 hover:bg-emerald-100 transition-all"
            title="Falar no WhatsApp"
          >
            <MessageSquare className="h-5.5 w-5.5" />
          </a>
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-slate-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Abrir menu principal</span>
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Slide */}
      {mobileMenuOpen && (
        <div className="lg:hidden animate-fade-in border-t border-sky-50 bg-white shadow-xl">
          <div className="space-y-1 px-4 py-6">
            <a
              href="#servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-slate-700 hover:bg-slate-50"
            >
              Nossos Serviços
            </a>
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-slate-700 hover:bg-slate-50"
            >
              Quem Somos
            </a>
            <a
              href="#galeria"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-slate-700 hover:bg-slate-50"
            >
              Galeria de Fotos
            </a>
            <a
              href="#depoimentos"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-slate-700 hover:bg-slate-50"
            >
              Clientes satisfeitos
            </a>
            
            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-50 py-3 text-sm font-bold text-emerald-700 border border-emerald-100"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Conversar no WhatsApp</span>
              </a>
              
              <a
                href="tel:45991237494"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-brand-blue py-3 text-sm font-bold text-white shadow-xs"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>Chamar Emergência 24h</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

