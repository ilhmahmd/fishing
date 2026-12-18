/**
 * Soft SVG wave curve divider between sections.
 * `fill` is the color of the section BELOW the wave (or `flip` for inverted).
 */
export function WaveDivider({ fill = '#F7F9FB', bg = 'transparent', flip = false, className = '' }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`w-full h-10 sm:h-14 md:h-16 block ${flip ? 'rotate-180' : ''}`}
      >
        <path
          d="M0 36C240 72 480 72 720 36C960 0 1200 0 1440 36V72H0V36Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
