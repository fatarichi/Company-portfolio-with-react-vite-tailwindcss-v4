const Footer = () => {
  // link navigasi
  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#service', label: 'Services' },
    { href: '#project', label: 'Projects' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#FAQ', label: 'FAQ' },
  ];

  // link media sosial
  const socialMediaLinks = [
    { name: 'Facebook', href: '#', img: './assets/img/fb.png' },
    { name: 'Instagram', href: '#', img: './assets/img/ig.png' },
    { name: 'LinkedIn', href: '#', img: './assets/img/link-in.png' },
    { name: 'TikTok', href: '#', img: './assets/img/tiktok.png' },
  ];

  return (
    <section className='w-full bg-white py-10 text-black dark:bg-black dark:text-white'>
      <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col gap-[60px] rounded-3xl border border-[#dfdfdf] bg-[#fafafa] p-10 max-[393px]:p-6 dark:bg-[#0A0D12]'>
          <div className='flex items-start justify-between flex-wrap gap-4'>
            {/* Logo */}
            <a
              href='#home'
              className='flex h-[29.59px] w-[150px] scale-150 justify-end pr-7 font-bold max-[393px]:order-1 max-[393px]:justify-start max-[393px]:pr-0 max-[393px]:pl-7'
            >
              <img
                className='w-109px pr-3'
                src='./assets/img/logo.png'
                alt='Logo'
              />
              Your Logo
            </a>

            {/* Judul CTA */}
            <h2 className='text-4xl leading-11 font-bold max-[393px]:order-2 max-[393px]:text-3xl max-[393px]:leading-9'>
              LET'S DISCUSS YOUR IDEAS
            </h2>
          </div>

          {/* Pembatas */}
          <div className='border-t border-[#dfdfdf] dark:border-[#252B37]'></div>

          {/* link navigasi */}
          <div className='flex items-start justify-between flex-wrap gap-6 max-[393px]:flex-col'>
            <ul className='flex flex-col gap-2 md:flex-row md:gap-4'>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className='block rounded-full px-4 py-2 hover:text-[#FF623E]'
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* link media sosial */}
          <div className='flex'>
            <ul className='flex flex-wrap gap-4 pt-2'>
              {socialMediaLinks.map((social) => (
                <li key={social.name}>
                  <a
                    className='block h-10 w-10 rounded-full border border-[#dfdfdf] py-[9.5px] invert filter dark:filter-none'
                    href={social.href}
                    aria-label={social.name}
                  >
                    <img
                      className='mx-auto'
                      src={social.img}
                      alt={`${social.name} icon`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
