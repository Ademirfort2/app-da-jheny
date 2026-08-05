import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PromptForge AI Ultimate - O Melhor Gerador de Prompts com IA',
  description: 'Crie, analise, otimize e aperfeiçoe prompts para qualquer modelo de Inteligência Artificial com máxima qualidade e economia de tokens.',
  keywords: ['prompt', 'IA', 'ChatGPT', 'Gemini', 'Claude', 'Midjourney', 'otimização', 'tokens', 'AI'],
  authors: [{ name: 'PromptForge AI' }],
  openGraph: {
    title: 'PromptForge AI Ultimate',
    description: 'O melhor gerador de prompts com IA do mercado',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'PromptForge AI Ultimate',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PromptForge AI Ultimate',
    description: 'O melhor gerador de prompts com IA do mercado',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" 
          rel="stylesheet" 
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
