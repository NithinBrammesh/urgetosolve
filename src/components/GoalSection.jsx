import "./GoalSection.css";
import { FiArrowUpRight } from "react-icons/fi";

export default function GoalSection() {
  return (
    <>
    <section id="goal" className="goal-section">
      <div className="container text-center">

        <h2 className="goal-title">Our Goal</h2>
        <div className="goal-underline"></div>

        <p className="goal-text">
          We aim to help aspiring IT professionals begin their DevOps journey
          through a focused <strong>offline live mentoring program</strong>.
          This <strong>basic DevOps mentoring & practice-based class</strong> is
          designed for those who want to start their IT career with the right
          foundation.
          <br /><br />
          The program will be conducted <strong>offline in Srinagar, JP Nagar Post Mysore </strong>
          from <strong>25th December to 30th December</strong>.  
          It includes guided mentoring, hands-on practice sessions, and career
          guidance.  
          <br /><br />
          <strong>Limited seats only</strong> to ensure personal attention.
          The course fee is <strong>₹1000 per member</strong>.
        </p>


      </div>
    </section>
     <section id="requirements" className="goal1-section">
      <div className="container text-center">

        <h2 className="goal-title">Our Requirements</h2>
        <div className="goal-underline"></div>

        <p className="goal-text">
          This DevOps mentoring program is intended for individuals who already
          have a basic exposure to the IT field or a strong academic foundation
          in computer science.
          <br /><br />
          Participants should have <strong>at least one year of experience in
          the IT industry</strong>, or must be a <strong>graduate from a
          Computer Science background</strong> (BE, BTech, BCA, MCA, or related
          fields).
          <br /><br />
          This program is ideal for candidates who are serious about starting
          or transitioning their career into <strong>DevOps</strong> and are
          willing to actively participate in mentoring and hands-on practice
          sessions.
        </p>

      </div>
           <div className="goal-btn-wrap">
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

          {/* <button className="goal-icon-btn">
            <FiArrowUpRight />
          </button> */}
        </div>
    </section>
    
    </>
  );
}
