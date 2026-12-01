import { sha256 } from '@noble/hashes/sha256';
import { utf8ToBytes } from '@noble/hashes/utils';
const hex=(bytes:Uint8Array)=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
export function sha256Text(value:string){const bytes=utf8ToBytes(value);return {algorithm:'SHA-256' as const,sha256:hex(sha256(bytes)),byteLength:bytes.length};}
export function sha256Bytes(bytes:Uint8Array){return {algorithm:'SHA-256' as const,sha256:hex(sha256(bytes)),byteLength:bytes.length};}
export function verifyBytes(bytes:Uint8Array,expected:string){return sha256Bytes(bytes).sha256===expected.toLowerCase();}
