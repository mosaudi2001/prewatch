import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-inner">

        {/* BRAND */}
        <div className="footer-brand">
          <h2>Luxury Watches</h2>
          <p>
            Timeless craftsmanship. Precision engineering.  
            Luxury designed for those who appreciate excellence.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Explore</h4>
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#contact">Contact</a>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-newsletter">
          <h4>Newsletter</h4>
          <p>Get updates on new exclusive collections.</p>

          <div className="newsletter-box">
            <input type="email" placeholder="Your email" />
            <button>Join</button>
          </div>
        </div>

        {/* SOCIAL */}
        <div className="footer-social">
          <h4>Follow Us</h4>

          <div className="icons">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">WhatsApp</a>
          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Luxury Watches. All rights reserved.</p>
      </div>

    </footer>
  );
}