import { useNavigate } from 'react-router-dom';
import { Bus, Shield, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const features = [
  {
    icon: Bus,
    title: 'Wide Network',
    description: 'Routes connecting major cities across Nigeria',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Safe and reliable Flutterwave payment gateway',
  },
  {
    icon: Clock,
    title: 'Instant Booking',
    description: 'Get your e-ticket with QR code in seconds',
  },
  {
    icon: MapPin,
    title: 'Real Routes',
    description: 'Lagos, Abuja, Port Harcourt, Kano and more',
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary-foreground blur-3xl" />
          <div className="absolute bottom-10 right-20 h-96 w-96 rounded-full bg-primary-foreground blur-3xl" />
        </div>
        <div className="container relative mx-auto px-4 py-24 text-center md:py-32">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground mb-6">
            <Bus className="h-4 w-4" />
            Nigeria's Trusted Bus Booking Platform
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-primary-foreground md:text-6xl">
            Book Your Bus Ticket{' '}
            <span className="opacity-80">Anywhere in Nigeria</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-primary-foreground/80">
            Fast, secure, and convenient. Select your route, pick a seat, pay online, and receive your e-ticket instantly.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              onClick={() => navigate('/booking')}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-8"
            >
              Book a Ticket Now
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-center text-2xl font-bold text-foreground md:text-3xl">
          Why Choose <span className="text-gradient">NaijaBus</span>?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
          A simple, reliable ticketing system built for Nigerian travellers.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Ready to Travel?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Book your next trip in under 2 minutes.
          </p>
          <Button
            size="lg"
            className="mt-6 font-semibold px-8"
            onClick={() => navigate('/booking')}
          >
            Start Booking
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
