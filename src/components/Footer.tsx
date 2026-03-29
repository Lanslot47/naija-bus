import { Bus } from 'lucide-react';

const Footer = () => (
  <footer className="border-t bg-card py-8">
    <div className="container mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-3">
        <Bus className="h-4 w-4 text-primary" />
        <span className="font-semibold text-foreground">NaijaBus</span>
      </div>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} NaijaBus Ticketing System. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
