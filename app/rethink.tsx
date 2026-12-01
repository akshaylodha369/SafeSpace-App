import React, {useState} from 'react';
import {Modal, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View, useWindowDimensions} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

type Space = 'personal' | 'creator';
type Tab = 'Home' | 'Inbox' | 'Vault' | 'Learn' | 'Profile';
type Entry = {id:number;text:string;source:string;space:Space};

const themes = {
  light: {
    bg:'#F7F5EF', paper:'#FFFFFF', card:'#F0F2F8', line:'#E5E7ED',
    ink:'#171B2A', muted:'#747B8C', blue:'#315CF5', blueDeep:'#2448D8',
    blueSoft:'#E7ECFF', orange:'#FF9A69', mint:'#CBE9D8', yellow:'#F6D77A',
    hero:'#E8EDFF', heroInk:'#182653', green:'#286B58', shadow:'#DCE2F5'
  },
  dark: {
    bg:'#151925', paper:'#202637', card:'#293247', line:'#354057',
    ink:'#F5F6FC', muted:'#A7B0C4', blue:'#8EA5FF', blueDeep:'#6E89F8',
    blueSoft:'#303B5B', orange:'#FFAD83', mint:'#9ED5B9', yellow:'#E8C96F',
    hero:'#2C385A', heroInk:'#F5F6FC', green:'#9ED5B9', shadow:'#101522'
  }
};
type Palette = typeof themes.light;
const Icon = ({name,color,size=20}: {name:any;color:string;size?:number}) => <Ionicons name={name} color={color} size={size}/>;
const Kicker = ({children,color}: {children:React.ReactNode;color:string}) => <Text style={{fontSize:10,fontWeight:'900',letterSpacing:1.35,color}}>{children}</Text>;

function Mascot({p,small=false}: {p:Palette;small?:boolean}) {
  const scale = small ? 0.72 : 1;
  return <View style={{width:150*scale,height:158*scale,alignItems:'center',justifyContent:'flex-end'}}>
    <View style={{position:'absolute',top:2*scale,right:1*scale,width:38*scale,height:38*scale,borderRadius:22*scale,backgroundColor:p.orange,opacity:.95}}/>
    <View style={{position:'absolute',top:21*scale,left:5*scale,width:23*scale,height:23*scale,borderRadius:14*scale,backgroundColor:p.yellow}}/>
    <View style={{position:'absolute',top:13*scale,right:15*scale,width:104*scale,height:104*scale,borderRadius:34*scale,backgroundColor:p.blue,transform:[{rotate:'8deg'}],borderWidth:4*scale,borderColor:p.paper}}/>
    <View style={{position:'absolute',top:45*scale,right:31*scale,width:72*scale,height:52*scale,borderRadius:22*scale,backgroundColor:'#F9FBFF',alignItems:'center',justifyContent:'center',flexDirection:'row',gap:15*scale}}>
      <View style={{width:8*scale,height:12*scale,borderRadius:6*scale,backgroundColor:'#24345F'}}/>
      <View style={{width:8*scale,height:12*scale,borderRadius:6*scale,backgroundColor:'#24345F'}}/>
    </View>
    <View style={{position:'absolute',top:99*scale,right:49*scale,width:35*scale,height:7*scale,borderRadius:5*scale,backgroundColor:p.orange}}/>
    <View style={{position:'absolute',top:29*scale,right:8*scale,width:10*scale,height:27*scale,borderRadius:7*scale,backgroundColor:p.blueDeep,transform:[{rotate:'-20deg'}]}}/>
    <View style={{position:'absolute',bottom:0,right:25*scale,width:90*scale,height:45*scale,borderTopLeftRadius:28*scale,borderTopRightRadius:28*scale,backgroundColor:p.mint,borderWidth:4*scale,borderColor:p.paper}}/>
    <View style={{position:'absolute',bottom:8*scale,right:56*scale,width:29*scale,height:15*scale,borderRadius:10*scale,backgroundColor:p.green}}/>
  </View>;
}

export default function RethinkLab() {
  const {width} = useWindowDimensions();
  const compact = width < 390;
  const [mode,setMode] = useState<'light'|'dark'>('light');
  const [space,setSpace] = useState<Space>('personal');
  const [tab,setTab] = useState<Tab>('Home');
  const [modal,setModal] = useState(false);
  const [draft,setDraft] = useState('');
  const [source,setSource] = useState('');
  const [entries,setEntries] = useState<Entry[]>([]);
  const [expanded,setExpanded] = useState('');
  const p:Palette = themes[mode];
  const personal = space === 'personal';
  const ownEntries = entries.filter(e=>e.space===space);

  const changeTab = (next:Tab) => {setTab(next);setExpanded('');};
  const changeSpace = (next:Space) => {setSpace(next);setTab('Home');setExpanded('');};
  const addEntry = () => {
    if(!draft.trim()) return;
    setEntries(old=>[{id:Date.now(),text:draft.trim(),source:source.trim(),space},...old]);
    setDraft('');setSource('');setModal(false);setTab('Inbox');
  };

  const Header = () => <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:22}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
      <View style={{width:43,height:43,borderRadius:16,backgroundColor:p.blue,alignItems:'center',justifyContent:'center',transform:[{rotate:'-7deg'}]}}>
        <Icon name="shield-checkmark" color="#FFFFFF" size={23}/>
      </View>
      <View>
        <Text style={{fontSize:22,fontWeight:'900',letterSpacing:-1.2,color:p.ink}}>safe<Text style={{color:p.blue}}>space</Text></Text>
        <Text style={{fontSize:9,fontWeight:'800',letterSpacing:1.15,color:p.muted}}>PROTECT · UNDERSTAND · EMPOWER</Text>
      </View>
    </View>
    <TouchableOpacity onPress={()=>setMode(mode==='light'?'dark':'light')} style={{width:43,height:43,borderRadius:15,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,alignItems:'center',justifyContent:'center'}}>
      <Icon name={mode==='light'?'moon-outline':'sunny-outline'} color={p.ink} size={19}/>
    </TouchableOpacity>
  </View>;

  const WorkspaceSwitch = () => <View style={{padding:4,borderRadius:17,backgroundColor:p.card,flexDirection:'row',marginBottom:22}}>
    {(['personal','creator'] as Space[]).map(s=><TouchableOpacity key={s} onPress={()=>changeSpace(s)} style={{flex:1,paddingVertical:11,borderRadius:13,alignItems:'center',backgroundColor:space===s?p.paper:'transparent',borderWidth:space===s?1:0,borderColor:p.line}}>
      <Text style={{fontSize:12,fontWeight:'900',color:space===s?p.ink:p.muted}}>{s==='personal'?'Personal':'Creator Studio'}</Text>
    </TouchableOpacity>)}
  </View>;

  const PrimaryButton = ({label,onPress,icon='arrow-up-right'}: {label:string;onPress:()=>void;icon?:any}) => <TouchableOpacity onPress={onPress} style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,backgroundColor:p.blue,paddingHorizontal:16,paddingVertical:13,borderRadius:15}}>
    <Text style={{fontSize:12,fontWeight:'900',color:'#FFFFFF'}}>{label}</Text><Icon name={icon} color="#FFFFFF" size={16}/>
  </TouchableOpacity>;

  const Home = () => <View style={{gap:22}}>
    <View style={{gap:7}}>
      <Kicker color={p.blue}>{personal?'YOUR PERSONAL SPACE':'YOUR CREATOR WORKSPACE'}</Kicker>
      <Text style={{fontSize:compact?32:38,lineHeight:compact?37:43,fontWeight:'900',letterSpacing:-1.8,color:p.ink}}>{personal?'A little more calm.':'A clearer view of'}{"\n"}<Text style={{color:p.blue,fontStyle:'italic'}}>{personal?'A lot more control.':'your community.'}</Text></Text>
      <Text style={{fontSize:13,lineHeight:20,color:p.muted,maxWidth:330}}>{personal?'Online moments can feel complicated. Take a pause, understand the context, and choose your next step.':'Bring together the feedback you choose to review, then decide what deserves your attention.'}</Text>
    </View>

    <View style={{backgroundColor:p.hero,borderRadius:27,padding:19,minHeight:230,overflow:'hidden',flexDirection:'row',alignItems:'center',borderWidth:1,borderColor:p.line}}>
      <View style={{flex:1,gap:12,zIndex:2}}>
        <View style={{alignSelf:'flex-start',backgroundColor:mode==='light'?'#D6DEFF':'#3A496E',paddingHorizontal:10,paddingVertical:6,borderRadius:20}}>
          <Text style={{fontSize:9,fontWeight:'900',letterSpacing:1,color:p.blue}}>{personal?'A SPACE THAT LISTENS':'COMMUNITY, WITH CONTEXT'}</Text>
        </View>
        <Text style={{fontSize:compact?23:26,lineHeight:compact?27:31,fontWeight:'900',letterSpacing:-1,color:p.heroInk}}>{personal?'Your online life.':'Your audience.'}{"\n"}<Text style={{fontStyle:'italic',fontWeight:'600'}}>{personal?'Your call.':'Your perspective.'}</Text></Text>
        <Text style={{fontSize:11,lineHeight:16,color:mode==='light'?'#59688F':'#C1CBE5',maxWidth:190}}>{personal?'Nothing happens without your choice.':'Only feedback you choose to bring in.'}</Text>
        <TouchableOpacity onPress={()=>setModal(true)} style={{alignSelf:'flex-start',backgroundColor:p.blue,paddingHorizontal:13,paddingVertical:11,borderRadius:13,flexDirection:'row',alignItems:'center',gap:7}}>
          <Icon name="add" color="#FFFFFF" size={17}/><Text style={{fontSize:11,fontWeight:'900',color:'#FFFFFF'}}>{personal?'Add an interaction':'Add feedback'}</Text>
        </TouchableOpacity>
      </View>
      <View style={{position:'absolute',right:-10,bottom:-4,opacity:1}}><Mascot p={p} small={compact}/></View>
      <View style={{position:'absolute',right:12,top:12,width:12,height:12,borderRadius:8,backgroundColor:p.orange}}/>
      <View style={{position:'absolute',right:112,top:18,width:8,height:8,borderRadius:5,backgroundColor:p.yellow}}/>
    </View>

    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
      <View><Kicker color={p.blue}>{personal?'YOUR TOOLKIT':'STUDIO TOOLS'}</Kicker><Text style={{fontSize:22,fontWeight:'900',letterSpacing:-.8,color:p.ink,marginTop:4}}>{personal?'What would help today?':'Start with a signal.'}</Text></View>
      <Text style={{fontSize:10,fontWeight:'800',color:p.muted}}>0{ownEntries.length} ADDED</Text>
    </View>

    <View style={{flexDirection:'row',gap:11}}>
      <TouchableOpacity onPress={()=>changeTab('Inbox')} style={{flex:1,minHeight:148,borderRadius:22,backgroundColor:p.blue,padding:15,justifyContent:'space-between',overflow:'hidden'}}>
        <View style={{width:38,height:38,borderRadius:13,backgroundColor:'rgba(255,255,255,.18)',alignItems:'center',justifyContent:'center'}}><Icon name={personal?'chatbubble-ellipses':'people'} color="#FFFFFF" size={20}/></View>
        <View><Text style={{fontSize:17,fontWeight:'900',color:'#FFFFFF'}}>{personal?'Review a moment':'Review feedback'}</Text><Text style={{fontSize:10,lineHeight:15,color:'#E5EAFF',marginTop:4}}>{personal?'Add context at your pace':'Bring in comments you can use'}</Text></View>
        <View style={{position:'absolute',right:12,top:12}}><Icon name="arrow-up-right" color="#FFFFFF" size={18}/></View>
        <View style={{position:'absolute',right:-27,bottom:-34,width:105,height:105,borderRadius:60,borderWidth:1,borderColor:'rgba(255,255,255,.22)'}}/>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>changeTab('Vault')} style={{flex:1,minHeight:148,borderRadius:22,backgroundColor:p.card,padding:15,justifyContent:'space-between',overflow:'hidden',borderWidth:1,borderColor:p.line}}>
        <View style={{width:38,height:38,borderRadius:13,backgroundColor:p.paper,alignItems:'center',justifyContent:'center'}}><Icon name="bookmark" color={p.blue} size={20}/></View>
        <View><Text style={{fontSize:17,fontWeight:'900',color:p.ink}}>Keep context</Text><Text style={{fontSize:10,lineHeight:15,color:p.muted,marginTop:4}}>Notes you choose to keep</Text></View>
        <View style={{position:'absolute',right:12,top:12}}><Icon name="arrow-up-right" color={p.muted} size={18}/></View>
        <View style={{position:'absolute',right:-18,bottom:-34,width:100,height:100,borderRadius:60,backgroundColor:p.blueSoft}}/>
      </TouchableOpacity>
    </View>

    <TouchableOpacity onPress={()=>changeTab('Learn')} style={{backgroundColor:p.paper,borderRadius:20,padding:15,borderWidth:1,borderColor:p.line,flexDirection:'row',alignItems:'center',gap:13}}>
      <View style={{width:47,height:47,borderRadius:16,backgroundColor:p.blueSoft,alignItems:'center',justifyContent:'center'}}><Icon name="sparkles" color={p.blue} size={22}/></View>
      <View style={{flex:1,gap:4}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>A guide for the moment</Text><Text style={{fontSize:10,lineHeight:15,color:p.muted}}>Simple steps for safer online choices</Text></View>
      <Icon name="chevron-forward" color={p.blue} size={19}/>
    </TouchableOpacity>

    <View style={{backgroundColor:p.paper,borderRadius:21,padding:17,borderWidth:1,borderColor:p.line,gap:12}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Kicker color={p.blue}>{personal?'YOUR PRIVATE SPACE':'YOUR STUDIO'}</Kicker><Icon name="lock-closed" color={p.green} size={16}/></View>
      <View style={{flexDirection:'row',alignItems:'center',gap:13}}>
        <Text style={{fontSize:36,fontWeight:'900',letterSpacing:-2,color:p.ink}}>{String(ownEntries.length).padStart(2,'0')}</Text>
        <View style={{flex:1}}><Text style={{fontSize:12,fontWeight:'900',color:p.ink}}>Items you added</Text><Text style={{fontSize:10,color:p.muted,marginTop:3}}>Temporary preview session only</Text></View>
        <TouchableOpacity onPress={()=>changeTab('Inbox')}><Icon name="arrow-up-right" color={p.blue} size={20}/></TouchableOpacity>
      </View>
    </View>
  </View>;

  const Inbox = () => <View style={{gap:17}}>
    <View style={{gap:7}}><Kicker color={p.blue}>{personal?'PERSONAL / REVIEW DESK':'CREATOR / FEEDBACK DESK'}</Kicker><Text style={{fontSize:34,lineHeight:39,fontWeight:'900',letterSpacing:-1.5,color:p.ink}}>{personal?'Let’s look at it.':'Hear the feedback.'}</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>{personal?'Add a non-sensitive example to organise your thoughts.':'Bring in feedback you are authorised to review.'}</Text></View>
    <PrimaryButton label={personal?'Add an interaction':'Add audience feedback'} onPress={()=>setModal(true)} icon="add"/>
    {ownEntries.length===0 ? <View style={{padding:22,borderRadius:23,backgroundColor:p.card,minHeight:185,justifyContent:'center',gap:10,alignItems:'flex-start'}}><View style={{width:52,height:52,borderRadius:18,backgroundColor:p.blueSoft,alignItems:'center',justifyContent:'center'}}><Icon name="chatbubble-ellipses" color={p.blue} size={24}/></View><Text style={{fontSize:21,fontWeight:'900',color:p.ink}}>A clear page.</Text><Text style={{fontSize:12,lineHeight:18,color:p.muted}}>Nothing here yet. Add something when you are ready. SafeSpace does not automatically scan messages.</Text></View> :
      ownEntries.map(e=><View key={e.id} style={{padding:17,borderRadius:20,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:9}}><Kicker color={p.blue}>{e.source||'YOUR ENTRY'}</Kicker><Text style={{fontSize:13,lineHeight:20,color:p.ink}}>{e.text}</Text><Text style={{fontSize:9,fontWeight:'800',letterSpacing:.7,color:p.muted}}>TEMPORARY PREVIEW ENTRY</Text></View>)}
  </View>;

  const Vault = () => <View style={{gap:17}}>
    <View style={{gap:7}}><Kicker color={p.blue}>YOUR COLLECTION</Kicker><Text style={{fontSize:35,fontWeight:'900',letterSpacing:-1.6,color:p.ink}}>Keep what matters.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>A place for selected notes and context. This preview keeps entries only while the session is open.</Text></View>
    <View style={{flexDirection:'row',gap:9}}>{[{ic:'document-text-outline',t:'Notes'},{ic:'image-outline',t:'Media'},{ic:'bookmark-outline',t:'Saved'}].map(x=><View key={x.t} style={{flex:1,padding:14,borderRadius:17,backgroundColor:p.card,gap:10}}><Icon name={x.ic} color={p.blue} size={20}/><Text style={{fontSize:11,fontWeight:'900',color:p.ink}}>{x.t}</Text></View>)}</View>
    {ownEntries.length===0?<View style={{padding:22,borderRadius:22,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:10}}><View style={{width:57,height:57,borderRadius:19,backgroundColor:p.blueSoft,alignItems:'center',justifyContent:'center'}}><Icon name="archive-outline" color={p.blue} size={25}/></View><Text style={{fontSize:20,fontWeight:'900',color:p.ink}}>Room to begin.</Text><Text style={{fontSize:12,lineHeight:18,color:p.muted}}>Your selected notes will appear here in this preview session.</Text></View>:ownEntries.map(e=><View key={e.id} style={{padding:16,borderRadius:18,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:7}}><Kicker color={p.blue}>{e.source||'SAVED NOTE'}</Kicker><Text style={{fontSize:13,lineHeight:19,color:p.ink}}>{e.text}</Text></View>)}
    <PrimaryButton label="Add a note" onPress={()=>setModal(true)} icon="add"/>
  </View>;

  const Learn = () => <View style={{gap:17}}>
    <View style={{gap:7}}><Kicker color={p.blue}>THE FIELD GUIDE</Kicker><Text style={{fontSize:35,lineHeight:41,fontWeight:'900',letterSpacing:-1.6,color:p.ink}}>Know your options.{"\n"}Choose your pace.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>Practical, calm guidance for navigating online situations.</Text></View>
    {[{n:'01',ic:'chatbubble-ellipses-outline',t:'When a message feels off',d:'Pause, keep context, and decide whether to respond.'},{n:'02',ic:'hand-left-outline',t:'Use block and report tools',d:'Find the official controls offered by the platform.'},{n:'03',ic:'people-outline',t:'Bring in someone you trust',d:'You do not have to figure out a difficult situation alone.'}].map(x=><TouchableOpacity key={x.n} onPress={()=>setExpanded(expanded===x.t?'':x.t)} style={{paddingVertical:16,borderTopWidth:1,borderTopColor:p.line,flexDirection:'row',alignItems:'center',gap:13}}><Text style={{fontSize:11,fontWeight:'900',color:p.blue}}>{x.n}</Text><View style={{flex:1,gap:5}}><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>{x.t}</Text><Text style={{fontSize:11,lineHeight:16,color:p.muted}}>{x.d}</Text>{expanded===x.t&&<Text style={{fontSize:11,lineHeight:18,color:p.green,marginTop:5}}>Save relevant context, use the platform’s official safety tools, and consider talking to a trusted adult if the situation feels serious or overwhelming.</Text>}</View><Icon name={expanded===x.t?'chevron-up':'chevron-down'} color={p.blue} size={19}/></TouchableOpacity>)}
    <View style={{padding:17,borderRadius:19,backgroundColor:p.blueSoft,gap:7}}><Kicker color={p.blue}>A REMINDER</Kicker><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>You deserve to feel safe online.</Text><Text style={{fontSize:11,lineHeight:17,color:p.muted}}>For serious concerns, reach out to a trusted adult and use the platform’s official support channels.</Text></View>
  </View>;

  const Profile = () => <View style={{gap:17}}>
    <View style={{gap:7}}><Kicker color={p.blue}>PREFERENCES & CONTROL</Kicker><Text style={{fontSize:35,fontWeight:'900',letterSpacing:-1.6,color:p.ink}}>Make it yours.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted}}>A few choices. Your own pace.</Text></View>
    <View style={{padding:18,borderRadius:21,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:15}}>
      <Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>Appearance</Text>
      <TouchableOpacity onPress={()=>setMode(mode==='light'?'dark':'light')} style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
        <View style={{flexDirection:'row',alignItems:'center',gap:11}}><View style={{width:40,height:40,borderRadius:14,backgroundColor:p.blueSoft,alignItems:'center',justifyContent:'center'}}><Icon name={mode==='light'?'moon-outline':'sunny-outline'} color={p.blue} size={19}/></View><View><Text style={{fontSize:12,fontWeight:'900',color:p.ink}}>{mode==='light'?'Light mode':'Dark mode'}</Text><Text style={{fontSize:10,color:p.muted,marginTop:3}}>Tap to switch appearance</Text></View></View><Icon name="swap-horizontal" color={p.blue} size={20}/>
      </TouchableOpacity>
    </View>
    <View style={{padding:18,borderRadius:21,backgroundColor:p.card,gap:8}}><Kicker color={p.blue}>PRIVACY FIRST</Kicker><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>You stay in control.</Text><Text style={{fontSize:11,lineHeight:18,color:p.muted}}>This is a design preview. It does not monitor messages, connect social accounts, or send content to an AI service. Entries are temporary and are not secure storage.</Text></View>
    <View style={{padding:18,borderRadius:21,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:10}}><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>Switch workspace</Text><Text style={{fontSize:11,color:p.muted}}>Move between your personal space and creator tools.</Text><TouchableOpacity onPress={()=>changeSpace(personal?'creator':'personal')}><Text style={{fontSize:12,fontWeight:'900',color:p.blue,marginTop:3}}>Switch to {personal?'Creator Studio':'Personal Space'} ↗</Text></TouchableOpacity></View>
  </View>;

  const screens: Record<Tab,()=>React.ReactNode> = {Home,Inbox,Vault,Learn,Profile};
  const nav: {name:Tab;icon:any;active:any}[] = [
    {name:'Home',icon:'home-outline',active:'home'},
    {name:'Inbox',icon:'chatbubble-ellipses-outline',active:'chatbubble-ellipses'},
    {name:'Vault',icon:'bookmark-outline',active:'bookmark'},
    {name:'Learn',icon:'compass-outline',active:'compass'},
    {name:'Profile',icon:'person-outline',active:'person'}
  ];

  return <View style={{flex:1,backgroundColor:p.bg}}>
    <StatusBar barStyle={mode==='dark'?'light-content':'dark-content'}/>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:compact?17:23,paddingTop:16,paddingBottom:32,maxWidth:560,width:'100%',alignSelf:'center'}}>
      <Header/>
      {tab==='Home'&&<WorkspaceSwitch/>}
      {screens[tab]()}
      <View style={{marginTop:29,paddingTop:14,borderTopWidth:1,borderTopColor:p.line,flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:9,fontWeight:'900',letterSpacing:1,color:p.muted}}>SAFESPACE / DESIGN PREVIEW</Text><Text style={{fontSize:9,color:p.muted}}>MADE FOR MORE CONTROL</Text></View>
    </ScrollView>
    <View style={{borderTopWidth:1,borderTopColor:p.line,backgroundColor:p.paper,paddingTop:7,paddingBottom:9,paddingHorizontal:3,flexDirection:'row',justifyContent:'space-around'}}>
      {nav.map(n=><TouchableOpacity key={n.name} onPress={()=>changeTab(n.name)} style={{minWidth:52,alignItems:'center',gap:3,paddingHorizontal:5,paddingVertical:4}}>
        <View style={{width:39,height:29,borderRadius:12,alignItems:'center',justifyContent:'center',backgroundColor:tab===n.name?p.blueSoft:'transparent'}}><Icon name={tab===n.name?n.active:n.icon} color={tab===n.name?p.blue:p.muted} size={19}/></View>
        <Text style={{fontSize:9,fontWeight:tab===n.name?'900':'700',color:tab===n.name?p.ink:p.muted}}>{n.name}</Text>
      </TouchableOpacity>)}
    </View>
    <Modal visible={modal} animationType="slide" transparent onRequestClose={()=>setModal(false)}>
      <View style={{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(10,15,28,.52)'}}>
        <View style={{backgroundColor:p.paper,borderTopLeftRadius:27,borderTopRightRadius:27,padding:21,gap:13}}>
          <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View><Kicker color={p.blue}>{personal?'PERSONAL SPACE':'CREATOR STUDIO'}</Kicker><Text style={{fontSize:22,fontWeight:'900',color:p.ink,marginTop:5}}>{personal?'Add an interaction':'Add audience feedback'}</Text></View><TouchableOpacity onPress={()=>setModal(false)}><Icon name="close-circle" color={p.muted} size={26}/></TouchableOpacity></View>
          <Text style={{fontSize:11,lineHeight:17,color:p.muted}}>Use a non-sensitive example only. This preview does not send content to a service.</Text>
          <TextInput value={draft} onChangeText={setDraft} placeholder="Write a short example…" placeholderTextColor={p.muted} multiline style={{minHeight:105,maxHeight:150,textAlignVertical:'top',padding:14,borderRadius:16,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:13}}/>
          <TextInput value={source} onChangeText={setSource} placeholder="Optional label" placeholderTextColor={p.muted} style={{padding:13,borderRadius:14,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:12}}/>
          <TouchableOpacity disabled={!draft.trim()} onPress={addEntry} style={{padding:15,borderRadius:15,alignItems:'center',backgroundColor:draft.trim()?p.blue:p.card,opacity:draft.trim()?1:.55}}><Text style={{fontSize:13,fontWeight:'900',color:'#FFFFFF'}}>Add to this preview</Text></TouchableOpacity>
          <Text style={{fontSize:9,color:p.muted,textAlign:'center'}}>Temporary session only · not secure storage · not a real case record</Text>
        </View>
      </View>
    </Modal>
  </View>;
}
