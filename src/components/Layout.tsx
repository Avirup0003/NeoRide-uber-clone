import Link from 'next/link';
import Image from 'next/image';
import { ReactNode } from 'react';
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  UserButton
} from '@clerk/clerk-react';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Layout component that wraps pages with a header and container. It
 * includes navigation links and authentication controls. The header
 * displays the NeoRide logo and provides links to the dashboard,
 * driver view and account page when the user is signed in.
 */
export default function Layout({ children }: LayoutProps) {
  return (
    <div>
      {/*
        The header uses a gradient background that fades from the primary to
        secondary accent colours defined in globals.css. A subtle shadow
        gives it depth above the page content. Links grow slightly on
        hover to indicate interactivity and adopt the secondary accent.
      */}
      <header className="w-full bg-surface bg-gradient-primary py-4 shadow-md">
        <div className="container flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            {/* Brand logo and name */}
            <Image src="/logo.png" alt="NeoRide logo" width={40} height={40} />
            <span className="text-xl font-semibold">NeoRide</span>
          </Link>
          <nav className="flex items-center gap-6 text-lg">
            <SignedIn>
              <Link href="/dashboard" className="transition-colors hover:text-secondary">
                Dashboard
              </Link>
              <Link href="/driver" className="transition-colors hover:text-secondary">
                Driver
              </Link>
              <Link href="/account" className="transition-colors hover:text-secondary">
                Account
              </Link>
              {/* Clerk user button shows a dropdown for account and sign out */}
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <button className="btn btn-secondary">Sign In</button>
              </SignInButton>
            </SignedOut>
          </nav>
        </div>
      </header>
      <main className="container py-8" style={{ minHeight: 'calc(100vh - 80px)' }}>
        {children}
      </main>
    </div>
  );
}