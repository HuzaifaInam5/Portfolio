import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="divider"></div>
            <div className="container footer__inner">
                <div className="footer__left">
                    <a href="#hero" className="footer__logo">
                        <span className="footer__logo-bracket">&lt;</span>
                        <span className="footer__logo-name">HI</span>
                        <span className="footer__logo-bracket">/&gt;</span>
                    </a>
                    <p className="footer__tagline">
                        AI Full-Stack Developer · Islamabad, Pakistan
                    </p>
                </div>

                <div className="footer__center">
                    <p className="footer__copy">
                        © {new Date().getFullYear()} Huzaifa Inam. Built with{' '}
                        <span className="footer__heart">♥</span> using Django & React.
                    </p>
                </div>

                <div className="footer__right">
                    <a href="https://linkedin.com/in/huzaifa-inam" target="_blank" rel="noreferrer" className="footer__social">
                        LinkedIn
                    </a>
                    <span className="footer__dot">·</span>
                    <a href="mailto:huzaifainam57@gmail.com" className="footer__social">
                        Email
                    </a>
                    <span className="footer__dot">·</span>
                    <a href="https://github.com/huzaifainam" target="_blank" rel="noreferrer" className="footer__social">
                        GitHub
                    </a>
                </div>
            </div>
        </footer>
    );
}
