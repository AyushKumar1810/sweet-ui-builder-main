const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <svg 
      viewBox="0 0 60 40" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* H stylized */}
      <path 
        d="M5 5 L5 35 M5 20 L20 20 M20 5 L20 35" 
        stroke="hsl(var(--primary))" 
        strokeWidth="5" 
        strokeLinecap="round"
      />
      {/* B stylized */}
      <path 
        d="M30 5 L30 35 M30 5 L42 5 Q52 5 52 15 Q52 20 42 20 L30 20 M30 20 L44 20 Q55 20 55 27.5 Q55 35 44 35 L30 35" 
        stroke="hsl(var(--primary))" 
        strokeWidth="5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Logo;
