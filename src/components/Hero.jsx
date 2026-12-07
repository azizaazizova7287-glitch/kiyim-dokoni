const HERO_BANNERS = {
  Barchasi: {
    pill: '100% Tabiiy matolar • Yangi mavsum',
    title: 'Har bir libosda nafislik va qulaylik mujassam',
    desc: "ATELIER — kundalik va klassik uslubni uyg'unlashtirgan zamonaviy minimalistik kiyimlar maskani.",
    badgeTopTitle: 'Yangi kolleksiya',
    badgeTopSub: 'Kuz / Qish 2026',
    badgeBottomTitle: 'Promo-kod: ATELIER20',
    badgeBottomSub: 'Birinchi xaridga 20% chegirma',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80'
  },
  Erkaklar: {
    pill: 'Erkaklar to‘plami • 2026',
    title: 'Zamonaviy klassika va erkin bichim',
    desc: 'Yuqori sifatli jun va paxtadan tikilgan kostyum, xudi hamda kundalik liboslar.',
    badgeTopTitle: 'Premium sifat',
    badgeTopSub: '100% Organik paxta',
    badgeBottomTitle: 'Bepul yetkazish',
    badgeBottomSub: "500 000 so'mdan oshgan xaridlarga",
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=80'
  },
  Ayollar: {
    pill: 'Ayollar to‘plami • 2026',
    title: 'Sokin hashamat va mayin chiziqlar',
    desc: 'Tabiiy kashmir paltolar va nafis siluetdagi minimalistik liboslar kolleksiyasi.',
    badgeTopTitle: 'Cheklangan seriya',
    badgeTopSub: 'Kashmir & Jun',
    badgeBottomTitle: 'Yangi kelganlar',
    badgeBottomSub: 'Har hafta yangilanuvchi assortiment',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80'
  },
  Aksessuarlar: {
    pill: 'Aksessuarlar • 2026',
    title: "Obrazingizni to'ldiruvchi nozik detallar",
    desc: "Qo'lda ishlangan tabiiy charm sumkalar va minimalistik aksessuarlar.",
    badgeTopTitle: 'Tabiiy charm',
    badgeTopSub: 'Qo‘l mehnati',
    badgeBottomTitle: 'Maxsus qadoq',
    badgeBottomSub: "Sovg'a uchun ideal tanlov",
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80'
  },
  Sevimlilar: {
    pill: 'Shaxsiy tanlov • Wishlist',
    title: "Sizga yoqqan eng sara liboslar ro'yxati",
    desc: "O'zingiz saqlab qo'ygan kiyimlarni istalgan vaqtda o'lchamini tanlab buyurtma qiling.",
    badgeTopTitle: 'Saqlanganlar',
    badgeTopSub: 'Tezkor buyurtma',
    badgeBottomTitle: 'Doimiy mavjud',
    badgeBottomSub: 'Barcha o‘lchamlar sotuvda',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80'
  }
};

export default function Hero({ category }) {
  const banner = HERO_BANNERS[category] || HERO_BANNERS.Barchasi;

  return (
    <section className="hero-soft">
      <div className="container hero-grid">
        <div className="hero-left fade-banner" key={category}>
          <div className="hero-pill">
            <span className="pill-dot"></span>
            <span>{banner.pill}</span>
          </div>

          <h1 className="hero-title">{banner.title}</h1>
          <p className="hero-desc">{banner.desc}</p>

          <div className="hero-cta-row">
            <a href="#catalogSection" className="btn-soft-primary">
              Kolleksiyani ko'rish →
            </a>
            <a href="#catalogSection" className="btn-soft-secondary">
              Chegirmalar
            </a>
          </div>

          <div className="hero-metrics">
            <div>
              <strong>120+</strong>
              <span>Mualliflik modellari</span>
            </div>
            <div>
              <strong>4.9 ★</strong>
              <span>3,200+ mamnun mijozlar</span>
            </div>
            <div>
              <strong>24 soat</strong>
              <span>Tezkor yetkazib berish</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-frame">
            <img
              key={banner.image}
              src={banner.image}
              alt={banner.title}
              className="hero-frame-img fade-banner"
            />

            <div className="floating-card top-card">
              <span className="fc-icon">✦</span>
              <div>
                <strong>{banner.badgeTopTitle}</strong>
                <small>{banner.badgeTopSub}</small>
              </div>
            </div>

            <div className="floating-card bottom-card">
              <span className="fc-icon">❖</span>
              <div>
                <strong>{banner.badgeBottomTitle}</strong>
                <small>{banner.badgeBottomSub}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}