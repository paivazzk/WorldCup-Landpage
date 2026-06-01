import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Jogadores from './components/Jogadores'
import Estatisticas from './components/Estatisticas'
import Titulos from './components/Titulos'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Jogadores />
      <Estatisticas />
      <Titulos />
      <Footer />
    </main>
  )
}
