
import '../Pages/footer.css'; // <-- Yeh import bohat zaroori hai
import { 
  FaFacebookF, 
  FaTwitter, 
  FaRss, 
  FaGooglePlusG, 
  FaShareAlt 
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-container">
        
        {/* Top Section */}
        <div className="footer-top">
          
          <div className="footer-logo-section">
            <h1>LOGO</h1>
            <p>Slogan Company</p>
          </div>

          <div className="footer-links-container">
            <div className="footer-link-col">
              <ul>
                <li><a href="#">Weebly Themes</a></li>
                <li><a href="#">Pre-Sale FAQs</a></li>
                <li><a href="#">Submit a Ticket</a></li>
              </ul>
            </div>

            <div className="footer-link-col">
              <ul>
                <li><a href="#">Services</a></li>
                <li><a href="#">Theme Tweak</a></li>
              </ul>
            </div>

            <div className="footer-link-col">
              <ul>
                <li><a href="#">Showcase</a></li>
                <li><a href="#">Widgetkit</a></li>
                <li><a href="#">Support</a></li>
              </ul>
            </div>

            <div className="footer-link-col">
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Affiliates</a></li>
                <li><a href="#">Resources</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-socials">
            <a href="#" className="social-icon"><FaFacebookF /></a>
            <a href="#" className="social-icon"><FaTwitter /></a>
            <a href="#" className="social-icon"><FaRss /></a>
            <a href="#" className="social-icon"><FaGooglePlusG /></a>
            <a href="#" className="social-icon"><FaShareAlt /></a>
          </div>
          <p className="footer-copyright">
            &copy; Copyright. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;