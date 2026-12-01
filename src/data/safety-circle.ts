import AsyncStorage from '@react-native-async-storage/async-storage';
export type TrustedContact={id:string;name:string;phone?:string;note?:string};
const KEY='safespace.trusted-contacts.v1';
export async function listTrustedContacts():Promise<TrustedContact[]>{try{return JSON.parse((await AsyncStorage.getItem(KEY))||'[]') as TrustedContact[]}catch{return []}}
export async function saveTrustedContact(contact:TrustedContact){const list=await listTrustedContacts();const next=[contact,...list.filter(x=>x.id!==contact.id)];await AsyncStorage.setItem(KEY,JSON.stringify(next));return next;}
export async function deleteTrustedContact(id:string){const next=(await listTrustedContacts()).filter(x=>x.id!==id);await AsyncStorage.setItem(KEY,JSON.stringify(next));return next;}
