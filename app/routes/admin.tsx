import React from "react";
import { Link } from "react-router";
import type { Route } from "./+types/admin";
import { mockDevices, DEVICE_ICONS } from "~/data/devices";
import type { Device } from "~/data/devices";
import { defaultSettings } from "~/data/settings";
import type { AppSettings } from "~/data/settings";
import { IconPicker } from "~/components/icon-picker";
import { useToast } from "~/hooks/use-toast";
import styles from "./admin.module.css";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Admin Panel - Wakey-Wakey" }, { name: "description", content: "Manage devices and settings" }];
}

export default function Admin() {
  const [devices, setDevices] = React.useState<Device[]>(mockDevices);
  const [settings, setSettings] = React.useState<AppSettings>(defaultSettings);
  const { toast } = useToast();

  // Form state
  const [formData, setFormData] = React.useState({
    name: "",
    ipAddress: "",
    macAddress: "",
    icon: DEVICE_ICONS[0],
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddDevice = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.ipAddress || !formData.macAddress) {
      toast({
        title: "Missing fields! 📝",
        description: "Please fill in all device information.",
        variant: "destructive",
      });
      return;
    }

    const newDevice: Device = {
      id: Date.now().toString(),
      name: formData.name,
      ipAddress: formData.ipAddress,
      macAddress: formData.macAddress,
      icon: formData.icon,
      status: "offline",
    };

    setDevices((prev) => [...prev, newDevice]);
    setFormData({
      name: "",
      ipAddress: "",
      macAddress: "",
      icon: DEVICE_ICONS[0],
    });

    toast({
      title: "Device added! 🎉",
      description: `${newDevice.name} has been added to your network.`,
    });
  };

  const handleDeleteDevice = (id: string) => {
    const device = devices.find((d) => d.id === id);
    setDevices((prev) => prev.filter((d) => d.id !== id));

    toast({
      title: "Device removed! 🗑️",
      description: `${device?.name} has been removed.`,
    });
  };

  const handleToggleLogin = () => {
    setSettings((prev) => ({
      ...prev,
      requireLogin: !prev.requireLogin,
    }));

    toast({
      title: settings.requireLogin ? "Login disabled! 🔓" : "Login enabled! 🔐",
      description: settings.requireLogin
        ? "Anyone can access the dashboard now."
        : "Users will need to login to access the dashboard.",
    });
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleSection}>
          <h1 className={styles.title}>🛠️ Admin Panel</h1>
          <p className={styles.subtitle}>Manage your devices and settings</p>
        </div>
        <Link to="/" className={styles.homeButton}>
          🏠 Back to Dashboard
        </Link>
      </header>

      <div className={styles.content}>
        {/* Add Device Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Add New Device</h2>
          <form className={styles.form} onSubmit={handleAddDevice}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>
                  Device Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className={styles.input}
                  placeholder="e.g., Gaming Beast"
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="ip" className={styles.label}>
                  IP Address
                </label>
                <input
                  id="ip"
                  type="text"
                  value={formData.ipAddress}
                  onChange={(e) => handleInputChange("ipAddress", e.target.value)}
                  className={styles.input}
                  placeholder="e.g., 192.168.1.100"
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="mac" className={styles.label}>
                MAC Address
              </label>
              <input
                id="mac"
                type="text"
                value={formData.macAddress}
                onChange={(e) => handleInputChange("macAddress", e.target.value)}
                className={styles.input}
                placeholder="e.g., 00:1A:2B:3C:4D:5E"
              />
            </div>

            <IconPicker
              value={formData.icon}
              onChange={(icon) => handleInputChange("icon", icon)}
              label="Device Icon"
            />

            <div className={styles.buttonGroup}>
              <button
                type="button"
                className={`${styles.button} ${styles.buttonSecondary}`}
                onClick={() =>
                  setFormData({
                    name: "",
                    ipAddress: "",
                    macAddress: "",
                    icon: DEVICE_ICONS[0],
                  })
                }
              >
                Clear Form
              </button>
              <button type="submit" className={`${styles.button} ${styles.buttonPrimary}`}>
                Add Device ✨
              </button>
            </div>
          </form>
        </section>

        {/* Device List Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Registered Devices</h2>
          {devices.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>📭</div>
              <p>No devices registered yet. Add your first device above!</p>
            </div>
          ) : (
            <div className={styles.deviceList}>
              {devices.map((device) => (
                <div key={device.id} className={styles.deviceItem}>
                  <div className={styles.deviceIcon}>{device.icon}</div>
                  <div className={styles.deviceInfo}>
                    <h3 className={styles.deviceName}>{device.name}</h3>
                    <p className={styles.deviceDetails}>
                      {device.ipAddress} • {device.macAddress}
                    </p>
                  </div>
                  <button className={styles.deleteButton} onClick={() => handleDeleteDevice(device.id)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Settings Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Settings</h2>
          <div className={styles.settingsGrid}>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <h3 className={styles.settingLabel}>Require Login</h3>
                <p className={styles.settingDescription}>When enabled, users must login to access the dashboard</p>
              </div>
              <div
                className={`${styles.toggle} ${settings.requireLogin ? styles.active : ""}`}
                onClick={handleToggleLogin}
                role="switch"
                aria-checked={settings.requireLogin}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleToggleLogin();
                  }
                }}
              >
                <div className={styles.toggleKnob} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
