import { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '@/components/Layout';
import { useUser } from '@clerk/clerk-react';
import Map from '@/components/Map';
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
 * Dashboard page where authenticated users can request rides and view
 * their active and past rides. The page fetches rides from the
 * `api/rides` endpoint and sends new ride requests via POST.
 */
export default function DashboardPage() {
  const { user } = useUser();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [rideType, setRideType] = useState('standard');
  const [rides, setRides] = useState<Ride[]>([]);
  const [loadingRides, setLoadingRides] = useState(false);
  const [requesting, setRequesting] = useState(false);
  const [estimate, setEstimate] = useState<number | null>(null);
  // Indicates whether the browser is currently fetching the user's
  // geolocation. Used to disable the "Use My Location" button while
  // the request is in flight.
  const [locating, setLocating] = useState(false);

  // Load user's rides on mount
  useEffect(() => {
    if (!user) return;
    async function loadRides() {
      setLoadingRides(true);
      try {
        const res = await fetch(`/api/rides?userId=${user.id}`);
        if (res.ok) {
          const data = await res.json();
          setRides(data.rides);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingRides(false);
      }
    }
    loadRides();
  }, [user]);

  // Estimate price when origin/destination/type changes
  useEffect(() => {
    if (origin && destination) {
      // Simple estimation based on string length difference and type multiplier
      const distanceFactor = Math.abs(origin.length - destination.length) + (origin.length + destination.length) / 10;
      const base = 3; // base fare
      const typeMultiplier = rideType === 'premium' ? 2 : 1;
      setEstimate(parseFloat((base + distanceFactor * 0.5 * typeMultiplier).toFixed(2)));
    } else {
      setEstimate(null);
    }
  }, [origin, destination, rideType]);

  // Handle ride request submission
  const submitRideRequest = async () => {
    if (!user || !origin || !destination) return;
    setRequesting(true);
    try {
      const res = await fetch('/api/rides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, origin, destination, type: rideType })
      });
      if (res.ok) {
        const data = await res.json();
        setRides(prev => [data.ride, ...prev]);
        setOrigin('');
        setDestination('');
        setEstimate(null);
      } else {
        console.error(await res.text());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRequesting(false);
    }
  };

  // Use the browser Geolocation API to populate the origin field with
  // the user's current latitude and longitude. If permission is
  // denied or not available, an alert is shown. Coordinates are
  // truncated to six decimal places for readability.
  const useCurrentLocation = () => {
    if (!('geolocation' in navigator)) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        setOrigin(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
        setLocating(false);
      },
      err => {
        console.error(err);
        alert('Unable to retrieve your location');
        setLocating(false);
      }
    );
  };

  const activeRides = rides.filter(r => r.status !== 'completed');
  const pastRides = rides.filter(r => r.status === 'completed');

  return (
    <Layout>
      <Head>
        <title>Dashboard – NeoRide</title>
      </Head>
      <h1 className="text-3xl font-extrabold mb-6">Your Dashboard</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Ride request card */}
        <div className="card space-y-4">
          <h2 className="text-2xl font-bold">Request a Ride</h2>
          <div className="space-y-3">
            <input
              className="input"
              type="text"
              placeholder="Origin (e.g., Connaught Place, Delhi)"
              value={origin}
              onChange={e => setOrigin(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-secondary w-full"
              onClick={useCurrentLocation}
              disabled={locating}
            >
              {locating ? 'Locating…' : 'Use My Location'}
            </button>
            <input
              className="input"
              type="text"
              placeholder="Destination (e.g., Chhatrapati Shivaji Airport, Mumbai)"
              value={destination}
              onChange={e => setDestination(e.target.value)}
            />
            <select
              className="input"
              value={rideType}
              onChange={e => setRideType(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="premium">Premium</option>
            </select>
            {estimate && (
              <div className="text-muted text-sm">Estimated price: ₹{estimate.toFixed(2)}</div>
            )}
            <button
              className="btn btn-primary w-full"
              onClick={submitRideRequest}
              disabled={!origin || !destination || requesting}
            >
              {requesting ? 'Requesting…' : 'Request Ride'}
            </button>
          </div>
        </div>
        {/* Map placeholder */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Map</h2>
          <Map origin={origin} destination={destination} />
        </div>
      </div>
      {/* Rides list */}
      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-4">Active Rides</h2>
          {loadingRides && <p>Loading rides…</p>}
          {!loadingRides && activeRides.length === 0 && <p>No active rides.</p>}
          {!loadingRides && activeRides.length > 0 && (
            <div className="space-y-4">
              {activeRides.map(ride => (
                <RideRow ride={ride} key={ride.id} />
              ))}
            </div>
          )}
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-4">Past Rides</h2>
          {!loadingRides && pastRides.length === 0 && <p>No past rides.</p>}
          {!loadingRides && pastRides.length > 0 && (
            <div className="space-y-4">
              {pastRides.map(ride => (
                <RideRow ride={ride} key={ride.id} />
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}

/**
 * Renders a single ride row displaying basic information and a link
 * to view details.
 */
function RideRow({ ride }: { ride: Ride }) {
  return (
    <div className="card flex justify-between items-center">
      <div>
        <p className="font-medium">
          {ride.origin} → {ride.destination}
        </p>
        <p className="text-sm text-muted">{new Date(ride.createdAt).toLocaleString()}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className={`badge badge-${ride.status}`}>{ride.status}</span>
        <Link href={`/ride/${ride.id}`} className="btn btn-secondary text-sm">
          View
        </Link>
      </div>
    </div>
  );
}