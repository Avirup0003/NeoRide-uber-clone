import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Layout from '@/components/Layout';
import Map from '@/components/Map';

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
 * Ride detail page. Displays information about a single ride including
 * its origin and destination, type, status and timestamps. Shows a
 * map with the points marked. If the ride is not found, an error
 * message is displayed.
 */
export default function RideDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [ride, setRide] = useState<Ride | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    async function load() {
      try {
        const res = await fetch(`/api/rides/${id}`);
        if (res.ok) {
          const data = await res.json();
          setRide(data.ride);
        } else {
          setError('Ride not found');
        }
      } catch (err) {
        setError('Failed to fetch ride');
      }
    }
    load();
  }, [id]);

  return (
    <Layout>
      <Head>
        <title>Ride Details – NeoRide</title>
      </Head>
      {!ride && !error && <p>Loading ride…</p>}
      {error && <p>{error}</p>}
      {ride && (
        <div className="space-y-6">
          <h1 className="text-3xl font-extrabold">Ride Details</h1>
          <div className="card space-y-2">
            <p>
              <strong>From:</strong> {ride.origin}
            </p>
            <p>
              <strong>To:</strong> {ride.destination}
            </p>
            <p>
              <strong>Type:</strong> {ride.type}
            </p>
            <p>
              <strong>Status:</strong> <span className={`badge badge-${ride.status}`}>{ride.status}</span>
            </p>
            <p>
              <strong>Requested at:</strong> {new Date(ride.createdAt).toLocaleString()}
            </p>
            {ride.driverId && (
              <p>
                <strong>Driver:</strong> {ride.driverId}
              </p>
            )}
          </div>
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Map</h2>
            <Map origin={ride.origin} destination={ride.destination} />
          </div>
        </div>
      )}
    </Layout>
  );
}