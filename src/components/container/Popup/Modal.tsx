import React from 'react';

// props untuk mengontrol popup
interface MessagePopupProps {
  isOpen: boolean;
  status: 'success' | 'error';
  onClose: () => void;
}

const MessagePopup: React.FC<MessagePopupProps> = ({
  isOpen,
  status,
  onClose,
}) => {
  if (!isOpen) {
    return null;
  }

  // cek status popup (berhasil atau gagal)
  const isSuccess = status === 'success';
  const imageSrc = isSuccess
    ? './assets/img/Message-2.png'
    : './assets/img/Message.png';
  const altText = isSuccess ? 'message received' : 'message not received';
  const mainText = isSuccess
    ? 'Message Received!'
    : 'Oops! Something went wrong.';
  const subText = isSuccess
    ? 'Thanks for reaching out — we’ll get back to you as soon as possible.'
    : 'We couldn’t send your message. Please try again or check your connection.';

  return (
    // overlay popup
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm'
      onClick={onClose}
    >
      <div
        className='mx-auto grid w-full max-w-sm rounded-2xl md:max-w-lg'
        onClick={(e) => e.stopPropagation()}
      >
        {/* gambar popup */}
        <div className='grid h-[160px] w-full place-items-center rounded-t-3xl dark:bg-[#0A0D12] sm:h-[225px]'>
          <img
            className='mb-6 h-[140px] w-[140px]'
            src={imageSrc}
            alt={altText}
          />
        </div>

        {/* isi popup dan tombol aksi */}
        <div className='grid h-[214px] w-full place-content-center place-items-center rounded-b-3xl bg-[#FFFFFF] dark:bg-[#000000] sm:h-[254px]'>
          <p className='w-[305px] text-center text-xl font-bold dark:text-[#FDFDFD] sm:w-[400px] sm:text-2xl'>
            {mainText}
            <br />
            <span className='text-base font-medium text-[#717680] sm:text-xl'>
              {subText}
            </span>
          </p>
          <button
            onClick={onClose}
            className='mt-10 h-[48px] w-[305px] rounded-full bg-[#FF623E] font-bold text-[#FFFFFF] sm:w-[361px]'
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessagePopup;
