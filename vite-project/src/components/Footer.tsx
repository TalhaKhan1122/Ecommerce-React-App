import "./Footer.css";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <>
      <footer>
        
        <div className="footer-uper-div">
          <div className="footer-uper-div-1">
            <p>
              400 University Drive Suit 200 Caral Garbles,
              <span>FL,3314 USA</span>
            </p>
          </div>
          <div className="footer-uper-div-2">
            <p>Links</p>
            <div>
              <ul>
                <li>
                  <Link to="/home">Home</Link>
                </li>
                <li>
                  <Link to="/shop">Shop</Link>
                </li>
                <li>About</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
          <div className="footer-uper-div-3">
            <p>Help</p>
            <div>
              <ul>
                <li>Payment Options</li>
                <li>Returns</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="footer-uper-div-4">
            <p>NewsLetter</p>
            <div>
              <input type="text" className="footer-input" />
              <h3>Subscribe</h3>
            </div>
          </div>
        </div>
        <div className="footer-bottom-div">
          <hr />
          <p>2022 Meubel House. All rights reserved</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
