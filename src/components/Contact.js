import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Contact Us</h2>

      <form className="contact-form">
        <input
          type="text"
          placeholder="Your Name"
          className="contact-input"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="contact-input"
        />
        <textarea
          rows="4"
          placeholder="Your Message"
          className="contact-textarea"
        ></textarea>
        <button type="submit" className="contact-btn">
          Send Message
        </button>
      </form>
    </section>
  );
}
