"use client";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface-elevated/95 backdrop-blur supports-[backdrop-filter]:bg-surface-elevated/80">
      <div className="container mx-auto flex h-14 items-center px-4">
        <a href="/" className="font-semibold text-foreground">
          3D Configurator
        </a>
        <nav className="ml-8 flex gap-6 text-sm text-foreground-muted">
          <a href="#" className="transition hover:text-foreground">
            Catalog
          </a>
          <a href="#" className="transition hover:text-foreground">
            Configurations
          </a>
        </nav>
      </div>
    </header>
  );
}
