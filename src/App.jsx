import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaCalendarAlt } from 'react-icons/fa';
import BookingWidget from './components/BookingWidget';
import './App.css';

// ==========================================
// 🎨 Custom Logo Component
// ==========================================
// This is a reusable mini-component purely for the "i-KLIP" text.
// We made it a separate piece of code so we can easily copy-paste the logo 
// anywhere across the website without rewriting it.
const BrandLogo = ({ color = "var(--color-accent)", dotColor = "#e60000", className = "", style = {} }) => {
  return (
    <span className={`brand-logo ${className}`} style={{ color: color, display: 'inline-flex', alignItems: 'baseline', fontFamily: 'var(--font-heading)', fontWeight: 900, ...style }}>
      <span style={{ position: 'relative', display: 'inline-block' }}>
        {/* This tiny absolute circle creates the awesome custom Red Dot over the letter "i" */}
        <span style={{ 
          position: 'absolute', top: '0.08em', left: '50%', transform: 'translateX(-50%)', 
          width: '0.22em', height: '0.22em', backgroundColor: dotColor, borderRadius: '50%' 
        }}></span>
        ı
      </span>
      -KLIP
    </span>
  );
};

function App() {
  // ==========================================
  // ✂️ Prices & Services Data Array
  // ==========================================
  // We keep all the prices in a standard text list (an Array).
  // If the owner changes his prices, you only have to edit the numbers right here,
  // and the entire website will automatically update the price boxes!
  const haircutPrices = [
    { title: 'Herre', price: '140 kr.', desc: 'Klassisk herreklip.' },
    { title: 'Børn', price: '120 kr.', desc: 'Børneklip under 10 år.' },
    { title: 'Pensionist', price: '120 kr.', desc: 'Kvalitetsklip til pensionister.' },
    { title: 'Skin Fade', price: '150 kr.', desc: 'Herre & Børn.' },
    { title: 'Skæg', price: '60 kr.', desc: 'Professionel skægtrimning.' }
  ];

  return (
    <>
      {/* ========================================== */}
      {/* 🧭 Top Menu (Navigation Bar)               */}
      {/* ========================================== */}
      <nav className="top-navigation">
        <div className="container navigation-content">
          <div className="navigation-logo">
            {/* The main logo acting as a home button */}
            <a href="#" style={{ textDecoration: 'none' }}>
              <h1 style={{ margin: 0 }}><BrandLogo /></h1>
            </a>
          </div>
          <div className="navigation-links">
            <a href="#booking" style={{ color: 'var(--color-accent)', fontWeight: 800 }}>Bestil Tid</a>
            <a href="#priser">Priser</a>
            <a href="#hvemervi">Om Os</a>
            <a href="#findos">Find Os</a>
          </div>
        </div>
      </nav>

      {/* ========================================== */}
      {/* 🏠 Main Header (The very first screen)     */}
      {/* ========================================== */}
      {/* This uses an HTML5 <header> tag to tell Google this is the top of the page */}
      <header className="frontpage-header">
        <div className="container header-content">
          <span className="header-small-text">Premium Herrefrisør i Hjallese</span>
          
          <h1 className="header-main-title">Kvalitet og<br/><span className="text-accent">Stil</span> Siden 2016</h1>
          
          <p className="header-description">
            i-KLIP er din lokale herrefrisør. Vi tilbyder alt fra klassisk herreklip til moderne skin fade og skægtrimning.
          </p>
          
          {/* Main call-to-action button that auto-scrolls down to ID: #booking */}
          <a href="#booking" className="main-action-button" style={{ textDecoration: 'none' }}>
            <FaCalendarAlt size={24} /> Bestil Tid
          </a>
        </div>
      </header>

      {/* ========================================== */}
      {/* 💰 Prices Section Layout                   */}
      {/* ========================================== */}
      <section id="priser" className="section prices-section">
        <div className="container">
          <h2 className="section-heading">Vores <span>Priser</span></h2>
          
          <div className="prices-grid">
            {/* This .map() function acts as a loop. For every item in the `haircutPrices` array above, 
                it creates a fresh HTML box containing the Title, Desc, and Price. */}
            {haircutPrices.map((service, index) => (
              <div className="price-card" key={index}>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-description">{service.desc}</p>
                <div className="card-price">{service.price}</div>
              </div>
            ))}
          </div>
          
        </div>
      </section>

      {/* ========================================== */}
      {/* 👤 About Us (Hvem Er Vi?)                  */}
      {/* ========================================== */}
      <section id="hvemervi" className="section who-are-we-section">
        <div className="container">
          
          {/* Upper Text Block explaining the shop's history */}
          <div className="about-text-box">
            <h2>Hvem Er <span>Vi?</span></h2>
            <p className="primary-text">
              i-KLIP slog dørene op i 2016 på Svendborgvej 84C og har siden været dedikeret til at levere de bedste resultater til vores kunder.
            </p>
            <p className="secondary-text">
              Vi går op i detaljen, hvad enten du har brug for en hurtig trimning eller en komplet forvandling med en skarp skin fade og skægpleje.
            </p>
            
            <div className="establishment-year-box">
              <h4>2016</h4>
              <p>ETABLERET</p>
            </div>
          </div>

          {/* Lower Block: Infinite Sliding Pictures */}
          <div className="gallery-scrolling-wrapper">
            <div className="gallery-infinite-track">
              
              {/* We copy the exact same array of images back-to-back using .concat() 
                  so that when the animation ends, it loops invisibly and perfectly! */}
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
              ]).map((imagePath, idx) => (
                <div className="gallery-picture-box" key={idx}>
                  <img src={imagePath} alt={`i-KLIP klient foto ${idx + 1}`} />
                </div>
              ))}
              
            </div>
          </div>
          
        </div>
      </section>

      {/* ========================================== */}
      {/* 📅 Dynamic Booking Calendar Widget         */}
      {/* ========================================== */}
      <section id="booking" className="section booking-container-section">
        <div className="container">
          {/* This imports our smart custom React component from the 'components' folder,
              keeping this main file clean and easy to read. */}
          <BookingWidget />
        </div>
      </section>

      {/* ========================================== */}
      {/* 📍 Find Us / Contact Information           */}
      {/* ========================================== */}
      <section id="findos" className="section find-us-section">
        <div className="container">
          <h2 className="section-heading">Find <span>Os</span></h2>
          
          <div className="contact-layout-split">
            
            {/* The Left Side Column with the icon list */}
            <div className="contact-details-box">
              <div className="information-card">
                
                <div className="information-row">
                  <div className="icon-circle"><FaMapMarkerAlt /></div>
                  <div className="text-content">
                    <h4>Adresse</h4>
                    <p>Svendborgvej 84C<br/>5260 Odense</p>
                  </div>
                </div>
                
                <div className="information-row">
                  <div className="icon-circle"><FaClock /></div>
                  <div className="text-content">
                    <h4>Åbningstider</h4>
                    <p>Man - Fre: 09:00 - 18:00<br/>Lørdag: 09:00 - 16:00<br/>Søndag: Lukket</p>
                  </div>
                </div>
                
                <div className="information-row">
                  <div className="icon-circle"><FaPhoneAlt /></div>
                  <div className="text-content">
                    <h4>Kontakt / Bestil Tid</h4>
                    <p>Tlf: 42 30 93 07</p>
                  </div>
                </div>

              </div>
            </div>
            
            {/* The Right Side Column with the Google Map iframe */}
            <div className="google-map-box">
              <iframe 
                src="https://maps.google.com/maps?q=Svendborgvej%2084C,%205260%20Odense&t=&z=15&ie=UTF8&iwloc=&output=embed"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="i-KLIP Lokation">
              </iframe>
            </div>
            
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 🏁 Website Footer at the very bottom       */}
      {/* ========================================== */}
      <footer className="website-footer">
        <div className="container">
          <div className="footer-logo"><BrandLogo /></div>
          {/* new Date().getFullYear() keeps the copyright year constantly updated! */}
          <p>&copy; {new Date().getFullYear()} i-KLIP Herre Frisør. Alle rettigheder forbeholdes.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
