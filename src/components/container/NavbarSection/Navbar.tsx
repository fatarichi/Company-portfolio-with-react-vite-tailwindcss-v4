import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../../ui/Button';

// NAV_LINKS dideklarasikan di module scope agar stabil (tidak berubah tiap render)
// => ini menghilangkan peringatan react-hooks/exhaustive-deps pada useEffect
const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#service', label: 'Services' },
  { href: '#project', label: 'Projects' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#FAQ', label: 'FAQ' },
] as const;

const Navbar: React.FC = () => {
  // state buka/tutup menu mobile
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // state link aktif
  const [activeLink, setActiveLink] = useState<string>('#home');

  // state navbar berubah saat discroll
  const [isScrolled, setIsScrolled] = useState(false);

  // ubah background navbar saat discroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // aktifkan navlink sesuai section terlihat (scroll spy)
  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // aktif saat 50% section terlihat
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id) {
          const id = `#${entry.target.id}`;
          setActiveLink(id);
        }
      });
    }, observerOptions);

    // observe semua section yang ada di NAV_LINKS
    NAV_LINKS.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []); // NAV_LINKS di luar komponen -> referensi stabil => tidak perlu dimasukkan ke deps

  // scroll ke section Form
  const scrollToForm = () => {
    document.getElementById('Form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`
        fixed top-0 left-0 z-30 w-full backdrop-blur-[40px] shadow-md transition-colors duration-300
        ${
          isScrolled
            ? 'bg-[var(--base-black-50,#FFFFFF80)] dark:bg-[var(--base-black-50,#00000080)]'
            : 'bg-white/70 dark:bg-black/70'
        }
        dark:text-white
      `}
    >
      <nav className='mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
        {/* logo */}
        <a href='#home' className='flex items-center gap-2 font-bold text-xl'>
          <img src='./assets/img/logo.png' alt='logo' className='h-8 w-8' />
          <span>Your Logo</span>
        </a>

        {/* link navigasi desktop */}
        <div className='hidden md:flex items-center space-x-6'>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveLink(link.href)}
              className={`transition-colors ${
                activeLink === link.href
                  ? 'text-[#FF623E] font-semibold'
                  : 'hover:text-[#FF623E]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* tombol mode gelap dan CTA di desktop */}
        <div className='hidden md:flex items-center gap-4'>
          <Button variant='darkToggle' />
          <Button variant='cta' onClick={scrollToForm} />
        </div>

        {/* tombol hamburger untuk mobile */}
        <div className='md:hidden'>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className='rounded-md p-2 hover:bg-gray-200 dark:hover:bg-gray-800'
            aria-label='Toggle menu'
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* menu navigasi mobile */}
      {isMenuOpen && (
        <div className='absolute top-16 left-0 w-full flex flex-col gap-6 bg-white/95 dark:bg-black/95 py-8 px-6 shadow-md backdrop-blur-lg md:hidden transition-all duration-300'>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActiveLink(link.href);
                setIsMenuOpen(false);
              }}
              className={`text-lg transition-colors ${
                activeLink === link.href
                  ? 'text-[#FF623E] font-semibold'
                  : 'hover:text-[#FF623E]'
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* tombol mode gelap mobile */}
          <Button variant='darkToggle' onClick={() => setIsMenuOpen(false)} />

          {/* tombol CTA mobile */}
          <Button
            variant='cta'
            onClick={() => {
              scrollToForm();
              setIsMenuOpen(false);
            }}
          />
        </div>
      )}
    </header>
  );
};

export default Navbar;
