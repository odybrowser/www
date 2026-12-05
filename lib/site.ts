export const SITE = "https://odybrowser.com";
export const REPO = "https://github.com/odybrowser/ody";
export const DOCS = "https://odybrowser.github.io/ody/";
export const RELEASES = `${REPO}/releases`;
export const DOWNLOAD = "/download/";
export const INVENTORY = `${REPO}/blob/main/docs/features/README.md`;

/** The day Arc's published sunset timeline ends the desktop app. */
const ARC_SHUTDOWN = new Date(2026, 11, 22);

export const daysLeft = (now = new Date()) =>
  Math.max(0, Math.ceil((ARC_SHUTDOWN.getTime() - now.getTime()) / 86_400_000));
