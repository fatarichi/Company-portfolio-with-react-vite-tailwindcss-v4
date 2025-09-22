import React from 'react';
import Button from '../../ui/Button';

// Centralizing brand data into an array
const BRAND_LOGOS = [
  { src: './assets/img/Adobe.png', alt: 'Adobe' },
  { src: './assets/img/upwork.png', alt: 'Upwork' },
  { src: './assets/img/zoom.png', alt: 'Zoom' },
  { src: './assets/img/postman.png', alt: 'Postman' },
  { src: './assets/img/data-brick.png', alt: 'Databricks' },
  { src: './assets/img/airbnb.png', alt: 'Airbnb' },
  { src: './assets/img/dropbox.png', alt: 'Dropbox' },
  { src: './assets/img/paypal.png', alt: 'PayPal' },
  { src: './assets/img/netflix.png', alt: 'Netflix' },
];

// Duplicate array for seamless scrolling
const duplicatedLogos = [...BRAND_LOGOS, ...BRAND_LOGOS];

const Hero: React.FC = () => {
  // Fungsi untuk menangani gulir halus ke bagian 'Form'
  const handleScroll = () => {
    document.getElementById('Form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* Bagian Hero (80% tinggi layar, lebih rapat) */}
      <section
        id='home'
        className='flex min-h-[80vh] items-center overflow-hidden dark:bg-black pt-8 pb-8'
      >
        <div className='mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 md:flex-row md:gap-10 lg:gap-16'>
          <article className='flex-1'>
            <h1 className='pb-3 text-4xl font-bold text-black sm:text-5xl lg:text-6xl dark:text-white'>
              Your Tech Partner for <br />
              <span className='text-[#FF6C37]'>Smarter Growth</span>
            </h1>
            <h2 className='pb-6 text-base text-black sm:text-lg lg:text-xl dark:text-white max-w-xl mx-auto md:mx-0'>
              We deliver tailored IT solutions to help you scale with speed and
              confidence.
            </h2>
            <Button variant='cta' onClick={handleScroll}>
              Let’s Talk
            </Button>
          </article>

          {/* Gambar Hero */}
          <div className='flex-1 flex justify-center'>
            <img
              className='block h-[320px] w-auto sm:h-[420px] lg:h-[500px] dark:hidden object-contain'
              src='./assets/img/Image-Hero-Light.png'
              alt='handphone light mode'
            />
            <img
              className='hidden h-[320px] w-auto sm:h-[420px] lg:h-[500px] dark:block object-contain'
              src='./assets/img/Image-Hero.png'
              alt='handphone dark mode'
            />
          </div>
        </div>
      </section>

      {/* Bagian perusahaan terpercaya */}
      <section
        id='trusted'
        className='relative z-20 flex w-full flex-col items-center dark:bg-black py-8 overflow-hidden'
      >
        <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h3 className='mb-6 text-xl md:text-2xl font-bold dark:text-white text-center'>
            Trusted by Global Innovators & Leading Brands
          </h3>

          <div className='relative w-full overflow-hidden'>
            <ul
              className='flex animate-scroll-left space-x-10 grayscale w-[200%]'
              role='list'
            >
              {duplicatedLogos.map((brand, index) => (
                <li key={index} className='flex-shrink-0'>
                  <img
                    className='h-10 sm:h-12 md:h-14 w-auto object-contain opacity-75 hover:opacity-100 transition-opacity duration-300'
                    src={brand.src}
                    alt={brand.alt}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;
