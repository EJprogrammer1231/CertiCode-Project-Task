import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Menu from './components/Menu/Menu'
import Reservation from './components/Reservation/Reservation'
import Statement from './components/Statement/Statement'
import Visit from './components/Visit/Visit'

function App() {
  return (
    <div className="site-shell">
      <Header />
      <main id="top">
        <Hero />
        <Statement />
        <Menu />
        <Reservation />
        <Visit />
      </main>
      <Footer />
    </div>
  )
}

export default App;