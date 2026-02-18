import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-about">
          <img
            src="https://mks.org.au/wp-content/uploads/2017/10/mkslogo-150x107.png"
            alt="MKS Logo"
          />
          <p>
            Melbourne Kannada Sangha (MKS) was started on 10 April 1986 by a group
            of like-minded volunteers to conduct cultural programs and festivals
            such as Karnataka Rajyotsava, Dasara and Ugadi.
          </p>
        </div>

        <div className="footer-contact">
          <h4>Contact Info</h4>
          <p>+61401900080</p>
          <p>melnudi@gmail.com</p>
          <p>1173 Heatherton Rd, Noble Park, VIC 3174, Australia</p>

          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://www.facebook.com/melbournekannadasangha/" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://www.instagram.com/melnudi/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#">Terms of Use</a>
          <a href="#">About</a>
          <a href="#">Disclaimer</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Contact</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
