function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        <div className="footer-section">
          <h2>ShopEase</h2>

          <p>
            ShopEase is your trusted online shopping platform. Buy quality
            products at the best prices with secure payment and fast delivery.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Customer Support</h3>

          <ul>
            <li>Email: support@shopease.com</li>
            <li>Phone: +92 300 1234567</li>
            <li>Location: Lahore, Pakistan</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a href="#">📘</a>
            <a href="#">📷</a>
            <a href="#">🐦</a>
            <a href="#">▶️</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;