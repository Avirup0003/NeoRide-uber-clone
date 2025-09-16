import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { ClerkProvider } from '@clerk/clerk-react';

/**
 * Root application component for NeoRide. Wraps the Next.js pages with
 * ClerkProvider so authentication state and components are available
 * throughout the app.
 */
export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || ''}>
      <Component {...pageProps} />
    </ClerkProvider>
  );
}