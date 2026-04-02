"use client";
import { useRouter } from 'next/navigation';
import { ZenHome } from '../components/ZenHome';

export default function Home() {
  const router = useRouter();
  return <ZenHome onGetStarted={() => router.push('/editor')} />;
}
