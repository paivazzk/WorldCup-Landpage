'use client'

const stats = [
  { id: '01', number: '5', label: 'Copas do Mundo', sub: 'Maior campeã da história' },
  { id: '02', number: '9', label: 'Copas América', sub: 'Tradição continental' },
  { id: '03', number: '4', label: 'Copas das Confederações', sub: 'Antessala de glórias' },
  { id: '04', number: '1.110', label: 'Jogos disputados', sub: 'Mais de um século de paixão' },
  { id: '05', number: '2.350', label: 'Gols marcados', sub: 'Arte e eficiência' },
  { id: '06', number: '2', label: 'Ouros Olímpicos', sub: 'Tóquio 2020 · Rio 2016' },
]

export default function Estatisticas() {
  return (
    <section id="estatisticas" className="bg-[#0a0a0a] py-24 border-t border-[#1e1e1e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-16 relative">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#FFD700]" />
            </div>
            <h2 className="font-barlow font-black uppercase leading-none" style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}>
              <span className="text-white">NÚMEROS QUE </span>
              <span className="text-[#FFD700]">CONTAM</span>
              <br />
              <span className="text-white">UMA HISTÓRIA ÉPICA</span>
            </h2>
            <p className="text-gray-400 font-inter text-sm leading-relaxed mt-6 max-w-md">
              Mais do que números. São décadas de tradição, talento e paixão registrados em cada gol, cada vitória e cada estrela bordada acima do escudo.
            </p>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden lg:block">
            <span className="font-barlow font-black leading-none" style={{ fontSize: '200px', color: 'rgba(255,255,255,0.03)' }}>
              BRASIL
            </span>
          </div>
        </div>

        <div className="border border-[#1e1e1e] grid grid-cols-1 md:grid-cols-3">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`p-8 border-[#1e1e1e] ${index < 3 ? 'border-b' : ''} ${index % 3 !== 2 ? 'md:border-r' : ''}`}
            >
              <div className="flex flex-col gap-4">
                <span className="font-barlow font-black text-white leading-none" style={{ fontSize: 'clamp(56px, 8vw, 96px)' }}>{stat.number}</span>
                <div>
                  <p className="text-white font-inter font-medium text-sm mb-1">{stat.label}</p>
                  <p className="text-gray-500 font-inter text-xs">{stat.sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
