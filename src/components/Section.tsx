import "./Section.css";
import type { ReactNode } from "react";

export function Section({ children }: { children: ReactNode }) {
  return <div className="section-container">{children}</div>;
}
