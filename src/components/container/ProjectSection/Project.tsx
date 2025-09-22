// Data statis untuk daftar proyek/portofolio
const projectsData = [
  {
    img: './assets/img/portofolio1.png',
    category: 'Landing Page',
    title: 'Portofolio 1',
  },
  {
    img: './assets/img/portofolio2.png',
    category: 'Landing Page',
    title: 'Portofolio 2',
  },
  {
    img: './assets/img/portofolio3.png',
    category: 'Landing Page',
    title: 'Portofolio 3',
  },
];

const Projects = () => {
  return (
    <section
      id='project'
      className='flex w-full flex-col gap-16 bg-white py-20 text-black dark:bg-black dark:text-white max-[393px]:py-10'
    >
      <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* header bagian proyek */}
        <div className='flex flex-col gap-[11px] text-center pb-10'>
          <h2 className='text-[40px] font-bold leading-14 max-[393px]:text-3xl max-[393px]:font-medium'>
            From Vision to Launch! Projects We’re Proud Of
          </h2>
          <p className='text-[18px] font-medium leading-8 text-[#717680] dark:text-[#A0A3A8] max-[393px]:text-[16px]'>
            Take a closer look at our recent work powering startups,
            enterprises, and everything in between.
          </p>
        </div>

        {/* grid daftar proyek */}
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-10'>
          {projectsData.map((project, index) => (
            // kartu proyek
            <div key={index} className='flex cursor-pointer flex-col gap-3'>
              {/* gambar proyek */}
              <img src={project.img} alt={project.title} />
              {/* kategori & judul proyek */}
              <div className='flex flex-col'>
                <h3 className='text-base font-medium leading-[30px] text-[#ff623e]'>
                  {project.category}
                </h3>
                <p className='text-xl font-bold leading-[34px]'>
                  {project.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
