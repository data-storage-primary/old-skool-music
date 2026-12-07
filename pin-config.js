// Old Skool DJ — PIN for the Update Track Library page
// Used by index.html (the PIN pop-up) and update-library.html (its own lock screen).
//
// The PIN itself is never stored here — only a scrambled version of it.
// To change your PIN: open make-pin.html on your site, type a new PIN,
// and paste the line it gives you over the PIN_HASH line below.

const PIN_HASH = "1c4728a7200c9332998aef20f812d494a00817df0cb81551c442d58d3a91bdc5";   // PIN: 2222

// Turns a typed PIN into the scrambled version, to compare with PIN_HASH
async function scramblePin(pin) {
  const bytes = new TextEncoder().encode("old-skool-dj:" + pin);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
}
