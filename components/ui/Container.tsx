interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export default function Container({
  children,
  className = "",
  size = "default",
}: ContainerProps) {
  const sizeClasses = {
    default: "max-w-7xl",
    narrow: "max-w-5xl",
    wide: "max-w-[1440px]",
  };

  return (
    <div className={`${sizeClasses[size]} mx-auto px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}
