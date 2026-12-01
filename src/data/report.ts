import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import type { Incident } from './store';
export async function exportIncidentPdf(incident:Incident){
 const esc=(v:string)=>v.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]||c));
 const evidence=incident.evidence.map((e,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(e.kind)+'</td><td>'+esc(e.title)+'</td><td>'+esc(e.addedAt)+'</td><td>'+(e.fileSha256?'File SHA-256: '+esc(e.fileSha256):e.sha256?'Text SHA-256: '+esc(e.sha256):'Not calculated')+'</td></tr>').join('');
 const html='<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;color:#172B2A;padding:28px}h1{font-size:24px}h2{font-size:15px;margin-top:28px}p{line-height:1.55;color:#435652}table{width:100%;border-collapse:collapse;font-size:10px}td,th{border:1px solid #dfe4dc;padding:7px;text-align:left;word-break:break-word}.notice{margin-top:32px;padding:12px;background:#f4f1e9;font-size:10px}</style></head><body><h1>SafeSpace · Incident summary</h1><p>Prepared by the user for review · '+esc(new Date().toISOString())+'</p><h2>Incident details</h2><p><b>Title:</b> '+esc(incident.title)+'</p><p><b>Platform:</b> '+esc(incident.platform)+'</p><p><b>Status:</b> '+esc(incident.status)+'</p><p><b>Created (UTC):</b> '+esc(incident.createdAt)+'</p><p><b>Notes:</b><br>'+esc(incident.notes||'No notes provided').replace(/\n/g,'<br>')+'</p><h2>Evidence index</h2><table><thead><tr><th>#</th><th>Type</th><th>Title</th><th>Added (UTC)</th><th>SHA-256</th></tr></thead><tbody>'+evidence+'</tbody></table><div class="notice">Created by the user with SafeSpace. This is not legal advice and has not been submitted to any authority. Hashes, where present, can help detect changes but do not prove authenticity or legal admissibility. Review all details before sharing.</div></body></html>';
 const file=await Print.printToFileAsync({html});
 if(await Sharing.isAvailableAsync()) await Sharing.shareAsync(file.uri,{mimeType:'application/pdf',dialogTitle:'Share incident summary'});
 return file.uri;
}
