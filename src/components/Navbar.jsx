import { useState } from 'react'
import { Menu, X, Rocket } from 'lucide-react' // İkonları import ettik

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo Alanı */}
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">TechLanding</span>
        </div>

        {/* Desktop Menü */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Ürünler</a>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Çözümler</a>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Fiyatlandırma</a>
          <button className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition shadow-lg hover:shadow-xl">
            Ücretsiz Başla
          </button>
        </div>

        {/* Mobil Menü Butonu */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600">
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobil Menü İçeriği */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 py-4 px-6 flex flex-col space-y-4 shadow-lg">
          <a href="#" className="text-gray-600 font-medium py-2 border-b border-gray-50">Ürünler</a>
          <a href="#" className="text-gray-600 font-medium py-2 border-b border-gray-50">Çözümler</a>
          <a href="#" className="text-gray-600 font-medium py-2 border-b border-gray-50">Fiyatlandırma</a>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium">
            Ücretsiz Başla
          </button>
        </div>
      )}
    </nav>
  )
}
export default Navbar