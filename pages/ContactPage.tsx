import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !message) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    setSubmitted(true);
    form.reset();
  }

  return (
    <main className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Contact</h1>
        <p className="pageSubtitle">Get in touch with us</p>
      </header>

      <section className="contactSection">
        {submitted ? (
          <p className="successMsg" role="status">
            Thank you for contacting us! We will get back to you shortly.
          </p>
        ) : (
          <form className="contactForm" onSubmit={handleSubmit} noValidate>
            <div className="formField">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required />
            </div>

            <div className="formField">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required />
            </div>

            <div className="formField">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={4} required />
            </div>

            {error && (
              <p className="errorMsg" role="alert">
                {error}
              </p>
            )}

            <button className="cta" type="submit">
              Send message
            </button>
          </form>
        )}
      </section>
    </main>
  );
}