const encoder = new TextEncoder();
const toBase64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const fromBase64 = (value: string) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0));

async function encryptionKey() {
  const secret = process.env["REGISTRATION_ENCRYPTION_KEY"];
  if (!secret) throw new Error("خدمة التسجيل غير جاهزة، حاول لاحقاً");
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(secret));
  return crypto.subtle.importKey("raw", digest, "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function passwordDigest(password: string, salt: Uint8Array<ArrayBuffer>) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  return toBase64(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256)));
}
export async function sealRegistrationPassword(password: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await encryptionKey(), encoder.encode(password));
  return `sealed:${toBase64(iv)}:${toBase64(new Uint8Array(encrypted))}`;
}
export async function openRegistrationPassword(value: string) {
  if (!value.startsWith("sealed:")) {
    if (value === "[cleared]" || value.startsWith("verified:")) throw new Error("كلمة مرور الطلب غير متاحة");
    return value; // Compatibility with pending requests created before encryption.
  }
  const [, iv, encrypted] = value.split(":");
  if (!iv || !encrypted) throw new Error("بيانات الطلب غير صالحة");
  const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromBase64(iv) }, await encryptionKey(), fromBase64(encrypted));
  return new TextDecoder().decode(decrypted);
}
export async function registrationPasswordVerifier(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `verified:${toBase64(salt)}:${await passwordDigest(password, salt)}`;
}
export async function verifyRegistrationPassword(value: string, password: string) {
  if (value === "[cleared]") return false;
  if (value.startsWith("verified:")) {
    const [, salt, digest] = value.split(":");
    if (!salt || !digest) return false;
    return (await passwordDigest(password, fromBase64(salt))) === digest;
  }
  return (await openRegistrationPassword(value)) === password;
}
