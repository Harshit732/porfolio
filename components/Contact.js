import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import RevealOnScroll from "./RevealOnScroll";
import styles from "./Contact.module.css";

const EMAIL = "harshit.sri732@gmail.com";
const GITHUB_URL = "https://github.com/Harshit732";
const LINKEDIN_URL = "https://www.linkedin.com/in/harshit-srivastava-373317211/";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSending(true);
    const form = e.target;
    const data = new FormData(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        setError(result.error || "Couldn't send your message. Please try again.");
        return;
      }
      setSent(true);
      form.reset();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={styles.grid}>
          <RevealOnScroll>
            <span className="eyebrow">Get In Touch</span>
            <h2 className="section-heading">Let&apos;s build something</h2>
            <p className="section-sub">
              Open to full-stack roles and freelance work. The fastest way to
              reach me is the form — or drop a line directly below.
            </p>

            <div className={styles.linkList}>
              <a href={`mailto:${EMAIL}`} data-cursor-hover>
                <FiMail /> {EMAIL}
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" data-cursor-hover>
                <FiGithub /> github.com/Harshit732
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" data-cursor-hover>
                <FiLinkedin /> LinkedIn Profile
              </a>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <form className={`card ${styles.form}`} onSubmit={handleSubmit}>
              {error && <div className={styles.formError}>{error}</div>}
              <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" placeholder="Your name" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What are you building?"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? (
                  "Sending…"
                ) : sent ? (
                  "Message Sent ✓"
                ) : (
                  <>
                    Send Message <FiSend />
                  </>
                )}
              </button>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
