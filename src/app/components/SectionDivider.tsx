interface SectionDividerProps {
  variant?: 'wave' | 'curve' | 'triangle';
  flip?: boolean;
  color?: string;
}

export function SectionDivider({ variant = 'wave', flip = false, color = '#ffffff' }: SectionDividerProps) {
  const getPath = () => {
    switch (variant) {
      case 'wave':
        return 'M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z';
      case 'curve':
        return 'M0,96L1440,0L1440,320L0,320Z';
      case 'triangle':
        return 'M0,0L720,320L1440,0L1440,320L0,320Z';
      default:
        return '';
    }
  };

  return (
    <div className={`relative w-full ${flip ? 'rotate-180' : ''}`} style={{ height: '100px' }}>
      <svg
        className="absolute bottom-0 w-full h-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path fill={color} d={getPath()} />
      </svg>
    </div>
  );
}
