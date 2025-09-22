import { useState, useRef, useEffect } from 'react';

// Data statis untuk testimonial (pakai gambar lama dari ./assets/img/)
const testimonials = [
  {
    id: 1,
    name: 'John Lee',
    title: 'Creative Director at Innovate Corp',
    quote:
      'Bekerja dengan tim ini adalah pengubah permainan bagi proyek kami. Mereka memahami visi kami dan mengubahnya menjadi kenyataan secara efisien dan efektif.',
    image: './assets/img/john-lee.png',
  },
  {
    id: 2,
    name: 'Sarah Tan',
    title: 'Product Manager at Finovate',
    quote:
      'Tim ini memberikan apa yang kami butuhkan — tepat waktu dan dengan kualitas luar biasa. Perhatian mereka terhadap detail dan komunikasi sangat baik.',
    image: './assets/img/sarah-tan.png',
  },
  {
    id: 3,
    name: 'Emily Chen',
    title: 'CTO at Tech Solutions',
    quote:
      'Keahlian mereka dalam menskalakan infrastruktur kami tak tertandingi. Kami melihat peningkatan langsung dalam kinerja dan keandalan.',
    image: './assets/img/emily.png',
  },
];

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const testimonialCardsRef = useRef<Array<HTMLDivElement | null>>([]);

  // Update posisi slider setiap kali slide berubah
  useEffect(() => {
    const updateSliderPosition = () => {
      if (!sliderRef.current || testimonialCardsRef.current.length === 0)
        return;

      const container = sliderRef.current.parentElement as HTMLElement;
      if (!container) return;

      const card = testimonialCardsRef.current[currentSlide];
      if (!card) return;

      const currentCardWidth = card.offsetWidth;
      const containerWidth = container.offsetWidth;

      let scrollOffset =
        card.offsetLeft - containerWidth / 2 + currentCardWidth / 2;

      const maxScroll = sliderRef.current.scrollWidth - containerWidth;
      scrollOffset = Math.max(0, Math.min(scrollOffset, maxScroll));

      sliderRef.current.style.transform = `translateX(-${scrollOffset}px)`;
    };

    updateSliderPosition();
    window.addEventListener('resize', updateSliderPosition);
    return () => window.removeEventListener('resize', updateSliderPosition);
  }, [currentSlide]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const isActive = (index: number) => index === currentSlide;

  return (
    <section
      id='testimonials'
      className='flex w-full flex-col gap-20 bg-white py-20 text-black dark:bg-black dark:text-white max-[393px]:py-10'
    >
      <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* header */}
        <div className='flex flex-col gap-[11px] text-center pb-10'>
          <h2 className='text-[40px] font-bold leading-14 max-[393px]:text-[30px] max-[393px]:font-medium'>
            What Partners Say About Working With Us
          </h2>
          <p className='text-[18px] font-medium leading-8 text-[#717680] max-[393px]:text-[17px] max-[393px]:font-light'>
            Trusted voices. Real experiences. Proven results.
          </p>
        </div>

        {/* slider */}
        <div className='relative overflow-hidden'>
          {/* gradient fade left/right */}
          <div className='absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white dark:from-black to-transparent z-10 pointer-events-none max-[393px]:hidden'></div>
          <div className='absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white dark:from-black to-transparent z-10 pointer-events-none max-[393px]:hidden'></div>

          <div
            ref={sliderRef}
            className='flex flex-nowrap gap-6 transition-transform duration-500 ease-in-out'
          >
            {testimonials.map((t, index) => (
              <div
                key={t.id}
                ref={(el) => {
                  if (el) testimonialCardsRef.current[index] = el;
                }}
                className={`
                  flex-shrink-0 w-[594px] h-[292px] max-[393px]:w-[361px] max-[393px]:h-[284px] 
                  p-[1px] rounded-[18px] relative
                  ${
                    isActive(index)
                      ? 'bg-gradient-to-br from-[#ff6c37] to-[#dedcdc]'
                      : 'bg-transparent'
                  }
                  ${
                    isActive(index)
                      ? 'opacity-100 scale-100'
                      : 'opacity-60 scale-95'
                  }
                  transition-all duration-500 ease-in-out
                `}
              >
                <div className='h-full bg-[#fafafa] dark:bg-[#0A0D12] rounded-2xl relative flex flex-col gap-6 px-6 pt-6'>
                  <div className='absolute left-10 top-0 w-[46px] -translate-y-1/2'>
                    <img src='./assets/img/quote.png' alt='quote icon' />
                  </div>

                  <div className='flex flex-col gap-6 items-center text-center mt-4'>
                    <div className='flex gap-1'>
                      {[...Array(5)].map((_, i) => (
                        <img
                          key={i}
                          src='./assets/img/star.png'
                          alt='star'
                          className='w-5 h-5'
                        />
                      ))}
                    </div>
                    <p className='px-2 leading-8 md:text-lg text-sm font-semibold'>
                      “{t.quote}”
                    </p>
                  </div>

                  <div className='flex flex-col items-center mt-auto'>
                    <h3 className='text-lg font-semibold leading-8'>
                      {t.name}
                    </h3>
                    <p className='text-lg font-semibold leading-8 text-[#ff623e]'>
                      {t.title}
                    </p>
                    <img
                      className='mx-auto w-[75px] h-[75px] rounded-full object-cover'
                      src={t.image}
                      alt={t.name}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* dots */}
          <ul className='mt-10 flex justify-center gap-2 pt-5'>
            {testimonials.map((_, index) => (
              <li key={index}>
                <button
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-3 w-3 rounded-full transition-transform ${
                    isActive(index) ? 'bg-[#ff6c37] scale-110' : 'bg-[#e5e5e5]'
                  }`}
                  onClick={() => goToSlide(index)}
                ></button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
