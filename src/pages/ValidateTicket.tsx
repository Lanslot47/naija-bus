import { useState } from 'react';
import { CheckCircle2, XCircle, ScanLine, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { validateTicket } from '@/lib/booking-store';
import { Booking } from '@/lib/types';

const ValidateTicket = () => {
  const [ticketId, setTicketId] = useState('');
  const [result, setResult] = useState<{ success: boolean; message: string; booking?: Booking } | null>(null);

  const handleValidate = () => {
    if (!ticketId.trim()) return;
    const res = validateTicket(ticketId.trim().toUpperCase());
    setResult(res);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1 bg-background">
        <div className="container mx-auto max-w-lg px-4 py-8">
          <div className="mb-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <ScanLine className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-foreground">Validate Ticket</h1>
            <p className="mt-1 text-muted-foreground">Enter or scan a ticket ID to verify</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ticket ID</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="e.g. NB-ABC12345"
                  value={ticketId}
                  onChange={(e) => { setTicketId(e.target.value); setResult(null); }}
                  onKeyDown={(e) => e.key === 'Enter' && handleValidate()}
                  className="uppercase"
                />
                <Button onClick={handleValidate} disabled={!ticketId.trim()}>
                  <Search className="mr-2 h-4 w-4" />
                  Validate
                </Button>
              </div>

              {result && (
                <div className={`rounded-lg p-4 ${result.success ? 'bg-primary/10 border border-primary/30' : 'bg-destructive/10 border border-destructive/30'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {result.success ? (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                    <span className={`font-semibold ${result.success ? 'text-primary' : 'text-destructive'}`}>
                      {result.success ? 'Valid Ticket' : 'Invalid Ticket'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{result.message}</p>

                  {result.booking && (
                    <div className="mt-3 space-y-1 text-sm border-t pt-3 border-border">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Passenger</span>
                        <span className="font-medium text-foreground">{result.booking.passengerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Route</span>
                        <span className="font-medium text-foreground">{result.booking.departure} → {result.booking.destination}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date</span>
                        <span className="font-medium text-foreground">{new Date(result.booking.travelDate).toLocaleDateString('en-NG')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Seat</span>
                        <span className="font-medium text-foreground">Seat {result.booking.seatNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status</span>
                        <span className={`font-semibold ${result.success ? 'text-primary' : 'text-destructive'}`}>
                          {result.booking.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ValidateTicket;
