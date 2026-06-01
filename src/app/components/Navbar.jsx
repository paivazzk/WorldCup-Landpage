"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 ${scrolled ? "bg-[#0a0a0a]/95 backdrop-blur-sm" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-sm">
            <Image
              src="/logo-selecao.png"
              alt="CBF Logo"
              width={25}
              height={25}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[#FFD700] font-barlow text-[10px] font-semibold tracking-widest leading-none">
              CBF
            </span>
            <span className="text-white font-barlow font-bold text-sm tracking-wider leading-tight">
              SELEÇÃO BRASILEIRA
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#inicio">
            <p>inicio</p>
          </a>

          <a href="#jogadores">
            <p>jogadores</p>
          </a>

          <a href="#estatisticas">
            <p>estatísticas</p>
          </a>

          <a href="#titulos">
            <p>títulos</p>
          </a>
        </div>
      </div>
    </nav>
  );
}
