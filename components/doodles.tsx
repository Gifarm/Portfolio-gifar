import type { SVGProps } from "react";

type DoodleProps = SVGProps<SVGSVGElement>;

export function Star({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={className}
      fill="currentColor"
      {...props}
    >
      <path
        d="M60 7c3 12 7 24 13 33 9 1 20 1 32 2-10 7-19 15-25 24 3 11 6 22 8 34-9-7-19-13-30-16-10 4-20 10-29 18 2-12 5-23 8-34-7-9-15-17-25-24 12-1 22-2 32-3C52 32 56 20 60 7Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Squiggle({
  className,
  strokeWidth = 7,
  ...props
}: DoodleProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 180 70"
      aria-hidden="true"
      className={className}
      fill="none"
      {...props}
    >
      <path
        d="M5 38c12-30 24 30 36 0s24 30 36 0 24 30 36 0 24 30 36 0"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Zigzag({
  className,
  strokeWidth = 8,
  ...props
}: DoodleProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 150 100"
      aria-hidden="true"
      className={className}
      fill="none"
      {...props}
    >
      <path
        d="M8 80 30 20l24 58 24-58 24 58 24-58"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Spiral({
  className,
  strokeWidth = 7,
  ...props
}: DoodleProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 120 100"
      aria-hidden="true"
      className={className}
      fill="none"
      {...props}
    >
      <path
        d="M72 48c0-7 9-10 14-3 7 10-3 26-17 24-18-3-23-24-10-37 16-15 42-7 46 13 4 24-18 44-44 40-30-4-39-34-24-55 15-22 50-24 68-6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Underline({
  className,
  strokeWidth = 6,
  ...props
}: DoodleProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 240 26"
      aria-hidden="true"
      className={className}
      fill="none"
      preserveAspectRatio="none"
      {...props}
    >
      <path
        d="M4 17c38-9 74 5 112-3s76 4 120-7"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowDoodle({
  className,
  strokeWidth = 6,
  ...props
}: DoodleProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={className}
      fill="none"
      {...props}
    >
      <path
        d="M10 12c26-6 47 6 50 32"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M60 44 48 30m12 14L44 52"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({
  className,
  strokeWidth = 5,
  ...props
}: DoodleProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 60 60"
      aria-hidden="true"
      className={className}
      fill="none"
      {...props}
    >
      <path
        d="M30 4v52M4 30h52M12 12l36 36M48 12 12 48"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ScribbleCircle({
  className,
  strokeWidth = 5,
  ...props
}: DoodleProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 140 90"
      aria-hidden="true"
      className={className}
      fill="none"
      {...props}
    >
      <path
        d="M70 8c32-3 60 12 63 34 3 24-24 40-60 40S9 66 11 43C13 23 35 10 63 9c28-1 52 10 57 27"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
