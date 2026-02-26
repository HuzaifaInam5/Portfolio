import { useState } from 'react';
import { submitContact } from '../api';
import './Contact.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
    const [form, setForm] = useState(initialForm);
    const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await submitContact(form);
            setStatus('success');
            setForm(initialForm);
        } catch (err) {
            setStatus('error');
            setErrorMsg(err.response?.data?.message || 'Something went wrong. Please try again.');
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <p className="section-label">// get.in.touch</p>
                <h2 className="section-title">Contact Me</h2>
                <p className="section-subtitle">
                    Have a project in mind or just want to say hello? My inbox is always open.
                </p>

                <div className="contact__grid">
                    {/* Left: Info */}
                    <div className="contact__info">
                        <h3 className="contact__info-title">Let's work together</h3>
                        <p className="contact__info-text">
                            I'm currently open to new opportunities — whether it's a full-time role,
                            freelance project, or collaboration. Feel free to reach out!
                        </p>

                        <div className="contact__channels">
                            <a href="mailto:huzaifainam57@gmail.com" className="contact__channel card">
                                <div className="contact__channel-icon">📧</div>
                                <div>
                                    <div className="contact__channel-label">Email</div>
                                    <div className="contact__channel-value">huzaifainam57@gmail.com</div>
                                </div>
                            </a>
                            <a href="tel:+923355765124" className="contact__channel card">
                                <div className="contact__channel-icon">📱</div>
                                <div>
                                    <div className="contact__channel-label">Phone</div>
                                    <div className="contact__channel-value">0335 5765124</div>
                                </div>
                            </a>
                            <a href="https://linkedin.com/in/huzaifa-inam" target="_blank" rel="noreferrer" className="contact__channel card">
                                <div className="contact__channel-icon">💼</div>
                                <div>
                                    <div className="contact__channel-label">LinkedIn</div>
                                    <div className="contact__channel-value">huzaifa-inam</div>
                                </div>
                            </a>
                            <div className="contact__channel card contact__channel--location">
                                <div className="contact__channel-icon">📍</div>
                                <div>
                                    <div className="contact__channel-label">Location</div>
                                    <div className="contact__channel-value">Islamabad, Pakistan</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="contact__form-wrap card">
                        <h3 className="contact__form-title">Send a Message</h3>

                        {status === 'success' ? (
                            <div className="contact__success">
                                <div className="contact__success-icon">✅</div>
                                <h4>Message Sent!</h4>
                                <p>Thanks for reaching out! I'll get back to you soon.</p>
                                <button className="btn btn-outline" onClick={() => setStatus(null)}>
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form className="contact__form" onSubmit={handleSubmit} id="contact-form">
                                <div className="contact__row">
                                    <div className="contact__field">
                                        <label htmlFor="contact-name">Name *</label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            name="name"
                                            placeholder="Your name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="contact__field">
                                        <label htmlFor="contact-email">Email *</label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            name="email"
                                            placeholder="your@email.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="contact__field">
                                    <label htmlFor="contact-subject">Subject *</label>
                                    <input
                                        id="contact-subject"
                                        type="text"
                                        name="subject"
                                        placeholder="What's this about?"
                                        value={form.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="contact__field">
                                    <label htmlFor="contact-message">Message *</label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows="5"
                                        placeholder="Tell me about your project or question..."
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                {status === 'error' && (
                                    <div className="contact__error">{errorMsg}</div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary contact__submit"
                                    disabled={status === 'loading'}
                                    id="contact-submit-btn"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <span className="contact__spinner"></span>
                                            Sending...
                                        </>
                                    ) : (
                                        'Send Message →'
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
