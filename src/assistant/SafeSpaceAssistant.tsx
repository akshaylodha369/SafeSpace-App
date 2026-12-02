import React,{useEffect,useMemo,useRef,useState} from 'react';
import {
  ActivityIndicator,Animated,KeyboardAvoidingView,Modal,PanResponder,Platform,Pressable,
  ScrollView,Text,TextInput,TouchableOpacity,View,useWindowDimensions
} from 'react-native';
import {router,usePathname} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {C} from '../../src/theme';

type Message={id:number;role:'assistant'|'user';text:string;action?:{label:string;route:string}};
type BrowserRecognition={lang:string;continuous:boolean;interimResults:boolean;onresult:((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:(()=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void};
type RecognitionWindow=Window&{SpeechRecognition?:new()=>BrowserRecognition;webkitSpeechRecognition?:new()=>BrowserRecognition};
const routes=[
  {keys:['home','dashboard','start'],label:'Home',route:'/home'},
  {keys:['review','analyse','analyze','check message','scan','scam check','suspicious message'],label:'Review',route:'/(tabs)/review'},
  {keys:['vault','records','evidence','saved','pdf export','export report'],label:'Evidence Vault',route:'/(tabs)/vault'},
  {keys:['learn','academy','guide','lesson','safety lessons'],label:'Learn',route:'/(tabs)/learn'},
  {keys:['profile','privacy','settings','backup','trusted contact','safety circle','delete all data'],label:'Profile & privacy',route:'/(tabs)/profile'},
  {keys:['complaint','report','complain'],label:'Complaint Assistant',route:'/complaint'},
  {keys:['new incident','create incident','incident'],label:'New incident',route:'/incident/new'}
];
function answerFor(input:string):Message{
  const q=input.toLowerCase();
  const found=routes.find(r=>r.keys.some(k=>q.includes(k)));
  if(found)return {id:Date.now(),role:'assistant',text:'I can take you there. Open '+found.label+' directly from here.',action:{label:'Open '+found.label,route:found.route}};
  if(q.includes('sha')||q.includes('hash')||q.includes('integrity'))return {id:Date.now(),role:'assistant',text:'SHA-256 creates a fixed-length digital fingerprint from a file. SafeSpace can compare the fingerprint later to help identify whether the saved file has changed. A matching hash supports integrity checking; it does not by itself prove who created the file or guarantee legal admissibility.'};
  if(q.includes('backup')||q.includes('recover')||q.includes('restore'))return {id:Date.now(),role:'assistant',text:'Open Profile → Backup & recovery. Create an encrypted backup with a passphrase of at least 12 characters and keep that passphrase somewhere safe. Restore currently replaces the workspace after a confirmation; there is no merge mode. SafeSpace cannot recover a backup if its passphrase is lost.',action:{label:'Open Backup & Recovery',route:'/(tabs)/profile'}};
  if(q.includes('encrypt')||q.includes('where is my data')||q.includes('stored locally')||q.includes('cloud'))return {id:Date.now(),role:'assistant',text:'SafeSpace currently keeps incident workspace data on this device. The Android workspace uses SQLite and the web preview uses browser storage; neither workspace is encrypted at rest in this version. Exported backup files are encrypted with AES-256-GCM. There is no account or cloud sync yet. Avoid saving passwords, OTPs or highly sensitive images.'};
  if(q.includes('complaint')||q.includes('cybercrime')||q.includes('report an incident'))return {id:Date.now(),role:'assistant',text:'Open Complaint Assistant to prepare an editable factual summary. Review every detail yourself; SafeSpace does not submit it. For India, the National Cyber Crime Reporting Portal is cybercrime.gov.in. If someone is in immediate danger, contact 112; 1930 is for cyber financial fraud.',action:{label:'Open Complaint Assistant',route:'/complaint'}};
  if(q.includes('trusted')||q.includes('safety circle'))return {id:Date.now(),role:'assistant',text:'You can keep a trusted contact in Profile & privacy and choose to share a message with them. SafeSpace does not alert them automatically. If you are a minor, choose a trusted adult you feel safe talking to.',action:{label:'Open Profile & privacy',route:'/(tabs)/profile'}};
  if(q.includes('voice')||q.includes('speak')||q.includes('microphone'))return {id:Date.now(),role:'assistant',text:'Voice input and read-aloud are available in supported web browsers. Native Android voice support is not included yet. Browser permission may be requested when you tap the microphone.'};
  if(q.includes('help')||q.includes('emergency')||q.includes('unsafe'))return {id:Date.now(),role:'assistant',text:'Use the Get Help control near the top of the app for support options. In India, call 112 for immediate danger. The 1930 helpline is for cyber financial fraud. If you are under 18, consider involving a trusted adult.'};
  if(q.includes('screenshot')||q.includes('share to safespace')||q.includes('share intent'))return {id:Date.now(),role:'assistant',text:'On a compatible Android build, use another app’s Share option and choose SafeSpace. The shared content first opens a consent screen; nothing is saved until you choose to continue. This needs an installed native APK and is not supported by the web preview.',action:{label:'Open Review',route:'/(tabs)/review'}};
  return {id:Date.now(),role:'assistant',text:'I’m the SafeSpace guide. I can explain Review, Records, incident creation, complaint preparation, backups, privacy, trusted contacts and learning guides. Try asking “How do I prepare a complaint?” or “Where is my backup?”'};
}
export default function SafeSpaceAssistant(){
 const pathname=usePathname();
 const {width,height}=useWindowDimensions();
 const [open,setOpen]=useState(false);
 const [draft,setDraft]=useState('');
 const [busy,setBusy]=useState(false);
 const [aiConnected,setAiConnected]=useState(false);
 const [voiceAvailable,setVoiceAvailable]=useState(false);
 const [listening,setListening]=useState(false);
 const recognition=useRef<BrowserRecognition|null>(null);
 useEffect(()=>{
  if(Platform.OS!=='web'||typeof window==='undefined')return;
  const browser=window as RecognitionWindow;
  const Recognition=browser.SpeechRecognition||browser.webkitSpeechRecognition;
  if(!Recognition)return;
  const instance=new Recognition();
  instance.lang='en-IN';instance.continuous=false;instance.interimResults=false;
  instance.onresult=(event)=>{const transcript=Array.from(event.results).map(result=>result[0]?.transcript||'').join(' ').trim();if(transcript)setDraft(current=>current?current+' '+transcript:transcript);};
  instance.onerror=()=>setListening(false);instance.onend=()=>setListening(false);
  recognition.current=instance;setVoiceAvailable(true);
  return()=>{instance.stop();recognition.current=null;};
 },[]);
 const toggleListening=()=>{const instance=recognition.current;if(!instance)return;if(listening){instance.stop();setListening(false);return;}try{instance.start();setListening(true);}catch{setListening(false);}};
 const speak=(value:string)=>{if(Platform.OS!=='web'||typeof window==='undefined')return;const browser=window as Window&{speechSynthesis?:SpeechSynthesis;SpeechSynthesisUtterance?:new(text?:string)=>SpeechSynthesisUtterance};if(!browser.speechSynthesis||!browser.SpeechSynthesisUtterance)return;browser.speechSynthesis.cancel();const utterance=new browser.SpeechSynthesisUtterance(value);utterance.lang='en-IN';browser.speechSynthesis.speak(utterance);};
 const [messages,setMessages]=useState<Message[]>([{id:1,role:'assistant',text:'Hi. I’m your SafeSpace guide. Ask me about a feature or tell me what you’re trying to do.'}]);
 const pos=useRef(new Animated.ValueXY({x:0,y:0})).current;
 const start=useRef({x:0,y:0});
 const pan=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>false,
  onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dx)>7||Math.abs(g.dy)>7,
  onPanResponderGrant:()=>{pos.setOffset({x:start.current.x,y:start.current.y});pos.setValue({x:0,y:0});},
  onPanResponderMove:Animated.event([null,{dx:pos.x,dy:pos.y}],{useNativeDriver:false}),
  onPanResponderRelease:(_,g)=>{pos.flattenOffset();start.current={x:Math.max(-width+76,Math.min(0,start.current.x+g.dx)),y:Math.max(-height+150,Math.min(height-190,start.current.y+g.dy))};}
 }),[height,pos,width]);
 const send=async(value=draft)=>{
  const text=value.trim();if(!text||busy)return;
  const user:Message={id:Date.now(),role:'user',text};
  const history=[...messages,user];
  setMessages(history);
  setDraft('');
  setBusy(true);
  const local=answerFor(text);
  if(local.action){
   setMessages([...history,local]);
   setBusy(false);
   return;
  }
  const base=Platform.OS==='web'?'':(process.env.EXPO_PUBLIC_API_BASE_URL||'').replace(/\/$/,'');
  const endpoint=Platform.OS==='web'?'/api/assistant':base?base+'/api/assistant':null;
  if(endpoint){
   try{
    const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({screen:pathname,messages:history.slice(-12).map(m=>({role:m.role,content:m.text}))})});
    const payload=await response.json();
    if(response.ok&&typeof payload.answer==='string'){
     setMessages(old=>[...old,{id:Date.now()+1,role:'assistant',text:payload.answer}]);
     setAiConnected(true);
     setBusy(false);
     return;
    }
   }catch{}
  }
  setAiConnected(false);
  const fallback=endpoint?{...local,text:local.text+' The live AI service is not connected right now, so this reply is from the built-in guide.'}:local;
  setMessages(old=>[...old,fallback]);
  setBusy(false);
 };
 const quick=['Find Evidence Vault','Explain SHA-256','How do I make a complaint?'];
 return <>
  <Animated.View {...pan.panHandlers} style={{position:'absolute',right:18,bottom:104,transform:pos.getTranslateTransform(),zIndex:9999,elevation:20}}>
   <TouchableOpacity onPress={()=>setOpen(true)} activeOpacity={.85} accessibilityRole="button" accessibilityLabel="Open SafeSpace AI assistant" style={{width:58,height:58,borderRadius:29,backgroundColor:'#103342',borderWidth:1.5,borderColor:C.teal,alignItems:'center',justifyContent:'center',shadowColor:C.cyan,shadowOpacity:.42,shadowRadius:16,shadowOffset:{width:0,height:0},elevation:12}}>
    <View style={{position:'absolute',width:44,height:44,borderRadius:22,borderWidth:1,borderColor:'#68DDF477'}}/>
    <Ionicons name="sparkles" size={25} color={C.teal}/>
    <View style={{position:'absolute',right:5,top:5,width:7,height:7,borderRadius:4,backgroundColor:C.mint}}/>
   </TouchableOpacity>
  </Animated.View>
  <Modal visible={open} transparent animationType="fade" onRequestClose={()=>setOpen(false)}>
   <View style={{flex:1,backgroundColor:'#030A12CC',justifyContent:'flex-end'}}>
    <Pressable style={{flex:1}} onPress={()=>setOpen(false)}/>
    <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{width:'100%',maxWidth:620,alignSelf:'center',maxHeight:'82%'}}>
     <View style={{backgroundColor:C.surface,borderTopLeftRadius:26,borderTopRightRadius:26,borderWidth:1,borderColor:C.line,padding:16,gap:13}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:11}}>
       <View style={{width:42,height:42,borderRadius:15,backgroundColor:'#103B49',borderWidth:1,borderColor:C.teal,alignItems:'center',justifyContent:'center'}}><Ionicons name="sparkles" color={C.teal} size={21}/></View>
       <View style={{flex:1,gap:2}}><Text style={{color:C.text,fontSize:15,fontWeight:'900'}}>SafeSpace Intelligence</Text><Text style={{color:C.teal,fontSize:9,fontWeight:'800',letterSpacing:1}}>{aiConnected?'AI CONNECTED':'IN-APP GUIDE'} · {pathname.replace('/(tabs)/','').toUpperCase()||'HOME'}</Text></View>
       <TouchableOpacity onPress={()=>setOpen(false)} accessibilityRole="button" accessibilityLabel="Close assistant" style={{padding:8}}><Ionicons name="close" color={C.muted} size={22}/></TouchableOpacity>
      </View>
      <View style={{height:1,backgroundColor:C.line}}/>
      <ScrollView style={{maxHeight:height*.43}} contentContainerStyle={{gap:10,paddingBottom:4}} keyboardShouldPersistTaps="handled">
       {messages.map(m=><View key={m.id} style={{alignSelf:m.role==='user'?'flex-end':'flex-start',maxWidth:'91%',backgroundColor:m.role==='user'?C.tealSoft:C.surface2,borderWidth:1,borderColor:m.role==='user'?'#2B7777':C.line,borderRadius:15,padding:12,gap:9}}>
        <Text style={{color:C.text,fontSize:12,lineHeight:18}}>{m.text}</Text>
        {m.role==='assistant'?<TouchableOpacity onPress={()=>speak(m.text)} accessibilityRole="button" accessibilityLabel="Read response aloud" style={{alignSelf:'flex-start',paddingVertical:2}}><Ionicons name="volume-high-outline" color={C.cyan} size={16}/></TouchableOpacity>:null}
        {m.action?<TouchableOpacity onPress={()=>{setOpen(false);router.push(m.action!.route as never)}} style={{alignSelf:'flex-start',backgroundColor:C.teal,borderRadius:10,paddingHorizontal:12,paddingVertical:9,flexDirection:'row',alignItems:'center',gap:7}}><Text style={{color:C.bg,fontSize:10,fontWeight:'900'}}>{m.action.label}</Text><Ionicons name="arrow-forward" color={C.bg} size={13}/></TouchableOpacity>:null}
       </View>)}
       {busy?<View style={{alignSelf:'flex-start',backgroundColor:C.surface2,borderRadius:14,padding:12,flexDirection:'row',alignItems:'center',gap:8}}><ActivityIndicator size="small" color={C.teal}/><Text style={{color:C.muted,fontSize:11}}>Thinking…</Text></View>:null}
      </ScrollView>
      <View style={{gap:7}}>
       <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7}}>
        {quick.map(q=><TouchableOpacity key={q} onPress={()=>send(q)} disabled={busy} style={{borderWidth:1,borderColor:C.line,borderRadius:20,paddingHorizontal:11,paddingVertical:8,opacity:busy ? 0.5 : 1}}><Text style={{color:C.cyan,fontSize:10,fontWeight:'700'}}>{q}</Text></TouchableOpacity>)}
       </ScrollView>
       <View style={{flexDirection:'row',alignItems:'flex-end',gap:8,backgroundColor:C.darkSurface,borderWidth:1,borderColor:C.line,borderRadius:15,padding:7}}>
        <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={()=>send()} placeholder="Ask SafeSpace anything…" placeholderTextColor={C.muted} multiline maxLength={1200} editable={!busy} style={{flex:1,color:C.text,fontSize:12,maxHeight:90,paddingHorizontal:8,paddingVertical:8}}/>
        {voiceAvailable?<TouchableOpacity onPress={toggleListening} accessibilityRole="button" accessibilityLabel={listening?'Stop voice input':'Start voice input'} style={{width:39,height:39,borderRadius:12,backgroundColor:listening?C.coral:C.surface3,alignItems:'center',justifyContent:'center'}}><Ionicons name={listening?'stop':'mic-outline'} color={listening?C.bg:C.cyan} size={18}/></TouchableOpacity>:null}
        <TouchableOpacity onPress={()=>send()} disabled={!draft.trim()||busy} style={{width:39,height:39,borderRadius:12,backgroundColor:draft.trim()&&!busy?C.teal:C.surface3,alignItems:'center',justifyContent:'center'}}><Ionicons name="arrow-up" color={draft.trim()&&!busy?C.bg:C.muted} size={19}/></TouchableOpacity>
       </View>
      </View>
      <Text style={{color:C.muted,fontSize:9,lineHeight:13}}>{voiceAvailable?'Voice input and read-aloud are available in supported web browsers. ':'Voice input is not available in this browser. '}When enabled, chat messages are sent to the configured AI provider for a reply. Do not share passwords, OTPs or sensitive personal information.</Text>
     </View>
    </KeyboardAvoidingView>
   </View>
  </Modal>
 </>;
}
