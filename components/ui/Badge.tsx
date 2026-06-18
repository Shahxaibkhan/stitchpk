interface BadgeProps {
  children: React.ReactNode;
  variant?: 'rust' | 'dark' | 'sand';
  className?: string;
}

export default function Badge({ children, variant = 'rust', className = '' }: BadgeProps) {
  const variants = {
    rust: 'bg-[#B85C38] text-white',
    dark: 'bg-[#0A0A0A] text-white',
    sand: 'bg-[#E8E0D0] text-[#0A0A0A]',
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
