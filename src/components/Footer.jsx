
import React from "react";
import "./Footer.css";

import {
  FaFilm,
  FaHome,
  FaTicketAlt,
  FaShoppingCart,
  FaSignOutAlt,
  FaCreditCard,
  FaChair,
  FaGlobe,
  FaMapMarkerAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaHeart
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="quick-footer">

      <div className="quick-footer-container">

        <div className="footer-brand">
          <h2><FaFilm /> QuickTicket</h2>
          <p>
            Your ultimate destination for booking movie tickets.
            Discover movies, choose your seats and enjoy your
            favourite shows with ease.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="/home"><FaHome /> Home</a>
          <a href="/home"><FaFilm /> Movies</a>
          <a href="/cart"><FaShoppingCart /> My Cart</a>
          <a href="/"><FaSignOutAlt /> Logout</a>
        </div>

        <div className="footer-section">
          <h4>Our Services</h4>
          <p><FaTicketAlt /> Movie Booking</p>
          <p><FaCreditCard /> Easy Payments</p>
          <p><FaChair /> Seat Selection</p>
          <p><FaGlobe /> Online Tickets</p>
        </div>

        <div className="footer-section footer-contact">
          <h4>Contact Us</h4>
          <p><FaMapMarkerAlt /> Tamil Nadu, India</p>
          <p><FaEnvelope /> sudalai0026@gmail.com</p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} QuickTicket. All Rights Reserved.
        </p>
        <p>Made with <FaHeart className="heart-icon" /> for Movie Lovers</p>
      </div>

    </footer>
  );
}

export default Footer;
