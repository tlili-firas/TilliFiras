import { useCallback, useState } from "react";
import Toast from "./Toast";

const FORM_URL = "https://formspree.io/f/mrpglaov";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const closeToast = useCallback(() => setToast(null), []);

  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser's own submit/redirect
    const form = e.currentTarget; // grab it now, it's gone after the first await
    setSending(true);

    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        setToast({ type: "success", message: "Message sent. Thanks for reaching out!" });
      } else {
        setToast({ type: "error", message: "Something went wrong. Please try again." });
      }
    } catch {
      setToast({ type: "error", message: "Couldn't reach the server. Check your connection and retry." });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="works__header">
        <div className="works__intro">
          <h2 className="works__title">Contact</h2>
          <p className="works__subtitle">Have a project in mind or just want to say hi? Feel free to reach out.</p>
        </div>
        <div className="works__meta">
          <span className="material-symbols-outlined works__meta-icon">arrow_downward</span>
        </div>
      </div>

      <div className="contact__content">
        <div className="contact__form">
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="alex@mail.com" required />
            <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" disabled={sending}>{sending ? "Sending…" : "Send"}</button>
          </form>
        </div>

        <div className="contact__socials">
          <span className="contact__socials-label">Socials</span>
          <div className="contact__socials-icons">
            <a href="https://www.linkedin.com/in/firas-tlili1/" target="_blank" rel="noopener noreferrer" className="contact__social-link" aria-label="LinkedIn">
              <i className="devicon-linkedin-plain"></i>
            </a>
            <a href="https://github.com/tlili-firas" target="_blank" rel="noopener noreferrer" className="contact__social-link" aria-label="GitHub">
              <i className="devicon-github-original"></i>
            </a>
          </div>
          <div>
            <span className="material-symbols-outlined contact__mail-icon">mail</span>
            <a className="contact__mail-link" href="mailto:tlilifiras@proton.me"> : tlilifiras@proton.me</a>
          </div>
        </div>
      </div>

      <Toast toast={toast} onClose={closeToast} />
    </section>
  );
}
