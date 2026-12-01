import {getRandomBytesAsync} from 'expo-crypto';
import {encryptBackupWithRandom,decryptBackup} from './crypto-core';
export {decryptBackup};
export async function encryptBackup(payload:unknown,passphrase:string):Promise<string>{
 const salt=await getRandomBytesAsync(16);const nonce=await getRandomBytesAsync(12);
 return encryptBackupWithRandom(payload,passphrase,salt,nonce);
}
