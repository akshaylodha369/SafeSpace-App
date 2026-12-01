import AsyncStorage from '@react-native-async-storage/async-storage';
export type WorkspacePayload={version:2;incidents:unknown[]};
export async function loadWorkspace(fallback:()=>Promise<WorkspacePayload>):Promise<WorkspacePayload>{const raw=await AsyncStorage.getItem('safespace.workspace.v2');if(raw){const parsed=JSON.parse(raw) as WorkspacePayload;if(parsed.version===2&&Array.isArray(parsed.incidents))return parsed;throw new Error('Saved workspace data is invalid.');}const initial=await fallback();await AsyncStorage.setItem('safespace.workspace.v2',JSON.stringify(initial));return initial;}
export async function saveWorkspace(workspace:WorkspacePayload){await AsyncStorage.setItem('safespace.workspace.v2',JSON.stringify(workspace));}
export async function clearWorkspace(){await AsyncStorage.multiRemove(['safespace.workspace.v2','safespace.evidence.v1']);}
