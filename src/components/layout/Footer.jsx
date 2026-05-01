import React from 'react';
import data from '../../data/footer.json';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-grid">
        <div className="foot-brand">
          <span className="footer-brand-title">{data.brand.title}</span>
          <span className="footer-brand-sub">{data.brand.sub}</span>
          <p className="footer-brand-desc">{data.brand.description}</p>
          <div className="footer-social-flex">
            {data.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        <div className="foot-col">
          <h4 className="footer-col-title">Properties</h4>
          <ul className="footer-links-list">
            {data.footerLinks.properties.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="footer-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-col">
          <h4 className="footer-col-title">Company</h4>
          <ul className="footer-links-list">
            {data.footerLinks.company.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="footer-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-col">
          <h4 className="footer-col-title">Get in Touch</h4>
          <ul className="footer-links-list">
            {data.footerLinks.contact.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="footer-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copyright">{data.legal.copyright}</div>
        <div className="footer-crafted">
          {data.legal.crafted.split('♥').map((text, i, arr) => (
            <React.Fragment key={i}>
              {text}
              {i < arr.length - 1 && <span className="text-copper-bright">♥</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
