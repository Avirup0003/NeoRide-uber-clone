import { useEffect, useState } from 'react';
import Head from 'next/head';
import Layout from '@/components/Layout';
import { useUser } from '@clerk/clerk-react';

interface Ride {
  id: string;
  origin: string;
  destination: string;
  type: string;
  status: string;
  createdAt: number;
}

/**
 * Account page displays the current user's profile information and a
 * summary of their rides. Users can view the details of each ride via
 * the ride details page.
 */
export default function AccountPage() {
  const { user } = useUser();
  const [rides, setRides] = useState<Ride[]>([]);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const res = await fetch(`/api/rides?userId=${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setRides(data.rides);
      }
    }
    load();
  }, [user]);

  return (
    <Layout>
      <Head>
        <title>Account – NeoRide</title>
      </Head>
      <h1 className="text-3xl font-extrabold mb-6">Account</h1>
      {user && (
        <div className="card space-y-2 mb-8">
          <p>
            <strong>Name:</strong> {user.fullName || user.username || 'Anonymous'}
          </p>
          <p>
            <strong>Email:</strong> {user.primaryEmailAddress?.emailAddress}
          </p>
          <p>
            <strong>User ID:</strong> {user.id}
          </p>
        </div>
      )}
      <section>
        <h2 className="text-xl font-semibold mb-4">Your Rides</h2>
        {rides.length === 0 && <p>No rides yet.</p>}
        {rides.length > 0 && (
          <div className="space-y-4">
            {rides.map(ride => (
              <div key={ride.id} className="card flex justify-between items-center">
                <div>
                  <p className="font-medium">
                    {ride.origin} → {ride.destination}
                  </p>
                  <p className="text-sm text-muted">{new Date(ride.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge badge-${ride.status}`}>{ride.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}