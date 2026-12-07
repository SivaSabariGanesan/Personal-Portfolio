// src/workbench/Contact.jsx
// There is no backend, so the form writes the email and hands it to the mail app.

import { useState } from 'react';
import { EMAIL, LINKS } from '../mono/data';

const TOPICS = ['Job opportunity', 'Freelance work', 'Hackathon team', 'Something else'];

export default function Contact() {
  const [topic, setTopic] = useState(TOPICS[0]);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${topic}: ${f.get('name')}`;
    window.location.href = `${EMAIL.url}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(f.get('message'))}`;
  };

  return (
    <section id="contact" className="contact wrap" data-section data-dark>
      <p className="label"><span>[05]</span> Contact</p>
      <h2 className="title">Need something built?<br /><em>Let's talk.</em></h2>
      <div className="contact-grid">
        <form className="panel" onSubmit={submit} data-reveal>
          <label className="field">Your name<input name="name" required autoComplete="name" placeholder="What should I call you?" /></label>
          <fieldset className="field">
            <legend>What's it about?</legend>
            <div className="chips">
              {TOPICS.map((t) => (
                <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
              ))}
            </div>
          </fieldset>
          <label className="field">Message<textarea name="message" required rows="5" placeholder="A few lines is plenty." /></label>
          <button className="btn btn-neon" type="submit">Write the email</button>
          <p className="note">Opens in your mail app, ready to send.</p>
        </form>
        <div className="panel" data-reveal>
          <h3>Reach me directly</h3>
          <ul className="direct">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a href={l.url} {...(l.url.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                  <small>{l.name}</small>{l.username}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
