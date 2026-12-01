type LogoProps = {
  className?: string;
  showTagline?: boolean;
  variant?: "light" | "dark";
};

export default function Logo({
  className = "",
  showTagline = false,
  variant = "light",
}: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-navy";
  const subColor = variant === "light" ? "text-slate-300" : "text-slate-600";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <img
        src="/assets/NexiForce Technology Logo.png"
        alt="NexiForce"
        className="h-7 w-auto sm:h-8 sm:w-auto shrink-0"
        style={{ objectFit: "contain" }}
        loading="eager"
      />
      <span className="flex flex-col leading-none">
        <span className={`text-base sm:text-lg font-extrabold tracking-tight ${textColor}`}>
          NexiForce
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-widest ${subColor}`}
          >
            Technology &amp; Business Growth
          </span>
        )}
      </span>
    </span>
  );
}
