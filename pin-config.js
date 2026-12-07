// Old Skool DJ — PIN for the Update Track Library page
// Used by index.html (the PIN pop-up) and update-library.html (its own lock screen).
//
// The PIN itself is never stored here — only a scrambled version of it.
// To change your PIN: open make-pin.html on your site, type a new PIN,
// and paste the line it gives you over the PIN_HASH line below.

const PIN_HASH = "c2036f20c854c674d642e777c8827b242e00d59a7233cd807600de0d39f34ac5";   // PIN: 2222

// Turns a typed PIN into the scrambled version, to compare with PIN_HASH
async function scramblePin(pin) {
  const bytes = new TextEncoder().encode("old-skool-dj:" + pin);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
}
