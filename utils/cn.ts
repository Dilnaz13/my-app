import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Helper to combine Tailwind classes with optional conditions
export function cn(...inputs: Parameters<typeof clsx>) {
  return twMerge(clsx(...inputs));
}
