// Old Skool DJ — PIN for the Update Track Library page
// Used by index.html (the PIN pop-up) and update-library.html (its own lock screen).
//
// The PIN itself is never stored here — only a scrambled version of it.
// To change your PIN: open make-pin.html on your site, type a new PIN,
// and paste the line it gives you over the PIN_HASH line below.

const PIN_HASH = "df0172595006c85d8dc2219bbf26ac5b007db78dbd8d90f5d495f155bb982ba8";   // PIN: 20091961

// Turns a typed PIN into the scrambled version, to compare with PIN_HASH
async function scramblePin(pin) {
  const bytes = new TextEncoder().encode("old-skool-dj:" + pin);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
}
