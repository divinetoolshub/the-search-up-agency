type P = { size?: number; className?: string };

export const FacebookIcon = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9S15.6 3.6 14.3 3.6c-2.7 0-4.4 1.6-4.4 4.5v2.4H7v3.3h2.9V22h3.6Z" />
  </svg>
);

export const InstagramIcon = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkedinIcon = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M4.5 9h3.7v11.5H4.5V9Zm1.9-5.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM10.5 9h3.5v1.6c.5-1 1.8-1.9 3.6-1.9 3.7 0 4.4 2.4 4.4 5.6v6.2h-3.7v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.6h-3.7V9Z" />
  </svg>
);

export const YoutubeIcon = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
  </svg>
);

export const GoogleG = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
    <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.9c-.5 2.8-2.1 5.1-4.5 6.7v5.5h7.3c4.3-3.9 6.4-9.7 6.4-16.2Z" />
    <path fill="#34A853" d="M24 46c6.1 0 11.2-2 14.9-5.5l-7.3-5.5c-2 1.4-4.6 2.2-7.6 2.2-5.8 0-10.8-3.9-12.5-9.2H4v5.7C7.7 41.1 15.3 46 24 46Z" />
    <path fill="#FBBC05" d="M11.5 28c-.4-1.4-.7-2.9-.7-4.5s.3-3.1.7-4.5v-5.7H4A22 22 0 0 0 2 23.5c0 3.5.8 6.9 2 9.9l7.5-5.4Z" />
    <path fill="#EA4335" d="M24 10.8c3.3 0 6.2 1.1 8.5 3.3l6.4-6.4C35.200 4.100 30.100 2 24 2 15.300 2 7.700 6.900 4 14.100l7.500 5.700c1.700-5.200 6.700-9 12.500-9Z" />
  </svg>
);

export const MetaIcon = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 64 40" fill="none" stroke="#0a7cff" strokeWidth="6" strokeLinecap="round" aria-hidden>
    <path d="M8 31c-3.5 0-5-3-5-6C3 15 9 5 15 5c8 0 17 30 25 30 6 0 12-8 12-18 0-5-1.500-12-8-12-8 0-17 26-25 26" />
  </svg>
);

export const TikTokIcon = ({ size = 22, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.42a6.34 6.34 0 0 0-.86-.06A6.34 6.34 0 0 0 3.1 15.7a6.34 6.34 0 0 0 10.82 4.48c1.77-1.77 2.42-3.8 2.42-6.51V8.04a8.16 8.16 0 0 0 4.75 1.52V6.1c-.5 0-1-.15-1.5-.41z" />
  </svg>
);

export const ShopifyIcon = ({ size = 26, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M19.9 8.2c-.1-.3-.4-.5-.7-.5-.2 0-3 .1-3 .1s-1.8-1.8-2-2c-.2-.2-.5-.3-.8-.3h-.4C12.8 4.7 12 4 11 4c-.1 0-.2 0-.3.1C9.6 4.3 8.8 5.7 8.5 7.2c-1.3.4-2.2.7-2.3.7-.6.2-.8.8-.8 1.4 0 .3 3.6 13.8 3.6 13.8.3 1.1 1.2 1.9 2.3 1.9h5.6c1.1 0 2-.8 2.3-1.9L22 9.5c.2-.5 0-1.1-.3-1.3h-1.8zm-8-3.1c.5 0 .9.5 1.1 1.2l-2.4.7c.3-1.1.8-1.9 1.3-1.9zm1.3 2.8l1.4-.4c.3.3.7.8 1.1 1.4l-2.5.8zm-3.8 1.2l2.3-.7v.3c0 .8.2 1.6.5 2.3l-2.8.9zm8.5 12.7c-.1.5-.5.9-1 .9h-5.6c-.5 0-.9-.4-1-.9L8.7 9.8l3.3-1v.3c0 1.2.4 2.3 1.1 3.2l2.6-.8c-.4-.7-.6-1.5-.6-2.4v-.1l3.5-1.1z" />
  </svg>
);

