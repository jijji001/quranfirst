import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useLocal } from "@/lib/storage";
import { Compass as CompassIcon } from "lucide-react";

export const Route = createFileRoute("/qibla")({
  head: () => ({
    meta: [
      { title: "Qibla Direction — Quran First" },
      { name: "description", content: "Find the direction of the Kaaba from your location." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <Qibla />
      </AppShell>
    </OnboardingGate>
  ),
});

const KAABA_LAT = 21.4225;
const KAABA_LON = 39.8262;

function qiblaBearing(lat: number, lon: number) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const φ1 = toRad(lat);
  const φ2 = toRad(KAABA_LAT);
  const Δλ = toRad(KAABA_LON - lon);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function Qibla() {
  const [coords, setCoords] = useLocal<{ lat: number; lon: number } | null>("qf:coords", null);
  const [heading, setHeading] = useState<number | null>(null);

  function locate() {
    navigator.geolocation?.getCurrentPosition((p) =>
      setCoords({ lat: p.coords.latitude, lon: p.coords.longitude }),
    );
  }

  useEffect(() => {
    function onOrient(e: DeviceOrientationEvent) {
      type WithCompass = DeviceOrientationEvent & { webkitCompassHeading?: number };
      const w = e as WithCompass;
      const h = typeof w.webkitCompassHeading === "number" ? w.webkitCompassHeading : e.alpha;
      if (typeof h === "number") setHeading(h);
    }
    window.addEventListener("deviceorientation", onOrient, true);
    return () => window.removeEventListener("deviceorientation", onOrient, true);
  }, []);

  async function requestSensor() {
    type RequestableOrientation = typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<"granted" | "denied">;
    };
    const Req = DeviceOrientationEvent as RequestableOrientation;
    if (typeof Req.requestPermission === "function") {
      await Req.requestPermission();
    }
  }

  const qiblaDeg = coords ? qiblaBearing(coords.lat, coords.lon) : null;
  const arrow = qiblaDeg !== null && heading !== null ? qiblaDeg - heading : null;

  return (
    <>
      <PageHeader title="Qibla" subtitle="Direction of the Kaaba" back="/" />
      <div className="px-5 flex flex-col items-center pb-6">
        {!coords && (
          <button
            onClick={locate}
            className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold"
          >
            Use my location
          </button>
        )}
        {coords && (
          <>
            <div className="relative h-72 w-72 rounded-full border-4 border-primary/20 bg-card grid place-items-center my-4">
              {/* North marker */}
              <div className="absolute top-2 text-xs font-bold text-muted-foreground">N</div>
              <div className="absolute bottom-2 text-xs text-muted-foreground">S</div>
              <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">W</div>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">E</div>

              <div
                className="absolute h-full w-full transition-transform duration-300"
                style={{ transform: `rotate(${arrow ?? 0}deg)` }}
              >
                <div className="absolute top-3 left-1/2 -translate-x-1/2 text-4xl">🕋</div>
                <div className="absolute top-12 left-1/2 -translate-x-1/2 h-28 w-0.5 bg-gradient-to-b from-primary to-transparent" />
              </div>
              <CompassIcon className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Qibla is <span className="font-bold text-primary">{qiblaDeg?.toFixed(0)}°</span> from North
            </p>
            {heading === null && (
              <button onClick={requestSensor} className="mt-3 text-xs underline text-primary">
                Enable compass sensor
              </button>
            )}
          </>
        )}
      </div>
    </>
  );
}
