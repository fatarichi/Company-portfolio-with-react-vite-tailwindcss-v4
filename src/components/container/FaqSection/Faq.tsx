import React, { useState } from 'react';

// Data FAQ
const faqData = [
  {
    id: 1,
    question: 'What services do you offer?',
    answer:
      'We provide custom web/app development, cloud solutions, UX/UI design, and more.',
  },
  {
    id: 2,
    question: 'How do I know if this is right for my business?',
    answer:
      'We start with a free consultation to understand your needs and goals, then we’ll help you determine the best path forward.',
  },
  {
    id: 3,
    question: 'How much does a project cost?',
    answer:
      'Project costs vary based on complexity, scope, and timeline. We provide a detailed quote after our initial consultation.',
  },
  {
    id: 4,
    question: 'How long does it take?',
    answer:
      'Project timelines depend on the scope and complexity. We will give you a clear estimate after a thorough discussion of your needs.',
  },
  {
    id: 5,
    question: 'Can I start with a small project first?',
    answer:
      'Yes, we are happy to start with a smaller pilot project to prove our capabilities and build trust before scaling up.',
  },
];

const Faq = () => {
  // State untuk mengelola jawaban FAQ mana yang terbuka
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Fungsi untuk mengaktifkan/menonaktifkan tampilan jawaban FAQ
  const toggleAnswer = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id='FAQ'
      className='flex w-full flex-col gap-12 bg-white py-20 text-black dark:bg-black dark:text-white max-[393px]:py-10'
    >
      <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Header bagian FAQ */}
        <div className='flex flex-col gap-[11px] text-center pb-10'>
          <h2 className='text-[40px] text-left font-bold leading-14 max-[393px]:w-full max-[393px]:text-3xl'>
            Need Help? Start Here.
          </h2>
          <p className='text-[18px] text-left md:text-right font-medium leading-8 text-[#717680]'>
            Everything you need to know — all in one place.
          </p>
        </div>

        {/* Kontainer utama dengan daftar FAQ dan bagian CTA */}
        <div className='flex flex-col gap-8 md:flex-row md:gap-16'>
          {/* Bagian daftar FAQ */}
          <div className='flex grow flex-col gap-7'>
            <div className='h-[1px] bg-[#dfdfdf]'></div>
            {faqData.map((faq, index) => (
              <React.Fragment key={faq.id}>
                <div className='flex flex-col gap-4'>
                  {/* Header pertanyaan FAQ */}
                  <div
                    className='flex cursor-pointer justify-between'
                    onClick={() => toggleAnswer(index)}
                  >
                    <h3 className='text-xl font-bold leading-9 md:text-2xl'>
                      {faq.question}
                    </h3>
                    <div className='basis-[24px] cursor-pointer invert filter dark:filter-none'>
                      <img
                        src={
                          openIndex === index
                            ? './assets/img/minus.png'
                            : './assets/img/plus.png'
                        }
                        alt={openIndex === index ? 'Minus icon' : 'Plus icon'}
                      />
                    </div>
                  </div>

                  {/* Jawaban FAQ, hanya terlihat saat terbuka */}
                  {openIndex === index && (
                    <p className='text-base font-medium leading-[34px] text-[#717680] md:text-xl'>
                      {faq.answer}
                    </p>
                  )}
                </div>
                {/* Garis pembatas */}
                <div className='h-[1px] bg-[#dfdfdf]'></div>
              </React.Fragment>
            ))}
          </div>

          {/* Bagian Call-to-action (CTA) */}
          <div className='flex basis-[329px] flex-col gap-6 rounded-3xl bg-[#cc4e32] p-6'>
            <div className='flex flex-col gap-1 text-white'>
              <h3 className='text-4xl font-bold leading-11'>
                Let’s talk it through
              </h3>
              <button className='text-lg font-semibold leading-8 active:bg-blue-400'>
                book a free consultation with our team.
              </button>
            </div>
            <img src='./assets/img/Consultation-Image.png' alt='Consultation' />
            <button
              onClick={() =>
                document
                  .getElementById('Form')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className='cursor-pointer rounded-full bg-black p-2 text-center font-bold leading-[30px] text-white active:bg-blue-400 dark:bg-white dark:text-black'
            >
              Free consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
