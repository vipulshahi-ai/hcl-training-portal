import {pbkdf2} from '@noble/hashes/pbkdf2.js';
import {sha256} from '@noble/hashes/sha2.js';

// Apps Script supplies UTF-8 byte arrays; no browser or Node APIs are needed.
export function derive(passwordBytes, saltBytes, rounds) {
  return Array.from(pbkdf2(sha256, new Uint8Array(passwordBytes), new Uint8Array(saltBytes), {c: rounds, dkLen: 32}))
    .map(value => value.toString(16).padStart(2, '0')).join('');
}
