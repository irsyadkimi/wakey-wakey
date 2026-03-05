import React from "react";
import type { Route } from "./+types/home";
import { mockDevices } from "~/data/devices";
import type { Device } from "~/data/devices";
import { DeviceCard } from "~/components/device-card";
import { SuccessAnimation } from "~/components/success-animation";
import { useToast } from "~/hooks/use-toast";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Wakey-Wakey - Wake on LAN Portal" },
    {
      name: "description",
      content: "Interactive Wake on LAN management with a playful twist",
    },
  ];
}

export default function Home() {
  const [devices, setDevices] = React.useState<Device[]>(mockDevices);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [successDevice, setSuccessDevice] = React.useState<string>("");
  const { toast } = useToast();

  const handleWakeDevice = React.useCallback(
    (device: Device) => {
      if (device.status === "online") {
        toast({
          title: "Already awake! 👀",
          description: `${device.name} is already online.`,
          variant: "default",
        });
        return;
      }

      if (device.status === "waking") {
        return;
      }

      // Set device to waking state
      setDevices((prev) => prev.map((d) => (d.id === device.id ? { ...d, status: "waking" as const } : d)));

      // Simulate sending magic packet
      setTimeout(() => {
        setDevices((prev) => prev.map((d) => (d.id === device.id ? { ...d, status: "online" as const } : d)));

        setSuccessDevice(device.name);
        setShowSuccess(true);
      }, 1500);
    },
    [toast],
  );

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>⚡ Wakey-Wakey ⚡</h1>
        <p className={styles.subtitle}>Wake up your devices with a magical touch! ✨</p>
      </header>

      <div className={styles.grid}>
        {devices.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>💤</div>
            <p>No devices yet. Add some in the admin panel!</p>
          </div>
        ) : (
          devices.map((device) => (
            <DeviceCard key={device.id} device={device} onClick={() => handleWakeDevice(device)} />
          ))
        )}
      </div>

      {showSuccess && <SuccessAnimation deviceName={successDevice} onComplete={() => setShowSuccess(false)} />}
    </main>
  );
}
