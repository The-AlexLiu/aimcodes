// AimCodes has one direct seller. Derive the passive ownership tag from the
// public record instead of maintaining a second copy of the account number.
export function adsenseAccount(record) {
  const match = /^google\.com, (pub-(?!0{16})\d{16}), DIRECT, f08c47fec0942fa0(?:\r?\n)?$/.exec(record)
  if (!match) throw new Error('Expected one valid direct Google seller in ads.txt')
  return `ca-${match[1]}`
}
