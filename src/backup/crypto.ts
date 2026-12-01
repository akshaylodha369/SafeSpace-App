import { gcm } from '@noble/ciphers/aes';
import { pbkdf2 } from '@noble/hashes/pbkdf2';
import { sha256 } from '@noble/hashes/sha256';
import { utf8ToBytes, bytesToUtf8 } from '@noble/hashes/utils';
import { getRandomBytesAsync } from 'expo-crypto';
import { fromByteArray, toByteArray } from 'base64-js';
export type BackupEnvelope={format:'safespace-encrypted-backup';version:1;kdf:'PBKDF2-SHA256';iterations:number;cipher:'AES-256-GCM';salt:string;nonce:string;ciphertext:string};
const ITERATIONS=310000;
export async function encryptBackup(payload:unknown,passphrase:string):Promise<string>{
 if(passphrase.length<12) throw new Error('Use a passphrase with at least 12 characters.');
 const salt=await getRandomBytesAsync(16); const nonce=await getRandomBytesAsync(12);
 const key=pbkdf2(sha256,utf8ToBytes(passphrase),salt,{c:ITERATIONS,dkLen:32});
 const plaintext=utf8ToBytes(JSON.stringify(payload));
 const ciphertext=gcm(key,nonce).encrypt(plaintext);
 const envelope:BackupEnvelope={format:'safespace-encrypted-backup',version:1,kdf:'PBKDF2-SHA256',iterations:ITERATIONS,cipher:'AES-256-GCM',salt:fromByteArray(salt),nonce:fromByteArray(nonce),ciphertext:fromByteArray(ciphertext)};
 return JSON.stringify(envelope);
}
export function decryptBackup(serialized:string,passphrase:string):unknown{
 const envelope=JSON.parse(serialized) as BackupEnvelope;
 if(envelope.format!=='safespace-encrypted-backup'||envelope.version!==1||envelope.kdf!=='PBKDF2-SHA256'||envelope.cipher!=='AES-256-GCM'||envelope.iterations!==ITERATIONS) throw new Error('This backup format is not supported.');
 const salt=toByteArray(envelope.salt),nonce=toByteArray(envelope.nonce),ciphertext=toByteArray(envelope.ciphertext);
 const key=pbkdf2(sha256,utf8ToBytes(passphrase),salt,{c:ITERATIONS,dkLen:32});
 const plaintext=gcm(key,nonce).decrypt(ciphertext);
 return JSON.parse(bytesToUtf8(plaintext));
}
