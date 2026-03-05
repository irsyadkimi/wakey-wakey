export interface AppSettings {
  requireLogin: boolean;
  adminPassword: string;
}

export const defaultSettings: AppSettings = {
  requireLogin: false,
  adminPassword: "admin123",
};
