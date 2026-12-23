'use client';

import { useEffect, useState } from 'react';
import { getOpeningHours } from '@/lib/schedule';

// Dihitung setelah mount supaya halaman statis tidak menampilkan jam saat build.
export function OpeningHours() {
  const [hours, setHours] = useState('06:00 - 24:00 WITA');

  useEffect(() => {
    setHours(getOpeningHours(new Date()));
  }, []);

  return <>{hours}</>;
}
