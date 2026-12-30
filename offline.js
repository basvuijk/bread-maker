/* Saves the app on this device, so it also opens without internet */
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === '127.0.0.1') {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
}
