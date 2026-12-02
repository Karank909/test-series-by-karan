// "Test Series by Karan" logo: an answer sheet with a filled bubble and a tick, in the Typing by Karan colours.
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs><linearGradient id="ts-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5b84ff" /><stop offset="1" stopColor="#7c4dff" /></linearGradient></defs>
      <rect x="4" y="8" width="56" height="52" rx="14" fill="#2a1f8a" />
      <rect x="4" y="4" width="56" height="50" rx="14" fill="url(#ts-lg)" />
      <rect x="15" y="12" width="34" height="36" rx="5" fill="#fff" />
      <circle cx="23" cy="21" r="3.6" fill="#4f63ff" /><rect x="30" y="19" width="13" height="4" rx="2" fill="#c9d0ff" />
      <circle cx="23" cy="31" r="3.6" fill="none" stroke="#4f63ff" strokeWidth="1.8" /><rect x="30" y="29" width="13" height="4" rx="2" fill="#c9d0ff" />
      <circle cx="23" cy="41" r="3.6" fill="none" stroke="#4f63ff" strokeWidth="1.8" /><rect x="30" y="39" width="10" height="4" rx="2" fill="#c9d0ff" />
      <path d="M38 44 l6 6 l12 -15" stroke="#ffb547" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
export function Wordmark() { return <span className="wordmark"><b>Test Series</b> <span>by Karan</span></span> }
