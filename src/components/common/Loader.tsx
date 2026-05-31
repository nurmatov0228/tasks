type LoaderProps = {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
  fullscreen?: boolean;
};

/**
 * Reusable loader
 * - fullscreen OR container-centered
 * - Dark UI optimized
 * - Smooth animations
 */
export default function Loader({
  size = "md",
  label = "Loading...",
  className = "",
  fullscreen = false,
}: LoaderProps) {
  const sizeMap = {
    sm: "h-8 w-8 border-2",
    md: "h-12 w-12 border-[3px]",
    lg: "h-16 w-16 border-4",
  };

  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    fullscreen ? (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        {children}
      </div>
    ) : (
      <div className="w-full h-full flex items-center justify-center">
        {children}
      </div>
    );

  return (
    <Wrapper>
      <div
        className={`flex flex-col items-center justify-center gap-6 ${className}`}
        role="status"
        aria-live="polite"
      >
        {/* Spinner */}
        <div className="relative">
          {/* glow */}
          <div className="absolute inset-0 blur-2xl opacity-50">
            <span
              className={`${sizeMap[size]} block rounded-full bg-gradient-to-r from-blue-500 to-purple-500`}
            />
          </div>

          <span
            className={`${sizeMap[size]} block rounded-full
              border-slate-700/50
              border-t-blue-500
              border-r-purple-500
              animate-spin relative`}
            style={{
              animationDuration: "0.8s",
              filter: "drop-shadow(0 0 8px rgba(59,130,246,0.5))",
            }}
          />
        </div>

        {/* Label */}
        {label && (
          <div className="text-center space-y-2">
            <span className="text-base text-slate-300 font-medium tracking-wide animate-pulse">
              {label}
            </span>

            <div className="flex gap-1 mt-2 justify-center">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
              <span
                className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        )}
      </div>
    </Wrapper>
  );
}
