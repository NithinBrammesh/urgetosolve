import "./Navbar.css";
import { FiPhone, FiArrowUpRight } from "react-icons/fi";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT - LOGO */}
      <div className="navbar-left">
        <img
          src="/images/logo.png"   // put logo inside public folder
          alt="Logo"
          className="navbar-logo"
        />
      </div>

      {/* RIGHT - CONTACT */}
      <div className="navbar-right">
        

      <button
  className="connect-btn"
  onClick={() =>
    window.open(
      "https://docs.google.com/forms/d/e/1FAIpQLSc0WqkwcNJIL0F-ZoqCw_KU3Cbjf7NmT3r9HEkeVL9vB83msQ/viewform",
      "_blank"
    )
  }
>
  Connect Us
</button>


       
      </div>
    </nav>
  );
}
