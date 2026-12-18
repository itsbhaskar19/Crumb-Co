import { useState } from 'react'
import './Main.css'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log(form)          // later: send this to your backend or an email service
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="page">
      <h1 className="page-title">Say hello</h1>

      <div className="contact-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button className="btn" type="submit">Send message</button>

          {sent && (
            <p className="form-ok" role="status">
              Message sent. We’ll reply within one working day.
            </p>
          )}
        </form>

        <div className="contact-info">
          <h3>Opening hours</h3>
          <table className="hours">
            <tbody>
              <tr><td>Mon to Fri</td><td>7 a.m. to 6 p.m.</td></tr>
              <tr><td>Saturday</td><td>7 a.m. to 4 p.m.</td></tr>
              <tr><td>Sunday</td><td>8 a.m. to 1 p.m.</td></tr>
            </tbody>
          </table>

          <p>
            56 Market Street<br />
            hello@crumbandco.example<br />
            +00 000 000 0000
          </p>

          <div className="map-box">
            <iframe
              title="Crumb & Co. location"
              src="https://www.google.com/maps?q=56+Market+Street&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact