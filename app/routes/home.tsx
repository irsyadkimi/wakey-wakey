import React from "react";
import type { Route } from "./+types/home";
import { mockDevices } from "~/data/devices";
import type { Device } from "~/data/devices";
import { DeviceCard } from "~/components/device-card";
import { SuccessAnimation } from "~/components/success-animation";
import { DragHatProvider } from "~/components/drag-hat";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Wakey-Wakey - Wake on LAN Portal" },
    { name: "description", content: "Interactive Wake on LAN with drag-to-wake magic!" },
  ];
}

// Track global mouse position for eye-following
function useMousePos() {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  React.useEffect(() => {
    const handle = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handle, { passive: true });
    return () => window.removeEventListener("mousemove", handle);
  }, []);
  return pos;
}

// Parallax scroll tracking
function useScrollY() {
  const [scrollY, setScrollY] = React.useState(0);
  React.useEffect(() => {
    const handle = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);
  return scrollY;
}

// Floating blobs in hero
function FloatingBlob({ style }: { style: React.CSSProperties }) {
  return <div className={styles.blob} style={style} />;
}

export default function Home() {
  const [devices, setDevices] = React.useState<Device[]>(mockDevices);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [successDevice, setSuccessDevice] = React.useState("");
  const mousePos = useMousePos();
  const scrollY = useScrollY();

  const handleWakeDevice = React.useCallback((device: Device) => {
    if (device.status === "online" || device.status === "waking") return;

    setDevices((prev) =>
      prev.map((d) => (d.id === device.id ? { ...d, status: "waking" as const } : d))
    );

    setTimeout(() => {
      setDevices((prev) =>
        prev.map((d) => (d.id === device.id ? { ...d, status: "online" as const } : d))
      );
      setSuccessDevice(device.name);
      setShowSuccess(true);
    }, 1600);
  }, []);

  const handleDrop = React.useCallback(
    (deviceId: string) => {
      const device = devices.find((d) => d.id === deviceId);
      if (device && device.status === "offline") handleWakeDevice(device);
    },
    [devices, handleWakeDevice]
  );

  // Parallax offsets
  const heroTitleY = scrollY * -0.35;
  const heroSubY = scrollY * -0.2;
  const blobY1 = scrollY * -0.55;
  const blobY2 = scrollY * -0.3;
  const blobY3 = scrollY * -0.7;

  return (
    <DragHatProvider onDrop={handleDrop}>
      <main className={styles.container}>
        {/* ── Hero section with parallax ── */}
        <section className={styles.hero}>
          {/* Parallax blobs */}
          <FloatingBlob
            style={{
              width: 340, height: 340,
              top: "8%", left: "5%",
              background: "radial-gradient(circle, var(--color-accent-4), transparent 70%)",
              transform: `translateY(${blobY1}px)`,
            }}
          />
          <FloatingBlob
            style={{
              width: 220, height: 220,
              top: "20%", right: "8%",
              background: "radial-gradient(circle, var(--color-success-4), transparent 70%)",
              transform: `translateY(${blobY2}px)`,
            }}
          />
          <FloatingBlob
            style={{
              width: 160, height: 160,
              bottom: "10%", left: "30%",
              background: "radial-gradient(circle, var(--color-accent-5), transparent 70%)",
              transform: `translateY(${blobY3}px)`,
            }}
          />

          <div className={styles.heroContent}>
            <h1
              className={styles.title}
              style={{ transform: `translateY(${heroTitleY}px)` }}
            >
              ⚡ Wakey-Wakey ⚡
            </h1>
            <p
              className={styles.subtitle}
              style={{ transform: `translateY(${heroSubY}px)` }}
            >
              Drag the hat onto a sleeping croc to wake your device! 🎩
            </p>
          </div>
        </section>

        {/* ── Device grid ── */}
        <section className={styles.gridSection}>
          {devices.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>💤</div>
              <p>No devices yet. Add some in the admin panel!</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {devices.map((device) => (
                <DeviceCard
                  key={device.id}
                  device={device}
                  onClick={() => handleWakeDevice(device)}
                  mousePos={mousePos}
                />
              ))}
            </div>
          )}
        </section>

        {showSuccess && (
          <SuccessAnimation deviceName={successDevice} onComplete={() => setShowSuccess(false)} />
        )}
      </main>
    </DragHatProvider>
  );
}
