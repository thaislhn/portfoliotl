import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router';

export function Header() {
  const location = useLocation();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const getActiveLink = () => {
    if (location.pathname === '/') return 'index';
    if (location.pathname === '/about') return 'about';
    return null;
  };

  const activeLink = getActiveLink();
  const isAboutPage = location.pathname === '/about';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-8 text-white">
      <div className="flex justify-between items-start">
        {/* Nom visible seulement si on n'est PAS sur la page About */}
        {!isAboutPage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              to="/"
              className="block group"
            >
              {/* 📝 TAILLE DE POLICE DU NOM - Modifiable ici */}
              <h1 className="text-lg leading-tight transition-opacity duration-200 group-hover:opacity-70">
                Thais L'Hocine
              </h1>
              {/* 📝 TAILLE DE POLICE DU SOUS-TITRE - Modifiable ici */}
              <h2 className="text-sm text-white/50 leading-tight transition-opacity duration-200 group-hover:text-white/70 hidden sm:block">
                Interaction Designer & Creative Developer
              </h2>
            </Link>
          </motion.div>
        )}

        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={isAboutPage ? 'ml-auto' : ''}
        >
          {/* 📝 TAILLE DE POLICE DE LA NAVIGATION (Index/About) - Modifiable ici */}
          <ul className="flex gap-6 text-base">
            <li>
              <Link
                to="/"
                className={`relative transition-opacity duration-200 ${
                  activeLink === 'index'
                    ? 'opacity-100'
                    : 'opacity-60 hover:opacity-100'
                }`}
                onMouseEnter={() => setHoveredLink('index')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                Index
                {activeLink === 'index' && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-white"
                    initial={false}
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`relative transition-opacity duration-200 ${
                  activeLink === 'about'
                    ? 'opacity-100'
                    : 'opacity-60 hover:opacity-100'
                }`}
                onMouseEnter={() => setHoveredLink('about')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                About
                {activeLink === 'about' && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-white"
                    initial={false}
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            </li>
          </ul>
        </motion.nav>
      </div>
    </header>
  );
}