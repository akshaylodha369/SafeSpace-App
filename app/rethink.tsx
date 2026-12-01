import React, {useMemo, useState} from 'react';
import {Modal, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View, useWindowDimensions} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

type Space = 'personal' | 'creator';
type Tab = 'Home' | 'Inbox' | 'Vault' | 'Learn' | 'Profile';
type Entry = {id:number;text:string;source:string;space:Space};

const palettes = {
  light: {bg:'#F5F1E9',paper:'#FFFCF6',panel:'#EAE3D7',line:'#D9D0C3',ink:'#25251F',muted:'#77746B',accent:'#D45D3F',accent2:'#315B50',soft:'#F2D8CC',hero:'#263F38',heroInk:'#FFF8EB',gold:'#E9B968',blue:'#9AB9B3'},
  dark: {bg:'#171B19',paper:'#222925',panel:'#2C3530',line:'#3B4840',ink:'#F5F0E5',muted:'#A9ADA3',accent:'#F08362',accent2:'#B8D0A5',soft:'#49352F',hero:'#D9E2D0',heroInk:'#202B25',gold:'#E9C47B',blue:'#A8C8C0'}
};
type Palette = typeof palettes.light;
const Icon = ({name,color,size=20}: {name:any;color:string;size?:number}) => <Ionicons name={name} color={color} size={size}/>;
const Eyebrow = ({children,color}: {children:React.ReactNode;color:string}) => <Text style={{fontSize:10,fontWeight:'900',letterSpacing:1.8,color}}>{children}</Text>;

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
  const [notice,setNotice] = useState('');
  const p:Palette = palettes[mode];
  const personal = space === 'personal';
  const ownEntries = entries.filter(e=>e.space===space);

  const switchSpace = (next:Space) => {setSpace(next);setTab('Home');setNotice('');};
  const openTab = (next:Tab) => {setTab(next);setNotice('');};
  const actionButton = (label:string, icon:any, onPress:()=>void, filled=false) => (
    <TouchableOpacity onPress={onPress} style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:9,paddingVertical:15,paddingHorizontal:17,borderRadius:16,backgroundColor:filled?p.accent:p.paper,borderWidth:filled?0:1,borderColor:p.line}}>
      <Icon name={icon} color={filled?'#FFF9F0':p.ink} size={18}/><Text style={{fontSize:13,fontWeight:'900',color:filled?'#FFF9F0':p.ink}}>{label}</Text>
    </TouchableOpacity>
  );

  const header = (
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:24}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:11}}>
        <View style={{width:42,height:42,borderRadius:15,backgroundColor:p.accent,alignItems:'center',justifyContent:'center',transform:[{rotate:'-7deg'}]}}><Icon name="shield-checkmark" color="#FFF9F0" size={23}/></View>
        <View><Text style={{fontSize:21,fontWeight:'900',letterSpacing:-1,color:p.ink}}>safe<Text style={{color:p.accent}}>space</Text></Text><Text style={{fontSize:9,fontWeight:'900',letterSpacing:1.6,color:p.muted}}>A LITTLE MORE IN CONTROL</Text></View>
      </View>
      <TouchableOpacity onPress={()=>setMode(mode==='light'?'dark':'light')} style={{flexDirection:'row',alignItems:'center',gap:7,borderRadius:30,borderWidth:1,borderColor:p.line,backgroundColor:p.paper,paddingVertical:9,paddingHorizontal:12}}>
        <Icon name={mode==='light'?'moon':'sunny'} color={p.ink} size={16}/><Text style={{fontSize:10,fontWeight:'900',color:p.ink}}>{mode==='light'?'DARK':'LIGHT'}</Text>
      </TouchableOpacity>
    </View>
  );

  const switcher = (
    <View style={{flexDirection:'row',alignItems:'center',gap:5,marginBottom:24}}>
      <Text style={{fontSize:10,fontWeight:'900',letterSpacing:1.2,color:p.muted,marginRight:5}}>SPACE</Text>
      {(['personal','creator'] as Space[]).map(s=><TouchableOpacity key={s} onPress={()=>switchSpace(s)} style={{paddingVertical:9,paddingHorizontal:13,borderRadius:22,backgroundColor:space===s?p.ink:'transparent'}}>
        <Text style={{fontSize:11,fontWeight:'900',color:space===s?p.bg:p.muted}}>{s==='personal'?'Personal':'Creator studio'}</Text>
      </TouchableOpacity>)}
    </View>
  );

  const hero = (
    <View style={{backgroundColor:p.hero,borderRadius:28,padding:20,minHeight:260,overflow:'hidden',justifyContent:'space-between'}}>
      <View style={{position:'absolute',right:-22,top:24,width:175,height:175,borderRadius:90,borderWidth:1,borderColor:mode==='light'?'rgba(255,248,235,.22)':'rgba(31,43,37,.20)'}}/>
      <View style={{position:'absolute',right:8,top:54,width:124,height:124,borderRadius:70,backgroundColor:mode==='light'?'#49675A':'#B7CBAE',opacity:.72}}/>
      <View style={{position:'absolute',right:49,top:95,width:44,height:70,borderRadius:25,backgroundColor:p.gold,transform:[{rotate:'38deg'}]}}/>
      <View style={{position:'absolute',right:76,top:73,width:37,height:37,borderRadius:20,backgroundColor:p.accent}}/>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
        <Eyebrow color={mode==='light'?'#DDE8D8':'#34453B'}>{personal?'YOUR PRIVATE CORNER':'THE COMMUNITY DESK'}</Eyebrow>
        <View style={{paddingHorizontal:9,paddingVertical:6,borderRadius:20,backgroundColor:mode==='light'?'rgba(255,255,255,.13)':'rgba(25,38,31,.10)'}}><Icon name="lock-closed" color={mode==='light'?'#F8F1E6':'#304239'} size={13}/></View>
      </View>
      <View style={{marginTop:35,maxWidth:compact?230:270}}>
        <Text style={{fontSize:compact?29:34,lineHeight:compact?33:38,fontWeight:'900',letterSpacing:-1.6,color:mode==='light'?'#FFF8EB':'#202B25'}}>{personal?'Your online life.':'Your people. '}<Text style={{fontStyle:'italic',fontWeight:'500'}}>{personal?'Your call.':'Your perspective.'}</Text></Text>
        <Text style={{fontSize:12,lineHeight:18,color:mode==='light'?'#DCE6D9':'#44554A',marginTop:9,maxWidth:230}}>{personal?'Understand a moment before deciding what to do next.':'Make sense of feedback you choose to bring in.'}</Text>
      </View>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:22}}>
        <TouchableOpacity onPress={()=>setModal(true)} style={{flexDirection:'row',alignItems:'center',gap:9,backgroundColor:mode==='light'?'#FFF8EB':'#25342B',paddingVertical:13,paddingHorizontal:15,borderRadius:14}}>
          <Icon name="add" color={mode==='light'?'#29483C':'#F8F0E3'} size={18}/><Text style={{fontSize:12,fontWeight:'900',color:mode==='light'?'#29483C':'#F8F0E3'}}>{personal?'Add an interaction':'Add feedback'}</Text>
        </TouchableOpacity>
        <Text style={{fontSize:9,fontWeight:'900',letterSpacing:1,color:mode==='light'?'#DCE6D9':'#44554A'}}>01 / PRIVATE BY DESIGN</Text>
      </View>
    </View>
  );

  const personalHome = (
    <View style={{gap:23}}>
      <View style={{paddingTop:3}}>
        <Eyebrow color={p.accent}>A CALMER WAY TO HANDLE ONLINE MOMENTS</Eyebrow>
        <Text style={{fontSize:compact?35:41,lineHeight:compact?39:46,fontWeight:'900',letterSpacing:-2,color:p.ink,marginTop:10}}>Take a breath.{"\n"}Get some <Text style={{color:p.accent,fontStyle:'italic'}}>perspective.</Text></Text>
      </View>
      {hero}
      <View style={{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between'}}>
        <View><Eyebrow color={p.accent}>YOUR TOOLKIT</Eyebrow><Text style={{fontSize:23,fontWeight:'900',letterSpacing:-.8,color:p.ink,marginTop:5}}>Choose your next step</Text></View>
        <Text style={{fontSize:10,fontWeight:'800',color:p.muted}}>02 / 04</Text>
      </View>
      <View style={{flexDirection:'row',gap:10}}>
        <TouchableOpacity onPress={()=>openTab('Inbox')} style={{flex:1,minHeight:150,backgroundColor:p.accent,borderRadius:22,padding:16,justifyContent:'space-between'}}>
          <View style={{width:40,height:40,borderRadius:14,backgroundColor:'rgba(255,255,255,.19)',alignItems:'center',justifyContent:'center'}}><Icon name="chatbubble-ellipses" color="#FFF8EF" size={21}/></View>
          <View><Text style={{fontSize:18,fontWeight:'900',letterSpacing:-.5,color:'#FFF8EF'}}>Make sense</Text><Text style={{fontSize:10,lineHeight:15,color:'#FCE4D9',marginTop:4}}>Review a message or moment</Text></View>
          <View style={{position:'absolute',right:13,top:13}}><Icon name="arrow-up-right" color="#FFF8EF" size={20}/></View>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>openTab('Vault')} style={{flex:1,minHeight:150,backgroundColor:p.panel,borderRadius:22,padding:16,justifyContent:'space-between'}}>
          <View style={{width:40,height:40,borderRadius:14,backgroundColor:p.paper,alignItems:'center',justifyContent:'center'}}><Icon name="bookmark" color={p.accent2} size={21}/></View>
          <View><Text style={{fontSize:18,fontWeight:'900',letterSpacing:-.5,color:p.ink}}>Keep context</Text><Text style={{fontSize:10,lineHeight:15,color:p.muted,marginTop:4}}>Save notes you may need</Text></View>
          <View style={{position:'absolute',right:13,top:13}}><Icon name="arrow-up-right" color={p.ink} size={20}/></View>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={()=>openTab('Learn')} style={{flexDirection:'row',alignItems:'center',gap:14,padding:16,borderRadius:20,backgroundColor:p.paper,borderWidth:1,borderColor:p.line}}>
        <View style={{width:48,height:48,borderRadius:17,backgroundColor:p.soft,alignItems:'center',justifyContent:'center'}}><Icon name="sparkles" color={p.accent} size={22}/></View>
        <View style={{flex:1,gap:4}}><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>A guide for the moment</Text><Text style={{fontSize:11,color:p.muted}}>Small, practical steps for safer online choices</Text></View><Icon name="arrow-forward" color={p.accent} size={18}/>
      </TouchableOpacity>
      <View style={{paddingTop:3,gap:10}}>
        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Eyebrow color={p.accent}>YOUR SPACE</Eyebrow><TouchableOpacity onPress={()=>openTab('Vault')}><Text style={{fontSize:11,fontWeight:'900',color:p.accent}}>OPEN VAULT ↗</Text></TouchableOpacity></View>
        <View style={{borderTopWidth:1,borderTopColor:p.line,paddingTop:13,flexDirection:'row',alignItems:'center',gap:12}}>
          <Text style={{fontSize:35,fontWeight:'900',letterSpacing:-2,color:p.ink}}>{ownEntries.length.toString().padStart(2,'0')}</Text>
          <View style={{flex:1}}><Text style={{fontSize:12,fontWeight:'900',color:p.ink}}>Items added by you</Text><Text style={{fontSize:10,color:p.muted,marginTop:3}}>Only what you choose to keep</Text></View>
          <Icon name="arrow-down-left" color={p.muted} size={19}/>
        </View>
      </View>
    </View>
  );

  const creatorHome = (
    <View style={{gap:22}}>
      <View><Eyebrow color={p.accent}>CREATOR STUDIO / FIELD NOTES</Eyebrow><Text style={{fontSize:compact?34:40,lineHeight:compact?39:45,fontWeight:'900',letterSpacing:-1.8,color:p.ink,marginTop:9}}>Listen closely.{"\n"}Lead <Text style={{fontStyle:'italic',color:p.accent}}>thoughtfully.</Text></Text><Text style={{fontSize:13,lineHeight:20,color:p.muted,marginTop:10}}>A workspace for feedback you choose to bring in — with the original context kept close.</Text></View>
      {hero}
      <View style={{gap:13}}><Eyebrow color={p.accent}>THE CREATOR LOOP</Eyebrow>
        {[{n:'01',t:'Bring it in',d:'Add comments or feedback you are authorised to use',ic:'download-outline'},{n:'02',t:'Find the signal',d:'Review themes without losing the original voice',ic:'aperture-outline'},{n:'03',t:'Choose a response',d:'Save an insight or plan a thoughtful follow-up',ic:'create-outline'}].map((x,i)=><View key={x.n} style={{flexDirection:'row',gap:13,alignItems:'center',paddingVertical:13,borderTopWidth:1,borderTopColor:p.line}}>
          <Text style={{fontSize:12,fontWeight:'900',color:p.accent}}>{x.n}</Text><View style={{width:42,height:42,borderRadius:14,backgroundColor:p.panel,alignItems:'center',justifyContent:'center'}}><Icon name={x.ic} color={p.accent2} size={20}/></View><View style={{flex:1,gap:4}}><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>{x.t}</Text><Text style={{fontSize:10,lineHeight:15,color:p.muted}}>{x.d}</Text></View>
        </View>)}
      </View>
      <View style={{padding:17,borderRadius:18,backgroundColor:p.panel,gap:5}}><Eyebrow color={p.accent2}>PREVIEW NOTE</Eyebrow><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>No connected accounts</Text><Text style={{fontSize:11,lineHeight:17,color:p.muted}}>This concept does not access social platforms. Add only feedback you have permission to review.</Text></View>
    </View>
  );

  const screen = useMemo(()=>{
    if(tab==='Home') return personal?personalHome:creatorHome;
    if(tab==='Inbox') return <View style={{gap:18}}>
      <View><Eyebrow color={p.accent}>{personal?'PERSONAL / REVIEW DESK':'CREATOR / FEEDBACK DESK'}</Eyebrow><Text style={{fontSize:34,lineHeight:39,fontWeight:'900',letterSpacing:-1.5,color:p.ink,marginTop:8}}>{personal?'Let’s look at it':'Hear what they’re saying.'}</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted,marginTop:8}}>{personal?'Add a non-sensitive example to organise your thoughts.':'Bring in feedback you are authorised to review.'}</Text></View>
      {actionButton(personal?'Add an interaction':'Add audience feedback','add',()=>setModal(true),true)}
      {ownEntries.length===0?<View style={{padding:22,borderRadius:22,backgroundColor:p.panel,minHeight:180,justifyContent:'center',gap:10}}><Icon name="mail-open-outline" color={p.accent} size={30}/><Text style={{fontSize:20,fontWeight:'900',color:p.ink}}>A clear page.</Text><Text style={{fontSize:12,lineHeight:18,color:p.muted}}>Nothing here yet. Items you add will appear in this space. There is no automatic scanning.</Text></View>:ownEntries.map(e=><View key={e.id} style={{padding:17,borderRadius:19,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:9}}><Eyebrow color={p.accent}>{e.source||'YOUR ENTRY'}</Eyebrow><Text style={{fontSize:13,lineHeight:20,color:p.ink}}>{e.text}</Text><Text style={{fontSize:9,color:p.muted}}>ADDED TO THIS TEMPORARY PREVIEW</Text></View>)}
    </View>;
    if(tab==='Vault') return <View style={{gap:18}}>
      <View><Eyebrow color={p.accent}>YOUR PRIVATE COLLECTION</Eyebrow><Text style={{fontSize:37,fontWeight:'900',letterSpacing:-1.8,color:p.ink,marginTop:8}}>Keep what matters.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted,marginTop:8}}>A place for selected notes and context. Nothing is saved unless you add it.</Text></View>
      <View style={{flexDirection:'row',gap:8}}>{[{ic:'document-text-outline',t:'Notes'},{ic:'image-outline',t:'Media'},{ic:'bookmark-outline',t:'Saved'}].map(x=><View key={x.t} style={{flex:1,padding:14,borderRadius:17,backgroundColor:p.panel,gap:10}}><Icon name={x.ic} color={p.accent2} size={20}/><Text style={{fontSize:11,fontWeight:'900',color:p.ink}}>{x.t}</Text></View>)}</View>
      {ownEntries.length===0?<View style={{padding:22,borderRadius:22,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:10}}><View style={{width:58,height:58,borderRadius:20,backgroundColor:p.soft,alignItems:'center',justifyContent:'center'}}><Icon name="archive-outline" color={p.accent} size={26}/></View><Text style={{fontSize:20,fontWeight:'900',color:p.ink}}>Room to begin.</Text><Text style={{fontSize:12,lineHeight:18,color:p.muted}}>Your notes will live here in this preview session.</Text></View>:ownEntries.map(e=><View key={e.id} style={{padding:16,borderRadius:17,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:7}}><Eyebrow color={p.accent}>{e.source||'SAVED NOTE'}</Eyebrow><Text style={{fontSize:13,lineHeight:19,color:p.ink}}>{e.text}</Text></View>)}
      {actionButton('Add a private note','create-outline',()=>setModal(true),false)}
    </View>;
    if(tab==='Learn') return <View style={{gap:17}}>
      <View><Eyebrow color={p.accent}>THE FIELD GUIDE</Eyebrow><Text style={{fontSize:37,lineHeight:42,fontWeight:'900',letterSpacing:-1.6,color:p.ink,marginTop:8}}>A little knowledge.{"\n"}A lot more agency.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted,marginTop:9}}>Practical, calm guidance for navigating online situations.</Text></View>
      {[{n:'01',ic:'chatbubble-ellipses-outline',t:'When a message feels off',d:'Pause, keep context, and choose whether to respond.'},{n:'02',ic:'hand-left-outline',t:'Block and report with confidence',d:'Find the official controls offered by the platform.'},{n:'03',ic:'people-outline',t:'Bring in someone you trust',d:'You do not have to figure out a difficult situation alone.'}].map(x=><TouchableOpacity key={x.n} onPress={()=>setNotice(x.t)} style={{paddingVertical:17,borderTopWidth:1,borderTopColor:p.line,flexDirection:'row',alignItems:'center',gap:13}}><Text style={{fontSize:11,fontWeight:'900',color:p.accent}}>{x.n}</Text><View style={{flex:1,gap:5}}><Text style={{fontSize:15,fontWeight:'900',color:p.ink}}>{x.t}</Text><Text style={{fontSize:11,lineHeight:16,color:p.muted}}>{x.d}</Text></View><Icon name={x.ic} color={p.accent2} size={22}/></TouchableOpacity>)}
      {!!notice&&<View style={{padding:16,borderRadius:17,backgroundColor:p.panel,gap:6}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>{notice}</Text><Text style={{fontSize:11,lineHeight:17,color:p.muted}}>This guide is a preview. For serious concerns, consider speaking with a trusted adult and using the platform’s official support channels.</Text></View>}
    </View>;
    return <View style={{gap:18}}>
      <View><Eyebrow color={p.accent}>PREFERENCES & CONTROL</Eyebrow><Text style={{fontSize:37,fontWeight:'900',letterSpacing:-1.7,color:p.ink,marginTop:8}}>Make it yours.</Text><Text style={{fontSize:12,lineHeight:19,color:p.muted,marginTop:8}}>A few choices. Your own pace.</Text></View>
      <View style={{padding:18,borderRadius:20,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:13}}><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>Appearance</Text><TouchableOpacity onPress={()=>setMode(mode==='light'?'dark':'light')} style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><View style={{flexDirection:'row',alignItems:'center',gap:11}}><View style={{width:39,height:39,borderRadius:13,backgroundColor:p.panel,alignItems:'center',justifyContent:'center'}}><Icon name={mode==='light'?'moon':'sunny'} color={p.accent} size={19}/></View><View><Text style={{fontSize:12,fontWeight:'900',color:p.ink}}>{mode==='light'?'Light mode':'Dark mode'}</Text><Text style={{fontSize:10,color:p.muted,marginTop:3}}>Tap to switch appearance</Text></View></View><Icon name="swap-horizontal" color={p.accent} size={20}/></TouchableOpacity></View>
      <View style={{padding:18,borderRadius:20,backgroundColor:p.panel,gap:7}}><Eyebrow color={p.accent2}>PRIVACY FIRST</Eyebrow><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>You stay in control.</Text><Text style={{fontSize:11,lineHeight:18,color:p.muted}}>This is a visual concept preview. It does not monitor messages, connect social accounts, or send content to an AI service. Entries are temporary and not secure storage.</Text></View>
      <View style={{padding:18,borderRadius:20,backgroundColor:p.paper,borderWidth:1,borderColor:p.line,gap:8}}><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>Switch workspace</Text><Text style={{fontSize:11,color:p.muted}}>Move between your personal space and creator tools.</Text><TouchableOpacity onPress={()=>switchSpace(personal?'creator':'personal')}><Text style={{fontSize:12,fontWeight:'900',color:p.accent,marginTop:4}}>Switch to {personal?'Creator Studio':'Personal Space'} ↗</Text></TouchableOpacity></View>
    </View>;
  },[tab,personal,p,mode,notice,personalHome,creatorHome,ownEntries]);

  const nav: {name:Tab;icon:any;active:any}[] = [{name:'Home',icon:'home-outline',active:'home'},{name:'Inbox',icon:'chatbubble-ellipses-outline',active:'chatbubble-ellipses'},{name:'Vault',icon:'bookmark-outline',active:'bookmark'},{name:'Learn',icon:'compass-outline',active:'compass'},{name:'Profile',icon:'person-outline',active:'person'}];

  return <View style={{flex:1,backgroundColor:p.bg}}>
    <StatusBar barStyle={mode==='dark'?'light-content':'dark-content'}/>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:compact?17:23,paddingTop:16,paddingBottom:32,maxWidth:570,width:'100%',alignSelf:'center'}}>
      {header}
      {tab==='Home'&&switcher}
      {screen}
      <View style={{marginTop:30,paddingTop:14,borderTopWidth:1,borderTopColor:p.line,flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:9,fontWeight:'900',letterSpacing:1.2,color:p.muted}}>SAFESPACE / CONCEPT 02</Text><Text style={{fontSize:9,color:p.muted}}>PROTECT · UNDERSTAND · EMPOWER</Text></View>
    </ScrollView>
    <View style={{borderTopWidth:1,borderTopColor:p.line,backgroundColor:p.paper,paddingTop:8,paddingBottom:9,paddingHorizontal:4,flexDirection:'row',justifyContent:'space-around'}}>
      {nav.map(n=><TouchableOpacity key={n.name} onPress={()=>openTab(n.name)} style={{minWidth:52,alignItems:'center',gap:4,paddingHorizontal:6,paddingVertical:4}}>
        <View style={{width:39,height:29,borderRadius:12,alignItems:'center',justifyContent:'center',backgroundColor:tab===n.name?p.soft:'transparent'}}><Icon name={tab===n.name?n.active:n.icon} color={tab===n.name?p.accent:p.muted} size={19}/></View>
        <Text style={{fontSize:9,fontWeight:tab===n.name?'900':'700',color:tab===n.name?p.ink:p.muted}}>{n.name}</Text>
      </TouchableOpacity>)}
    </View>
    <Modal visible={modal} animationType="slide" transparent onRequestClose={()=>setModal(false)}>
      <View style={{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(10,18,14,.55)'}}>
        <View style={{backgroundColor:p.paper,borderTopLeftRadius:27,borderTopRightRadius:27,padding:21,gap:13}}>
          <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View><Eyebrow color={p.accent}>{personal?'PERSONAL SPACE':'CREATOR STUDIO'}</Eyebrow><Text style={{fontSize:22,fontWeight:'900',color:p.ink,marginTop:5}}>{personal?'Add an interaction':'Add audience feedback'}</Text></View><TouchableOpacity onPress={()=>setModal(false)}><Icon name="close-circle" color={p.muted} size={26}/></TouchableOpacity></View>
          <Text style={{fontSize:11,lineHeight:17,color:p.muted}}>Use a non-sensitive example only. This preview does not send content to a service.</Text>
          <TextInput value={draft} onChangeText={setDraft} placeholder="Write or paste a short example…" placeholderTextColor={p.muted} multiline style={{minHeight:105,maxHeight:150,textAlignVertical:'top',padding:14,borderRadius:16,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:13}}/>
          <TextInput value={source} onChangeText={setSource} placeholder="Optional label" placeholderTextColor={p.muted} style={{padding:13,borderRadius:14,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:12}}/>
          <TouchableOpacity disabled={!draft.trim()} onPress={()=>{setEntries(old=>[{id:Date.now(),text:draft.trim(),source:source.trim(),space},...old]);setDraft('');setSource('');setModal(false);setTab('Inbox');}} style={{padding:15,borderRadius:15,alignItems:'center',backgroundColor:draft.trim()?p.accent:p.panel,opacity:draft.trim()?1:.55}}><Text style={{fontSize:13,fontWeight:'900',color:'#FFF8EF'}}>Add to this preview</Text></TouchableOpacity>
          <Text style={{fontSize:9,color:p.muted,textAlign:'center'}}>Temporary session only · not encrypted storage · not a real case record</Text>
        </View>
      </View>
    </Modal>
  </View>;
}
