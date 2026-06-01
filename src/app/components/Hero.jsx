"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0a0a]"
    >
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/background.svg"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-center opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto xl:ml-40 px-6 pt-32 pb-16 w-full">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700]" />
            <span className="text-[#FFD700] font-barlow text-xs tracking-[0.3em] uppercase font-semibold">
              Copa do Mundo 2026
            </span>
          </div>

          <h1 className="font-barlow font-black uppercase leading-none mb-8">
            <span
              className="block text-white"
              style={{ fontSize: "clamp(72px, 12vw, 160px)" }}
            >
              RUMO
            </span>
            <span
              className="block text-[#FFD700]"
              style={{ fontSize: "clamp(72px, 12vw, 160px)" }}
            >
              AO HEXA
            </span>
          </h1>

          <p className="text-gray-400 font-inter text-base leading-relaxed max-w-md mb-10">
            A camisa mais vencedora da história do futebol volta a vestir a
            esperança de um país. Conheça a geração que carrega o peso de
            Silicon estrelas — e a fome por uma sexta.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#jogadores"
              className="inline-flex items-center gap-2 bg-[#FFD700] text-black font-barlow font-bold text-sm tracking-widest px-8 py-4 uppercase hover:bg-yellow-400"
            >
              Conheça os Jogadores
              <span className="text-lg">↘</span>
            </a>
            <a
              href="#titulos"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-barlow font-bold text-sm tracking-widest px-8 py-4 uppercase hover:border-[#FFD700] hover:text-[#FFD700]"
            >
              5 Estrelas, Uma História
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
