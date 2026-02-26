import { useState, useEffect } from 'react';
import './Hero.css';

const titles = [
    'AI Full-Stack Developer',
    'Deep Learning Engineer',
    'Django & React Expert',
    'Cybersecurity Enthusiast',
];

export default function Hero({ data }) {
    const [titleIndex, setTitleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [typing, setTyping] = useState(true);

    useEffect(() => {
        const current = titles[titleIndex];
        let i = typing ? 0 : current.length;

        const interval = setInterval(() => {
            if (typing) {
                setDisplayed(current.slice(0, i + 1));
                i++;
                if (i > current.length) {
                    clearInterval(interval);
                    setTimeout(() => setTyping(false), 2000);
                }
            } else {
                setDisplayed(current.slice(0, i - 1));
                i--;
                if (i < 0) {
                    clearInterval(interval);
                    setTitleIndex((prev) => (prev + 1) % titles.length);
                    setTyping(true);
                }
            }
        }, typing ? 60 : 35);

        return () => clearInterval(interval);
    }, [titleIndex, typing]);

    const name = data?.name || 'Huzaifa Inam';

    return (
        <section id="hero" className="hero">
            {/* Animated background */}
            <div className="hero__bg">
                <div className="hero__orb hero__orb--1"></div>
                <div className="hero__orb hero__orb--2"></div>
                <div className="hero__orb hero__orb--3"></div>
                <div className="hero__grid"></div>
            </div>

            <div className="container hero__content">
                <div className="hero__left">
                    <p className="hero__greeting">
                        <span className="hero__greeting-line"></span>
                        Hello, World! 👋
                    </p>

                    <h1 className="hero__name">
                        I'm <span className="gradient-text">{name}</span>
                    </h1>

                    <div className="hero__title-wrap">
                        <span className="hero__title-prefix">&gt; </span>
                        <span className="hero__title">{displayed}</span>
                        <span className="hero__cursor">|</span>
                    </div>

                    <p className="hero__summary">
                        Building intelligent web applications with Django & React.
                        Passionate about deep learning, cybersecurity, and deploying
                        scalable AI-driven solutions in production.
                    </p>

                    <div className="hero__ctas">
                        <a href="#projects" className="btn btn-primary">
                            View Projects →
                        </a>
                        <a href="#contact" className="btn btn-outline">
                            Get In Touch
                        </a>
                    </div>

                    <div className="hero__socials">
                        <a href="https://linkedin.com/in/huzaifa-inam" target="_blank" rel="noreferrer" className="hero__social-link" aria-label="LinkedIn">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                        </a>
                        <a href="https://github.com/huzaifainam" target="_blank" rel="noreferrer" className="hero__social-link" aria-label="GitHub">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                        </a>
                        <a href="mailto:huzaifainam57@gmail.com" className="hero__social-link" aria-label="Email">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                        </a>
                    </div>
                </div>

                <div className="hero__right">
                    <div className="hero__avatar-wrap">
                        <div className="hero__avatar">
                            <div className="hero__avatar-inner">
                                <span className="hero__avatar-initials">HI</span>
                            </div>
                            <div className="hero__avatar-ring hero__avatar-ring--1"></div>
                            <div className="hero__avatar-ring hero__avatar-ring--2"></div>
                        </div>

                        <div className="hero__stat hero__stat--top">
                            <span className="hero__stat-icon">🤖</span>
                            <div>
                                <div className="hero__stat-value">AI</div>
                                <div className="hero__stat-label">Developer</div>
                            </div>
                        </div>
                        <div className="hero__stat hero__stat--bottom">
                            <span className="hero__stat-icon">🛡️</span>
                            <div>
                                <div className="hero__stat-value">Security</div>
                                <div className="hero__stat-label">Focused</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero__scroll-hint">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel"></div>
                </div>
                <span>Scroll down</span>
            </div>
        </section>
    );
}
