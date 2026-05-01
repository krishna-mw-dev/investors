import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import data from '../../data/navbar.json';
import { useScrollStuck } from '../../hooks/useScrollStuck';

const Navbar = () => {
  const isStuck = useScrollStuck(60);
  const [isMobMenuOpen, setIsMobMenuOpen] = useState(false);

  const toggleMobMenu = () => setIsMobMenuOpen(!isMobMenuOpen);

  return (
    <>
      <nav
        id="nav"
        className={`nav-bar ${isStuck ? 'nav-bar-stuck' : 'nav-bar-normal'}`}
      >
        <a href="#hero" className="nav-brand">
          <span className="nav-brand-main">{data.brand.main}</span>
          <span className="nav-brand-sub">{data.brand.sub}</span>
        </a>

        <ul className="nav-links-desktop">
          {data.navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="nav-link-item"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a href={data.cta.href} className="btn-line !py-2 !px-6 !text-[0.65rem]">
              {data.cta.text}
            </a>
          </li>
        </ul>

        <div className="nav-mobile-toggle" onClick={toggleMobMenu}>
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
        </div>
      </nav>

      <AnimatePresence>
        {isMobMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="nav-mobile-menu"
          >
            <button className="nav-mobile-close" onClick={toggleMobMenu}>
              ✕
            </button>
            {[data.mobileMenu.home, ...data.navLinks.map(l => l.name), data.mobileMenu.contact].map((item) => (
              <a
                key={item}
                href={item === data.mobileMenu.home ? '#hero' : item === data.mobileMenu.contact ? '#location' : `#${item.toLowerCase().replace(/\s+/g, '')}`}
                onClick={toggleMobMenu}
                className="nav-mobile-link"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
