const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <span className="footer-thanks">Thanks</span>

        <div className="footer-sns">
          <a href="#" className="footer-sns__item" aria-label="X">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                fill="#1e1e1e"
              />
            </svg>
          </a>

          <a href="#" className="footer-sns__item" aria-label="Instagram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="#1e1e1e" strokeWidth="2" />
              <circle cx="12" cy="12" r="4" stroke="#1e1e1e" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1" fill="#1e1e1e" />
            </svg>
          </a>

          <a href="#" className="footer-sns__item" aria-label="YouTube">
            <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
              <path
                d="M23.498 2.819a3.016 3.016 0 0 0-2.122-2.136C19.505 0 12 0 12 0S4.495 0 2.625.683A3.016 3.016 0 0 0 .502 2.82C0 4.697 0 9 0 9s0 4.303.502 6.181a2.973 2.973 0 0 0 2.123 2.1C4.495 18 12 18 12 18s7.505 0 9.376-.719a2.974 2.974 0 0 0 2.122-2.1C24 13.303 24 9 24 9s0-4.303-.502-6.181zM9.545 12.818V5.182L15.818 9l-6.273 3.818z"
                fill="#1e1e1e"
              />
            </svg>
          </a>

          <a href="#" className="footer-sns__item" aria-label="LinkedIn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="3" stroke="#1e1e1e" strokeWidth="2" />
              <path
                d="M7 10v7M7 7v.5M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"
                stroke="#1e1e1e"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>
      </div>

      <p className="footer-copy">copyright All right</p>
    </footer>
  );
};

export default Footer;
