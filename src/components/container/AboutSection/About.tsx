import React from 'react';

const About: React.FC = () => {
  // Data untuk statistik perusahaan
  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '5+', label: 'Years of Experience' },
    { value: '10+', label: 'Industry Awards Won' },
    { value: '100%', label: 'Client Satisfaction Rate' },
  ];

  return (
    <>
      {/* Bagian statistik perusahaan */}
      <section
        id='about'
        className='flex flex-col items-center justify-center pt-24 pb-16 dark:bg-black'
      >
        <div className='max-w-7xl mx-auto px-4 text-center'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white'>
            End-to-End IT Solutions{' '}
            <span className='block'>That Drive Results</span>
          </h2>
          <p className='mt-4 mb-24 text-base sm:text-lg text-[#717680]'>
            From strategy to execution, we deliver solutions that{' '}
            <span className='block'>grow your business.</span>
          </p>
        </div>

        {/* Menampilkan statistik perusahaan */}
        <div className='flex flex-wrap justify-center gap-8 px-4 w-full'>
          {stats.map((stat, index) => (
            <div
              key={index}
              className='flex flex-col items-center justify-center h-48 w-48 sm:h-56 sm:w-56 rounded-full border-4 border-[#333] text-center dark:border-[#303030] dark:text-white'
            >
              <h3 className='text-4xl sm:text-5xl font-bold text-[#FF623E]'>
                {stat.value}
              </h3>
              <p className='mt-1 text-base sm:text-lg font-semibold'>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bagian proses kami */}
      <section className='bg-white py-20 dark:bg-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white'>
            Our Process
          </h2>
          <p className='mt-2 mb-12 text-base sm:text-lg font-medium text-[#717680]'>
            Clear steps. Smart execution. Results you can count on.
          </p>
        </div>

        {/* Timeline */}
        <div
          className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-[1fr_48px_1fr] gap-4 items-center 
                        max-md:grid-cols-[48px_1fr] max-md:gap-10'
        >
          {/* Vertical line */}
          <div
            className='absolute top-[8.5%] left-1/2 -z-0 w-[1px] h-10/12 bg-[#DEDCDC] dark:bg-[#181D27]
                          max-md:left-[24px]'
          ></div>

          {/* Step 1 */}
          <div
            className='flex justify-between dark:bg-[#0A0D12] p-6 border dark:border-[#181D27] bg-[#FAFAFA] border-[#DEDCDC] rounded-2xl dark:text-white
                          max-md:order-2'
          >
            <div className='flex flex-col cursor-pointer'>
              <p className='text-xl font-bold leading-tight'>
                Discovery & Consultation
              </p>
              <p className='mt-1 text-base font-medium text-[#717680]'>
                Understand Your Needs & Goals
              </p>
            </div>
          </div>
          <div className='z-20 h-12 w-12 bg-[#ff623e] rounded-full text-white flex items-center justify-center max-md:order-1'>
            1
          </div>
          <div className='max-md:hidden'></div>

          {/* Step 2 */}
          <div className='max-md:hidden'></div>
          <div className='z-20 h-12 w-12 bg-[#ff623e] rounded-full text-white flex items-center justify-center max-md:order-3'>
            2
          </div>
          <div
            className='flex justify-between dark:bg-[#0A0D12] p-6 border dark:border-[#181D27] bg-[#FAFAFA] border-[#DEDCDC] rounded-2xl dark:text-white
                          max-md:order-4'
          >
            <div className='flex flex-col cursor-pointer'>
              <p className='text-xl font-bold leading-tight'>
                Planning & Strategy
              </p>
              <p className='mt-1 text-base font-medium text-[#717680]'>
                Build a Clear, Scalable Roadmap
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div
            className='flex justify-between dark:bg-[#0A0D12] p-6 border dark:border-[#181D27] bg-[#FAFAFA] border-[#DEDCDC] rounded-2xl dark:text-white
                          max-md:order-6'
          >
            <div className='flex flex-col cursor-pointer'>
              <p className='text-xl font-bold leading-tight'>
                Design & Prototyping
              </p>
              <p className='mt-1 text-base font-medium text-[#717680]'>
                Craft UX That Converts
              </p>
            </div>
          </div>
          <div className='z-20 h-12 w-12 bg-[#ff623e] rounded-full text-white flex items-center justify-center max-md:order-5'>
            3
          </div>
          <div className='max-md:hidden'></div>

          {/* Step 4 */}
          <div className='max-md:hidden'></div>
          <div className='z-20 h-12 w-12 bg-[#ff623e] rounded-full text-white flex items-center justify-center max-md:order-7'>
            4
          </div>
          <div
            className='flex justify-between dark:bg-[#0A0D12] p-6 border dark:border-[#181D27] bg-[#FAFAFA] border-[#DEDCDC] rounded-2xl dark:text-white
                          max-md:order-8'
          >
            <div className='flex flex-col cursor-pointer'>
              <p className='text-xl font-bold leading-tight'>
                Development & Implementation
              </p>
              <p className='mt-1 text-base font-medium text-[#717680]'>
                Deliver With Speed & Precision
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div
            className='flex justify-between dark:bg-[#0A0D12] p-6 border dark:border-[#181D27] bg-[#FAFAFA] border-[#DEDCDC] rounded-2xl dark:text-white
                          max-md:order-10'
          >
            <div className='flex flex-col cursor-pointer'>
              <p className='text-xl font-bold leading-tight'>
                Testing & Optimization
              </p>
              <p className='mt-1 text-base font-medium text-[#717680]'>
                Ensure Quality at Every Step
              </p>
            </div>
          </div>
          <div className='z-20 h-12 w-12 bg-[#ff623e] rounded-full text-white flex items-center justify-center max-md:order-9'>
            5
          </div>
          <div className='max-md:hidden'></div>

          {/* Step 6 */}
          <div className='max-md:hidden'></div>
          <div className='z-20 h-12 w-12 bg-[#ff623e] rounded-full text-white flex items-center justify-center max-md:order-11'>
            6
          </div>
          <div
            className='flex justify-between dark:bg-[#0A0D12] p-6 border dark:border-[#181D27] bg-[#FAFAFA] border-[#DEDCDC] rounded-2xl dark:text-white
                          max-md:order-12'
          >
            <div className='flex flex-col cursor-pointer'>
              <p className='text-xl font-bold leading-tight'>Launch & Growth</p>
              <p className='mt-1 text-base font-medium text-[#717680]'>
                Scale, Measure & Improve Continuously
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
