import { cn } from '@/lib/utils';

interface SeatMapProps {
  totalSeats: number;
  availableSeats: number[];
  selectedSeat: number | null;
  onSelectSeat: (seat: number) => void;
}

const SeatMap = ({ totalSeats, availableSeats, selectedSeat, onSelectSeat }: SeatMapProps) => {
  const cols = 4;
  const rows = Math.ceil(totalSeats / cols);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded bg-muted border" />
          <span className="text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded bg-primary" />
          <span className="text-muted-foreground">Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded bg-destructive/20 border border-destructive/30" />
          <span className="text-muted-foreground">Taken</span>
        </div>
      </div>

      <div className="rounded-xl border bg-muted/30 p-4">
        <div className="mb-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Front
        </div>
        <div className="grid grid-cols-4 gap-2 max-w-[240px] mx-auto">
          {Array.from({ length: rows * cols }, (_, i) => {
            const seatNum = i + 1;
            if (seatNum > totalSeats) return <div key={i} />;
            const isAvailable = availableSeats.includes(seatNum);
            const isSelected = selectedSeat === seatNum;
            // Add aisle gap after column 2
            const col = i % cols;

            return (
              <button
                key={seatNum}
                disabled={!isAvailable}
                onClick={() => isAvailable && onSelectSeat(seatNum)}
                className={cn(
                  'h-9 w-full rounded-md text-xs font-medium transition-all',
                  col === 1 && 'mr-2',
                  col === 2 && 'ml-2',
                  isSelected && 'bg-primary text-primary-foreground shadow-md scale-105',
                  isAvailable && !isSelected && 'bg-card border hover:border-primary hover:bg-secondary cursor-pointer',
                  !isAvailable && 'bg-destructive/10 border border-destructive/20 text-destructive/40 cursor-not-allowed'
                )}
              >
                {seatNum}
              </button>
            );
          })}
        </div>
        <div className="mt-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Back
        </div>
      </div>
    </div>
  );
};

export default SeatMap;
