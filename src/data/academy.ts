import AsyncStorage from '@react-native-async-storage/async-storage';
const KEY='safespace.academy.progress.v1';
export async function getLessonProgress():Promise<string[]>{try{return JSON.parse((await AsyncStorage.getItem(KEY))||'[]') as string[]}catch{return []}}
export async function setLessonComplete(id:string,complete:boolean){const current=await getLessonProgress();const next=complete?[...new Set([...current,id])]:current.filter(x=>x!==id);await AsyncStorage.setItem(KEY,JSON.stringify(next));return next;}
