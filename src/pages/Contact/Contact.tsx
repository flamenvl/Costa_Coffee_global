
import { useState, type FormEvent } from 'react';
import { Mail, MapPin, ArrowRight } from 'lucide-react';
import PageHero from '../../components/PageHero/PageHero';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'General enquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailBody = `
Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}
    `;

    const mailto = `mailto:your-email@example.com?subject=${
      encodeURIComponent(form.subject)
    }&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailto;
    setSubmitted(true);
  };

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  return (
    <div className="contact-page">

      <PageHero
        eyebrow="GET IN TOUCH"
        title="We'd love to hear from you."
        description="Have a question or feedback? Get in touch with us."
        image="/images/contact/contact-hero.jpg"
      />

      <section className="section">
        <div className="container contact-layout">

          <div className="contact-info">
            <span className="eyebrow">CONTACT COSTA</span>

            <h2 className="section-title">
              Let's start a conversation.
            </h2>

            <p className="section-description">
              Whether you have a question, suggestion or feedback,
              we'd be happy to hear from you.
            </p>

            <div className="contact-info__item">
              <div className="contact-info__icon">
                <Mail size={21} />
              </div>

              <div>
                <h3>Email</h3>
                <p>Use the contact form to prepare your message.</p>
              </div>
            </div>

            <div className="contact-info__item">
              <div className="contact-info__icon">
                <MapPin size={21} />
              </div>

              <div>
                <h3>Our Locations</h3>
                <p>Find a Costa Coffee near you.</p>
              </div>
            </div>

          </div>

          <div className="contact-form-wrapper">
            <h3>Send us a message</h3>

            {submitted && (
  <div className="contact-success" role="status" aria-live="polite">
    Your email application should open with your
    message prepared. Please send it there.
  </div>
)}

            <form onSubmit={handleSubmit} className="contact-form">

              <div className="contact-form__field">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                >
                  <option>General enquiry</option>
                  <option>Feedback</option>
                  <option>Product enquiry</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="contact-form__field">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
  type="submit"
  className="contact-submit"
  disabled={submitted}
>
  {submitted ? 'Email Prepared' : 'Prepare Email'}
  <ArrowRight size={17} />
</button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Contact;
