import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/Layout';
import {
  SignedIn,
  SignedOut,
  SignInButton
} from '@clerk/clerk-react';

/**
 * The landing page for NeoRide. Presents a hero section with the app
 * name and tagline, along with call-to-action buttons. Authentication
 * controls are shown based on sign-in state.
 */
export default function HomePage() {
  return (
    <Layout>
      <Head>
        <title>NeoRide – Ride the Future</title>
        <meta
          name="description"
          content="Book rides instantly with NeoRide. A futuristic ride‑sharing experience built with Next.js and Firebase."
        />
      </Head>
      {/* Hero section introducing the brand with a call to action */}
      <section className="py-24 text-center space-y-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-5xl font-extrabold leading-tight">
            Ride the Future with <span className="text-primary">NeoRide</span>
          </h1>
          <p className="text-xl text-muted">
            Seamless ride booking across India with real‑time tracking and a sleek interface. Sign in to
            experience the next generation of urban mobility.
          </p>
          <div className="flex justify-center gap-4">
            <SignedIn>
              <Link href="/dashboard" className="btn btn-primary">
                Go to Dashboard
              </Link>
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <button className="btn btn-primary">Get Started</button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      </section>
      {/* Feature highlights to showcase core benefits */}
      <section className="mt-24">
        <h2 className="text-4xl font-bold text-center mb-12">Why ride with NeoRide?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="feature-card">
            <div className="icon-wrapper">
              {/* Map pin icon */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Real‑time Tracking</h3>
            <p className="text-muted text-sm">
              Track your driver on a live map from pickup to drop‑off.
            </p>
          </div>
          <div className="feature-card">
            <div className="icon-wrapper">
              {/* Car icon */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M5 11l1-3h12l1 3H5zm15 1h-1v-1l-2-5H7L5 11v1H4a1 1 0 000 2h1v3a2 2 0 002 2h1a2 2 0 002-2h6a2 2 0 002 2h1a2 2 0 002-2v-3h1a1 1 0 100-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Ride Options</h3>
            <p className="text-muted text-sm">
              Choose between Standard and Premium rides to suit your mood and budget.
            </p>
          </div>
          <div className="feature-card">
            <div className="icon-wrapper">
              {/* Shield icon */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M12 2l7 4v5c0 5.55-3.84 10.74-9 12-5.16-1.26-9-6.45-9-12V6l7-4zm0 15a5 5 0 100-10 5 5 0 000 10z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Safe &amp; Secure</h3>
            <p className="text-muted text-sm">
              Your safety matters. All rides are encrypted, drivers are verified and your payments are secure.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}