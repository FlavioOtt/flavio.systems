import Effects from './components/Effects'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import OrderSystem from './components/OrderSystem'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Effects />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Products />
        <OrderSystem />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
