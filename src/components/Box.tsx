import "./Box.css";
import type { ReactNode } from "react";

export function Box({ children }: { children: ReactNode }) {
  return <div className="box-container">{children}</div>;
}
