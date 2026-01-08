import { Zap, Shield, Smartphone, Globe, BarChart3, Users } from 'lucide-react'

const featuresData = [
  {
    // DİKKAT: Burada artık "text-blue-600" yok. Sadece boyut var.
    icon: <Zap className="w-6 h-6" />, 
    title: "Işık Hızında Performans",
    description: "Optimize edilmiş altyapımız ile sayfalarınız milisaniyeler içinde yüklenir."
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Üst Düzey Güvenlik",
    description: "Verileriniz uçtan uca şifreleme ve kurumsal güvenlik standartları ile korunur."
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Tam Mobil Uyumluluk",
    description: "Tasarımınız her cihazda ve her ekran boyutunda kusursuz görünür."
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Global CDN Ağı",
    description: "Dünya genelindeki sunucularımızla içeriğinizi her yere en hızlı şekilde ulaştırın."
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Detaylı Analitik",
    description: "Kullanıcı davranışlarını gerçek zamanlı grafiklerle izleyin ve analiz edin."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Takım Çalışması",
    description: "Ekibinizle gerçek zamanlı işbirliği yapın, projeleri birlikte yönetin."
  }
]

const Features = () => {
  return (
    <section className="py-24 bg-white" id="features">
      <div className="container mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 tracking-wide uppercase mb-3">
            Neden Bizi Seçmelisiniz?
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            İhtiyacınız Olan Tüm Özellikler <br /> Tek Bir Platformda
          </h3>
          <p className="text-gray-600 text-lg">
            İşinizi büyütmek için gereken tüm araçları, kullanımı kolay tek bir arayüzde birleştirdik.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white border border-gray-100 rounded-2xl hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition duration-300"
            >
              {/* DÜZELTME BURADA YAPILDI:
                  1. "text-blue-600": Normal durumda ikon mavi olsun.
                  2. "group-hover:text-white": Kutuya gelince ikon beyaz olsun.
                  3. "group-hover:bg-blue-600": Kutuya gelince arka plan mavi olsun.
              */}
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                {feature.icon}
              </div>
              
              <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition">
                {feature.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Features