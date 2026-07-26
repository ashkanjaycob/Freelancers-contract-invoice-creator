"use client";

import * as React from "react";
import { Eraser, Check, PenTool, Sparkles, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SignatureCanvasProps {
  onSignatureChange: (dataUrl: string | null) => void;
}

export function SignatureCanvas({ onSignatureChange }: SignatureCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = React.useRef(false);
  const [hasDrawn, setHasDrawn] = React.useState(false);
  const [isActive, setIsActive] = React.useState(false);

  // Setup canvas and stroke color based on light/dark mode
  const setupCanvas = React.useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    const isDark = document.documentElement.classList.contains("dark");
    ctx.strokeStyle = isDark ? "#ffffff" : "#18181b";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  React.useEffect(() => {
    setupCanvas();
    window.addEventListener("resize", setupCanvas);

    // Watch theme changes to reset stroke color
    const observer = new MutationObserver(() => {
      setupCanvas();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      window.removeEventListener("resize", setupCanvas);
      observer.disconnect();
    };
  }, [setupCanvas]);

  const getCoordinates = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawingAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = document.documentElement.classList.contains("dark");
    ctx.strokeStyle = isDark ? "#ffffff" : "#18181b";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const { x, y } = getCoordinates(clientX, clientY);
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
    setIsActive(true);
  };

  const drawAt = React.useCallback(
    (clientX: number, clientY: number) => {
      if (!isDrawingRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { x, y } = getCoordinates(clientX, clientY);
      ctx.lineTo(x, y);
      ctx.stroke();
      setHasDrawn(true);

      if (canvas) {
        onSignatureChange(canvas.toDataURL());
      }
    },
    [onSignatureChange]
  );

  const stopDrawing = () => {
    isDrawingRef.current = false;
  };

  // Global Pointer / Touch Handlers so line does NOT break when finger/pen touches or crosses border
  React.useEffect(() => {
    const handleGlobalMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawingRef.current) return;
      if ("preventDefault" in e) e.preventDefault();

      if ("touches" in e && e.touches.length > 0) {
        const touch = e.touches[0];
        drawAt(touch.clientX, touch.clientY);
      } else if ("clientX" in e) {
        drawAt((e as MouseEvent).clientX, (e as MouseEvent).clientY);
      }
    };

    const handleGlobalEnd = () => {
      stopDrawing();
    };

    window.addEventListener("mousemove", handleGlobalMove, { passive: false });
    window.addEventListener("mouseup", handleGlobalEnd);
    window.addEventListener("touchmove", handleGlobalMove, { passive: false });
    window.addEventListener("touchend", handleGlobalEnd);

    return () => {
      window.removeEventListener("mousemove", handleGlobalMove);
      window.removeEventListener("mouseup", handleGlobalEnd);
      window.removeEventListener("touchmove", handleGlobalMove);
      window.removeEventListener("touchend", handleGlobalEnd);
    };
  }, [drawAt]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    startDrawingAt(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      startDrawingAt(touch.clientX, touch.clientY);
    }
  };

  const handlePenClick = () => {
    setIsActive(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      startDrawingAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
      isDrawingRef.current = false; // Just activate
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    setIsActive(false);
    onSignatureChange(null);
  };

  return (
    <div className="space-y-3">
      {/* Theme Switch Warning Notice */}
      <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-200 flex items-center gap-2">
        <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
        <span>
          <strong>Theme Notice:</strong> Switching between Dark and Light mode will reset stroke color contrast. Please select your preferred theme before signing.
        </span>
      </div>

      {/* Bigger Square Box Container with Unbroken Border Touch Tracking */}
      <div
        className={`relative rounded-3xl border-2 transition-all duration-300 bg-card overflow-hidden touch-none aspect-square max-h-[400px] w-full min-h-[300px] sm:min-h-[340px] flex flex-col justify-between shadow-md ${
          !hasDrawn
            ? "border-primary ring-4 ring-primary/20 dark:ring-primary/30"
            : "border-border/80"
        }`}
      >
        {/* Canvas Element */}
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          className="w-full h-full cursor-crosshair z-10"
        />

        {/* Pre-signing Guidance & Interactive Pen Icon Overlay */}
        {!hasDrawn && !isActive && (
          <div
            onClick={handlePenClick}
            className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/80 select-none p-6 text-center z-20 space-y-3 bg-background/40 backdrop-blur-3xs cursor-pointer hover:bg-background/20 transition-all"
          >
            {/* Interactive Animated Pen & Pulse */}
            <div className="relative group">
              <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mx-auto shadow-md animate-bounce group-hover:scale-110 transition-transform">
                <PenTool className="w-8 h-8" />
              </div>
              <div className="absolute -top-1 -right-1">
                <Sparkles className="w-5 h-5 text-amber-400 animate-spin-slow" />
              </div>
            </div>

            <div className="space-y-1 max-w-xs">
              <span className="inline-block px-3.5 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold tracking-tight shadow-xs animate-pulse">
                👇 Click Pen Icon or Touch Below to Sign
              </span>
              <p className="text-xs text-muted-foreground font-medium pt-1">
                Draw smoothly across borders with finger, mouse, or digital stylus.
              </p>
            </div>
          </div>
        )}

        {/* Baseline Indicator Line */}
        <div className="absolute bottom-12 left-10 right-10 border-b-2 border-dashed border-muted-foreground/20 pointer-events-none z-0" />

        {/* Clear Action Button */}
        {hasDrawn && (
          <div className="absolute top-4 right-4 z-30">
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={handleClear}
              className="rounded-xl text-xs gap-1.5 bg-background/90 backdrop-blur-xs shadow-xs px-3 py-1 font-semibold cursor-pointer"
            >
              <Eraser className="w-3.5 h-3.5 text-muted-foreground" /> Clear & Redraw
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <span>White line in dark mode, dark line in light mode</span>
        {hasDrawn ? (
          <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
            <Check className="w-4 h-4" /> Signature Captured
          </span>
        ) : (
          <span className="text-primary font-semibold animate-pulse">
            Ready for touch / pen stroke...
          </span>
        )}
      </div>
    </div>
  );
}
