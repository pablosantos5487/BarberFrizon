// Divisor ornamental inspirado nos floreios da logo. A cor vem de currentColor.
export default function Ornament({ className = '' }) {
  return (
    <svg
      className={className}
      width="220"
      height="20"
      viewBox="0 0 220 20"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 10H88" stroke="currentColor" strokeWidth="1" />
      <path d="M132 10H220" stroke="currentColor" strokeWidth="1" />
      <path
        d="M110 1L113.2 8.2L120 10L113.2 11.8L110 19L106.8 11.8L100 10L106.8 8.2Z"
        fill="currentColor"
      />
      <circle cx="94" cy="10" r="1.6" fill="currentColor" />
      <circle cx="126" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}
