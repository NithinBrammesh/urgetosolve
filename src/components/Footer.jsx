import "./Footer.css";
import { useState } from "react";

export default function Footer() {
  const [logo, setLogo] = useState(null);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
    }
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row text-white">

          {/* COLUMN 1 – LOGO & ABOUT */}
          <div className="col-md-4 footer-col">
            <div className="footer-logo-box">
            
                <img src="/images/logo.png" alt="Logo" className="footer-logo" />
            
            </div>

            <p className="footer-text">
              We provide industry-focused training, mentoring, and practice
              sessions to help individuals start and grow their IT careers with
              real-world skills.
            </p>

            <p className="footer-contact">
              📧 enquiry@urgetosolve.com <br />
              📍 264, B Block, Srinagara, Mysore 570031
            </p>
          </div>

          {/* COLUMN 2 – QUICK LINKS */}
     <div className="col-md-2 footer-col">
  <h5 className="footer-title">Quick Links</h5>
  <ul className="footer-links">
    <li>
      <a href="#banner">Banner</a>
    </li>
    <li>
      <a href="#goal">Goal</a>
    </li>
    <li>
      <a href="#requirements">Requirements</a>
    </li>
    <li>
      <a href="#contactus">Contact Us</a>
    </li>
  </ul>
</div>


  
          <div className="col-md-3 footer-col">
            <h5 className="footer-title">Requirements</h5>
            <ul className="footer-links">
              <li><a href="#basics">Basic IT Knowledge</a></li>
    <li><a href="#devops-career">Interest in DevOps</a></li>
    <li><a href="#hands-on">Ready for Hands-on Practice</a></li>
            </ul>
          </div>

          {/* COLUMN 4 – SUBSCRIBE */}
      {/* COLUMN 4 – SUBSCRIBE & MAP */}
<div className="col-md-3 footer-col">
  <h5 className="footer-title">Location</h5>

  {/* MAP */}
  <div className="footer-map">
    <iframe
      title="UrgeToSolve Location"
      src="https://www.google.com/maps?q=264,%20B%20Block,%20Srinagara,%20Mysore%20570031&output=embed"
      width="100%"
      height="180"
      style={{ border: 0, borderRadius: "10px" }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>


</div>


        </div>

        <div className="footer-bottom">
          © 2025 UrgeToSolve. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
