import process from 'process';
import { useState } from 'react';

const apiUrl = import.meta.env.VITE_API;

import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  User,
  Mail,
  Phone,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SeatMap from '@/components/SeatMap';

import { NIGERIAN_STATES } from '@/lib/data';
import { Bus } from '@/lib/types';

type Step =
  | 'search'
  | 'select-bus'
  | 'select-seat'
  | 'passenger'
  | 'summary';

const Booking = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>('search');

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const [buses, setBuses] = useState<Bus[]>([]);

  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);

  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);

  const [availableSeats, setAvailableSeats] = useState<number[]>([]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    try {
      setLoading(true);

      if (!from || !to || !date) return;
      if (from === to) return;

      const res = await fetch(`${apiUrl}/buses/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to,
          date,
        }),
      });

      if (!res.ok) {
        throw new Error('Error occurred');
      }

      const data = await res.json();

      console.log(data);

      setBuses(data.data);

      setStep('select-bus');
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectBus = async (bus: Bus) => {
    try {
      setLoading(true);

      setSelectedBus(bus);

      setSelectedSeat(null);

      const res = await fetch(`${apiUrl}/buses/seats`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          busId: bus._id,
          date,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to fetch seats');
      }

      const data = await res.json();

      console.log('Seat data:', data);

      const totalSeats = data.data.totalSeats;

      const takenSeats = data.data.takenSeats;

      const seats: number[] = [];

      for (let i = 1; i <= totalSeats; i++) {
        if (!takenSeats.includes(i)) {
          seats.push(i);
        }
      }

      setAvailableSeats(seats);

      setStep('select-seat');
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToPassenger = () => {
    if (!selectedSeat) return;

    setStep('passenger');
  };

  const handleProceedToSummary = () => {
    if (!fullName || !email || !phone) return;

    setStep('summary');
  };

  const handleProceedToPayment = async (bus: Bus) => {
  try {
    setLoading(true);

    if (!selectedBus || !selectedSeat) return;

    const res = await fetch(`${apiUrl}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        busId: selectedBus._id,
        travelDate: date,
        seatNumber: selectedSeat,
        fullName,
        email,
        phone,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to create booking");
    }

    const result = await res.json();

    console.log("BOOKING RESPONSE:", result);

    // THIS IS THE IMPORTANT PART
    const bookingId = result.data._id;

    const bookingData = {
      bookingId,
      bus: selectedBus,
      seat: selectedSeat,
      travelDate: date,
      passengerName: fullName,
      email,
      phone,
    };

    navigate("/payment", {
      state: bookingData,
    });

  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  const stepIndex = [
    'search',
    'select-bus',
    'select-seat',
    'passenger',
    'summary',
  ].indexOf(step);

  const formatPrice = (n: number) => '₦' + n.toLocaleString();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">
            Book Your Trip
          </h1>

          {/* Progress */}
          <div className="mt-6 flex items-center gap-1 text-xs font-medium">
            {['Route', 'Bus', 'Seat', 'Details', 'Summary'].map(
              (label, i) => (
                <div key={label} className="flex items-center gap-1">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i <= stepIndex
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                      }`}
                  >
                    {i + 1}
                  </div>

                  <span
                    className={`hidden sm:inline ${i <= stepIndex
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                      }`}
                  >
                    {label}
                  </span>

                  {i < 4 && (
                    <ArrowRight className="mx-1 h-3 w-3 text-muted-foreground" />
                  )}
                </div>
              )
            )}
          </div>

          <div className="mt-8 max-w-2xl">
            {/* SEARCH STEP */}
            {step === 'search' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Select Your Route
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label>Departure City</Label>

                      <Select value={from} onValueChange={setFrom}>
                        <SelectTrigger className="mt-1.5">
                          <SelectValue placeholder="Select departure" />
                        </SelectTrigger>

                        <SelectContent>
                          {NIGERIAN_STATES.map((c) => (
                            <SelectItem key={c} value={c}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Destination</Label>

                      <Select value={to} onValueChange={setTo}>
                        <SelectTrigger className="mt-1.5">
                          <SelectValue placeholder="Select destination" />
                        </SelectTrigger>

                        <SelectContent>
                          {NIGERIAN_STATES.filter(
                            (c) => c !== from
                          ).map((c) => (
                            <SelectItem key={c} value={c}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>Travel Date</Label>

                    <div className="relative mt-1.5">
                      <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                      <Input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="pl-10"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  {from && to && from === to && (
                    <p className="text-sm text-destructive">
                      Departure and destination cannot be the same.
                    </p>
                  )}

                  <Button
                    onClick={handleSearch}
                    disabled={!from || !to || !date || from === to}
                    className="w-full font-semibold"
                  >
                    {loading ? 'Searching buses...' : 'Search bus'}
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* SELECT BUS */}
            {step === 'select-bus' && (
              <div className="space-y-4">
                <Button
                  variant="ghost"
                  onClick={() => setStep('search')}
                  className="text-sm text-muted-foreground"
                >
                  ← Back to search
                </Button>

                <h2 className="font-semibold text-foreground">
                  {from} → {to} ·{' '}
                  {new Date(date).toLocaleDateString('en-NG', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </h2>

                {buses.map((bus) => (
                  <Card
                    key={bus._id}
                    className="cursor-pointer transition-shadow hover:shadow-md"
                    onClick={() => handleSelectBus(bus)}
                  >
                    <CardContent className="flex items-center justify-between p-5">
                      <div>
                        <p className="font-semibold text-foreground">
                          {bus.name}
                        </p>

                        <p className="text-sm text-muted-foreground">
                          {bus.departureTime} → {bus.arrivalTime}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {bus.availableSeats} seats available
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">
                          {formatPrice(bus.pricePerSeat)}
                        </p>

                        <Button
                          size="sm"
                          className="mt-2"
                          onClick={() => handleSelectBus(bus)}
                        >
                          Select
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* SELECT SEAT */}
            {step === 'select-seat' && selectedBus && (
              <div className="space-y-4">
                <Button
                  variant="ghost"
                  onClick={() => setStep('select-bus')}
                  className="text-sm text-muted-foreground"
                >
                  ← Back to buses
                </Button>

                <Card>
                  <CardHeader>
                    <CardTitle>
                      {selectedBus.name} — Pick Your Seat
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <SeatMap
                      totalSeats={selectedBus.totalSeats}
                      availableSeats={availableSeats}
                      selectedSeat={selectedSeat}
                      onSelectSeat={setSelectedSeat}
                    />

                    {selectedSeat && (
                      <p className="text-sm text-foreground">
                        Selected:{' '}
                        <span className="font-semibold">
                          Seat {selectedSeat}
                        </span>
                      </p>
                    )}

                    <Button
                      onClick={handleProceedToPassenger}
                      disabled={!selectedSeat}
                      className="w-full font-semibold"
                    >
                      Continue
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* PASSENGER */}
            {step === 'passenger' && (
              <div className="space-y-4">
                <Button
                  variant="ghost"
                  onClick={() => setStep('select-seat')}
                  className="text-sm text-muted-foreground"
                >
                  ← Back to seat selection
                </Button>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      Passenger Information
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div>
                      <Label>Full Name</Label>

                      <div className="relative mt-1.5">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="John Doe"
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <Label>Email Address</Label>

                      <div className="relative mt-1.5">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@email.com"
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <Label>Phone Number</Label>

                      <div className="relative mt-1.5">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 800 000 0000"
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <Button
                      onClick={handleProceedToSummary}
                      disabled={!fullName || !email || !phone}
                      className="w-full font-semibold"
                    >
                      Review Booking
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* SUMMARY */}
            {step === 'summary' && selectedBus && (
              <div className="space-y-4">
                <Button
                  variant="ghost"
                  onClick={() => setStep('passenger')}
                  className="text-sm text-muted-foreground"
                >
                  ← Back to details
                </Button>

                <Card>
                  <CardHeader>
                    <CardTitle>Booking Summary</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="grid gap-3 text-sm">
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Route
                        </span>

                        <span className="font-medium text-foreground">
                          {from} → {to}
                        </span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Date
                        </span>

                        <span className="font-medium text-foreground">
                          {new Date(date).toLocaleDateString('en-NG', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Bus
                        </span>

                        <span className="font-medium text-foreground">
                          {selectedBus.name}
                        </span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Time
                        </span>

                        <span className="font-medium text-foreground">
                          {selectedBus.departureTime} →{' '}
                          {selectedBus.arrivalTime}
                        </span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Seat
                        </span>

                        <span className="font-medium text-foreground">
                          Seat {selectedSeat}
                        </span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Full Name
                        </span>

                        <span className="font-medium text-foreground">
                          {fullName}
                        </span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Email
                        </span>

                        <span className="font-medium text-foreground">
                          {email}
                        </span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-muted-foreground">
                          Phone
                        </span>

                        <span className="font-medium text-foreground">
                          {phone}
                        </span>
                      </div>

                      <div className="flex justify-between pt-1">
                        <span className="font-semibold text-foreground">
                          Total
                        </span>

                        <span className="text-xl font-bold text-primary">
                          {formatPrice(selectedBus.pricePerSeat)}
                        </span>
                      </div>
                    </div>

                    <Button
                      onClick={() => selectedBus && handleProceedToPayment(selectedBus)}
                      className="mt-4 w-full font-semibold"
                      size="lg"
                    >
                      {loading ? "Proceeding to Payment" : "Proceed to Payment"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Booking;