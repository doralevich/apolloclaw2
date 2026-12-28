'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { SCHEDULE_CONSULT_URL } from '@/config/scheduling';

export default function NotFound() {
  const router = useRouter();
  useEffect(() => {
    router.replace(SCHEDULE_CONSULT_URL);
  }, [router]);

  return null;
}
