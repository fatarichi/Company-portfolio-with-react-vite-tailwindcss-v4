import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useDarkMode } from '../../../context/DarkModeContext';

// tipe props untuk komponen Button
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'darkToggle' | 'cta' | 'submit';
  children?: ReactNode;
  onClick?: () => void;
  href?: string;
};

// komponen utama Button
const Button = ({
  variant = 'cta',
  children,
  onClick,
  ...props
}: ButtonProps) => {
  const { isDark, toggleDarkMode } = useDarkMode();

  // tombol toggle dark/light
  if (variant === 'darkToggle') {
    return (
      <button
        onClick={() => {
          toggleDarkMode(); // selalu jalan
          onClick?.(); // tetap dukung event tambahan
        }}
        className='h-12 w-full sm:w-12 sm:h-12 flex items-center justify-center rounded-full 
                   bg-gray-200 dark:bg-gray-800 text-black dark:text-white 
                   transition-colors hover:bg-gray-300 dark:hover:bg-gray-700 cursor-pointer'
        {...props}
      >
        {isDark ? <Sun size={22} /> : <Moon size={22} />}
      </button>
    );
  }

  // tombol submit form
  if (variant === 'submit') {
    return (
      <button
        type='submit'
        className='h-12 w-full sm:w-[220px] flex items-center justify-center rounded-full 
                   bg-[#FF623E] text-white font-medium shadow-md transition-colors 
                   hover:bg-[#ff7958] active:bg-[#e45734]'
        {...props}
      >
        {children ?? 'Send Message'}
      </button>
    );
  }

  // tombol CTA
  return (
    <button
      onClick={onClick}
      className='h-12 w-full sm:w-[220px] flex items-center justify-center rounded-full 
                 bg-[#FF623E] text-white font-medium shadow-md transition-colors 
                 hover:bg-[#ff7958] active:bg-[#e45734]'
      {...props}
    >
      {children ?? 'Let’s Talk'}
    </button>
  );
};

export default Button;
