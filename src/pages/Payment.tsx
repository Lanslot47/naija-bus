import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Loader2, CreditCard, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { generateTicketId, saveBooking } from '@/lib/booking-store';
import { Booking, Bus } from '@/lib/types';
import { toast } from 'sonner';

interface PaymentState {
  bus: Bus;
  seat: number;
  travelDate: string;
  passengerName: string;
  email: string;
  phone: string;
}

const FLUTTERWAVE_PUBLIC_KEY = 'FLWPUBK-test-key'; // Replace with real key

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state as PaymentState | null;

  useEffect(() => {
    if (!data) {
      navigate('/booking');
    }
  }, [data, navigate]);

  if (!data) return null;

  const formatPrice = (n: number) => '₦' + n.toLocaleString();

  const handleFlutterwavePayment = () => {
    const ticketId = generateTicketId();

    // Check if Flutterwave script is loaded
    if (typeof (window as any).FlutterwaveCheckout === 'function') {
      (window as any).FlutterwaveCheckout({
        public_key: FLUTTERWAVE_PUBLIC_KEY,
        tx_ref: ticketId,
        amount: data.bus.price,
        currency: 'NGN',
        payment_options: 'card,mobilemoney,ussd',
        customer: {
          email: data.email,
          phone_number: data.phone,
          name: data.passengerName,
        },
        customizations: {
          title: 'NaijaBus Ticket',
          description: `${data.bus.departure} to ${data.bus.destination}`,
          logo: '',
        },
        callback: () => {
          completeBooking(ticketId);
        },
        onclose: () => {
          toast.info('Payment window closed');
        },
      });
    } else {
      // Demo mode: simulate successful payment
      toast.info('Demo mode: Simulating successful payment...');
      setTimeout(() => {
        completeBooking(ticketId);
      }, 1500);
    }
  };

  const completeBooking = (ticketId: string) => {
    const booking: Booking = {
      ticketId,
      busName: data.bus.name,
      departure: data.bus.departure,
      destination: data.bus.destination,
      departureTime: data.bus.departureTime,
      arrivalTime: data.bus.arrivalTime,
      travelDate: data.travelDate,
      seatNumber: data.seat,
      passengerName: data.passengerName,
      email: data.email,
      phone: data.phone,
      price: data.bus.price,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    saveBooking(booking);
    toast.success('Payment successful!');
    navigate('/confirmation', { state: booking });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1 bg-background">
        <div className="container mx-auto max-w-lg px-4 py-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Complete Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-secondary p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Route</span>
                  <span className="font-medium text-foreground">{data.bus.departure} → {data.bus.destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Passenger</span>
                  <span className="font-medium text-foreground">{data.passengerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seat</span>
                  <span className="font-medium text-foreground">Seat {data.seat}</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-lg font-bold text-primary">{formatPrice(data.bus.price)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Secured by Flutterwave. Your payment details are encrypted.
              </div>

              <Button onClick={handleFlutterwavePayment} className="w-full font-semibold" size="lg">
                Pay {formatPrice(data.bus.price)}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                By proceeding, you agree to NaijaBus terms and conditions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Payment;
