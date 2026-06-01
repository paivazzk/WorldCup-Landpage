import './globals.css'

export const metadata = {
  title: 'Seleção Brasileira | Rumo ao Hexa',
  description: 'A camisa mais vencedora da história do futebol. Conheça a geração que carrega o peso de cinco estrelas e a fome por uma sexta.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
