/** Lotus flourish between blocks of text. */
export function Divider({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M2 14H82M138 14H218M110 22C101 14 104 5 110 1C116 5 119 14 110 22ZM110 22C98 22 92 14 92 7C101 8 108 14 110 22ZM110 22C122 22 128 14 128 7C119 8 112 14 110 22Z" />
      <circle cx="86" cy="14" r="1.6" fill="currentColor" /><circle cx="134" cy="14" r="1.6" fill="currentColor" />
    </svg>
  )
}
