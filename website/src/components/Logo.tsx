import logoImage from 'figma:asset/497fef11f9c673e13a632b6e391f090df8a61e44.png';

export function Logo({ 
  size = 'md', 
  className = '', 
  showName = true, 
  showVersion = false 
}: { 
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'; 
  className?: string;
  showName?: boolean;
  showVersion?: boolean;
}) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
    xl: 'w-36 h-36',
    full: 'w-full h-auto max-w-sm'
  };

  return (
    <div className={`${className} flex flex-col items-center justify-center gap-3`}>
      <div className={`${sizeClasses[size]} flex items-center justify-center`}>
        <img 
          src={logoImage} 
          alt="INDU FROID" 
          className="w-full h-full object-contain"
        />
      </div>
      {showVersion && (
        <p className="text-xs opacity-75">الإصدار 1.0.0</p>
      )}
    </div>
  );
}