import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import {
  CreditCard,
  ShieldCheck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import { Bus } from '@/lib/types';

import { toast } from 'sonner';

const apiUrl = import.meta.env.VITE_API;

interface PaymentState {
  bus: Bus;
  seat: number;
  travelDate: string;
  passengerName: string;
  email: string;
  phone: string;
  bookingId?: string;
}

const Payment = () => {
  const location = useLocation();

  const navigate = useNavigate();

  const data = location.state as PaymentState | null;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!data) {
      navigate('/booking');
    }
  }, [data, navigate]);

  if (!data) return null;

  const formatPrice = (n: number) =>
    '₦' + n.toLocaleString();

  const handleFlutterwavePayment = async () => {
    try {
      const res = await fetch(`${apiUrl}/payment/initialize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId: data.bookingId,
        }),
      });

      const result = await res.json();

      console.log(result);

      if (!result.success) {
        throw new Error(result.message);
      }

      // redirect to flutterwave
      window.location.href = result.paymentLink;

    } catch (error) {
      console.log(error);
      toast.error("Payment initialization failed");
    }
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
              <div className="space-y-2 rounded-lg bg-secondary p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Route
                  </span>

                  <span className="font-medium text-foreground">
                    {data.bus.route.from} →{' '}
                    {data.bus.route.to}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Passenger
                  </span>

                  <span className="font-medium text-foreground">
                    {data.passengerName}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Seat
                  </span>

                  <span className="font-medium text-foreground">
                    Seat {data.seat}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Date
                  </span>

                  <span className="font-medium text-foreground">
                    {new Date(data.travelDate + "T00:00:00").toLocaleDateString(
                      'en-NG',
                      {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      }
                    )}
                  </span>
                </div>

                <hr className="border-border" />

                <div className="flex justify-between">
                  <span className="font-semibold text-foreground">
                    Total
                  </span>

                  <span className="text-lg font-bold text-primary">
                    {formatPrice(
                      data.bus.pricePerSeat
                    )}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />

                Secured by Flutterwave. Your payment
                details are encrypted.
              </div>

              <Button
                onClick={handleFlutterwavePayment}
                disabled={loading}
                className="w-full font-semibold"
                size="lg"
              >
                {loading
                  ? 'Redirecting...'
                  : `Pay ${formatPrice(
                    data.bus.pricePerSeat
                  )}`}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                By proceeding, you agree to NaijaBus
                terms and conditions.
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