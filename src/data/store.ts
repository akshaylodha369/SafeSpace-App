import AsyncStorage from '@react-native-async-storage/async-storage';

export type IncidentStatus = 'Open' | 'Documenting' | 'Reported' | 'Resolved' | 'Archived';
export type EvidenceKind = 'Screenshot' | 'Link' | 'Message' | 'Note';
export type EvidenceRecord = { id:string; kind:EvidenceKind; title:string; platform:string; content:string; imageUri?:string; sourceUrl?:string; happenedAt?:string; addedAt:string; notes?:string };
export type Activity = { id:string; type:string; label:string; at:string };
export type Incident = { id:string; title:string; platform:string; account?:string; status:IncidentStatus; createdAt:string; updatedAt:string; notes:string; evidence:EvidenceRecord[]; activity:Activity[] };
type Workspace = { version:2; incidents:Incident[] };
const KEY='safespace.workspace.v2';
const LEGACY='safespace.evidence.v1';
const now=()=>new Date().toISOString();
const uid=()=>`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;

async function read():Promise<Workspace>{
  const raw=await AsyncStorage.getItem(KEY);
  if(raw){const parsed=JSON.parse(raw) as Workspace;if(parsed.version===2&&Array.isArray(parsed.incidents))return parsed;}
  const legacyRaw=await AsyncStorage.getItem(LEGACY);
  let incidents:Incident[]=[];
  if(legacyRaw){
    try{
      const old=JSON.parse(legacyRaw) as Array<{id:string;title:string;platform:string;date?:string;url?:string;notes?:string;imageUri?:string;createdAt?:string}>;
      incidents=old.map(item=>{const at=item.createdAt||item.date||now();const evidence:EvidenceRecord={id:item.id,kind:item.imageUri?'Screenshot':item.url?'Link':'Note',title:item.title||'Saved record',platform:item.platform||'Unknown',content:item.notes||'',imageUri:item.imageUri,sourceUrl:item.url,addedAt:at};return{id:uid(),title:item.title||'Imported record',platform:item.platform||'Unknown',status:'Documenting',createdAt:at,updatedAt:at,notes:'Imported from the earlier SafeSpace evidence list.',evidence:[evidence],activity:[{id:uid(),type:'imported',label:'Imported from earlier version',at}]};});
    }catch{incidents=[];}
  }
  const initial:Workspace={version:2,incidents};
  await AsyncStorage.setItem(KEY,JSON.stringify(initial));
  return initial;
}
async function write(workspace:Workspace){await AsyncStorage.setItem(KEY,JSON.stringify(workspace));}
export async function listIncidents(){return (await read()).incidents.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));}
export async function createIncident(input:{title:string;platform?:string;account?:string;notes?:string}){
  const w=await read();const at=now();const incident:Incident={id:uid(),title:input.title.trim()||'Untitled incident',platform:input.platform?.trim()||'Not specified',account:input.account?.trim(),status:'Open',createdAt:at,updatedAt:at,notes:input.notes?.trim()||'',evidence:[],activity:[{id:uid(),type:'created',label:'Incident created',at}]};w.incidents.unshift(incident);await write(w);return incident;
}
export async function getIncident(id:string){return (await read()).incidents.find(i=>i.id===id)||null;}
export async function addEvidence(incidentId:string,input:Omit<EvidenceRecord,'id'|'addedAt'>){
  const w=await read();const i=w.incidents.find(x=>x.id===incidentId);if(!i)throw new Error('Incident not found');const at=now();const item:EvidenceRecord={...input,id:uid(),addedAt:at};i.evidence.unshift(item);i.updatedAt=at;i.status=i.status==='Open'?'Documenting':i.status;i.activity.unshift({id:uid(),type:'evidence-added',label:`${item.kind} added: ${item.title}`,at});await write(w);return item;
}
export async function updateIncident(id:string,patch:Partial<Pick<Incident,'title'|'platform'|'account'|'status'|'notes'>>){
  const w=await read();const i=w.incidents.find(x=>x.id===id);if(!i)throw new Error('Incident not found');Object.assign(i,patch);i.updatedAt=now();i.activity.unshift({id:uid(),type:'updated',label:'Incident details updated',at:i.updatedAt});await write(w);return i;
}
export async function deleteIncident(id:string){
  const w=await read();const i=w.incidents.find(x=>x.id===id);if(!i)return;const at=now();i.activity.unshift({id:uid(),type:'deleted',label:'Incident marked for deletion',at});w.incidents=w.incidents.filter(x=>x.id!==id);await write(w);
}
export async function removeEvidence(incidentId:string,evidenceId:string){
  const w=await read();const i=w.incidents.find(x=>x.id===incidentId);if(!i)return;i.evidence=i.evidence.filter(e=>e.id!==evidenceId);i.updatedAt=now();i.activity.unshift({id:uid(),type:'evidence-removed',label:'Evidence record removed',at:i.updatedAt});await write(w);
}
export async function addActivity(incidentId:string,label:string,type='note'){
  const w=await read();const i=w.incidents.find(x=>x.id===incidentId);if(!i)return;i.updatedAt=now();i.activity.unshift({id:uid(),type,label,at:i.updatedAt});await write(w);
}
export async function getWorkspaceSummary(){const incidents=await listIncidents();return{incidents,totalEvidence:incidents.reduce((n,i)=>n+i.evidence.length,0),open:incidents.filter(i=>!['Resolved','Archived'].includes(i.status)).length};}
