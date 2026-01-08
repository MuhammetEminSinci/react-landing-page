import { Rocket, Twitter, Facebook, Instagram, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="container mx-auto px-6">
        
        {/* Üst Kısım: Grid */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* 1. Kolon: Marka ve Açıklama */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6 text-white">
              <div className="p-1.5 bg-blue-600 rounded-lg">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">TechLanding</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed text-sm">
              Dijital dünyada varlığınızı güçlendirmek için modern çözümler üretiyoruz. Geleceği bugün inşa edin.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* 2. Kolon: Linkler */}
          <div>
            <h4 className="text-white font-semibold mb-6">Ürün</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition">Özellikler</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Fiyatlandırma</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Entegrasyonlar</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Sıkça Sorulanlar</a></li>
            </ul>
          </div>

          {/* 3. Kolon: Şirket */}
          <div>
            <h4 className="text-white font-semibold mb-6">Şirket</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition">Hakkımızda</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Kariyer</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">İletişim</a></li>
            </ul>
          </div>

          {/* 4. Kolon: Bülten */}
          <div>
            <h4 className="text-white font-semibold mb-6">Bültenimize Katılın</h4>
            <p className="text-slate-400 text-sm mb-4">
              En son güncellemelerden haberdar olmak için e-posta adresinizi bırakın.
            </p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="E-posta adresiniz" 
                className="bg-slate-800 border border-slate-700 text-white px-4 py-2.5 rounded-lg focus:outline-none focus:border-blue-500 transition"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition">
                Abone Ol
              </button>
            </div>
          </div>
        </div>

        {/* Alt Kısım: Telif Hakkı */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2024 TechLanding Inc. Tüm hakları saklıdır.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition">Kullanım Şartları</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
export default Footer