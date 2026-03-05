export interface Device {
  id: string;
  name: string;
  ipAddress: string;
  macAddress: string;
  icon: string;
  status: "online" | "offline" | "waking";
}

export const DEVICE_ICONS = [
  "💻",
  "🖥️",
  "⌨️",
  "🖱️",
  "🎮",
  "📱",
  "⌚",
  "🎧",
  "🎵",
  "📺",
  "🎬",
  "📷",
  "🎨",
  "🚀",
  "⚡",
  "🌟",
  "🔮",
  "🎪",
  "🎭",
  "🎨",
  "🎯",
  "🎲",
  "🧩",
  "🎰",
  "🌈",
  "☁️",
  "⭐",
  "💫",
  "✨",
  "🌙",
  "☀️",
  "🌸",
];

export const mockDevices: Device[] = [
  {
    id: "1",
    name: "Gaming Beast",
    ipAddress: "192.168.1.100",
    macAddress: "00:1A:2B:3C:4D:5E",
    icon: "🎮",
    status: "offline",
  },
  {
    id: "2",
    name: "Work Station",
    ipAddress: "192.168.1.101",
    macAddress: "00:1A:2B:3C:4D:5F",
    icon: "💻",
    status: "online",
  },
  {
    id: "3",
    name: "Media Server",
    ipAddress: "192.168.1.102",
    macAddress: "00:1A:2B:3C:4D:60",
    icon: "📺",
    status: "offline",
  },
  {
    id: "4",
    name: "Home Lab",
    ipAddress: "192.168.1.103",
    macAddress: "00:1A:2B:3C:4D:61",
    icon: "🔮",
    status: "offline",
  },
  {
    id: "5",
    name: "Music Studio",
    ipAddress: "192.168.1.104",
    macAddress: "00:1A:2B:3C:4D:62",
    icon: "🎵",
    status: "offline",
  },
  {
    id: "6",
    name: "Dev Machine",
    ipAddress: "192.168.1.105",
    macAddress: "00:1A:2B:3C:4D:63",
    icon: "🚀",
    status: "online",
  },
];
