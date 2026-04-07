import { FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaClock, FaCalendarAlt } from 'react-icons/fa';
import BookingWidget from './components/BookingWidget';
import './App.css';

const BrandLogo = ({ color = "var(--color-accent)", dotColor = "#e60000", className = "", style = {} }) => {
  return (
    <span className={`brand-logo ${className}`} style={{ color: color, display: 'inline-flex', alignItems: 'baseline', fontFamily: 'var(--font-heading)', fontWeight: 900, ...style }}>
      <span style={{ position: 'relative', display: 'inline-block' }}>
        <span style={{ 
          position: 'absolute', 
          top: '0.08em', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          width: '0.22em', 
          height: '0.22em', 
          backgroundColor: dotColor, 
          borderRadius: '50%' 
        }}></span>
        ı
      </span>
      -KLIP
    </span>
  );
};

function App() {

  const services = [
    { title: 'Herre', price: '140 kr.', desc: 'Klassisk herreklip.' },
    { title: 'Børn', price: '120 kr.', desc: 'Børneklip under 10 år.' },
    { title: 'Pensionist', price: '120 kr.', desc: 'Kvalitetsklip til pensionister.' },
    { title: 'Skin Fade', price: '150 kr.', desc: 'Herre & Børn.' },
    { title: 'Skæg', price: '60 kr.', desc: 'Professionel skægtrimning.' }
  ];

  return (
    <>
      <nav className="navbar">
        <div className="container nav-content">
          <div className="nav-logo">
            <a href="#" style={{ textDecoration: 'none' }}>
              <h1 style={{ margin: 0 }}><BrandLogo /></h1>
            </a>
          </div>
          <div className="nav-links">
            <a href="#booking" style={{ color: 'var(--color-accent)', fontWeight: 800 }}>Bestil Tid</a>
            <a href="#services">Priser</a>
            <a href="#about">Om Os</a>
            <a href="#contact">Find Os</a>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="container hero-content">
          <span className="hero-subtitle">Premium Herrefrisør i Hjallese</span>
          <h1 className="hero-title">Kvalitet og<br/><span className="text-accent">Stil</span> Siden 2016</h1>
          <p className="hero-desc">
            i-KLIP er din lokale herrefrisør. Vi tilbyder alt fra klassisk herreklip til moderne skin fade og skægtrimning.
          </p>
          <a href="#booking" className="btn-primary" style={{ textDecoration: 'none' }}>
            <FaCalendarAlt size={24} /> Bestil Tid
          </a>
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="container">
          <h2 className="section-title">Vores <span>Priser</span></h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
                <div className="service-price">{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container">
          <div className="about-text-center">
            <h2>Hvem Er <span>Vi?</span></h2>
            <p className="lead-text">
              i-KLIP slog dørene op i 2016 på Svendborgvej 84C og har siden været dedikeret til at levere de bedste resultater til vores kunder.
            </p>
            <p>
              Vi går op i detaljen, hvad enten du har brug for en hurtig trimning eller en komplet forvandling med en skarp skin fade og skægpleje.
            </p>
            <div className="stat-center">
              <h4>2016</h4>
              <p>Etableret</p>
            </div>
          </div>

          <div className="about-gallery-wrapper">
            <div className="about-gallery-track">
              {[
                "/gallery/client1.jpg",
                "/gallery/client2.jpg",
                "/gallery/client3.jpg",
                "/gallery/client4.jpg",
                "/gallery/client5.png"
              ].concat([
                "/gallery/client1.jpg",
                "/gallery/client2.jpg",
                "/gallery/client3.jpg",
                "/gallery/client4.jpg",
                "/gallery/client5.png"
              ]).map((src, idx) => (
                <div className="gallery-item" key={idx}>
                  <img src={src} alt={`i-KLIP arbejde ${idx + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="booking" className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <BookingWidget />
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title">Find <span>Os</span></h2>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-info-card">
                <div className="info-item">
                  <div className="info-icon"><FaMapMarkerAlt /></div>
                  <div className="info-text">
                    <h4>Adresse</h4>
                    <p>Svendborgvej 84C<br/>5260 Odense</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon"><FaClock /></div>
                  <div className="info-text">
                    <h4>Åbningstider</h4>
                    <p>Man - Fre: 09:00 - 18:00<br/>Lørdag: 09:00 - 16:00<br/>Søndag: Lukket</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon"><FaPhoneAlt /></div>
                  <div className="info-text">
                    <h4>Kontakt / Bestil Tid</h4>
                    <p>Tlf: 42 30 93 07</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="map-container">
              {/* Google Maps embed for Svendborgvej 84C, 5260 Odense */}
              <iframe 
                src="https://maps.google.com/maps?q=Svendborgvej%2084C,%205260%20Odense&t=&z=15&ie=UTF8&iwloc=&output=embed"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="i-KLIP Location">
              </iframe>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-logo"><BrandLogo /></div>
          <p>&copy; {new Date().getFullYear()} i-KLIP Herre Frisør. Alle rettigheder forbeholdes.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
