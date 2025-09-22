import { useState } from 'react';

// Data statis untuk daftar layanan
const Services = [
  {
    title: 'Web Development',
    description: 'Build fast, scalable, and SEO-friendly websites.',
    img: './assets/img/Website.png',
  },
  {
    title: 'Mobile App Development',
    description: 'Native & cross-platform apps tailored to user needs.',
    img: './assets/img/mobile-app-dev.png',
  },
  {
    title: 'UI/UX Design',
    description: 'Delight users with intuitive and beautiful interfaces.',
    img: './assets/img/UI-UX-Design.png',
  },
  {
    title: 'Cloud Solutions',
    description: 'Secure and flexible cloud infrastructure for your growth.',
    img: './assets/img/cloud.png',
  },
  {
    title: 'Software Development',
    description: 'Custom solutions built around your business logic.',
    img: './assets/img/software-dev.png',
  },
  {
    title: 'IT Infrastructure',
    description: 'Scale your backend with reliable tech foundations.',
    img: './assets/img/IT-infra.png',
  },
  {
    title: 'Cybersecurity Services',
    description: 'Stay protected with enterprise-grade security.',
    img: './assets/img/Cybersecurity-Services.png',
  },
  {
    title: 'QA Solutions',
    description: 'Ensure performance with rigorous testing frameworks.',
    img: './assets/img/qa-solutions.png',
  },
  {
    title: 'IT Consulting & Support',
    description: 'Make smarter tech decisions with expert guidance.',
    img: './assets/img/IT-Consulting-Support.png',
  },
];

// Data statis untuk daftar industri (pakai gambar lama)
const INDUSTRIES = [
  {
    id: 'fintech',
    title: 'Fintech',
    description:
      'We build secure, scalable, and compliant fintech solutions — from digital wallets to core banking systems — tailored to modern financial needs.',
    imageSrc: './assets/img/fintech.png',
    imageAlt: 'Fintech Image',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    description:
      'Boost your online sales with fast, reliable platforms designed for seamless shopping experiences, inventory management, and payment integration.',
    imageSrc: './assets/img/e-commerce.png',
    imageAlt: 'E-Commerce Image',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Empowering healthcare providers with digital solutions that improve patient care, ensure data privacy, and streamline operational workflows.',
    imageSrc: './assets/img/healthcare.png',
    imageAlt: 'Healthcare Image',
  },
];

export default function ServicesAndIndustries() {
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRIES[0].id);
  const currentIndustry = INDUSTRIES.find(
    (industry) => industry.id === activeIndustry
  );

  return (
    <div>
      {/* Bagian layanan */}
      <section
        id='service'
        className='flex w-full flex-col gap-16 py-20 text-black dark:bg-black dark:text-white max-[393px]:py-10'
      >
        <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
          {/* Header */}
          <div className='flex flex-col gap-[11px] text-center pb-10'>
            <h2 className='text-[40px] font-bold leading-14 max-[393px]:w-full max-[393px]:text-3xl'>
              Smart IT Solutions That Grow With You
            </h2>
            <p className='text-[18px] font-medium leading-8 text-[#717680]'>
              Tailored tech to boost efficiency, security, and results.
            </p>
          </div>

          {/* Daftar layanan */}
          <div className='grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-3'>
            {Services.map((service, index) => (
              <div
                key={index}
                className='cursor-pointer rounded-2xl border border-[#dcdcdc] px-5 pb-5 transition-transform hover:scale-105 hover:shadow-lg'
              >
                <div className='mt-[-30px] flex flex-col gap-5'>
                  <div>
                    <img src={service.img} alt={service.title} />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <h3 className='text-xl font-bold leading-[34px]'>
                      {service.title}
                    </h3>
                    <p className='text-base font-medium leading-[30px] text-[#717680]'>
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bagian industri */}
      <section
        id='build'
        className='flex w-full flex-col gap-16 bg-white py-20 text-black dark:bg-black dark:text-white max-[393px]:py-10'
      >
        <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
          {/* Header */}
          <div className='flex flex-col gap-[11px] pb-10'>
            <h2 className='text-[40px] font-bold leading-14 max-[393px]:text-[33px]'>
              Built for Your Industry
            </h2>
            <p className='text-[18px] font-medium leading-8 text-[#717680]'>
              We’ve helped companies across industries launch smarter, faster,
              and more securely.
            </p>
          </div>

          {/* Konten utama */}
          <div className='grid md:grid-cols-[150px_1fr] gap-16 grid-cols-1 max-[393px]:gap-10'>
            {/* Navigasi */}
            <div className='flex flex-col gap-6'>
              {INDUSTRIES.map((industry) => (
                <div
                  key={industry.id}
                  className='flex gap-2 cursor-pointer items-center'
                  onClick={() => setActiveIndustry(industry.id)}
                >
                  <div
                    className={`w-[4px] h-[34px] rounded-[100px] ${
                      activeIndustry === industry.id
                        ? 'bg-[#ff623e]'
                        : 'bg-[#aaa]'
                    }`}
                  ></div>
                  <h3
                    className={`text-xl font-bold leading-[34px] ${
                      activeIndustry === industry.id
                        ? 'text-[#ff623e]'
                        : 'text-inherit'
                    }`}
                  >
                    {industry.title}
                  </h3>
                </div>
              ))}
            </div>

            {/* Deskripsi & gambar */}
            <div className='flex flex-col gap-5 grow'>
              {currentIndustry && (
                <div
                  id={currentIndustry.id}
                  className='flex flex-col gap-5 transition-opacity duration-500'
                >
                  <p className='leading-8 text-lg font-medium max-[393px]:font-light'>
                    {currentIndustry.description}
                  </p>
                  <img
                    className='rounded-3xl max-[393px]:h-[200px]'
                    src={currentIndustry.imageSrc}
                    alt={currentIndustry.imageAlt}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
