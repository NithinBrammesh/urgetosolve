import "./LandingBanner.css";
import { useState } from "react";

export default function LandingBanner() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Email content
  const subject = encodeURIComponent("DevOps Course Enquiry");
  const body = encodeURIComponent(
    `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}`
  );

  // Gmail compose link (WEB ONLY)
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=enquire@urgetosolve.com&su=${subject}&body=${body}`;

  return (
    <section id="banner" className="landing-banner d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-md-6 text-white">
            <p className="banner-top-text">
              Advance Your IT Career with Industry-Focused Training
            </p>

            <h1 className="banner-title">Practice DevOps & Tools</h1>

            <h2 className="banner-highlight">
              Live Offline Course | Dec 25 – Dec 30
            </h2>

            <p className="banner-sub-text">
              Hands-on Training in Docker, Kubernetes, CI/CD, AWS & Linux
            </p>
          </div>

          {/* RIGHT FORM */}
          <div className="col-md-6 d-flex justify-content-end">
            <div className="banner-form shadow-lg">
              <h4 className="form-title">Enroll for FREE Consultation</h4>

              <form>
                <input
                  className="form-control mb-3"
                  placeholder="Name *"
                  name="name"
                  required
                  onChange={handleChange}
                />

                <input
                  className="form-control mb-3"
                  placeholder="Email *"
                  name="email"
                  type="email"
                  required
                  onChange={handleChange}
                />

                <input
                  className="form-control mb-3"
                  placeholder="Phone Number *"
                  name="phone"
                  required
                  onChange={handleChange}
                />

                <textarea
                  className="form-control mb-3"
                  placeholder="Your Experience / Queries *"
                  name="message"
                  required
                  onChange={handleChange}
                />

                {/* GMAIL REDIRECT BUTTON */}
                <a
                  href={gmailLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn submit-btn w-100 text-center"
                >
                  Reserve My Seat
                </a>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
