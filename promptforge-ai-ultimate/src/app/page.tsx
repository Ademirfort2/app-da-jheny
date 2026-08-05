'use client';

import dynamic from 'next/dynamic';

const PromptGenerator = dynamic(() => import('@/components/PromptGenerator'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-primary-500 border-t-accent-500 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white text-lg">Carregando PromptForge AI Ultimate...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  return <PromptGenerator />;
}
