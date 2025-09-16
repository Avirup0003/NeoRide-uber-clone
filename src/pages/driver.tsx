import { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '@/components/Layout';
import { useUser } from '@clerk/clerk-react';
import Link from 'next/link';

interface Ride {
  id: string;
  userId: string;
  origin: string;
  destination: string;
  type: string;
  status: string;
  createdAt: number;
  driverId?: string;
}

/**
 * Driver dashboard page. Displays a list of pending ride requests
 * available for drivers to accept and a list of rides already
 * accepted by the current driver. Drivers can accept or complete
 * rides, which triggers API calls to update ride status.
 */
export default function DriverPage() {
  const { user } = useUser();
  const [pendingRides, setPendingRides] = useState<Ride[]>([]);
  const [myRides, setMyRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(false);

  // Load rides for driver
  useEffect(() => {
    if (!user) return;
    async function load() {
      setLoading(true);
      try {
        // pending rides
        const pendingRes = await fetch('/api/rides?pending=true');
        const pendingData = pendingRes.ok ? await pendingRes.json() : { rides: [] };
        setPendingRides(pendingData.rides);
        // my rides
        const myRes = await fetch(`/api/rides?driverId=${user.id}`);
        const myData = myRes.ok ? await myRes.json() : { rides: [] };
        setMyRides(myData.rides);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  // Accept a ride
  const acceptRide = async (rideId: string) => {
    if (!user) return;
    try {
      const res = await fetch(`/api/rides/${rideId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ driverId: user.id, status: 'accepted' })
      });
      if (res.ok) {
        // Move ride from pending to my rides
        setPendingRides(p => p.filter(r => r.id !== rideId));
        const data = await res.json();
        setMyRides(prev => [data.ride, ...prev]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Complete ride
  const completeRide = async (rideId: string) => {
    try {
      const res = await fetch(`/api/rides/${rideId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed' })
      });
      if (res.ok) {
        setMyRides(prev => prev.map(r => (r.id === rideId ? { ...r, status: 'completed' } : r)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      <Head>
        <title>Driver Dashboard – NeoRide</title>
      </Head>
      <h1 className="text-3xl font-extrabold mb-6">Driver Dashboard</h1>
      {loading && <p>Loading rides…</p>}
      {!loading && (
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-4">Pending Ride Requests</h2>
            {pendingRides.length === 0 && <p>No pending rides at the moment.</p>}
            {pendingRides.length > 0 && (
              <div className="space-y-4">
                {pendingRides.map(ride => (
                  <div key={ride.id} className="card flex justify-between items-center">
                    <div>
                      <p className="font-medium">
                        {ride.origin} → {ride.destination}
                      </p>
                      <p className="text-sm text-muted">{new Date(ride.createdAt).toLocaleString()}</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => acceptRide(ride.id)}>
                      Accept
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-4">My Rides</h2>
            {myRides.length === 0 && <p>You have no rides assigned.</p>}
            {myRides.length > 0 && (
              <div className="space-y-4">
                {myRides.map(ride => (
                  <div key={ride.id} className="card flex justify-between items-center">
                    <div>
                      <p className="font-medium">
                        {ride.origin} → {ride.destination}
                      </p>
                      <p className="text-sm text-muted">
                        {ride.status === 'completed' ? 'Completed' : 'In progress'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link href={`/ride/${ride.id}`} className="btn btn-secondary text-sm">
                        View
                      </Link>
                      {ride.status !== 'completed' && (
                        <button
                          className="btn btn-primary text-sm"
                          onClick={() => completeRide(ride.id)}
                        >
                          Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </Layout>
  );
}