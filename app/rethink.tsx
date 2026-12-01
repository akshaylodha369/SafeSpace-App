import React, {useMemo, useState} from 'react';
import {Modal, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View, useWindowDimensions} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

type Space = 'personal' | 'creator';
type Tab = 'Home' | 'Inbox' | 'Vault' | 'Learn' | 'Profile';
type Direction = 'field' | 'obsidian' | 'cobalt';

const themes = {
  field: {bg:'#F3F0E7', surface:'#FFFEFA', surfaceAlt:'#E7EDE4', line:'#DCE2D8', ink:'#1C302A', muted:'#718078', accent:'#2F705B', accentSoft:'#DCEBE1', pop:'#E7A06B', danger:'#C76D60', hero:'#173D35', heroInk:'#F8F6EE'},
  obsidian: {bg:'#111715', surface:'#1B2420', surfaceAlt:'#24312B', line:'#34443B', ink:'#F1F4EC', muted:'#A0ADA3', accent:'#C5E879', accentSoft:'#34452E', pop:'#E8A477', danger:'#E18475', hero:'#263D32', heroInk:'#F7F6EC'},
  cobalt: {bg:'#EFF3F6', surface:'#FFFFFF', surfaceAlt:'#E3EBF1', line:'#D7E1E8', ink:'#172C3C', muted:'#718494', accent:'#286B91', accentSoft:'#DCEAF1', pop:'#E2A15E', danger:'#C96E68', hero:'#173B55', heroInk:'#F5F8FA'}
};
type Palette = typeof themes.field;

const Icon = ({name, color, size=20}: {name:any;color:string;size?:number}) => <Ionicons name={name} color={color} size={size}/>;
const Label = ({children, color}: {children:React.ReactNode;color:string}) => <Text style={{fontSize:10,fontWeight:'800',letterSpacing:1.35,color}}>{children}</Text>;

export default function RethinkLab() {
  const {width} = useWindowDimensions();
  const compact = width < 390;
  const [direction,setDirection] = useState<Direction>('field');
  const [space,setSpace] = useState<Space>('personal');
  const [tab,setTab] = useState<Tab>('Home');
  const [modal,setModal] = useState(false);
  const [draft,setDraft] = useState('');
  const [source,setSource] = useState('');
  const [entries,setEntries] = useState<{id:number;text:string;source:string}[]>([]);
  const [notice,setNotice] = useState('');
  const p:Palette = themes[direction];
  const isPersonal = space === 'personal';

  const switchSpace = (next:Space) => {setSpace(next);setTab('Home');setNotice('');};
  const openTab = (next:Tab) => {setTab(next);setNotice('');};

  const topBar = <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:22}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
      <View style={{width:38,height:38,borderRadius:13,backgroundColor:p.accent,alignItems:'center',justifyContent:'center'}}>
        <Icon name="shield-checkmark" color={direction==='obsidian'?'#172018':'#FFFFFF'} size={21}/>
      </View>
      <View><Text style={{fontSize:19,fontWeight:'900',letterSpacing:-.7,color:p.ink}}>SafeSpace</Text><Text style={{fontSize:9,fontWeight:'800',letterSpacing:1.2,color:p.muted}}>YOUR DIGITAL WELLBEING</Text></View>
    </View>
    <TouchableOpacity onPress={()=>openTab('Profile')} style={{width:40,height:40,borderRadius:20,backgroundColor:p.surface,borderWidth:1,borderColor:p.line,alignItems:'center',justifyContent:'center'}}>
      <Icon name="person-outline" color={p.ink} size={19}/>
    </TouchableOpacity>
  </View>;

  const spaceSwitch = <View style={{flexDirection:'row',backgroundColor:p.surfaceAlt,padding:4,borderRadius:15,marginBottom:22}}>
    {(['personal','creator'] as Space[]).map(s=><TouchableOpacity key={s} onPress={()=>switchSpace(s)} style={{flex:1,paddingVertical:11,borderRadius:12,alignItems:'center',backgroundColor:space===s?p.surface:'transparent',borderWidth:space===s?1:0,borderColor:p.line}}>
      <Text style={{fontSize:12,fontWeight:'800',color:space===s?p.ink:p.muted}}>{s==='personal'?'Personal space':'Creator studio'}</Text>
    </TouchableOpacity>)}
  </View>;

  const button = (label:string, icon:any, onPress:()=>void, filled=false) => <TouchableOpacity onPress={onPress} style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,paddingVertical:14,paddingHorizontal:16,borderRadius:14,backgroundColor:filled?p.accent:p.surface,borderWidth:filled?0:1,borderColor:p.line}}>
    <Icon name={icon} color={filled?(direction==='obsidian'?'#1A241D':'#FFFFFF'):p.ink} size={17}/><Text style={{fontSize:13,fontWeight:'800',color:filled?(direction==='obsidian'?'#1A241D':'#FFFFFF'):p.ink}}>{label}</Text>
  </TouchableOpacity>;

  const homePersonal = <View style={{gap:20}}>
    <View style={{gap:6}}>
      <Label color={p.accent}>A LITTLE MORE IN CONTROL</Label>
      <Text style={{fontSize:compact?31:35,lineHeight:compact?37:41,fontWeight:'900',letterSpacing:-1.5,color:p.ink}}>Your online life,{"\n"}on your terms.</Text>
      <Text style={{fontSize:14,lineHeight:21,color:p.muted,maxWidth:330}}>A private place to understand an interaction and choose what happens next.</Text>
    </View>
    <View style={{backgroundColor:p.hero,borderRadius:26,padding:21,overflow:'hidden',gap:17}}>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
        <View style={{flexDirection:'row',alignItems:'center',gap:7}}><Icon name="lock-closed" color="#DCE8D8" size={13}/><Text style={{fontSize:10,fontWeight:'800',letterSpacing:1,color:'#DCE8D8'}}>YOUR PRIVATE SPACE</Text></View>
        <View style={{paddingHorizontal:9,paddingVertical:6,borderRadius:20,backgroundColor:'rgba(255,255,255,0.12)'}}><Text style={{fontSize:9,fontWeight:'800',color:'#E8F1E5'}}>YOU'RE IN CONTROL</Text></View>
      </View>
      <View style={{flexDirection:'row',alignItems:'center',gap:14}}>
        <View style={{width:88,height:88,borderRadius:44,borderWidth:1.5,borderColor:'rgba(226,239,220,0.35)',alignItems:'center',justifyContent:'center'}}>
          <View style={{width:65,height:65,borderRadius:33,backgroundColor:'rgba(216,235,207,0.13)',alignItems:'center',justifyContent:'center'}}>
            <Icon name="shield-checkmark" color="#D7E9D1" size={34}/>
          </View>
        </View>
        <View style={{flex:1,gap:6}}><Text style={{fontSize:21,lineHeight:25,fontWeight:'900',letterSpacing:-.5,color:p.heroInk}}>Pause. Understand. Decide.</Text><Text style={{fontSize:11,lineHeight:16,color:'#D3E0D4'}}>Nothing is monitored automatically. You choose what to add.</Text></View>
      </View>
      <TouchableOpacity onPress={()=>setModal(true)} style={{backgroundColor:'#F1F1E6',borderRadius:14,paddingVertical:14,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8}}>
        <Icon name="add-circle" color="#214B3B" size={18}/><Text style={{fontSize:13,fontWeight:'900',color:'#214B3B'}}>Add an interaction</Text><Icon name="arrow-forward" color="#214B3B" size={15}/>
      </TouchableOpacity>
    </View>
    <View style={{gap:12}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text style={{fontSize:18,fontWeight:'900',letterSpacing:-.5,color:p.ink}}>What would you like to do?</Text><Text style={{fontSize:10,fontWeight:'700',color:p.muted}}>EXPLORE TOOLS</Text></View>
      <View style={{flexDirection:'row',gap:10}}>
        {([{icon:'chatbubble-ellipses-outline',title:'Understand',sub:'Review a message',tab:'Inbox' as Tab},{icon:'folder-open-outline',title:'Keep a record',sub:'Save context',tab:'Vault' as Tab}] ).map(item=><TouchableOpacity key={item.title} onPress={()=>openTab(item.tab)} style={{flex:1,backgroundColor:p.surface,borderRadius:19,padding:15,borderWidth:1,borderColor:p.line,gap:11}}>
          <View style={{width:40,height:40,borderRadius:13,backgroundColor:p.accentSoft,alignItems:'center',justifyContent:'center'}}><Icon name={item.icon} color={p.accent} size={20}/></View>
          <View style={{gap:3}}><Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>{item.title}</Text><Text style={{fontSize:10,color:p.muted}}>{item.sub}</Text></View>
          <Icon name="arrow-up-right" color={p.muted} size={16}/>
        </TouchableOpacity>)}
      </View>
      <TouchableOpacity onPress={()=>openTab('Learn')} style={{backgroundColor:p.surfaceAlt,borderRadius:17,padding:15,flexDirection:'row',alignItems:'center',gap:12}}>
        <View style={{width:42,height:42,borderRadius:14,backgroundColor:p.surface,alignItems:'center',justifyContent:'center'}}><Icon name="compass-outline" color={p.accent} size={20}/></View>
        <View style={{flex:1,gap:3}}><Text style={{fontSize:13,fontWeight:'800',color:p.ink}}>Know your options</Text><Text style={{fontSize:10,color:p.muted}}>Simple guides for safer online choices</Text></View><Icon name="chevron-forward" color={p.muted} size={17}/>
      </TouchableOpacity>
    </View>
    <View style={{gap:10}}>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{fontSize:18,fontWeight:'900',color:p.ink}}>Your saved space</Text><TouchableOpacity onPress={()=>openTab('Vault')}><Text style={{fontSize:11,fontWeight:'800',color:p.accent}}>Open vault</Text></TouchableOpacity></View>
      <View style={{backgroundColor:p.surface,borderRadius:20,borderWidth:1,borderColor:p.line,padding:18,alignItems:'center',gap:8}}>
        <View style={{width:48,height:48,borderRadius:17,backgroundColor:p.surfaceAlt,alignItems:'center',justifyContent:'center'}}><Icon name="file-tray-outline" color={p.muted} size={23}/></View>
        <Text style={{fontSize:14,fontWeight:'900',color:p.ink}}>Your space starts here</Text>
        <Text style={{fontSize:11,color:p.muted,textAlign:'center',lineHeight:17}}>Items you choose to save will appear here. Nothing has been added yet.</Text>
        <TouchableOpacity onPress={()=>openTab('Vault')}><Text style={{fontSize:11,fontWeight:'800',color:p.accent,marginTop:3}}>Explore your vault →</Text></TouchableOpacity>
      </View>
    </View>
  </View>;

  const homeCreator = <View style={{gap:19}}>
    <View style={{gap:6}}><Label color={p.accent}>CREATOR WORKSPACE</Label><Text style={{fontSize:32,lineHeight:38,fontWeight:'900',letterSpacing:-1.2,color:p.ink}}>Know your community.{"\n"}Keep your voice.</Text><Text style={{fontSize:13,lineHeight:20,color:p.muted}}>A thoughtful workspace for feedback you choose to bring in.</Text></View>
    <View style={{backgroundColor:p.hero,borderRadius:24,padding:20,gap:14}}>
      <Label color="#DDE9D8">COMMUNITY DESK</Label><Text style={{fontSize:23,lineHeight:28,fontWeight:'900',color:p.heroInk}}>Listen for what matters.</Text><Text style={{fontSize:12,lineHeight:18,color:'#D3E0D4'}}>Collect feedback, review it with context, and decide what deserves a response.</Text>
      {button('Add audience feedback','add',()=>setModal(true),true)}
    </View>
    <View style={{gap:10}}><Text style={{fontSize:18,fontWeight:'900',color:p.ink}}>Your workflow</Text>
      {[{n:'01',icon:'chatbubbles-outline',title:'Collect feedback',desc:'Add comments from sources you manage',tab:'Inbox' as Tab},{n:'02',icon:'options-outline',title:'Review with context',desc:'Sort themes without hiding original comments',tab:'Inbox' as Tab},{n:'03',icon:'bookmark-outline',title:'Save useful insights',desc:'Keep notes and follow-up ideas',tab:'Vault' as Tab}].map(x=><TouchableOpacity key={x.n} onPress={()=>openTab(x.tab)} style={{flexDirection:'row',alignItems:'center',gap:13,padding:15,backgroundColor:p.surface,borderRadius:17,borderWidth:1,borderColor:p.line}}>
        <Text style={{fontSize:11,fontWeight:'900',color:p.pop}}>{x.n}</Text><View style={{width:39,height:39,borderRadius:13,backgroundColor:p.accentSoft,alignItems:'center',justifyContent:'center'}}><Icon name={x.icon} color={p.accent} size={19}/></View><View style={{flex:1,gap:3}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>{x.title}</Text><Text style={{fontSize:10,color:p.muted}}>{x.desc}</Text></View><Icon name="chevron-forward" color={p.muted} size={16}/>
      </TouchableOpacity>)}
    </View>
    <View style={{backgroundColor:p.surfaceAlt,borderRadius:18,padding:16,gap:5}}><Text style={{fontSize:12,fontWeight:'900',color:p.ink}}>No connected accounts</Text><Text style={{fontSize:11,lineHeight:17,color:p.muted}}>This preview does not connect to Instagram, YouTube or other platforms. Add only feedback you are authorised to use.</Text></View>
  </View>;

  const screenContent = useMemo(() => {
    if(tab==='Home') return isPersonal?homePersonal:homeCreator;
    if(tab==='Inbox') return <View style={{gap:16}}>
      <View style={{gap:6}}><Label color={p.accent}>{isPersonal?'INTERACTION REVIEW':'FEEDBACK INBOX'}</Label><Text style={{fontSize:30,fontWeight:'900',letterSpacing:-1,color:p.ink}}>{isPersonal?'Understand a moment.':'Hear your audience.'}</Text><Text style={{fontSize:13,lineHeight:19,color:p.muted}}>{isPersonal?'Add text you want help reviewing. You decide what to keep.':'Add comments you are authorised to review. Original context stays visible.'}</Text></View>
      {button(isPersonal?'Add message or interaction':'Add feedback','add-circle-outline',()=>setModal(true),true)}
      {entries.length===0?<View style={{backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:20,padding:20,alignItems:'center',gap:9}}><Icon name="mail-open-outline" color={p.muted} size={30}/><Text style={{fontSize:15,fontWeight:'900',color:p.ink}}>Nothing to review yet</Text><Text style={{fontSize:11,lineHeight:17,color:p.muted,textAlign:'center'}}>Items you add will appear here. There is no automatic inbox scanning in this preview.</Text></View>:entries.map(item=><View key={item.id} style={{backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:17,padding:15,gap:6}}><Text style={{fontSize:9,fontWeight:'800',letterSpacing:1,color:p.accent}}>{item.source||'YOUR ENTRY'}</Text><Text style={{fontSize:13,lineHeight:19,color:p.ink}}>{item.text}</Text></View>)}
    </View>;
    if(tab==='Vault') return <View style={{gap:16}}>
      <View style={{gap:6}}><Label color={p.accent}>PRIVATE COLLECTION</Label><Text style={{fontSize:30,fontWeight:'900',letterSpacing:-1,color:p.ink}}>Your vault.</Text><Text style={{fontSize:13,lineHeight:19,color:p.muted}}>Keep selected notes and context together, on your terms.</Text></View>
      <View style={{flexDirection:'row',gap:9}}>{[{icon:'document-text-outline',title:'Notes'},{icon:'image-outline',title:'Images'},{icon:'bookmark-outline',title:'Saved'}].map(x=><View key={x.title} style={{flex:1,backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:16,padding:13,gap:9}}><Icon name={x.icon} color={p.accent} size={20}/><Text style={{fontSize:11,fontWeight:'800',color:p.ink}}>{x.title}</Text></View>)}</View>
      {entries.length===0?<View style={{backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:20,padding:20,alignItems:'center',gap:8}}><Icon name="archive-outline" color={p.muted} size={30}/><Text style={{fontSize:15,fontWeight:'900',color:p.ink}}>Your vault is empty</Text><Text style={{fontSize:11,lineHeight:17,textAlign:'center',color:p.muted}}>Saved items will be shown here. No records have been created in this concept preview.</Text></View>:entries.map(item=><View key={item.id} style={{backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:17,padding:15,gap:6}}><Text style={{fontSize:9,fontWeight:'800',letterSpacing:1,color:p.accent}}>{item.source||'SAVED NOTE'}</Text><Text style={{fontSize:13,lineHeight:19,color:p.ink}}>{item.text}</Text></View>)}
      {button('Create a private note','create-outline',()=>setModal(true),false)}
    </View>;
    if(tab==='Learn') return <View style={{gap:16}}>
      <View style={{gap:6}}><Label color={p.accent}>SAFETY, WITHOUT THE JARGON</Label><Text style={{fontSize:30,fontWeight:'900',letterSpacing:-1,color:p.ink}}>Small steps.{"\n"}More confidence.</Text><Text style={{fontSize:13,lineHeight:19,color:p.muted}}>Short, practical guides to help you make informed choices online.</Text></View>
      {[{icon:'chatbubble-ellipses-outline',title:'When a message feels uncomfortable',desc:'Pause, keep context, and choose how to respond.'},{icon:'flag-outline',title:'Using platform reporting tools',desc:'Where to find official reporting and blocking options.'},{icon:'people-outline',title:'Finding trusted support',desc:'When and how to involve someone you trust.'}].map((x,i)=><TouchableOpacity key={x.title} onPress={()=>setNotice(x.title)} style={{padding:16,backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:18,flexDirection:'row',alignItems:'center',gap:12}}><View style={{width:42,height:42,borderRadius:14,backgroundColor:p.accentSoft,alignItems:'center',justifyContent:'center'}}><Icon name={x.icon} color={p.accent} size={20}/></View><View style={{flex:1,gap:4}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>{x.title}</Text><Text style={{fontSize:10,lineHeight:15,color:p.muted}}>{x.desc}</Text></View><Icon name="chevron-forward" color={p.muted} size={17}/></TouchableOpacity>)}
      {!!notice&&<View style={{padding:15,borderRadius:15,backgroundColor:p.accentSoft}}><Text style={{fontSize:12,fontWeight:'800',color:p.ink}}>{notice}</Text><Text style={{fontSize:11,color:p.muted,marginTop:5}}>This guide preview is being developed. For urgent concerns, speak with a trusted adult or use the platform's official support channels.</Text></View>}
    </View>;
    return <View style={{gap:16}}>
      <View style={{gap:6}}><Label color={p.accent}>SETTINGS & CONTROL</Label><Text style={{fontSize:30,fontWeight:'900',letterSpacing:-1,color:p.ink}}>Your SafeSpace.</Text><Text style={{fontSize:13,lineHeight:19,color:p.muted}}>Choose how your workspace looks and works.</Text></View>
      <View style={{padding:17,backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:19,gap:12}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>Visual direction</Text>{(['field','obsidian','cobalt'] as Direction[]).map(d=><TouchableOpacity key={d} onPress={()=>setDirection(d)} style={{flexDirection:'row',alignItems:'center',gap:11,paddingVertical:8}}><View style={{width:34,height:28,borderRadius:9,backgroundColor:themes[d].bg,borderWidth:1,borderColor:themes[d].line,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:3}}><View style={{width:8,height:8,borderRadius:4,backgroundColor:themes[d].accent}}/><View style={{width:8,height:8,borderRadius:4,backgroundColor:themes[d].pop}}/></View><Text style={{flex:1,fontSize:12,fontWeight:'800',color:p.ink}}>{d==='field'?'Field / Natural':d==='obsidian'?'Obsidian / Night':'Cobalt / Clear'}</Text><Icon name={direction===d?'radio-button-on':'radio-button-off'} color={direction===d?p.accent:p.muted} size={19}/></TouchableOpacity>)}</View>
      <View style={{padding:17,backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:19,gap:8}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>Privacy first</Text><Text style={{fontSize:11,lineHeight:17,color:p.muted}}>This is a visual concept. It does not connect social accounts, monitor messages, or send data to an AI service.</Text></View>
      <View style={{padding:17,backgroundColor:p.surface,borderWidth:1,borderColor:p.line,borderRadius:19,gap:8}}><Text style={{fontSize:13,fontWeight:'900',color:p.ink}}>Creator workspace</Text><Text style={{fontSize:11,lineHeight:17,color:p.muted}}>Switch between Personal Space and Creator Studio using the selector at the top of Home.</Text><TouchableOpacity onPress={()=>{switchSpace(isPersonal?'creator':'personal')}}><Text style={{fontSize:12,fontWeight:'900',color:p.accent,marginTop:3}}>Switch to {isPersonal?'Creator Studio':'Personal Space'} →</Text></TouchableOpacity></View>
    </View>;
  },[tab,isPersonal,p,direction,notice,homePersonal,homeCreator]);

  const navItems: {name:Tab;icon:any;active:any}[] = [{name:'Home',icon:'home-outline',active:'home'},{name:'Inbox',icon:'chatbubble-ellipses-outline',active:'chatbubble-ellipses'},{name:'Vault',icon:'folder-open-outline',active:'folder-open'},{name:'Learn',icon:'compass-outline',active:'compass'},{name:'Profile',icon:'person-outline',active:'person'}];

  return <View style={{flex:1,backgroundColor:p.bg}}>
    <StatusBar barStyle={direction==='obsidian'?'light-content':'dark-content'}/>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:compact?17:22,paddingTop:16,paddingBottom:28,maxWidth:560,width:'100%',alignSelf:'center'}}>
      {topBar}
      {spaceSwitch}
      {screenContent}
      <View style={{marginTop:26,paddingTop:14,borderTopWidth:1,borderTopColor:p.line,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{fontSize:9,fontWeight:'800',letterSpacing:1,color:p.muted}}>SAFESPACE · ANDROID CONCEPT</Text><Text style={{fontSize:9,color:p.muted}}>EXPERIMENTAL DESIGN</Text></View>
    </ScrollView>
    <View style={{borderTopWidth:1,borderTopColor:p.line,backgroundColor:p.surface,paddingTop:9,paddingBottom:10,paddingHorizontal:5,flexDirection:'row',justifyContent:'space-around'}}>
      {navItems.map(n=><TouchableOpacity key={n.name} onPress={()=>openTab(n.name)} style={{minWidth:53,alignItems:'center',gap:4,paddingHorizontal:7,paddingVertical:4}}>
        <View style={{paddingHorizontal:13,paddingVertical:5,borderRadius:16,backgroundColor:tab===n.name?p.accentSoft:'transparent'}}><Icon name={tab===n.name?n.active:n.icon} color={tab===n.name?p.accent:p.muted} size={19}/></View>
        <Text style={{fontSize:9,fontWeight:tab===n.name?'900':'600',color:tab===n.name?p.ink:p.muted}}>{n.name}</Text>
      </TouchableOpacity>)}
    </View>
    <Modal visible={modal} animationType="slide" transparent onRequestClose={()=>setModal(false)}>
      <View style={{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(8,16,13,0.48)'}}>
        <View style={{backgroundColor:p.surface,borderTopLeftRadius:26,borderTopRightRadius:26,padding:21,gap:13}}>
          <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text style={{fontSize:20,fontWeight:'900',color:p.ink}}>{isPersonal?'Add an interaction':'Add audience feedback'}</Text><TouchableOpacity onPress={()=>setModal(false)}><Icon name="close-circle" color={p.muted} size={25}/></TouchableOpacity></View>
          <Text style={{fontSize:12,lineHeight:18,color:p.muted}}>Concept-only input. Avoid entering private or identifying details in this preview; nothing is sent to a service.</Text>
          <TextInput value={draft} onChangeText={setDraft} placeholder={isPersonal?'Write a short, non-sensitive example…':'Paste non-sensitive feedback…'} placeholderTextColor={p.muted} multiline style={{minHeight:105,maxHeight:150,textAlignVertical:'top',padding:14,borderRadius:15,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:13}}/>
          <TextInput value={source} onChangeText={setSource} placeholder="Optional label (e.g. Example)" placeholderTextColor={p.muted} style={{padding:13,borderRadius:13,borderWidth:1,borderColor:p.line,color:p.ink,backgroundColor:p.bg,fontSize:12}}/>
          <TouchableOpacity disabled={!draft.trim()} onPress={()=>{setEntries(old=>[{id:Date.now(),text:draft.trim(),source:source.trim()},...old]);setDraft('');setSource('');setModal(false);setNotice('Added to this temporary preview only.');setTab('Inbox');}} style={{padding:15,borderRadius:14,alignItems:'center',backgroundColor:draft.trim()?p.accent:p.surfaceAlt,opacity:draft.trim()?1:.55}}><Text style={{fontSize:13,fontWeight:'900',color:direction==='obsidian'?'#172018':'#FFFFFF'}}>Add to preview</Text></TouchableOpacity>
          <Text style={{fontSize:9,color:p.muted,textAlign:'center'}}>Temporary session state · not encrypted storage · not a real case record</Text>
        </View>
      </View>
    </Modal>
  </View>;
}
