import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2, Download, Bus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Booking } from '@/lib/types';
import { useSearchParams } from 'react-router-dom';

const Confirmation = () => {
const apiUrl = import.meta.env.VITE_API;

const navigate = useNavigate();

const [searchParams] = useSearchParams();

const ref = searchParams.get('ref');

const [booking, setBooking] = useState<Booking | null>(null);

const [loading, setLoading] = useState(true);
useEffect(() => {
  if (!ref) {
    navigate('/');
    return;
  }

  const fetchBooking = async () => {
    try {
      const res = await fetch(
        `${apiUrl}/payment/status/${ref}`
      );

      const data = await res.json();

      if (!data.success) {
        navigate('/payment-failed');
        return;
      }

      setBooking(data.data.booking);

    } catch (error) {
      console.log(error);
      navigate('/payment-failed');
    } finally {
      setLoading(false);
    }
  };

  fetchBooking();

}, [ref, navigate]);

 if (loading) {
  return <div>Loading...</div>;
}

  const qrData = JSON.stringify({
    ticketId: booking.ticketId,
    passenger: booking.passengerName,
    route: `${booking.departure} → ${booking.destination}`,
    date: booking.travelDate,
    seat: booking.seatNumber,
  });

  const formatPrice = (n: number) => '₦' + n.toLocaleString();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1 bg-background">
        <div className="container mx-auto max-w-lg px-4 py-8">
          {/* Success Badge */}
          <div className="mb-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-foreground">Booking Confirmed!</h1>
            <p className="mt-1 text-muted-foreground">Your e-ticket has been generated successfully.</p>
          </div>

          {/* Ticket Card */}
          <Card className="overflow-hidden">
            <div className="gradient-primary px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bus className="h-5 w-5 text-primary-foreground" />
                  <span className="font-bold text-primary-foreground">NaijaBus E-Ticket</span>
                </div>
                <span className="rounded-full bg-primary-foreground/20 px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  {booking.ticketId}
                </span>
              </div>
            </div>
            <CardContent className="p-6">
              <div className="grid gap-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Route</p>
                  <p className="text-lg font-bold text-foreground">
                    {booking.departure} → {booking.destination}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Passenger</p>
                    <p className="font-medium text-foreground">{booking.passengerName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Bus</p>
                    <p className="font-medium text-foreground">{booking.busName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date</p>
                    <p className="font-medium text-foreground">
                      {new Date(booking.travelDate).toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Time</p>
                    <p className="font-medium text-foreground">{booking.departureTime} → {booking.arrivalTime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Seat</p>
                    <p className="font-medium text-foreground">Seat {booking.seatNumber}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Amount Paid</p>
                    <p className="font-bold text-primary">{formatPrice(booking.price)}</p>
                  </div>
                </div>

                {/* QR Code */}
                <div className="flex flex-col items-center border-t pt-5">
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Scan QR Code at Boarding
                  </p>
                  <div className="rounded-xl border bg-card p-4">
                    <QRCodeSVG
                      value={qrData}
                      size={180}
                      bgColor="transparent"
                      fgColor="hsl(145, 63%, 32%)"
                      level="M"
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Ticket ID: {booking.ticketId}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Button onClick={() => window.print()} variant="outline" className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Print / Save Ticket
                </Button>
                <Button onClick={() => navigate('/')} className="w-full font-semibold">
                  Book Another Trip
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Confirmation;
