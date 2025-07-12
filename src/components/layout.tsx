import { useState, useEffect } from "react";
import { Dock } from "@/components/dock";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Abstract gradient image background */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('/abstract-gradient-background-with-grain-texture-captivating-noise-airbrush-minimalist-wallpaper.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          opacity: 1,
        }}
      />
      {/* Main content */}
      <main className="relative z-10 p-4 pb-32 sm:pb-36">
        {children}
      </main>
      {/* Dock */}
      <Dock />
    </div>
  );
}