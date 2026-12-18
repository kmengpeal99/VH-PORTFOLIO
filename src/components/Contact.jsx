
import { useState } from "react";
import {
  Send,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Loader2,
} from "lucide-react";

import { contact } from "../data/portfolioData";

// Web3Forms Access Key
const WEB3FORMS_ACCESS_KEY =
  "c7b3e86c-8d40-439b-a0c1-810bc6b07670";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();
    setSent(false);

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setError(
        "Please fill in your name, email, subject and message."
      );
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: form.name,
            email: form.email,
            phone_or_telegram: form.phone || "-",
            subject: form.subject,
            message: form.message,
          }),
        }
      );

      const res = await response.json();

      if (res.success) {
        setSent(true);
        setForm(initialForm);
      } else {
        setError(
          res.message ||
            "Something went wrong. Please try again."
        );
      }
    } catch {
      setError(
        "Could not send right now. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className="contact-section section-container"
      id="contact"
    >
      {/* CONTACT GRADIENT BANNER */}
      <div className="contact-banner">
        <div className="contact-intro">
          <Send size={38} />

          <div>
            <h2>Let's Work Together!</h2>
            <p>
              I'm open to new opportunities and exciting projects.
            </p>
          </div>
        </div>

        <a href="#contact-form" className="contact-button">
          <Mail size={18} />
          Contact Me
          <ArrowRight size={17} />
        </a>

        {/* CONTACT INFORMATION */}
        <div className="contact-details">
          <span>
            <Mail />
            {contact.email}
          </span>

          <span>
            <Phone />
            {contact.phone}
          </span>

          <span>
            <MapPin />
            {contact.location}
          </span>
        </div>
      </div>

      {/* CONTACT FORM */}
      <form
        className="contact-form"
        id="contact-form"
        onSubmit={handleSubmit}
      >
        <h3>Get In Touch</h3>

        <div className="form-row">
          <label>
            Your Name

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Sok Dara"
            />
          </label>

          <label>
            Your Email Address

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. dara@email.com"
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Phone / Telegram (Optional)

            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. @yourusername or 0XX XXX XXX"
            />
          </label>

          <label>
            Subject

            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What's this about?"
            />
          </label>
        </div>

        <label className="form-row-full">
          Message Details

          <textarea
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell me about your project or opportunity..."
          />
        </label>

        {/* ERROR MESSAGE */}
        {error && (
          <p className="form-error">{error}</p>
        )}

        {/* SUCCESS MESSAGE */}
        {sent && !error && (
          <p className="form-success">
            Thanks! Your message has been sent.
            I'll get back to you soon.
          </p>
        )}

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="primary-button form-submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 size={18} className="spin" />
              Sending...
            </>
          ) : (
            <>
              Submit Your Info
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>
    </section>
  );
}

export default Contact;
