import { ArrowRight, PlayCircle, CheckCircle2 } from 'lucide-react'

const Hero = () => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
      <div className="container mx-auto px-6 text-center">
        
        {/* Üst Rozet (Badge) */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-8 animate-fade-in-up">
          <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
          v2.0 Şimdi Yayında
        </div>

        {/* Ana Başlık */}
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-8 leading-tight max-w-4xl mx-auto">
          İşinizi Büyütmenin <br className="hidden md:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            En Akıllı Yolu
          </span>
        </h1>

        {/* Açıklama */}
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Karmaşık süreçleri otomatikleştirin, verimliliği artırın ve rakiplerinizin önüne geçin. 
          Kodlama bilgisi gerekmez.
        </p>

        {/* Butonlar */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-600/20 hover:-translate-y-1">
            Hemen Başla
            <ArrowRight size={20} />
          </button>
          <button className="flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-50 transition hover:-translate-y-1">
            <PlayCircle size={20} className="text-gray-400" />
            Demoyu İzle
          </button>
        </div>

        {/* Güven Kanıtı (Social Proof) */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-500 font-medium mb-16">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-green-500" /> Kredi Kartı Gerekmez
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-green-500" /> 14 Gün Ücretsiz Deneme
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-green-500" /> 7/24 Destek
          </div>
        </div>

        {/* Görsel Temsili (Dashboard Mockup) */}
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20"></div>
          <div className="relative bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl overflow-hidden aspect-video flex items-center justify-center group">
             {/* Burası normalde bir <img> olurdu, şimdilik CSS ile yapıyoruz */}
             <div className="text-center">
                <div className="text-gray-500 mb-2">Uygulama Arayüzü Önizleme</div>
                <div className="text-7xl group-hover:scale-110 transition duration-500">📊</div>
             </div>
          </div>
        </div>

      </div>
    </section>
  )
}
export default Hero