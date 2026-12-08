export const buyerPushEnabledStorageKey = (userId: string) =>
  `og-buyer-push-enabled:${userId.trim()}`;

export function buyerRemotePushSupported(platform: string, runningInExpoGo: boolean): boolean {
  return (platform === 'ios' || platform === 'android') && !runningInExpoGo;
}
