import React, {useState} from 'react';
import {Modal, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View, useWindowDimensions} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {Ionicons} from '@expo/vector-icons';

type Space='personal'|'creator';
type Tab='Home'|'Inbox'|'Vault'|'Learn'|'Profile';
type Entry={id:number;text:string;source:string;space:Space;kind:string};
const palette={
 light:{bg:'#F8F7F3',paper:'#FFFFFF',ink:'#171A2B',muted:'#73798B',line:'#E9E7E2',blue:'#3559F5',blue2:'#243ED0',lav:'#A99AFB',pink:'#FF8C9D',orange:'#FF986B',mint:'#73D7B3',yellow:'#F7D56B',teal:'#4BBBC2',navy:'#20264B',soft:'#EFF0FF'},
 dark:{bg:'#151827',paper:'#20243A',ink:'#F8F7FF',muted:'#A6AAC0',line:'#343951',blue:'#8EA2FF',blue2:'#657BEE',lav:'#B5A9FF',pink:'#FF9DAE',orange:'#FFAD82',mint:'#8EE0C2',yellow:'#F5D77C',teal:'#73D5DA',navy:'#11172D',soft:'#303653'}
};
type P=typeof palette.light;
const Icon=({name,color,size=20}:{name:any;color:string;size?:number})=><Ionicons name={name} color={color} size={size}/>;
const Label=({children,color}:{children:React.ReactNode;color:string})=><Text style={{fontSize:10,fontWeight:'900',letterSpacing:1.35,color}}>{children}</Text>;
function Spark({color,size=14}:{color:string;size?:number}){return <Text style={{color,fontSize:size,fontWeight:'900'}}>✳</Text>}
function Mascot({p,creator=false}:{p:P;creator?:boolean}){
 return <View style={{width:164,height:172,alignItems:'center',justifyContent:'center'}}>
  <View style={{position:'absolute',width:148,height:148,borderRadius:74,backgroundColor:creator?p.mint:p.yellow,opacity:.9,top:13,left:9}}/>
  <View style={{position:'absolute',width:112,height:112,borderRadius:38,backgroundColor:creator?p.orange:p.blue,top:28,left:28,transform:[{rotate:'-9deg'}],borderWidth:5,borderColor:'#FFFFFF'}}/>
  <View style={{position:'absolute',width:81,height:57,borderRadius:25,backgroundColor:'#FFFDF9',top:58,left:44,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:18}}>
   <View style={{width:9,height:15,borderRadius:8,backgroundColor:'#25294B'}}/><View style={{width:9,height:15,borderRadius:8,backgroundColor:'#25294B'}}/>
  </View>
  <View style={{position:'absolute',top:103,left:69,width:32,height:8,borderRadius:8,backgroundColor:p.pink}}/>
  <View style={{position:'absolute',top:15,right:13,width:29,height:29,borderRadius:15,backgroundColor:p.pink,borderWidth:4,borderColor:'#FFFFFF'}}/>
  <View style={{position:'absolute',top:39,left:7,width:17,height:17,borderRadius:10,backgroundColor:p.teal}}/>
  <View style={{position:'absolute',bottom:3,left:49,width:67,height:31,borderTopLeftRadius:30,borderTopRightRadius:30,backgroundColor:creator?p.blue:p.mint,borderWidth:4,borderColor:'#FFFFFF'}}/>
  <View style={{position:'absolute',top:10,left:110}}><Spark color={p.orange} size={24}/></View>
 </View>
}
function Pill({text,active,onPress,p}:{text:string;active:boolean;onPress:()=>void;p:P}){
 return <TouchableOpacity onPress={onPress} style={{paddingHorizontal:15,paddingVertical:10,borderRadius:30,backgroundColor:active?p.ink:p.paper,borderWidth:1,borderColor:active?p.ink:p.line}}>
  <Text style={{fontSize:11,fontWeight:'900',color:active?'#FFFFFF':p.muted}}>{text}</Text>
 </TouchableOpacity>
}
function SectionTitle({eyebrow,title,p,action}:{eyebrow:string;title:string;p:P;action?:string}){
 return <View style={{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between',marginBottom:13}}>
  <View style={{gap:5}}><Label color={p.blue}>{eyebrow}</Label><Text style={{fontSize:22,fontWeight:'900',letterSpacing:-.8,color:p.ink}}>{title}</Text></View>
  {action?<Text style={{fontSize:10,fontWeight:'900',color:p.blue}}>{action}</Text>:null}
 </View>
}
export default function RethinkLab(){
 const {width}=useWindowDimensions();const compact=width<390;
 const [mode,setMode]=useState<'light'|'dark'>('light');
 const [space,setSpace]=useState<Space>('personal');
 const [tab,setTab]=useState<Tab>('Home');
 const [modal,setModal]=useState(false);
 const [draft,setDraft]=useState('');const [source,setSource]=useState('');
 const [kind,setKind]=useState('Message');
 const [entries,setEntries]=useState<Entry[]>([]);
 const [expanded,setExpanded]=useState('');
 const [filter,setFilter]=useState('All');
 const [selectedMood,setSelectedMood]=useState('Not sure');
 const p=PTheme(mode);
 const personal=space==='personal';const own=entries.filter(e=>e.space===space);
 const changeTab=(t:Tab)=>{setTab(t);setExpanded('');};
 const switchSpace=(s:Space)=>{setSpace(s);setTab('Home');};
 const addEntry=()=>{if(!draft.trim())return;setEntries(old=>[{id:Date.now(),text:draft.trim(),source:source.trim(),space,kind},...old]);setDraft('');setSource('');setModal(false);setTab('Inbox');};
 const Header=()=> <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
  <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
   <LinearGradient colors={[p.blue,p.lav,p.pink]} start={{x:0,y:0}} end={{x:1,y:1}} style={{width:44,height:44,borderRadius:16,alignItems:'center',justifyContent:'center',transform:[{rotate:'-7deg'}]}}><Icon name="shield-checkmark" color="#FFFFFF" size={24}/></LinearGradient>
   <View><Text style={{fontSize:23,fontWeight:'900',letterSpacing:-1.3,color:p.ink}}>safe<Text style={{color:p.blue}}>space</Text></Text><Text style={{fontSize:8,fontWeight:'900',letterSpacing:1.15,color:p.muted}}>PROTECT · UNDERSTAND · EMPOWER</Text></View>
  </View>
  <TouchableOpacity onPress={()=>setMode(mode==='light'?'dark':'light')} style={{width:43,height:43,borderRadius:15,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,alignItems:'center',justifyContent:'center'}}><Icon name={mode==='light'?'moon-outline':'sunny-outline'} color={p.ink} size={19}/></TouchableOpacity>
 </View>;
 const Workspace=()=> <View style={{flexDirection:'row',gap:8,marginBottom:21}}>
  <TouchableOpacity onPress={()=>switchSpace('personal')} style={{flex:1,borderRadius:15,padding:12,backgroundColor:personal?p.ink:p.paper,borderWidth:1,borderColor:personal?p.ink:p.line,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7}}><Icon name="person-circle-outline" color={personal?'#FFFFFF':p.muted}/><Text style={{fontSize:11,fontWeight:'900',color:personal?'#FFFFFF':p.muted}}>Personal</Text></TouchableOpacity>
  <TouchableOpacity onPress={()=>switchSpace('creator')} style={{flex:1,borderRadius:15,padding:12,backgroundColor:!personal?p.ink:p.paper,borderWidth:1,borderColor:!personal?p.ink:p.line,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7}}><Icon name="people-circle-outline" color={!personal?'#FFFFFF':p.muted}/><Text style={{fontSize:11,fontWeight:'900',color:!personal?'#FFFFFF':p.muted}}>Creator Studio</Text></TouchableOpacity>
 </View>;
 const AddButton=({label}:{label:string})=><TouchableOpacity onPress={()=>setModal(true)} style={{alignSelf:'flex-start',borderRadius:14,paddingHorizontal:15,paddingVertical:12,backgroundColor:p.ink,flexDirection:'row',alignItems:'center',gap:8}}><Icon name="add" color="#FFFFFF" size={18}/><Text style={{fontSize:11,fontWeight:'900',color:'#FFFFFF'}}>{label}</Text></TouchableOpacity>;
 const Home=()=> <View style={{gap:23}}>
  <View style={{gap:7}}>
   <Label color={p.blue}>{personal?'YOUR PERSONAL SPACE':'YOUR CREATOR WORKSPACE'}</Label>
   <Text style={{fontSize:compact?34:40,lineHeight:compact?38:45,fontWeight:'900',letterSpacing:-2,color:p.ink}}>{personal?'Make room for':'Understand your'}{"\n"}<Text style={{color:p.blue,fontStyle:'italic'}}>{personal?'better moments.':'community.'}</Text></Text>
   <Text style={{fontSize:13,lineHeight:20,color:p.muted,maxWidth:325}}>{personal?'A calmer way to make sense of online moments, with your choices at the centre.':'A more thoughtful way to understand feedback you choose to bring in.'}</Text>
  </View>
  <LinearGradient colors={personal?[p.blue,p.lav,p.pink]:[p.teal,p.blue,p.lav]} start={{x:0,y:0}} end={{x:1,y:1}} style={{borderRadius:29,padding:19,minHeight:258,overflow:'hidden'}}>
   <View style={{position:'absolute',right:-38,top:-36,width:190,height:190,borderRadius:100,backgroundColor:'#FFFFFF',opacity:.12}}/>
   <View style={{position:'absolute',right:37,bottom:-66,width:155,height:155,borderRadius:90,borderWidth:1,borderColor:'rgba(255,255,255,.35)'}}/>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <View style={{paddingHorizontal:10,paddingVertical:7,borderRadius:20,backgroundColor:'rgba(255,255,255,.2)'}}><Text style={{fontSize:9,fontWeight:'900',letterSpacing:1,color:'#FFFFFF'}}>{personal?'YOUR SPACE, YOUR RULES':'LISTEN · LEARN · RESPOND'}</Text></View>
    <Spark color="#FFF0A8" size={25}/>
   </View>
   <View style={{flexDirection:'row',alignItems:'center',marginTop:5}}>
    <View style={{flex:1,gap:10,zIndex:2}}>
     <Text style={{fontSize:compact?25:29,lineHeight:31,fontWeight:'900',letterSpacing:-1,color:'#FFFFFF'}}>{personal?'You deserve':'Your community'}{"\n"}<Text style={{fontStyle:'italic',fontWeight:'600'}}>{personal?'a safer space.':'has a voice.'}</Text></Text>
     <Text style={{fontSize:11,lineHeight:16,color:'#F4F3FF',maxWidth:175}}>{personal?'Pause, reflect and decide what feels right for you.':'Find patterns in feedback without losing the human context.'}</Text>
     <TouchableOpacity onPress={()=>setModal(true)} style={{alignSelf:'flex-start',paddingHorizontal:14,paddingVertical:11,borderRadius:13,backgroundColor:'#FFFFFF',flexDirection:'row',alignItems:'center',gap:7}}><Text style={{fontSize:11,fontWeight:'900',color:p.blue}}>{personal?'Add a moment':'Add feedback'}</Text><Icon name="arrow-up-right" color={p.blue} size={15}/></TouchableOpacity>
    </View>
    <View style={{width:compact?135:155,marginRight:-10,marginBottom:-15}}><Mascot p={p} creator={!personal}/></View>
   </View>
   <View style={{flexDirection:'row',gap:5,marginTop:8}}>{[0,1,2,3].map(i=><View key={i} style={{height:4,flex:1,borderRadius:4,backgroundColor:'rgba(255,255,255,.65)'}}/>)}</View>
  </LinearGradient>
  <View>
   <SectionTitle eyebrow={personal?'PICK YOUR NEXT STEP':'CREATOR TOOLKIT'} title={personal?'What do you need?':'Make feedback useful.'} p={p} action="EXPLORE ↗"/>
   <View style={{flexDirection:'row',gap:10}}>
    <TouchableOpacity onPress={()=>changeTab('Inbox')} style={{flex:1,borderRadius:22,backgroundColor:p.yellow,padding:15,minHeight:155,justifyContent:'space-between',overflow:'hidden'}}>
     <View style={{width:39,height:39,borderRadius:14,backgroundColor:'rgba(255,255,255,.48)',alignItems:'center',justifyContent:'center'}}><Icon name="chatbubble-ellipses" color="#51401B" size={21}/></View>
     <View><Text style={{fontSize:17,fontWeight:'900',letterSpacing:-.5,color:'#29233A'}}>{personal?'Review a moment':'Review feedback'}</Text><Text style={{fontSize:10,lineHeight:15,color:'#594E42',marginTop:4}}>{personal?'Add context, at your pace':'Bring in comments you choose'}</Text></View>
     <View style={{position:'absolute',right:-14,top:18,width:73,height:73,borderRadius:40,borderWidth:10,borderColor:'rgba(255,255,255,.25)'}}/>
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>changeTab('Vault')} style={{flex:1,borderRadius:22,backgroundColor:p.mint,padding:15,minHeight:155,justifyContent:'space-between',overflow:'hidden'}}>
     <View style={{width:39,height:39,borderRadius:14,backgroundColor:'rgba(255,255,255,.5)',alignItems:'center',justifyContent:'center'}}><Icon name="bookmark" color="#174F47" size={21}/></View>
     <View><Text style={{fontSize:17,fontWeight:'900',letterSpacing:-.5,color:'#173C3B'}}>Keep context</Text><Text style={{fontSize:10,lineHeight:15,color:'#315D55',marginTop:4}}>Notes you choose to save</Text></View>
     <View style={{position:'absolute',right:-20,top:18,width:80,height:80,borderRadius:45,backgroundColor:'rgba(255,255,255,.25)'}}/>
    </TouchableOpacity>
   </View>
  </View>
  <TouchableOpacity onPress={()=>changeTab('Learn')} style={{borderRadius:23,backgroundColor:p.paper,padding:16,borderWidth:1,borderColor:p.line,flexDirection:'row',alignItems:'center',gap:14}}>
   <LinearGradient colors={[p.orange,p.pink]} style={{width:53,height:53,borderRadius:18,alignItems:'center',justifyContent:'center'}}><Icon name="sparkles" color="#FFFFFF" size={24}/></LinearGradient>
   <View style={{flex:1,gap:4}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>Tiny guide, helpful steps</Text><Text style={{fontSize:10,lineHeight:15,color:p.muted}}>A little clarity can change the next step.</Text></View><Icon name="arrow-up-right" color={p.blue} size={19}/>
  </TouchableOpacity>
  <LinearGradient colors={mode==='light'?['#292B58','#4945A4']:['#292E55','#3B4074']} style={{borderRadius:23,padding:18,overflow:'hidden'}}>
   <View style={{position:'absolute',right:5,top:-28}}><Spark color="#F8D67B" size={70}/></View>
   <Label color="#BFC8FF">YOUR SAFE SPACE SNAPSHOT</Label>
   <View style={{flexDirection:'row',alignItems:'center',marginTop:13,gap:15}}>
    <Text style={{fontSize:42,fontWeight:'900',color:'#FFFFFF',letterSpacing:-2}}>{String(own.length).padStart(2,'0')}</Text>
    <View style={{flex:1}}><Text style={{fontSize:12,fontWeight:'900',color:'#FFFFFF'}}>Moments you added</Text><Text style={{fontSize:10,color:'#D4D6F5',marginTop:3}}>Only in this temporary preview session</Text></View>
    <TouchableOpacity onPress={()=>changeTab('Inbox')}><Icon name="arrow-forward-circle" color="#F8D67B" size={31}/></TouchableOpacity>
   </View>
  </LinearGradient>
 </View>;
 const Inbox=()=> <View style={{gap:17}}>
  <View style={{gap:7}}><Label color={p.blue}>{personal?'PERSONAL REVIEW DESK':'CREATOR FEEDBACK DESK'}</Label><Text style={{fontSize:35,lineHeight:40,fontWeight:'900',letterSpacing:-1.5,color:p.ink}}>{personal?'Let’s unpack it.':'Listen for patterns.'}</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>Bring in an example you are comfortable sharing. No automatic message scanning.</Text></View>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8}}>{['All','Message','Comment','Other'].map(k=><Pill key={k} text={k} active={filter===k} onPress={()=>setFilter(k)} p={p}/>)}</ScrollView>
  <LinearGradient colors={[p.blue,p.lav,p.pink]} style={{borderRadius:23,padding:17,flexDirection:'row',alignItems:'center',gap:12}}>
   <View style={{flex:1,gap:7}}><Text style={{fontSize:19,fontWeight:'900',color:'#FFFFFF'}}>Start with context.</Text><Text style={{fontSize:10,lineHeight:15,color:'#FFFFFF'}}>A note is enough to begin. You decide what happens next.</Text><TouchableOpacity onPress={()=>setModal(true)} style={{alignSelf:'flex-start',paddingHorizontal:13,paddingVertical:10,borderRadius:12,backgroundColor:'#FFFFFF',flexDirection:'row',gap:6,alignItems:'center'}}><Icon name="add" color={p.blue}/><Text style={{fontSize:10,fontWeight:'900',color:p.blue}}>Add example</Text></TouchableOpacity></View>
   <View style={{width:78,height:78,borderRadius:28,backgroundColor:'rgba(255,255,255,.2)',alignItems:'center',justifyContent:'center',transform:[{rotate:'8deg'}]}}><Icon name="chatbubbles" color="#FFFFFF" size={38}/></View>
  </LinearGradient>
  {own.filter(e=>filter==='All'||e.kind===filter).length===0?<View style={{padding:23,borderRadius:23,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,alignItems:'center',gap:10}}>
   <View style={{width:82,height:82,borderRadius:30,backgroundColor:p.soft,alignItems:'center',justifyContent:'center'}}><Icon name="chatbubble-ellipses-outline" color={p.blue} size={37}/><View style={{position:'absolute',right:0,top:0,width:19,height:19,borderRadius:12,backgroundColor:p.yellow}}/></View>
   <Text style={{fontSize:20,fontWeight:'900',color:p.ink}}>A fresh page.</Text><Text style={{fontSize:11,lineHeight:17,textAlign:'center',color:p.muted}}>Your examples will appear here. Add only non-sensitive content for this preview.</Text>
  </View>:own.filter(e=>filter==='All'||e.kind===filter).map(e=><View key={e.id} style={{padding:16,borderRadius:20,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:9}}><View style={{flexDirection:'row',justifyContent:'space-between'}}><Label color={p.blue}>{e.kind.toUpperCase()} · {e.source||'YOUR ENTRY'}</Label><Icon name="ellipsis-horizontal" color={p.muted}/></View><Text style={{fontSize:13,lineHeight:20,color:p.ink}}>{e.text}</Text><Text style={{fontSize:9,fontWeight:'900',color:p.muted}}>TEMPORARY PREVIEW ENTRY</Text></View>)}
 </View>;
 const Vault=()=> <View style={{gap:18}}>
  <View style={{gap:7}}><Label color={p.blue}>YOUR COLLECTION</Label><Text style={{fontSize:36,fontWeight:'900',letterSpacing:-1.6,color:p.ink}}>Keep what matters.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>Collect the context you choose. Preview entries disappear when this session ends.</Text></View>
  <LinearGradient colors={[p.teal,p.mint,p.yellow]} style={{borderRadius:25,padding:19,minHeight:150,justifyContent:'space-between'}}>
   <View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:10,fontWeight:'900',letterSpacing:1,color:'#174B4A'}}>YOUR LITTLE LIBRARY</Text><Icon name="albums" color="#174B4A" size={23}/></View>
   <View><Text style={{fontSize:34,fontWeight:'900',color:'#174B4A'}}>{String(own.length).padStart(2,'0')}</Text><Text style={{fontSize:11,fontWeight:'800',color:'#285D55'}}>saved moments in this session</Text></View>
  </LinearGradient>
  <View style={{flexDirection:'row',gap:9}}>{[{ic:'document-text',t:'Notes',c:p.pink},{ic:'images',t:'Media',c:p.lav},{ic:'bookmark',t:'Saved',c:p.orange}].map(x=><View key={x.t} style={{flex:1,padding:14,borderRadius:18,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:11}}><View style={{width:35,height:35,borderRadius:12,backgroundColor:x.c,alignItems:'center',justifyContent:'center'}}><Icon name={x.ic} color="#FFFFFF" size={18}/></View><Text style={{fontSize:11,fontWeight:'900',color:p.ink}}>{x.t}</Text></View>)}</View>
  {own.length?own.map(e=><View key={e.id} style={{padding:16,borderRadius:18,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:7}}><Label color={p.blue}>{e.kind.toUpperCase()}</Label><Text style={{fontSize:13,lineHeight:19,color:p.ink}}>{e.text}</Text></View>):<View style={{padding:24,alignItems:'center',gap:10,backgroundColor:p.paper,borderRadius:22,borderWidth:1,borderColor:p.line}}><Icon name="file-tray-full-outline" color={p.lav} size={38}/><Text style={{fontSize:19,fontWeight:'900',color:p.ink}}>Space for your notes.</Text><Text style={{fontSize:11,color:p.muted,textAlign:'center'}}>Your selected examples will show here.</Text></View>}
  <AddButton label="Add a note"/>
 </View>;
 const Learn=()=> <View style={{gap:18}}>
  <View style={{gap:7}}><Label color={p.blue}>THE FIELD GUIDE</Label><Text style={{fontSize:35,lineHeight:40,fontWeight:'900',letterSpacing:-1.5,color:p.ink}}>A little knowledge.{"\n"}A lot more choice.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>Friendly reminders for navigating online moments.</Text></View>
  <LinearGradient colors={[p.orange,p.pink,p.lav]} style={{borderRadius:25,padding:18,minHeight:145,flexDirection:'row',alignItems:'center',overflow:'hidden'}}>
   <View style={{flex:1,gap:6}}><Text style={{fontSize:22,fontWeight:'900',color:'#FFFFFF'}}>Pause. Breathe. Choose.</Text><Text style={{fontSize:11,lineHeight:16,color:'#FFFFFF'}}>You do not have to respond right away.</Text></View><View style={{width:95,height:95,borderRadius:32,backgroundColor:'rgba(255,255,255,.22)',alignItems:'center',justifyContent:'center',transform:[{rotate:'10deg'}]}}><Icon name="heart" color="#FFFFFF" size={43}/></View>
  </LinearGradient>
  {[{n:'01',ic:'chatbubble-ellipses',t:'When a message feels off',d:'Pause, save context if you need it, and decide whether to respond.',c:p.yellow},{n:'02',ic:'hand-left',t:'Use block and report tools',d:'Find the official safety controls offered by the platform.',c:p.mint},{n:'03',ic:'people',t:'Talk to someone you trust',d:'A trusted adult can help if a situation feels serious or overwhelming.',c:p.pink}].map(x=><TouchableOpacity key={x.n} onPress={()=>setExpanded(expanded===x.t?'':x.t)} style={{padding:15,borderRadius:19,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,flexDirection:'row',alignItems:'center',gap:12}}>
   <View style={{width:46,height:46,borderRadius:16,backgroundColor:x.c,alignItems:'center',justifyContent:'center'}}><Icon name={x.ic} color="#27304B" size={21}/></View>
   <View style={{flex:1,gap:4}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>{x.t}</Text><Text style={{fontSize:10,lineHeight:15,color:p.muted}}>{x.d}</Text>{expanded===x.t&&<Text style={{fontSize:10,lineHeight:16,color:p.blue,marginTop:4}}>Use platform-provided controls, keep relevant context, and ask a trusted adult for help when needed.</Text>}</View>
   <Icon name={expanded===x.t?'chevron-up':'chevron-down'} color={p.blue}/>
  </TouchableOpacity>)}
 </View>;
 const Profile=()=> <View style={{gap:18}}>
  <View style={{gap:7}}><Label color={p.blue}>YOUR PREFERENCES</Label><Text style={{fontSize:36,fontWeight:'900',letterSpacing:-1.6,color:p.ink}}>Make it yours.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>Your space should feel comfortable to use.</Text></View>
  <LinearGradient colors={[p.blue,p.lav,p.pink]} style={{borderRadius:24,padding:19,flexDirection:'row',alignItems:'center',gap:13}}><View style={{width:55,height:55,borderRadius:19,backgroundColor:'rgba(255,255,255,.2)',alignItems:'center',justifyContent:'center'}}><Icon name="color-palette" color="#FFFFFF" size={27}/></View><View style={{flex:1}}><Text style={{fontSize:17,fontWeight:'900',color:'#FFFFFF'}}>Your look, your choice.</Text><Text style={{fontSize:10,color:'#F5F2FF',marginTop:4}}>Switch between light and dark themes.</Text></View></LinearGradient>
  <TouchableOpacity onPress={()=>setMode(mode==='light'?'dark':'light')} style={{padding:17,borderRadius:20,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,flexDirection:'row',alignItems:'center',gap:13}}><View style={{width:43,height:43,borderRadius:15,backgroundColor:p.yellow,alignItems:'center',justifyContent:'center'}}><Icon name={mode==='light'?'moon':'sunny'} color="#3C3650" size={20}/></View><View style={{flex:1}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>{mode==='light'?'Light appearance':'Dark appearance'}</Text><Text style={{fontSize:10,color:p.muted,marginTop:3}}>Tap to switch theme</Text></View><Icon name="swap-horizontal" color={p.blue} size={21}/></TouchableOpacity>
  <View style={{padding:18,borderRadius:21,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:8}}><Label color={p.blue}>PRIVACY FIRST</Label><Text style={{fontSize:15,fontWeight:'900',color:p.ink}}>You stay in control.</Text><Text style={{fontSize:11,lineHeight:18,color:p.muted}}>This is a visual preview only. It does not monitor messages, connect social accounts, or send content to an AI service. Entries are temporary, not secure storage.</Text></View>
  <TouchableOpacity onPress={()=>switchSpace(personal?'creator':'personal')} style={{padding:17,borderRadius:20,backgroundColor:p.mint,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><View><Text style={{fontSize:13,fontWeight:'900',color:'#173C3B'}}>Switch workspace</Text><Text style={{fontSize:10,color:'#315D55',marginTop:3}}>Go to {personal?'Creator Studio':'Personal Space'}</Text></View><Icon name="arrow-forward-circle" color="#173C3B" size={26}/></TouchableOpacity>
 </View>;
 const nav:{name:Tab;icon:any;active:any}[]=[{name:'Home',icon:'home-outline',active:'home'},{name:'Inbox',icon:'chatbubble-ellipses-outline',active:'chatbubble-ellipses'},{name:'Vault',icon:'bookmark-outline',active:'bookmark'},{name:'Learn',icon:'compass-outline',active:'compass'},{name:'Profile',icon:'person-outline',active:'person'}];
 const screens:Record<Tab,()=>React.ReactNode>={Home,Inbox,Vault,Learn,Profile};
 return <View style={{flex:1,backgroundColor:p.bg}}>
  <StatusBar barStyle={mode==='dark'?'light-content':'dark-content'}/>
  <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:compact?17:23,paddingTop:16,paddingBottom:34,maxWidth:560,width:'100%',alignSelf:'center'}}>
   <Header/>{tab==='Home'&&<Workspace/>}{screens[tab]()}
   <View style={{marginTop:27,paddingTop:14,borderTopWidth:1,borderTopColor:p.line,flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:9,fontWeight:'900',letterSpacing:1,color:p.muted}}>SAFESPACE / DESIGN PREVIEW</Text><Text style={{fontSize:9,color:p.muted}}>PROTECT · UNDERSTAND · EMPOWER</Text></View>
  </ScrollView>
  <View style={{borderTopWidth:1,borderTopColor:p.line,backgroundColor:p.paper,paddingTop:7,paddingBottom:9,paddingHorizontal:3,flexDirection:'row',justifyContent:'space-around'}}>
   {nav.map(n=><TouchableOpacity key={n.name} onPress={()=>changeTab(n.name)} style={{minWidth:52,alignItems:'center',gap:3,paddingHorizontal:5,paddingVertical:4}}><View style={{width:39,height:29,borderRadius:12,alignItems:'center',justifyContent:'center',backgroundColor:tab===n.name?p.soft:'transparent'}}><Icon name={tab===n.name?n.active:n.icon} color={tab===n.name?p.blue:p.muted} size={19}/></View><Text style={{fontSize:9,fontWeight:tab===n.name?'900':'700',color:tab===n.name?p.ink:p.muted}}>{n.name}</Text></TouchableOpacity>)}
  </View>
  <Modal visible={modal} animationType="slide" transparent onRequestClose={()=>setModal(false)}>
   <View style={{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(10,13,28,.55)'}}>
    <View style={{backgroundColor:p.paper,borderTopLeftRadius:28,borderTopRightRadius:28,padding:21,gap:13}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View><Label color={p.blue}>{personal?'PERSONAL SPACE':'CREATOR STUDIO'}</Label><Text style={{fontSize:23,fontWeight:'900',color:p.ink,marginTop:5}}>{personal?'Add a moment':'Add feedback'}</Text></View><TouchableOpacity onPress={()=>setModal(false)}><Icon name="close-circle" color={p.muted} size={26}/></TouchableOpacity></View>
     <Text style={{fontSize:11,lineHeight:17,color:p.muted}}>Use a non-sensitive example only. This preview does not send content to any service.</Text>
     <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8}}>{['Message','Comment','Other'].map(k=><Pill key={k} text={k} active={kind===k} onPress={()=>setKind(k)} p={p}/>)}</ScrollView>
     <TextInput value={draft} onChangeText={setDraft} placeholder="Write a short example…" placeholderTextColor={p.muted} multiline style={{minHeight:105,maxHeight:150,textAlignVertical:'top',padding:14,borderRadius:17,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:13}}/>
     <TextInput value={source} onChangeText={setSource} placeholder="Optional label" placeholderTextColor={p.muted} style={{padding:13,borderRadius:14,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:12}}/>
     <TouchableOpacity disabled={!draft.trim()} onPress={addEntry} style={{padding:15,borderRadius:15,alignItems:'center',backgroundColor:draft.trim()?p.blue:p.line}}><Text style={{fontSize:13,fontWeight:'900',color:'#FFFFFF'}}>Add to this preview</Text></TouchableOpacity>
     <Text style={{fontSize:9,color:p.muted,textAlign:'center'}}>Temporary session only · not secure storage · not a real case record</Text>
    </View>
   </View>
  </Modal>
 </View>;
}
function PTheme(mode:'light'|'dark'):P{return palette[mode]}
