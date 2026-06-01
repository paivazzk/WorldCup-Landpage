'use client'

const copas = [
  { ano: '1958', pais: 'Suécia', capitao: 'Hilderaldo Bellini', estrela: true },
  { ano: '1962', pais: 'Chile', capitao: 'Mauro Ramos', estrela: true },
  { ano: '1970', pais: 'México', capitao: 'Carlos Alberto Torres', estrela: true },
  { ano: '1994', pais: 'EUA', capitao: 'Dunga', estrela: true },
  { ano: '2002', pais: 'Coreia/Japão', capitao: 'Cafu', estrela: true },
  { ano: '2026', pais: 'EUA · Canadá · México', capitao: 'RUMO AO HEXA', estrela: false, isNext: true },
]

export default function Titulos() {
  return (
    <section id="titulos" className="bg-[#0a0a0a] py-24 border-t border-[#1e1e1e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#FFD700]" />
            </div>
            <h2 className="font-barlow font-black uppercase leading-none" style={{ fontSize: 'clamp(40px, 6vw, 80px)' }}>
              <span className="text-white">5 ESTRELAS.</span>
              <br />
              <span className="text-[#FFD700]">UMA SÓ NAÇÃO.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {copas.map((copa) => {
            const cardClasses = copa.isNext ? 'bg-[#FFD700] border-[#FFD700]' : 'bg-[#111111] border-[#1e1e1e]'
            const textColor = copa.isNext ? 'text-black' : 'text-white'

            return (
              <div
                key={copa.ano}
                className={`copa-card relative overflow-hidden border ${cardClasses}`}
              >
                <div className="relative z-10 p-7">
                  <div className="flex items-center justify-between mb-6"></div>

                  <div className={`font-barlow font-black leading-none mb-8 ${textColor}`} style={{ fontSize: 'clamp(48px, 6vw, 72px)' }}>
                    {copa.ano}
                  </div>

                  <div>
                    <p className={`font-inter font-medium text-sm mb-1 ${textColor}`}>{copa.pais}</p>
                    <p className={`font-inter text-xs ${copa.isNext ? 'text-black/60' : 'text-gray-500'}`}>
                      {copa.isNext ? copa.capitao : `Capitão · ${copa.capitao}`}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
