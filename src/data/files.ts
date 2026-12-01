import * as FileSystem from 'expo-file-system';
import {toByteArray} from 'base64-js';
import {sha256Bytes} from './integrity';
export type SavedEvidenceFile={uri:string;sha256:string;byteLength:number;algorithm:'SHA-256'};
export async function copyAndHashEvidence(uri:string):Promise<SavedEvidenceFile>{
 const root=FileSystem.documentDirectory;
 if(!root)throw new Error('App-managed file storage is not available on this platform.');
 const directory=root+'evidence/';
 try{await FileSystem.makeDirectoryAsync(directory,{intermediates:true})}catch{}
 const extension=(uri.split('?')[0].split('.').pop()||'jpg').replace(/[^a-zA-Z0-9]/g,'').slice(0,5)||'jpg';
 const destination=directory+'original-'+Date.now().toString(36)+'.'+extension;
 await FileSystem.copyAsync({from:uri,to:destination});
 const encoded=await FileSystem.readAsStringAsync(destination,{encoding:FileSystem.EncodingType.Base64});
 const digest=sha256Bytes(toByteArray(encoded));
 if(digest.byteLength===0)throw new Error('The copied file is empty.');
 return {uri:destination,sha256:digest.sha256,byteLength:digest.byteLength,algorithm:'SHA-256'};
}
export async function verifyEvidenceFile(uri:string,expectedHash:string){
 const encoded=await FileSystem.readAsStringAsync(uri,{encoding:FileSystem.EncodingType.Base64});
 const actual=sha256Bytes(toByteArray(encoded));
 return {...actual,verified:actual.sha256===expectedHash.toLowerCase()};
}

export async function deleteManagedEvidenceFile(uri?:string){if(!uri||!FileSystem.documentDirectory||!uri.startsWith(FileSystem.documentDirectory+'evidence/'))return;try{await FileSystem.deleteAsync(uri,{idempotent:true})}catch{}}
export async function deleteAllManagedEvidenceFiles(){if(!FileSystem.documentDirectory)return;try{await FileSystem.deleteAsync(FileSystem.documentDirectory+'evidence/',{idempotent:true})}catch{}}
