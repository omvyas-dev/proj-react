import { useEffect, useRef } from "react";

interface Room360ViewProps {
  imageUrl: string;
}

export function Room360View({ imageUrl }: Room360ViewProps) {
  const viewerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadPannellum = async () => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";
      document.head.appendChild(link);

      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";

      script.onload = () => {
        // @ts-ignore
        const pannellum = window.pannellum;
        if (pannellum && viewerRef.current) {
          pannellum.viewer(viewerRef.current, {
            type: "equirectangular",
            panorama: imageUrl,
            autoLoad: true,
            showZoomCtrl: true,
            showFullscreenCtrl: true,
            compass: false,
            hfov: 110,
            pitch: 5,
            yaw: 180,
            hotSpots: [
              {
                pitch: 5,
                yaw: 0,
                type: "info",
                text: "Welcome to your room!",
              },
            ],
          });
        }
      };

      document.body.appendChild(script);
    };

    loadPannellum();

    return () => {
      if (viewerRef.current) viewerRef.current.innerHTML = "";
    };
  }, [imageUrl]);

  return (
    <div className="my-8">
      <h2 className="text-2xl font-semibold mb-4">🌀 360° Room View</h2>
      <div
        ref={viewerRef}
        className="w-full h-[400px] rounded-xl border border-gray-200 shadow-lg"
      />
    </div>
  );
}
