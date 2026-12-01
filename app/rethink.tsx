import React,{useState} from 'react';
import {ScrollView,View,Text,TouchableOpacity,useWindowDimensions,StatusBar} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

type ThemeId='noir'|'editorial'|'signal';
type Area='personal'|'studio';
const palettes={
 noir:{bg:'#0B1015',panel:'#141C24',panel2:'#1B2630',line:'#2B3943',text:'#F2F5F4',muted:'#A0ADB4',accent:'#B9F36B',accent2:'#65D8C5',warm:'#F28B70',nav:'#111820',tag:'#27352F'},
 editorial:{bg:'#F5F2EA',panel:'#FFFEFA',panel2:'#EAEDE5',line:'#DFE2D8',text:'#18241F',muted:'#69766F',accent:'#D6F06A',accent2:'#347C6B',warm:'#E9785E',nav:'#E9ECE4',tag:'#E8EEDB'},
 signal:{bg:'#EEF2F5',panel:'#FFFFFF',panel2:'#E5EDF2',line:'#D8E1E8',text:'#15283A',muted:'#637687',accent:'#E9A46D',accent2:'#397A9A',warm:'#D36F62',nav:'#E3EAF0',tag:'#DCE9EF'}
};
export default function RethinkLab(){
 const [theme,setTheme]=useState<ThemeId>('noir');
 const [area,setArea]=useState<Area>('personal');
 const [selected,setSelected]=useState('message');
 const [filter,setFilter]=useState('All');
 const [showDetails,setShowDetails]=useState(false);
 const {width}=useWindowDimensions(); const wide=width>900; const p=palettes[theme];
 const personal=area==='personal';
 const items=personal?[
  {id:'message',type:'Message',title:'A conversation needs context',desc:'Review a message before deciding what it means.',time:'Just now',icon:'chatbubble-ellipses-outline' as const,tag:'Needs your review',tone:p.accent2},
  {id:'record',type:'Saved record',title:'Keep important details together',desc:'Notes, dates and files in one private record.',time:'Yesterday',icon:'folder-open-outline' as const,tag:'Private record',tone:p.warm},
  {id:'guide',type:'Guide',title:'Know your options',desc:'Explore platform tools and trusted support.',time:'2 min read',icon:'compass-outline' as const,tag:'Quick guide',tone:p.accent}
 ]:[
  {id:'comments',type:'Audience signal',title:'People are asking for a follow-up',desc:'A cluster of questions from feedback you add.',time:'12 items',icon:'chatbubbles-outline' as const,tag:'Questions',tone:p.accent2},
  {id:'review',type:'Moderation review',title:'A comment needs human context',desc:'Review the original comment and decide what to do.',time:'Needs review',icon:'eye-outline' as const,tag:'Human review',tone:p.warm},
  {id:'ideas',type:'Content insight',title:'A topic worth exploring',desc:'Turn recurring audience feedback into an idea.',time:'This week',icon:'bulb-outline' as const,tag:'Content idea',tone:p.accent}
 ];
 const active=items.find(x=>x.id===selected)||items[0];
 const filters=['All',personal?'Messages':'Signals',personal?'Records':'Reviews'];
 const filtered=filter==='All'?items:items.filter(x=>filter==='Messages'?x.type==='Message':filter==='Records'?x.type==='Saved record':filter==='Signals'?x.type==='Audience signal':x.type==='Moderation review');
 const surface={backgroundColor:p.panel,borderColor:p.line,borderWidth:1,borderRadius:20} as const;
 const text=(size:number,color=p.text,weight:any='500',extra:any={})=>({fontSize:size,color,fontWeight:weight,...extra});
 return <View style={{flex:1,backgroundColor:p.bg}}><StatusBar barStyle={theme==='noir'?'light-content':'dark-content'}/><ScrollView contentContainerStyle={{paddingHorizontal:wide?34:17,paddingTop:wide?24:14,paddingBottom:44,gap:20,maxWidth:1500,width:'100%',alignSelf:'center'}}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <View style={{flexDirection:'row',alignItems:'center',gap:11}}><View style={{width:38,height:38,borderRadius:13,backgroundColor:p.accent,alignItems:'center',justifyContent:'center'}}><Ionicons name="aperture" size={21} color={theme==='noir'?'#101A17':'#14211B'}/></View><View><Text style={text(18,p.text,'900',{letterSpacing:-.7})}>safespace</Text><Text style={text(9,p.muted,'800',{letterSpacing:1.6})}>DESIGN EXPLORATION / 02</Text></View></View>
   <View style={{flexDirection:'row',alignItems:'center',gap:8}}><View style={{borderWidth:1,borderColor:p.line,borderRadius:30,paddingHorizontal:11,paddingVertical:7}}><Text style={text(9,p.muted,'800',{letterSpacing:.7})}>CONCEPT PREVIEW</Text></View><View style={{width:35,height:35,borderRadius:18,backgroundColor:p.panel2,alignItems:'center',justifyContent:'center'}}><Ionicons name="person-outline" size={17} color={p.text}/></View></View>
  </View>
  <View style={{gap:8}}><Text style={text(10,p.accent2,'900',{letterSpacing:2})}>ONLINE WELLBEING, REIMAGINED</Text><Text style={text(wide?42:32,p.text,'900',{letterSpacing:-1.7,lineHeight:wide?48:38,maxWidth:760})}>A more thoughtful way to navigate your online world.</Text><Text style={text(13,p.muted,'500',{lineHeight:21,maxWidth:650})}>A product experience built around clarity, context and human choice — not noisy alerts or intimidating dashboards.</Text></View>
  <View style={{...surface,padding:14,gap:12}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:8}}><Text style={text(10,p.muted,'900',{letterSpacing:1.3})}>EXPLORE VISUAL DIRECTIONS</Text><Text style={text(9,p.warm,'900',{letterSpacing:.8})}>NONE IS FINAL</Text></View>
   <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
    {([{id:'noir',name:'01 / NOIR',hint:'Dark · precise'},{id:'editorial',name:'02 / EDITORIAL',hint:'Warm · human'},{id:'signal',name:'03 / SIGNAL',hint:'Cool · structured'}] as const).map(t=><TouchableOpacity key={t.id} onPress={()=>setTheme(t.id)} style={{flex:1,minWidth:95,padding:11,borderRadius:14,borderWidth:1.5,borderColor:theme===t.id?p.accent:p.line,backgroundColor:theme===t.id?p.panel2:p.bg,gap:7}}><View style={{flexDirection:'row',alignItems:'center',gap:5}}>{[palettes[t.id].bg,palettes[t.id].accent,palettes[t.id].accent2].map((c,i)=><View key={i} style={{width:11,height:11,borderRadius:6,backgroundColor:c,borderWidth:1,borderColor:p.line}}/>)}</View><Text style={text(10,p.text,'900')}>{t.name}</Text><Text style={text(9,p.muted,'600')}>{t.hint}</Text></TouchableOpacity>)}
   </View>
  </View>
  <View style={{flexDirection:wide?'row':'column',gap:16,alignItems:'stretch'}}>
   <View style={{width:wide?230:'100%',...surface,padding:14,gap:8}}>
    <Text style={text(9,p.muted,'900',{letterSpacing:1.4,marginBottom:5})}>WORKSPACE</Text>
    {([{id:'personal',label:'Personal space',icon:'person-circle-outline' as const},{id:'studio',label:'Creator studio',icon:'people-circle-outline' as const}] as const).map(a=><TouchableOpacity key={a.id} onPress={()=>{setArea(a.id);setSelected(a.id==='personal'?'message':'comments');setFilter('All');setShowDetails(false)}} style={{padding:12,borderRadius:13,backgroundColor:area===a.id?p.panel2:'transparent',flexDirection:'row',alignItems:'center',gap:10,borderWidth:area===a.id?1:0,borderColor:p.line}}><Ionicons name={a.icon} size={19} color={area===a.id?p.accent2:p.muted}/><Text style={text(12,p.text,area===a.id?'800':'600')}>{a.label}</Text>{area===a.id&&<View style={{marginLeft:'auto',width:6,height:6,borderRadius:4,backgroundColor:p.accent2}}/>}</TouchableOpacity>)}
    <View style={{height:1,backgroundColor:p.line,marginVertical:7}}/>
    <Text style={text(9,p.muted,'900',{letterSpacing:1.2})}>YOUR SPACE</Text>
    {['Overview','Your activity','Saved items','Learn & support'].map((s,i)=><TouchableOpacity key={s} onPress={()=>setSelected(i===2?'record':i===3?'guide':'message')} style={{paddingVertical:9,paddingHorizontal:10,flexDirection:'row',alignItems:'center',gap:10}}><Ionicons name={(['grid-outline','time-outline','bookmark-outline','book-open-outline'] as const)[i]} size={16} color={p.muted}/><Text style={text(11,p.muted,'600')}>{s}</Text></TouchableOpacity>)}
    <View style={{marginTop:8,padding:12,borderRadius:14,backgroundColor:p.panel2,gap:6}}><Ionicons name="lock-closed-outline" size={17} color={p.accent2}/><Text style={text(11,p.text,'800')}>Private by design</Text><Text style={text(10,p.muted,'500',{lineHeight:15})}>You choose what to add and what to keep.</Text></View>
   </View>
   <View style={{flex:1,gap:14}}>
    <View style={{flexDirection:wide?'row':'column',gap:12}}>
     <View style={{flex:1,backgroundColor:p.panel2,borderRadius:20,padding:18,gap:10,borderWidth:1,borderColor:p.line}}>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={text(9,p.muted,'900',{letterSpacing:1.3})}>{personal?'YOUR PRIVATE SPACE':'COMMUNITY PULSE'}</Text><Ionicons name={personal?'shield-checkmark-outline':'pulse-outline'} size={18} color={p.accent2}/></View>
      <Text style={text(24,p.text,'900',{letterSpacing:-.8})}>{personal?'Take things one step at a time.':'Listen before you respond.'}</Text>
      <Text style={text(11,p.muted,'500',{lineHeight:17})}>{personal?'Bring in only what you want help understanding.':'Make sense of authorised feedback while keeping context visible.'}</Text>
      <TouchableOpacity onPress={()=>setShowDetails(!showDetails)} style={{alignSelf:'flex-start',flexDirection:'row',alignItems:'center',gap:7,backgroundColor:p.accent,paddingHorizontal:13,paddingVertical:10,borderRadius:11}}><Text style={text(10,'#15211B','900')}>{personal?'Add an interaction':'Review feedback'}</Text><Ionicons name="arrow-forward" size={14} color="#15211B"/></TouchableOpacity>
      {showDetails&&<View style={{padding:11,borderRadius:12,backgroundColor:p.panel,borderWidth:1,borderColor:p.line}}><Text style={text(10,p.text,'700')}>{personal?'Choose text or a screenshot you are comfortable sharing.':'Add comments from an authorised source for a human-led review.'}</Text><Text style={text(9,p.warm,'700',{marginTop:5})}>Preview only · no data is uploaded</Text></View>}
     </View>
     <View style={{width:wide?230:'100%',...surface,padding:16,gap:12,justifyContent:'space-between'}}>
      <View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={text(9,p.muted,'900',{letterSpacing:1})}>QUICK ACCESS</Text><Ionicons name="flash-outline" size={17} color={p.accent}/></View>
      {(personal?[['chatbubble-ellipses-outline','Understand'],['folder-outline','Save a record'],['compass-outline','Explore options']]:[['chatbubbles-outline','Audience voice'],['eye-outline','Review queue'],['bulb-outline','Content ideas']]).map(([ic,label],i)=><TouchableOpacity key={label} onPress={()=>setSelected(personal?['message','record','guide'][i]:['comments','review','ideas'][i])} style={{flexDirection:'row',alignItems:'center',gap:9}}><View style={{width:30,height:30,borderRadius:10,backgroundColor:p.panel2,alignItems:'center',justifyContent:'center'}}><Ionicons name={ic as any} size={16} color={p.accent2}/></View><Text style={text(11,p.text,'700')}>{label}</Text><Ionicons name="chevron-forward" size={14} color={p.muted} style={{marginLeft:'auto'}}/></TouchableOpacity>)}
     </View>
    </View>
    <View style={{gap:10}}>
     <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:8}}><View><Text style={text(18,p.text,'900',{letterSpacing:-.5})}>{personal?'Your space':'Studio overview'}</Text><Text style={text(10,p.muted,'500')}>{personal?'A clear view of what you choose to keep.':'Signals and reviews, with the original context attached.'}</Text></View><TouchableOpacity onPress={()=>setFilter('All')}><Text style={text(10,p.accent2,'800')}>View all ↗</Text></TouchableOpacity></View>
     <View style={{flexDirection:'row',gap:7}}>{filters.map(f=><TouchableOpacity key={f} onPress={()=>setFilter(f)} style={{paddingHorizontal:12,paddingVertical:8,borderRadius:30,backgroundColor:filter===f?p.accent:p.panel,borderWidth:1,borderColor:filter===f?p.accent:p.line}}><Text style={text(10,filter===f?'#142018':p.muted,'800')}>{f}</Text></TouchableOpacity>)}</View>
     <View style={{flexDirection:wide?'row':'column',gap:10,alignItems:'stretch'}}>
      <View style={{flex:1,gap:8}}>{filtered.map(it=><TouchableOpacity key={it.id} onPress={()=>setSelected(it.id)} style={{...surface,padding:13,flexDirection:'row',alignItems:'center',gap:11,borderColor:selected===it.id?p.accent2:p.line}}><View style={{width:38,height:38,borderRadius:13,backgroundColor:p.panel2,alignItems:'center',justifyContent:'center'}}><Ionicons name={it.icon} size={18} color={it.tone}/></View><View style={{flex:1,gap:3}}><Text style={text(9,p.muted,'800',{letterSpacing:.7})}>{it.type.toUpperCase()} · {it.time.toUpperCase()}</Text><Text style={text(12,p.text,'800')}>{it.title}</Text><Text style={text(10,p.muted,'500')} numberOfLines={1}>{it.desc}</Text></View><Ionicons name="chevron-forward" size={16} color={p.muted}/></TouchableOpacity>)}</View>
      <View style={{width:wide?260:'100%',...surface,padding:16,gap:11}}>
       <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text style={text(9,p.muted,'900',{letterSpacing:1.2})}>DETAIL PREVIEW</Text><View style={{width:7,height:7,borderRadius:5,backgroundColor:p.accent2}}/></View>
       <View style={{width:42,height:42,borderRadius:14,backgroundColor:p.panel2,alignItems:'center',justifyContent:'center'}}><Ionicons name={active.icon} size={20} color={active.tone}/></View>
       <Text style={text(15,p.text,'900',{lineHeight:20})}>{active.title}</Text><Text style={text(11,p.muted,'500',{lineHeight:17})}>{active.desc}</Text>
       <View style={{alignSelf:'flex-start',backgroundColor:p.tag,paddingHorizontal:9,paddingVertical:6,borderRadius:20}}><Text style={text(9,p.accent2,'800')}>{active.tag}</Text></View>
       <View style={{height:1,backgroundColor:p.line}}/>
       <Text style={text(10,p.muted,'500',{lineHeight:16})}>{personal?'You stay in control of what happens next. Suggestions should explain their reasoning and never make decisions for you.':'Original feedback remains visible. Suggested themes are there to support human judgement, not replace it.'}</Text>
       <TouchableOpacity onPress={()=>setShowDetails(!showDetails)} style={{padding:10,borderRadius:11,backgroundColor:p.panel2,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:6}}><Text style={text(10,p.text,'800')}>Explore this item</Text><Ionicons name="arrow-up-right" size={13} color={p.text}/></TouchableOpacity>
      </View>
     </View>
    </View>
   </View>
  </View>
  <View style={{borderTopWidth:1,borderTopColor:p.line,paddingTop:13,flexDirection:'row',justifyContent:'space-between',flexWrap:'wrap',gap:8}}><Text style={text(9,p.muted,'700')}>SAFESPACE · VISUAL CONCEPT 02</Text><Text style={text(9,p.muted,'600')}>INSPIRED BY PRODUCT DESIGN REFERENCES · NOT A LIVE SERVICE</Text></View>
 </ScrollView></View>
}
