'use client'

import { useEffect, useState } from 'react'
const jogadores = [
  {
    id: 1,
    nome: "Alisson",
    nomeCompleto: "Alisson Ramses Becker",
    camisa: 1,
    posicao: "GOLEIRO",
    clube: "Liverpool",
    idade: "33 anos",
    nacionalidade: "Brasileiro",
    altura: "1,93 m",
    pe: "Direito",
    titulos: 18,
    jogos: 540,
    gols: 1,
    assistencias: 1,
    biografia: "Um dos maiores goleiros da história do Brasil. Destaque no Liverpool e referência mundial pela segurança, reflexos e liderança.",
    imagem: "/alisson.png"
  },
  {
    id: 2,
    nome: "Ederson",
    nomeCompleto: "Ederson Santana de Moraes",
    camisa: 23,
    posicao: "GOLEIRO",
    clube: "Fenerbahçe",
    idade: "32 anos",
    nacionalidade: "Brasileiro",
    altura: "1,88 m",
    pe: "Esquerdo",
    titulos: 21,
    jogos: 520,
    gols: 0,
    assistencias: 6,
    biografia: "Conhecido pelo jogo com os pés revolucionário e pela precisão nos lançamentos. Ídolo da era Guardiola.",
    imagem: "/ederson.png"
  },
  {
    id: 3,
    nome: "Weverton",
    nomeCompleto: "Weverton Pereira da Silva",
    camisa: 12,
    posicao: "GOLEIRO",
    clube: "Grêmio",
    idade: "38 anos",
    nacionalidade: "Brasileiro",
    altura: "1,89 m",
    pe: "Direito",
    titulos: 15,
    jogos: 680,
    gols: 0,
    assistencias: 1,
    biografia: "Veterano multicampeão do futebol brasileiro e medalhista olímpico com a Seleção Brasileira.",
    imagem: "/weverton.png"
  },
  {
    id: 4,
    nome: "Marquinhos",
    nomeCompleto: "Marcos Aoás Corrêa",
    camisa: 4,
    posicao: "ZAGUEIRO",
    clube: "PSG",
    idade: "32 anos",
    nacionalidade: "Brasileiro",
    altura: "1,83 m",
    pe: "Direito",
    titulos: 31,
    jogos: 720,
    gols: 42,
    assistencias: 20,
    biografia: "Capitão da Seleção Brasileira e um dos defensores mais consistentes do futebol mundial.",
    imagem: "/marquinhos.png"
  },
  {
    id: 5,
    nome: "Bremer",
    nomeCompleto: "Gleison Bremer Silva Nascimento",
    camisa: 14,
    posicao: "ZAGUEIRO",
    clube: "Juventus",
    idade: "29 anos",
    nacionalidade: "Brasileiro",
    altura: "1,88 m",
    pe: "Direito",
    titulos: 4,
    jogos: 340,
    gols: 22,
    assistencias: 6,
    biografia: "Zagueiro dominante fisicamente e destaque do futebol italiano nas últimas temporadas.",
    imagem: "/bremer.png"
  },
  {
    id: 6,
    nome: "Gabriel Magalhães",
    nomeCompleto: "Gabriel dos Santos Magalhães",
    camisa: 3,
    posicao: "ZAGUEIRO",
    clube: "Arsenal",
    idade: "28 anos",
    nacionalidade: "Brasileiro",
    altura: "1,90 m",
    pe: "Esquerdo",
    titulos: 3,
    jogos: 320,
    gols: 26,
    assistencias: 5,
    biografia: "Líder defensivo do Arsenal e um dos melhores zagueiros da Premier League.",
    imagem: "/gabrielmaga.png"
  },
  {
    id: 7,
    nome: "Ibañez",
    nomeCompleto: "Roger Ibañez da Silva",
    camisa: 15,
    posicao: "ZAGUEIRO",
    clube: "Al-Ahli",
    idade: "27 anos",
    nacionalidade: "Brasileiro",
    altura: "1,85 m",
    pe: "Direito",
    titulos: 4,
    jogos: 280,
    gols: 15,
    assistencias: 7,
    biografia: "Defensor veloz e agressivo na marcação, consolidado após destaque na Roma.",
    imagem: "/ibanez.png"
  },
  {
    id: 8,
    nome: "Léo Pereira",
    nomeCompleto: "Leonardo Pereira",
    camisa: 13,
    posicao: "ZAGUEIRO",
    clube: "Flamengo",
    idade: "30 anos",
    nacionalidade: "Brasileiro",
    altura: "1,89 m",
    pe: "Esquerdo",
    titulos: 12,
    jogos: 410,
    gols: 18,
    assistencias: 8,
    biografia: "Referência defensiva do Flamengo multicampeão dos últimos anos.",
    imagem: "/leopereira.png"
  },
  {
    id: 9,
    nome: "Danilo",
    nomeCompleto: "Danilo Luiz da Silva",
    camisa: 2,
    posicao: "LATERAL",
    clube: "Flamengo",
    idade: "35 anos",
    nacionalidade: "Brasileiro",
    altura: "1,84 m",
    pe: "Direito",
    titulos: 24,
    jogos: 720,
    gols: 19,
    assistencias: 52,
    biografia: "Veterano experiente com passagens por Real Madrid, Manchester City e Juventus.",
    imagem: "/danilo.png"
  },
  {
    id: 10,
    nome: "Wesley",
    nomeCompleto: "Wesley Vinícius França Lima",
    camisa: 22,
    posicao: "LATERAL",
    clube: "Roma",
    idade: "22 anos",
    nacionalidade: "Brasileiro",
    altura: "1,78 m",
    pe: "Direito",
    titulos: 4,
    jogos: 180,
    gols: 4,
    assistencias: 20,
    biografia: "Uma das principais revelações recentes do futebol brasileiro na lateral-direita.",
    imagem: "/wesley.png"
  },
  {
    id: 11,
    nome: "Alex Sandro",
    nomeCompleto: "Alex Sandro Lobo Silva",
    camisa: 6,
    posicao: "LATERAL",
    clube: "Flamengo",
    idade: "35 anos",
    nacionalidade: "Brasileiro",
    altura: "1,80 m",
    pe: "Esquerdo",
    titulos: 22,
    jogos: 650,
    gols: 20,
    assistencias: 49,
    biografia: "Lateral experiente com longa trajetória de sucesso no futebol europeu.",
    imagem: "/alexsandro.png"
  },
  {
    id: 12,
    nome: "Douglas Santos",
    nomeCompleto: "Douglas Santos Silva de Souza",
    camisa: 16,
    posicao: "LATERAL",
    clube: "Zenit",
    idade: "31 anos",
    nacionalidade: "Brasileiro",
    altura: "1,74 m",
    pe: "Esquerdo",
    titulos: 15,
    jogos: 500,
    gols: 8,
    assistencias: 43,
    biografia: "Destaque do Zenit e campeão olímpico pela Seleção Brasileira.",
    imagem: "/douglassantos.png"
  },
  {
    id: 13,
    nome: "Casemiro",
    nomeCompleto: "Carlos Henrique Casimiro",
    camisa: 5,
    posicao: "MEIO-CAMPO",
    clube: "Manchester United",
    idade: "34 anos",
    nacionalidade: "Brasileiro",
    altura: "1,85 m",
    pe: "Direito",
    titulos: 27,
    jogos: 820,
    gols: 55,
    assistencias: 42,
    biografia: "Um dos maiores volantes da história do futebol brasileiro e multicampeão europeu.",
    imagem: "/casemiro.png"
  },
  {
    id: 14,
    nome: "Bruno Guimarães",
    nomeCompleto: "Bruno Guimarães Rodriguez Moura",
    camisa: 17,
    posicao: "MEIO-CAMPO",
    clube: "Newcastle",
    idade: "28 anos",
    nacionalidade: "Brasileiro",
    altura: "1,83 m",
    pe: "Direito",
    titulos: 5,
    jogos: 410,
    gols: 28,
    assistencias: 39,
    biografia: "Meia completo que combina intensidade, qualidade técnica e liderança.",
    imagem: "/brunoguimaraes.png"
  },
  {
    id: 15,
    nome: "Danilo",
    nomeCompleto: "Danilo Barbosa da Silva",
    camisa: 18,
    posicao: "MEIO-CAMPO",
    clube: "Botafogo",
    idade: "29 anos",
    nacionalidade: "Brasileiro",
    altura: "1,82 m",
    pe: "Direito",
    titulos: 7,
    jogos: 350,
    gols: 14,
    assistencias: 18,
    biografia: "Volante de força física e qualidade na saída de bola.",
    imagem: "/danilobotafogo.png"
  },
  {
    id: 16,
    nome: "Fabinho",
    nomeCompleto: "Fábio Henrique Tavares",
    camisa: 8,
    posicao: "MEIO-CAMPO",
    clube: "Al-Ittihad",
    idade: "32 anos",
    nacionalidade: "Brasileiro",
    altura: "1,88 m",
    pe: "Direito",
    titulos: 17,
    jogos: 650,
    gols: 32,
    assistencias: 27,
    biografia: "Volante extremamente consistente e peça importante do Liverpool multicampeão.",
    imagem: "/fabinho.png"
  },
  {
    id: 17,
    nome: "Lucas Paquetá",
    nomeCompleto: "Lucas Tolentino Coelho de Lima",
    camisa: 10,
    posicao: "MEIO-CAMPO",
    clube: "Flamengo",
    idade: "28 anos",
    nacionalidade: "Brasileiro",
    altura: "1,80 m",
    pe: "Esquerdo",
    titulos: 8,
    jogos: 420,
    gols: 58,
    assistencias: 70,
    biografia: "Meia criativo e técnico, conhecido pela visão de jogo e habilidade.",
    imagem: "/paqueta.png"
  },
  {
    id: 18,
    nome: "Vinícius Jr",
    nomeCompleto: "Vinícius José Paixão de Oliveira Júnior",
    camisa: 7,
    posicao: "ATACANTE",
    clube: "Real Madrid",
    idade: "25 anos",
    nacionalidade: "Brasileiro",
    altura: "1,76 m",
    pe: "Direito",
    titulos: 18,
    jogos: 410,
    gols: 145,
    assistencias: 125,
    biografia: "Principal estrela brasileira da nova geração e vencedor da Bola de Ouro.",
    imagem: "/vinijr.png"
  },
  {
    id: 19,
    nome: "Neymar",
    nomeCompleto: "Neymar da Silva Santos Júnior",
    camisa: 10,
    posicao: "ATACANTE",
    clube: "Santos",
    idade: "34 anos",
    nacionalidade: "Brasileiro",
    altura: "1,75 m",
    pe: "Direito",
    titulos: 34,
    jogos: 780,
    gols: 440,
    assistencias: 260,
    biografia: "Maior artilheiro da história da Seleção Brasileira e um dos maiores jogadores da história do país.",
    imagem: "/neymar.png"
  },
  {
    id: 20,
    nome: "Raphinha",
    nomeCompleto: "Raphael Dias Belloli",
    camisa: 11,
    posicao: "ATACANTE",
    clube: "Barcelona",
    idade: "29 anos",
    nacionalidade: "Brasileiro",
    altura: "1,76 m",
    pe: "Esquerdo",
    titulos: 8,
    jogos: 390,
    gols: 98,
    assistencias: 92,
    biografia: "Ponta explosivo e decisivo, destaque do Barcelona e da Seleção.",
    imagem: "/raphinha.png"
  },
  {
    id: 21,
    nome: "Endrick",
    nomeCompleto: "Endrick Felipe Moreira de Sousa",
    camisa: 9,
    posicao: "ATACANTE",
    clube: "Lyon",
    idade: "20 anos",
    nacionalidade: "Brasileiro",
    altura: "1,73 m",
    pe: "Esquerdo",
    titulos: 5,
    jogos: 160,
    gols: 52,
    assistencias: 28,
    biografia: "Fenômeno brasileiro apontado como um dos maiores talentos do futebol mundial.",
    imagem: "/endrick.png"
  },
  {
    id: 22,
    nome: "Gabriel Martinelli",
    nomeCompleto: "Gabriel Teodoro Martinelli Silva",
    camisa: 20,
    posicao: "ATACANTE",
    clube: "Arsenal",
    idade: "25 anos",
    nacionalidade: "Brasileiro",
    altura: "1,78 m",
    pe: "Direito",
    titulos: 4,
    jogos: 310,
    gols: 75,
    assistencias: 55,
    biografia: "Atacante veloz e versátil, destaque do Arsenal na Premier League.",
    imagem: "/martinelli.png"
  },
  {
    id: 23,
    nome: "Matheus Cunha",
    nomeCompleto: "Matheus Santos Carneiro da Cunha",
    camisa: 19,
    posicao: "ATACANTE",
    clube: "Manchester United",
    idade: "27 anos",
    nacionalidade: "Brasileiro",
    altura: "1,84 m",
    pe: "Direito",
    titulos: 3,
    jogos: 330,
    gols: 95,
    assistencias: 44,
    biografia: "Centroavante moderno com mobilidade, técnica e poder de decisão.",
    imagem: "/matheuscunha.png"
  },
  {
    id: 24,
    nome: "Igor Thiago",
    nomeCompleto: "Igor Thiago Nascimento Rodrigues",
    camisa: 21,
    posicao: "ATACANTE",
    clube: "Brentford",
    idade: "25 anos",
    nacionalidade: "Brasileiro",
    altura: "1,88 m",
    pe: "Direito",
    titulos: 2,
    jogos: 250,
    gols: 82,
    assistencias: 31,
    biografia: "Centroavante forte fisicamente e destaque recente do futebol europeu.",
    imagem: "/igor.png"
  },
  {
    id: 25,
    nome: "Luiz Henrique",
    nomeCompleto: "Luiz Henrique André Rosa da Silva",
    camisa: 25,
    posicao: "ATACANTE",
    clube: "Zenit",
    idade: "25 anos",
    nacionalidade: "Brasileiro",
    altura: "1,81 m",
    pe: "Esquerdo",
    titulos: 4,
    jogos: 230,
    gols: 48,
    assistencias: 40,
    biografia: "Ponta habilidoso revelado pelo Fluminense e destaque recente da Seleção.",
    imagem: "/luizhenrique.png"
  },
  {
    id: 26,
    nome: "Rayan",
    nomeCompleto: "Rayan Vitor Simplício Rocha",
    camisa: 26,
    posicao: "ATACANTE",
    clube: "Bournemouth",
    idade: "19 anos",
    nacionalidade: "Brasileiro",
    altura: "1,85 m",
    pe: "Direito",
    titulos: 1,
    jogos: 95,
    gols: 18,
    assistencias: 12,
    biografia: "Uma das maiores promessas do futebol brasileiro e destaque das seleções de base.",
    imagem: "/rayan.png"
  }
];

function PlayerModal({ jogador, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!jogador) return null

  const infoItems = [
    { label: 'IDADE', value: jogador.idade },
    { label: 'NACIONALIDADE', value: jogador.nacionalidade },
    { label: 'CLUBE', value: jogador.clube },
    { label: 'ALTURA', value: jogador.altura },
    { label: 'PÉ DOMINANTE', value: jogador.pe },
    { label: 'TÍTULOS', value: jogador.titulos },
  ]

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#111111] border border-[#2a2a2a] flex flex-col md:flex-row shadow-2xl">
        <div className="relative w-full md:w-[340px] md:min-w-[340px] aspect-[3/4] md:aspect-auto bg-[#0a0a0a] overflow-hidden flex-shrink-0">
          <img src={jogador.imagem} alt={jogador.nome} className="w-full h-full object-cover object-top" onError={(e) => { e.target.style.display = 'none' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#111111]" />
        </div>

        <div className="flex-1 p-7 md:p-8 overflow-y-auto">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-gray-400 hover:border-[#FFD700] hover:text-[#FFD700] font-barlow font-bold text-sm z-20"
          >
            ✕
          </button>

          <div className="mb-6 pr-10">
            <p className="text-gray-500 font-barlow text-xs tracking-widest uppercase mb-2">Camisa {jogador.camisa} · {jogador.posicao}</p>
            <h2 className="font-barlow font-black uppercase text-white leading-none mb-1" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>{jogador.nome}</h2>
            <p className="text-gray-500 font-inter text-sm">{jogador.nomeCompleto}</p>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6">
            {infoItems.map((item) => (
              <div key={item.label} className="bg-[#0f0f0f] border border-[#1e1e1e] p-3">
                <p className="text-gray-600 font-barlow text-[9px] tracking-widest uppercase mb-1.5 flex items-center gap-1">
                  <span className="text-[10px]">{item.icon}</span> {item.label}
                </p>
                <p className="text-white font-inter font-medium text-sm">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <p className="text-[#FFD700] font-barlow font-bold text-xs tracking-widest uppercase mb-3">Biografia</p>
            <p className="text-gray-400 font-inter text-sm leading-relaxed">{jogador.biografia}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlayerCard({ jogador, onSelect }) {
  return (
    <div onClick={onSelect} className="player-card border border-[#1e1e1e] bg-[#111111] overflow-hidden cursor-pointer group">
      <div className="relative aspect-[3/4] bg-[#0f0f0f] overflow-hidden">
        
        <img src={jogador.imagem} alt={jogador.nome} className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" onError={(e) => { e.target.style.display = 'none' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
        
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-[#FFD700] font-barlow text-[10px] tracking-widest uppercase font-semibold">Camisa {jogador.camisa}</span>
        </div>
        <h3 className="font-barlow font-black text-white text-xl uppercase leading-tight mb-1">{jogador.nome}</h3>
        <p className="text-gray-500 font-inter text-xs">{jogador.clube}</p>
      </div>
    </div>
  )
}

export default function Jogadores() {
  const [jogadorSelecionado, setJogadorSelecionado] = useState(null)

  return (
    <>
      <section id="jogadores" className="bg-[#0a0a0a] py-24 border-t border-[#1e1e1e]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#FFD700]" />
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <h2 className="font-barlow font-black uppercase leading-none" style={{ fontSize: 'clamp(40px, 6vw, 80px)' }}>
                <span className="text-white">OS NOMES</span>
                <br />
                <span className="text-[#FFD700]">QUE VESTEM A ESPERANÇA</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {jogadores.map((jogador) => (
              <PlayerCard key={jogador.id} grandfather={jogador.id} jogador={jogador} onSelect={() => setJogadorSelecionado(jogador)} />
            ))}
          </div>
        </div>
      </section>

      {jogadorSelecionado && <PlayerModal jogador={jogadorSelecionado} onClose={() => setJogadorSelecionado(null)} />}
    </>
  )
}