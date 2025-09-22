import React, { useState } from 'react';
import MessagePopup from '../../container/Popup/Modal';
import Button from '../Button';

// tipe data untuk form
interface FormDataType {
  name: string;
  email: string;
  message: string;
  services: string[];
}

const Contact = () => {
  // state data form
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    email: '',
    message: '',
    services: [],
  });

  // state popup
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupStatus, setPopupStatus] = useState<'success' | 'error'>(
    'success'
  );

  // ubah data input teks
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // ubah data checkbox
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      const newServices = checked
        ? [...prev.services, value]
        : prev.services.filter((service) => service !== value);
      return { ...prev, services: newServices };
    });
  };

  // kirim form
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim() ||
      formData.services.length === 0
    ) {
      setPopupStatus('error');
      setIsPopupOpen(true);
      return;
    }

    console.log('Form data submitted:', formData);
    setPopupStatus('success');
    setIsPopupOpen(true);

    // reset form setelah submit
    setFormData({
      name: '',
      email: '',
      message: '',
      services: [],
    });
  };

  // tutup popup
  const closePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <>
      <section
        id='Form'
        className='relative flex w-full flex-col gap-16 bg-white py-20 text-black dark:bg-black dark:text-white max-[393px]:py-10'
      >
        <div className='mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'>
          {/* header form */}
          <div className='flex flex-col gap-[11px] text-center pb-10'>
            <h2 className='text-[40px] font-bold leading-14 max-[393px]:text-[28px]'>
              Ready to Start? Let’s Talk.
            </h2>
            <p className='text-[18px] font-medium leading-8 text-[#717680] max-[393px]:text-[16px]'>
              Tell us what you need, and we’ll get back to you soon.
            </p>
          </div>

          {/* form utama */}
          <form
            onSubmit={handleSubmit}
            className='mx-auto w-full max-w-2xl px-4 sm:px-6 lg:px-8'
          >
            <fieldset className='flex flex-col gap-10'>
              <div className='flex flex-col gap-5'>
                {/* input nama */}
                <div className='flex flex-col gap-1.5'>
                  <label htmlFor='name' className='text-sm font-bold leading-7'>
                    Name
                  </label>
                  <input
                    id='name'
                    type='text'
                    placeholder='Enter your name'
                    value={formData.name}
                    onChange={handleInputChange}
                    className='w-full rounded-xl border border-[#dfdfdf] px-4 py-2 leading-[30px]'
                  />
                </div>

                {/* input email */}
                <div className='flex flex-col gap-1.5'>
                  <label
                    htmlFor='email'
                    className='text-sm font-bold leading-7'
                  >
                    Email
                  </label>
                  <input
                    id='email'
                    type='email'
                    placeholder='Enter your email'
                    value={formData.email}
                    onChange={handleInputChange}
                    className='w-full rounded-xl border border-[#dfdfdf] px-4 py-2 leading-[30px]'
                  />
                </div>

                {/* input pesan */}
                <div className='flex flex-col gap-1.5'>
                  <label
                    htmlFor='message'
                    className='text-sm font-bold leading-7'
                  >
                    Message
                  </label>
                  <textarea
                    id='message'
                    rows={4}
                    placeholder='Enter your message'
                    value={formData.message}
                    onChange={handleInputChange}
                    className='w-full rounded-xl border border-[#dfdfdf] px-4 py-2 leading-[30px]'
                  />
                </div>

                {/* input checkbox services */}
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-bold leading-7'>
                    Services
                  </label>
                  <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                    <div className='flex flex-col gap-4'>
                      {[
                        'Web Development',
                        'Mobile App Development',
                        'UI/UX Design',
                      ].map((service) => (
                        <label
                          key={service}
                          className='flex items-center gap-3'
                        >
                          <input
                            type='checkbox'
                            value={service}
                            checked={formData.services.includes(service)}
                            onChange={handleCheckboxChange}
                            className='form-checkbox h-[20px] w-[20px] accent-[#FF623E]'
                          />
                          <span>{service}</span>
                        </label>
                      ))}
                    </div>

                    <div className='flex flex-col gap-4'>
                      {['Cloud Solutions', 'Software Development', 'Other'].map(
                        (service) => (
                          <label
                            key={service}
                            className='flex items-center gap-3'
                          >
                            <input
                              type='checkbox'
                              value={service}
                              checked={formData.services.includes(service)}
                              onChange={handleCheckboxChange}
                              className='form-checkbox h-[20px] w-[20px] accent-[#FF623E]'
                            />
                            <span>{service}</span>
                          </label>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* tombol kirim */}
              <div className='flex justify-center mt-10'>
                <Button variant='submit'>Send</Button>
              </div>
            </fieldset>
          </form>
        </div>
      </section>

      {/* popup notifikasi */}
      <MessagePopup
        isOpen={isPopupOpen}
        status={popupStatus}
        onClose={closePopup}
      />
    </>
  );
};

export default Contact;
