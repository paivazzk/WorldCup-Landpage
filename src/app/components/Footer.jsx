import Image from 'next/image'
export default function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-[#1e1e1e] overflow-hidden w-full">
  
  <div className="absolute inset-0 select-none pointer-events-none z-0">
    <Image 
      src="/footer.png" 
      alt="Taça da Copa" 
      fill
      className="object-cover object-center opacity-30"
      priority
    />
  </div>


  <div className="relative py-12 md:py-20 flex flex-col items-center justify-center px-4 z-10 min-h-[200px] md:min-h-[300px]">
    <h2 
      className="font-barlow font-black uppercase leading-none whitespace-nowrap text-center tracking-tighter"
      style={{ fontSize: 'clamp(40px, 9vw, 130px)', color: 'white' }}
    >
      RUMO AO <span className="text-[#FFD700] drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]">HEXA</span>
    </h2>
  </div>

</footer>
  )
}
