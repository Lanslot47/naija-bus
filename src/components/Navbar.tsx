import { Link, useLocation } from 'react-router-dom';
import { Bus } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Bus className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Naija<span className="text-gradient">Bus</span>
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === '/' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Home
          </Link>
          <Link
            to="/booking"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === '/booking' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Book Ticket
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
