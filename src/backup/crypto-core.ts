import {gcm} from '@noble/ciphers/aes';
import {pbkdf2} from '@noble/hashes/pbkdf2';
import {sha256} from '@noble/hashes/sha256';
import {utf8ToBytes,bytesToUtf8} from '@noble/hashes/utils';
import {fromByteArray,toByteArray} from 'base64-js';
export type BackupEnvelope={format:'safespace-encrypted-backup';version:1;kdf:'PBKDF2-SHA256';iterations:number;cipher:'AES-256-GCM';salt:string;nonce:string;ciphertext:string};
export const BACKUP_ITERATIONS=310000;
export function encryptBackupWithRandom(payload:unknown,passphrase:string,salt:Uint8Array,nonce:Uint8Array):string{
 if(passphrase.length<12)throw new Error('Use a passphrase with at least 12 characters.');
 if(salt.length!==16||nonce.length!==12)throw new Error('Invalid backup salt or nonce length.');
 const key=pbkdf2(sha256,utf8ToBytes(passphrase),salt,{c:BACKUP_ITERATIONS,dkLen:32});
 const ciphertext=gcm(key,nonce).encrypt(utf8ToBytes(JSON.stringify(payload)));
 const envelope:BackupEnvelope={format:'safespace-encrypted-backup',version:1,kdf:'PBKDF2-SHA256',iterations:BACKUP_ITERATIONS,cipher:'AES-256-GCM',salt:fromByteArray(salt),nonce:fromByteArray(nonce),ciphertext:fromByteArray(ciphertext)};
 key.fill(0);
 return JSON.stringify(envelope);
}
export function decryptBackup(serialized:string,passphrase:string):unknown{
 const envelope=JSON.parse(serialized) as BackupEnvelope;
 if(envelope.format!=='safespace-encrypted-backup'||envelope.version!==1||envelope.kdf!=='PBKDF2-SHA256'||envelope.cipher!=='AES-256-GCM'||envelope.iterations!==BACKUP_ITERATIONS)throw new Error('This backup format is not supported.');
 const salt=toByteArray(envelope.salt),nonce=toByteArray(envelope.nonce),ciphertext=toByteArray(envelope.ciphertext);
 if(salt.length!==16||nonce.length!==12)throw new Error('Backup metadata is invalid.');
 const key=pbkdf2(sha256,utf8ToBytes(passphrase),salt,{c:BACKUP_ITERATIONS,dkLen:32});
 try{return JSON.parse(bytesToUtf8(gcm(key,nonce).decrypt(ciphertext)))}finally{key.fill(0);}
}
