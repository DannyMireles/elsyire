/**
 * The "elsy ire" bird — a little hand-drawn duck/bird submark from the brand
 * guide. Single colour via `currentColor`; the eye and wing are negative space
 * so it reads on any background. Size it with width/height or font-size + em.
 */
export default function BirdMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M74 34 C66 28 57 28 52 31 L36 25 L50 43 C44 50 42 57 44 63 C47 73 55 83 67 85 C75 86 82 83 86 79 L101 71 L88 74 C85 63 85 51 83 48 C81 42 80 38 74 34 Z
           M53 55 C49 59 51 73 59 74 C65 74 64 58 58 54 C56 53 54 53 53 55 Z
           M56 41 a3.3 3.3 0 1 0 6.6 0 a3.3 3.3 0 1 0 -6.6 0 Z"
      />
    </svg>
  );
}
