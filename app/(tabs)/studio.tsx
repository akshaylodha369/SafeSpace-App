import React,{useEffect,useMemo,useState} from 'react';
import {Alert,Modal,ScrollView,Text,TextInput,TouchableOpacity,View,useWindowDimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Ionicons} from '@expo/vector-icons';
import {HeaderActions,Eyebrow,Tag} from '../../src/components';
type Kind='Question'|'Suggestion'|'Positive'|'Critical'|'Needs review';
type Entry={id:string;text:string;source:string;kind:Kind;reviewed:boolean;createdAt:string};
const KEY='safespace.creator-studio.feedback.v1',ink='#182E2C',muted='#718078',teal='#216C5D',paper='#F3F0E8';
const words:Partial<Record<Kind,string[]>>={Question:['how ','when ','where ','why ','what ','?','can you','could you'],Suggestion:['please make','you should','would love','please do','request','tutorial','cover ','make a video'],Positive:['love','great','amazing','helpful','thank','awesome','best ','good job'],Critical:['disagree','not useful','confusing','didn’t like',"didn't like",'wrong','improve','disappointed']};
function classify(text:string):Kind{const v=text.toLowerCase();for(const k of ['Question','Suggestion','Positive','Critical'] as Kind[])if((words[k]??[]).some(w=>v.includes(w)))return k;return 'Needs review'}
const tone=(k:Kind)=>k==='Positive'?'#397D68':k==='Suggestion'?'#527C8B':k==='Critical'?'#C8796D':k==='Question'?'#267666':'#A87935';
export default function CreatorStudio(){
 const {width}=useWindowDimensions(),wide=width>=980,tablet=width>=650;
 const [entries,setEntries]=useState<Entry[]>([]),[loaded,setLoaded]=useState(false),[modal,setModal]=useState(false),[comment,setComment]=useState(''),[source,setSource]=useState(''),[filter,setFilter]=useState<'All'|Kind>('All');
 useEffect(()=>{let active=true;AsyncStorage.getItem(KEY).then(raw=>{if(active&&raw){try{setEntries(JSON.parse(raw) as Entry[])}catch{setEntries([])}}}).catch(()=>{}).finally(()=>{if(active)setLoaded(true)});return()=>{active=false}},[]);
 useEffect(()=>{if(loaded)AsyncStorage.setItem(KEY,JSON.stringify(entries)).catch(()=>Alert.alert('Could not save','Your device could not save this feedback right now.'))},[entries,loaded]);
 const counts=useMemo(()=>({total:entries.length,open:entries.filter(x=>!x.reviewed).length,requests:entries.filter(x=>x.kind==='Suggestion').length,questions:entries.filter(x=>x.kind==='Question').length,positive:entries.filter(x=>x.kind==='Positive').length,critical:entries.filter(x=>x.kind==='Critical').length,unclear:entries.filter(x=>x.kind==='Needs review').length}),[entries]);
 const visible=useMemo(()=>entries.filter(x=>filter==='All'||x.kind===filter),[entries,filter]);
 const categories:Kind[]=['Positive','Suggestion','Question','Critical','Needs review'];
 function add(){const clean=comment.trim();if(clean.length<3){Alert.alert('Add more context','Enter a comment with at least 3 characters.');return}setEntries(v=>[{id:Date.now().toString(),text:clean,source:source.trim()||'Manually added',kind:classify(clean),reviewed:false,createdAt:new Date().toISOString()},...v]);setComment('');setSource('');setModal(false)}
 return <ScrollView style={{flex:1,backgroundColor:paper}} contentContainerStyle={{paddingHorizontal:wide?34:18,paddingTop:wide?28:20,paddingBottom:112,gap:22,width:'100%',maxWidth:1500,alignSelf:'center'}}>
  <HeaderActions/>
  <View style={{flexDirection:wide?'row':'column',justifyContent:'space-between',alignItems:wide?'flex-end':'flex-start',gap:15}}>
   <View style={{gap:8,flex:1}}><Eyebrow>SAFESPACE  /  CREATOR STUDIO</Eyebrow><Text style={{color:ink,fontSize:wide?43:34,lineHeight:wide?49:39,fontWeight:'900',letterSpacing:-1.7}}>Listen closer.{ '\n' }Lead with context.</Text><Text style={{color:'#697870',fontSize:13,lineHeight:20,maxWidth:560}}>A considered space to understand what your audience is saying — beyond likes, views and comment counts.</Text></View>
   <TouchableOpacity onPress={()=>setModal(true)} style={{backgroundColor:teal,borderRadius:13,paddingHorizontal:17,paddingVertical:14,flexDirection:'row',alignItems:'center',gap:9}}><Ionicons name="add" size={18} color="#FFFFFF"/><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:12}}>Add feedback</Text></TouchableOpacity>
  </View>
  <View style={{backgroundColor:'#172F2D',borderRadius:25,padding:wide?27:20,flexDirection:wide?'row':'column',gap:22,overflow:'hidden'}}>
   <View style={{flex:1,gap:12,justifyContent:'center'}}>
    <View style={{alignSelf:'flex-start',borderWidth:1,borderColor:'#55796D',borderRadius:30,paddingHorizontal:12,paddingVertical:7}}><Text style={{color:'#B8D9CA',fontSize:9,fontWeight:'900',letterSpacing:1.2}}>COMMUNITY SIGNALS  /  LIVE WORKSPACE</Text></View>
    <Text style={{color:'#FFFFFF',fontSize:wide?30:24,lineHeight:wide?36:29,fontWeight:'900',letterSpacing:-.8}}>Every comment is a{ '\n' }signal. Not a verdict.</Text>
    <Text style={{color:'#C7D8D0',fontSize:12,lineHeight:19,maxWidth:480}}>Separate questions, ideas, appreciation and criticism. Review the original words before deciding what they mean.</Text>
    <View style={{flexDirection:'row',gap:8,flexWrap:'wrap',marginTop:3}}><MiniPill text="MANUAL INPUT"/><MiniPill text="HUMAN REVIEW"/><MiniPill text="PRIVATE WORKSPACE"/></View>
   </View>
   <View style={{flexDirection:'row',gap:9,flexWrap:'wrap',alignItems:'stretch',flex:wide?0.85:1}}>
    <HeroMetric value={loaded?String(counts.total):'—'} label="TOTAL SIGNALS" tint="#24483F"/>
    <HeroMetric value={loaded?String(counts.open):'—'} label="TO REVIEW" tint="#34483F"/>
    <HeroMetric value={loaded?String(counts.requests):'—'} label="CONTENT IDEAS" tint="#3C4940"/>
   </View>
  </View>
  <View style={{flexDirection:tablet?'row':'column',gap:12}}>
   <Summary icon="chatbubble-ellipses-outline" label="FEEDBACK ITEMS" value={loaded?String(counts.total):'—'} note="Collected in this workspace" tint="#E8ECE4"/>
   <Summary icon="time-outline" label="AWAITING REVIEW" value={loaded?String(counts.open):'—'} note="Still need a human decision" tint="#F1E5D9"/>
   <Summary icon="bulb-outline" label="CONTENT REQUESTS" value={loaded?String(counts.requests):'—'} note="Potential topics to explore" tint="#E5EAF0"/>
   <Summary icon="help-circle-outline" label="OPEN QUESTIONS" value={loaded?String(counts.questions):'—'} note="Questions from your audience" tint="#E9E5EF"/>
  </View>
  <View style={{flexDirection:wide?'row':'column',gap:17,alignItems:'stretch'}}>
   <View style={{flex:1.65,minWidth:0,gap:13}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end',gap:8}}><View style={{gap:4}}><Text style={{color:ink,fontSize:21,fontWeight:'900',letterSpacing:-.6}}>Moderation & feedback inbox</Text><Text style={{color:muted,fontSize:11}}>A queue for thoughtful decisions.</Text></View><Text style={{color:'#78857D',fontSize:9,fontWeight:'900',letterSpacing:.7}}>{visible.length} RESULTS</Text></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7,paddingBottom:2}}>
     {(['All',...categories] as const).map(k=><TouchableOpacity key={k} onPress={()=>setFilter(k)} style={{paddingHorizontal:13,paddingVertical:10,borderRadius:24,backgroundColor:filter===k?'#1B3431':'#FFFEFA',borderWidth:1,borderColor:filter===k?'#1B3431':'#E0E3D9'}}><Text style={{color:filter===k?'#FFFFFF':'#6C7A72',fontSize:10,fontWeight:'900'}}>{k}</Text></TouchableOpacity>)}
    </ScrollView>
    {!loaded?<Surface><Text style={{color:muted,fontSize:12}}>Loading saved feedback…</Text></Surface>:visible.length===0?<View style={{backgroundColor:'#FFFEFA',borderWidth:1,borderColor:'#E2E3DA',borderRadius:20,padding:23,gap:12}}>
     <View style={{width:52,height:52,borderRadius:17,backgroundColor:'#E2EEE6',alignItems:'center',justifyContent:'center'}}><Ionicons name="ear-outline" size={25} color={teal}/></View>
     <Text style={{color:ink,fontSize:18,fontWeight:'900'}}>{entries.length===0?'Your listening desk is ready.':'No signals in this view.'}</Text>
     <Text style={{color:muted,fontSize:12,lineHeight:19}}>{entries.length===0?'Start with feedback you are authorised to use. SafeSpace will make a first-pass category suggestion for your review.':'Try another category or add a new item to your inbox.'}</Text>
     <TouchableOpacity onPress={()=>setModal(true)} style={{alignSelf:'flex-start',backgroundColor:teal,borderRadius:11,paddingHorizontal:15,paddingVertical:12}}><Text style={{color:'#FFFFFF',fontSize:11,fontWeight:'900'}}>Add first feedback  →</Text></TouchableOpacity>
    </View>:visible.map(item=><View key={item.id} style={{backgroundColor:'#FFFEFA',borderColor:'#E2E3DA',borderWidth:1,borderRadius:18,padding:16,gap:12}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8}}><View style={{backgroundColor:tone(item.kind)+'18',borderRadius:20,paddingHorizontal:10,paddingVertical:6}}><Text style={{color:tone(item.kind),fontSize:9,fontWeight:'900',letterSpacing:.6}}>{item.kind.toUpperCase()}</Text></View><Text style={{color:item.reviewed?'#43806D':'#A87935',fontSize:9,fontWeight:'900',letterSpacing:.5}}>{item.reviewed?'REVIEWED':'NEEDS REVIEW'}</Text></View>
     <Text style={{color:'#213632',fontSize:14,lineHeight:22,fontWeight:'600'}}>{item.text}</Text>
     <View style={{height:1,backgroundColor:'#E9E9E1'}}/>
     <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}><View style={{flex:1,gap:3}}><Text numberOfLines={1} style={{color:'#859088',fontSize:10}}>{item.source}</Text><Text style={{color:'#A0A89F',fontSize:9}}>{new Date(item.createdAt).toLocaleDateString()}</Text></View><TouchableOpacity onPress={()=>setEntries(v=>v.map(x=>x.id===item.id?{...x,reviewed:!x.reviewed}:x))} style={{paddingHorizontal:12,paddingVertical:9,borderRadius:10,backgroundColor:item.reviewed?'#F0F0E9':'#E0EEE6'}}><Text style={{color:item.reviewed?'#697870':'#246B5B',fontSize:10,fontWeight:'900'}}>{item.reviewed?'Reopen':'Mark reviewed'}</Text></TouchableOpacity></View>
    </View>)}
   </View>
   <View style={{flex:1,minWidth:wide?280:0,gap:14}}>
    <View style={{gap:4}}><Text style={{color:ink,fontSize:20,fontWeight:'900',letterSpacing:-.5}}>Audience voice</Text><Text style={{color:muted,fontSize:11}}>What is coming through?</Text></View>
    <View style={{backgroundColor:'#FFFEFA',borderWidth:1,borderColor:'#E2E3DA',borderRadius:19,padding:17,gap:15}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{color:'#33483F',fontSize:12,fontWeight:'900'}}>Signal mix</Text><Text style={{color:'#9AA39A',fontSize:9}}>ALL ITEMS</Text></View>
     <View style={{height:12,backgroundColor:'#E8EAE3',borderRadius:10,overflow:'hidden',flexDirection:'row'}}>
      {categories.map(k=>{const count=counts[k==='Needs review'?'unclear':k==='Suggestion'?'requests':k.toLowerCase() as 'positive'|'questions'|'critical'];const pct=counts.total?count/counts.total*100:0;return <View key={k} style={{width:(pct+'%') as `${number}%`,backgroundColor:tone(k)}}/>})}
     </View>
     {categories.map(k=>{const count=counts[k==='Needs review'?'unclear':k==='Suggestion'?'requests':k.toLowerCase() as 'positive'|'questions'|'critical'];return <View key={k} style={{flexDirection:'row',alignItems:'center',gap:9}}><View style={{width:8,height:8,borderRadius:4,backgroundColor:tone(k)}}/><Text style={{color:'#68776F',fontSize:11,flex:1}}>{k}</Text><Text style={{color:ink,fontSize:12,fontWeight:'900'}}>{loaded?count:'—'}</Text></View>})}
    </View>
    <View style={{backgroundColor:'#E7EAE1',borderRadius:19,padding:17,gap:13}}>
     <Text style={{color:ink,fontSize:15,fontWeight:'900'}}>Signals worth a look</Text>
     <Signal icon="bulb-outline" title="Content opportunities" value={loaded?String(counts.requests):'—'} note="Possible topics and requests"/>
     <View style={{height:1,backgroundColor:'#D4DCD2'}}/>
     <Signal icon="help-circle-outline" title="Questions to answer" value={loaded?String(counts.questions):'—'} note="Audience curiosity and gaps"/>
     <View style={{height:1,backgroundColor:'#D4DCD2'}}/>
     <Signal icon="alert-circle-outline" title="Needs interpretation" value={loaded?String(counts.unclear):'—'} note="Not matched to a simple label"/>
    </View>
    <View style={{backgroundColor:'#183A34',borderRadius:19,padding:17,gap:8}}>
     <Text style={{color:'#B8D9CA',fontSize:9,fontWeight:'900',letterSpacing:1}}>THE SAFESPACE PRINCIPLE</Text>
     <Text style={{color:'#FFFFFF',fontSize:18,lineHeight:23,fontWeight:'900'}}>Understand first. Act with context.</Text>
     <Text style={{color:'#C4D7CE',fontSize:11,lineHeight:17}}>Criticism is not automatically harassment. No automatic deletion, replies or moderation actions are performed.</Text>
    </View>
   </View>
  </View>
  <View style={{backgroundColor:'#E9E7DD',borderRadius:14,padding:13,flexDirection:'row',gap:9,alignItems:'flex-start'}}><Ionicons name="information-circle-outline" color="#7B806F" size={16}/><Text style={{color:'#777D70',fontSize:10,lineHeight:16,flex:1}}>Prototype limitation: labels are keyword-based suggestions, not AI sentiment analysis. Manual comment entry only; no YouTube or Instagram connection. Review every original comment before acting.</Text></View>
  <Modal visible={modal} transparent animationType="slide" onRequestClose={()=>setModal(false)}><View style={{flex:1,backgroundColor:'#10201F99',justifyContent:'flex-end'}}><View style={{backgroundColor:'#FFFEFA',borderTopLeftRadius:25,borderTopRightRadius:25,padding:22,gap:13}}>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View style={{gap:4}}><Eyebrow>NEW AUDIENCE SIGNAL</Eyebrow><Text style={{color:ink,fontSize:23,fontWeight:'900'}}>Add feedback</Text></View><TouchableOpacity onPress={()=>setModal(false)}><Ionicons name="close-circle-outline" size={27} color="#75827A"/></TouchableOpacity></View>
   <Text style={{color:muted,fontSize:11,lineHeight:17}}>Only add comments you are authorised to use. Avoid private or sensitive personal information.</Text>
   <Text style={{color:'#344A43',fontSize:10,fontWeight:'900',letterSpacing:.8}}>COMMENT</Text><TextInput value={comment} onChangeText={setComment} multiline placeholder="Paste or type an audience comment…" placeholderTextColor="#98A19A" textAlignVertical="top" style={{minHeight:110,backgroundColor:'#F1F1E9',borderColor:'#E0E3D9',borderWidth:1,borderRadius:13,padding:13,color:'#213632',fontSize:13}}/>
   <Text style={{color:'#344A43',fontSize:10,fontWeight:'900',letterSpacing:.8}}>SOURCE (OPTIONAL)</Text><TextInput value={source} onChangeText={setSource} placeholder="e.g. Video title or post" placeholderTextColor="#98A19A" style={{minHeight:47,backgroundColor:'#F1F1E9',borderColor:'#E0E3D9',borderWidth:1,borderRadius:12,paddingHorizontal:13,color:'#213632',fontSize:13}}/>
   <TouchableOpacity onPress={add} style={{minHeight:51,backgroundColor:teal,borderRadius:13,alignItems:'center',justifyContent:'center'}}><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:12}}>Save to feedback inbox</Text></TouchableOpacity>
   <TouchableOpacity onPress={()=>setModal(false)} style={{minHeight:36,alignItems:'center',justifyContent:'center'}}><Text style={{color:'#7B8981',fontSize:12,fontWeight:'800'}}>Cancel</Text></TouchableOpacity>
  </View></View></Modal>
 </ScrollView>
}
function Summary({icon,label,value,note,tint}:{icon:React.ComponentProps<typeof Ionicons>['name'];label:string;value:string;note:string;tint:string}){return <View style={{flex:1,minWidth:145,backgroundColor:'#FFFEFA',borderColor:'#E2E3DA',borderWidth:1,borderRadius:17,padding:14,gap:7}}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{color:'#78857D',fontSize:8,fontWeight:'900',letterSpacing:.8}}>{label}</Text><View style={{width:29,height:29,borderRadius:10,backgroundColor:tint,alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} color={teal} size={16}/></View></View><Text style={{color:ink,fontSize:27,fontWeight:'900',letterSpacing:-1}}>{value}</Text><Text style={{color:muted,fontSize:9}}>{note}</Text></View>}
function HeroMetric({value,label,tint}:{value:string;label:string;tint:string}){return <View style={{minWidth:105,flex:1,backgroundColor:tint,borderWidth:1,borderColor:'#557365',borderRadius:16,padding:15,justifyContent:'center',gap:7}}><Text style={{color:'#FFFFFF',fontSize:30,fontWeight:'900',letterSpacing:-1}}>{value}</Text><Text style={{color:'#C5D9CE',fontSize:8,fontWeight:'900',letterSpacing:.8}}>{label}</Text></View>}
function MiniPill({text}:{text:string}){return <View style={{borderWidth:1,borderColor:'#54796D',borderRadius:20,paddingHorizontal:10,paddingVertical:7}}><Text style={{color:'#BBD6C9',fontSize:8,fontWeight:'900',letterSpacing:.7}}>{text}</Text></View>}
function Surface({children}:{children:React.ReactNode}){return <View style={{backgroundColor:'#FFFEFA',borderColor:'#E2E3DA',borderWidth:1,borderRadius:17,padding:16,gap:10}}>{children}</View>}
function Signal({icon,title,value,note}:{icon:React.ComponentProps<typeof Ionicons>['name'];title:string;value:string;note:string}){return <View style={{flexDirection:'row',alignItems:'center',gap:10}}><View style={{width:34,height:34,borderRadius:11,backgroundColor:'#F8FAF4',alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} color={teal} size={17}/></View><View style={{flex:1,gap:3}}><Text style={{color:'#344A42',fontSize:11,fontWeight:'900'}}>{title}</Text><Text style={{color:'#78847C',fontSize:9,lineHeight:13}}>{note}</Text></View><Text style={{color:ink,fontSize:20,fontWeight:'900'}}>{value}</Text></View>}
