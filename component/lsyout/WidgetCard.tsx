type WidgetCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function WidgetCard({ children, className = "" }: WidgetCardProps) {
  return (
    <section
      className={`rounded-3xl bg-white shadow-md p-6 sm:p-8 ${className}`}
    >
      {children}
    </section>
  );
}
