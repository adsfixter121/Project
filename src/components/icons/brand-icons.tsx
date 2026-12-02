import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function SyncbariLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path d="M12.6 2.5h13.2L18.9 14H5.7l6.9-11.5Z" fill="#F74608" />
      <path d="M13.1 18h13.2l-6.9 11.5H6.2L13.1 18Z" fill="#F74608" />
      <path d="M5.7 14h13.2l7.4 4H13.1l-7.4-4Z" fill="#FF7A45" />
    </svg>
  );
}

export function WhatsappIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 3.3C10.8 3.3 3.3 10.8 3.3 20c0 3.1.9 6.1 2.4 8.6L3.3 36.7l8.3-2.3c2.5 1.4 5.4 2.2 8.4 2.2 9.2 0 16.7-7.5 16.7-16.6S29.2 3.3 20 3.3Z"
        fill="#25D366"
      />
      <path
        d="M27.6 23.9c-.4-.2-2.4-1.2-2.8-1.3-.4-.1-.6-.2-.9.2-.3.4-1.1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.3-2-1.2-1.1-2-2.4-2.3-2.8-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.9-2.2-1.2-3-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.4s1.5 4 1.7 4.2c.2.3 2.9 4.5 7.1 6.3 1 .4 1.8.7 2.4.9 1 .3 1.9.3 2.6.2.8-.1 2.4-1 2.8-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5Z"
        fill="#fff"
      />
    </svg>
  );
}

export function GmailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M3.6 19.5h3.3v-8L2 7.8v10.1c0 .9.7 1.6 1.6 1.6Z" fill="#4285F4" />
      <path d="M17.1 19.5h3.3c.9 0 1.6-.7 1.6-1.6V7.8l-4.9 3.7v8Z" fill="#34A853" />
      <path d="M17.1 5.1v6.4L22 7.8V5.9c0-2-2.3-3.1-3.9-1.9l-1 .8Z" fill="#FBBC04" />
      <path d="M6.9 11.5V5.1L12 8.9l5.1-3.8v6.4L12 15.3l-5.1-3.8Z" fill="#EA4335" />
      <path d="M2 5.9v1.9l4.9 3.7V5.1l-1-.8C4.3 3 2 4.1 2 5.9Z" fill="#C5221F" />
    </svg>
  );
}

export function MessengerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="messenger-gradient" x1="20" y1="3" x2="20" y2="37" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00B2FF" />
          <stop offset="1" stopColor="#006AFF" />
        </linearGradient>
      </defs>
      <path
        d="M20 3.3C10.6 3.3 3.3 10.2 3.3 19.5c0 4.9 2 9.1 5.2 12v5.1c0 .6.6 1 1.2.8l5.7-2.5c1.5.4 3 .6 4.6.6 9.4 0 16.7-6.9 16.7-16.2S29.4 3.3 20 3.3Z"
        fill="url(#messenger-gradient)"
      />
      <path
        d="m10 24.2 4.9-7.8c.8-1.2 2.4-1.5 3.6-.7l3.9 2.9c.4.3.8.3 1.2 0l5.3-4c.7-.5 1.6.3 1.1 1.1l-4.9 7.8c-.8 1.2-2.4 1.5-3.6.7l-3.9-2.9c-.4-.3-.8-.3-1.2 0l-5.3 4c-.7.5-1.6-.3-1.1-1.1Z"
        fill="#fff"
      />
    </svg>
  );
}

export function MailbariIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M3 10.2 12 4l9 6.2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7.8Z" fill="#F74608" />
      <path d="M3 10.2 12 15l9-4.8V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7.8Z" fill="#FF6A2B" />
      <path d="m3 10.2 9 4.8 9-4.8" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
