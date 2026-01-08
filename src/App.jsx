import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'

function App() {
  return (
    <div className="antialiased text-gray-900">
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </div>
  )
}

export default App