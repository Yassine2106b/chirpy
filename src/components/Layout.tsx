import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className={`layout${sidebar ? "" : " layout--no-sidebar"}`}>
      <header className="layout__header">{header}</header>
      <main className="layout__main">{children}</main>
      {sidebar ? (
        <aside className="layout__sidebar" aria-label="Barre latérale">
          {sidebar}
        </aside>
      ) : null}
    </div>
  );
}