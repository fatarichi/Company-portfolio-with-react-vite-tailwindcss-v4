import { useEffect, useState } from 'react';

const useDarkMode = () => {
  // State untuk melacak tema saat ini
  const [isDark, setIsDark] = useState(false);

  // Memeriksa tema yang tersimpan di local storage atau preferensi sistem pengguna
  useEffect(() => {
    const html = document.documentElement;
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;

    if (stored === 'dark' || (!stored && prefersDark)) {
      html.classList.add('dark');
      setIsDark(true);
    } else {
      html.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  // Fungsi untuk mengaktifkan dan menonaktifkan mode gelap
  const toggleDarkMode = () => {
    const html = document.documentElement;
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return { isDark, toggleDarkMode };
};

export default useDarkMode;
