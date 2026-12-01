import AsyncStorage from '@react-native-async-storage/async-storage';
export type WorkspacePayload={version:2;incidents:unknown[]};
export async function loadWorkspace<T extends WorkspacePayload>(fallback:()=>Promise<T>):Promise<T>{const raw=await AsyncStorage.getItem('safespace.workspace.v2');if(raw){const parsed=JSON.parse(raw) as WorkspacePayload;if(parsed.version===2&&Array.isArray(parsed.incidents))return parsed as T;throw new Error('Saved workspace data is invalid.');}const initial=await fallback();await AsyncStorage.setItem('safespace.workspace.v2',JSON.stringify(initial));return initial as T;}
export async function saveWorkspace<T extends WorkspacePayload>(workspace:T){await AsyncStorage.setItem('safespace.workspace.v2',JSON.stringify(workspace));}
export async function clearWorkspace(){await AsyncStorage.multiRemove(['safespace.workspace.v2','safespace.evidence.v1']);}
