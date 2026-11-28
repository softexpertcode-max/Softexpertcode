'use client';

import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1A2340',
            color: '#fff',
            border: '1px solid rgba(59, 91, 255, 0.3)',
            borderRadius: '12px',
            fontSize: '14px',
          },
        }}
      />
    </ThemeProvider>
  );
}
