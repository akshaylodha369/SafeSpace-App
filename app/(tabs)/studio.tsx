import React,{useEffect,useMemo,useState} from 'react';
import {Alert,Modal,ScrollView,Text,TextInput,TouchableOpacity,View,useWindowDimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Ionicons} from '@expo/vector-icons';
import {C} from '../../src/theme';
import {HeaderActions,Eyebrow,ActionButton,Tag} from '../../src/components';
type Kind='Question'|'Suggestion'|'Positive'|'Critical'|'Needs review';
type Entry={id:string;text:string;source:string;kind:Kind;reviewed:boolean;createdAt:string};
const KEY='safespace.creator-studio.feedback.v1';
const words:Partial<Record<Kind,string[]>>={Question:['how ','when ','where ','why ','what ','?','can you','could you'],Suggestion:['please make','you should','would love','please do','request','tutorial','cover ','make a video'],Positive:['love','great','amazing','helpful','thank','awesome','best ','good job'],Critical:['disagree','not useful','confusing','didn’t like',"didn't like",'wrong','improve','disappointed']};
function classify(text:string):Kind{const v=text.toLowerCase();for(const k of ['Question','Suggestion','Positive','Critical'] as Kind[])if((words[k]??[]).some(w=>v.includes(w)))return k;return 'Needs review'}
const color=(k:Kind)=>k==='Positive'?'#397D68':k==='Suggestion'?'#527C8B':k==='Critical'?'#C8796D':k==='Question'?'#267666':'#A87935';
export default function CreatorStudio(){
 const {width}=useWindowDimensions(),wide=width>=900;
 const [entries,setEntries]=useState<Entry[]>([]),[loaded,setLoaded]=useState(false),[modal,setModal]=useState(false),[comment,setComment]=useState(''),[source,setSource]=useState(''),[filter,setFilter]=useState<'All'|Kind>('All');
 useEffect(()=>{let active=true;AsyncStorage.getItem(KEY).then(raw=>{if(active&&raw){try{setEntries(JSON.parse(raw) as Entry[])}catch{setEntries([])}}}).catch(()=>{}).finally(()=>{if(active)setLoaded(true)});return()=>{active=false}},[]);
 useEffect(()=>{if(loaded)AsyncStorage.setItem(KEY,JSON.stringify(entries)).catch(()=>Alert.alert('Could not save','Your device could not save this feedback right now.'))},[entries,loaded]);
 const counts=useMemo(()=>({total:entries.length,open:entries.filter(x=>!x.reviewed).length,requests:entries.filter(x=>x.kind==='Suggestion').length,questions:entries.filter(x=>x.kind==='Question').length}),[entries]);
 const visible=useMemo(()=>entries.filter(x=>filter==='All'||x.kind===filter),[entries,filter]);
 function add(){const clean=comment.trim();if(clean.length<3){Alert.alert('Add more context','Enter a comment with at least 3 characters.');return}setEntries(v=>[{id:Date.now().toString(),text:clean,source:source.trim()||'Manually added',kind:classify(clean),reviewed:false,createdAt:new Date().toISOString()},...v]);setComment('');setSource('');setModal(false)}
 return <ScrollView style={{flex:1,backgroundColor:'#F1F0E9'}} contentContainerStyle={{paddingHorizontal:wide?34:18,paddingTop:24,paddingBottom:112,gap:22,width:'100%',maxWidth:1440,alignSelf:'center'}}>
  <HeaderActions/>
  <View style={{flexDirection:wide?'row':'column',justifyContent:'space-between',alignItems:wide?'flex-end':'flex-start',gap:15}}>
   <View style={{gap:8,flex:1}}><Eyebrow>SAFESPACE / CREATOR INTELLIGENCE</Eyebrow><Text style={{color:'#192E2C',fontSize:wide?39:32,lineHeight:wide?46:38,fontWeight:'900',letterSpacing:-1.5}}>Your community.{ '\n' }Seen more clearly.</Text><Text style={{color:'#697870',fontSize:13,lineHeight:20,maxWidth:550}}>A thoughtful workspace to understand audience feedback, surface recurring requests and keep moderation decisions human-led.</Text></View>
   <TouchableOpacity onPress={()=>setModal(true)} style={{backgroundColor:'#1C6257',borderRadius:13,paddingHorizontal:17,paddingVertical:14,flexDirection:'row',alignItems:'center',gap:9}}><Ionicons name="add" size={18} color="#FFFFFF"/><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:12}}>Add feedback</Text></TouchableOpacity>
  </View>
  <View style={{backgroundColor:'#172F2D',borderRadius:23,padding:wide?25:19,flexDirection:wide?'row':'column',gap:20,overflow:'hidden'}}>
   <View style={{flex:1,gap:11}}>
    <Tag label="COMMUNITY HEALTH WORKSPACE" color="#B7DCCE"/>
    <Text style={{color:'#FFFFFF',fontSize:wide?26:22,lineHeight:29,fontWeight:'900',letterSpacing:-.5}}>Listen beyond the{ '\n' }comment count.</Text>
    <Text style={{color:'#C8D9D1',fontSize:12,lineHeight:19,maxWidth:460}}>Bring feedback into one place. Separate questions, suggestions and criticism — then review the context before deciding what it means.</Text>
    <Text style={{color:'#9DBBB0',fontSize:10,fontWeight:'800',letterSpacing:.7}}>MANUAL INPUT  ·  HUMAN REVIEW  ·  PRIVATE WORKSPACE</Text>
   </View>
   <View style={{flexDirection:'row',gap:8,flexWrap:'wrap',alignItems:'stretch',justifyContent:wide?'flex-end':'flex-start'}}>
    <HeroStat value={loaded?String(counts.total):'—'} label="FEEDBACK ITEMS"/>
    <HeroStat value={loaded?String(counts.open):'—'} label="AWAITING REVIEW"/>
   </View>
  </View>
  <View style={{flexDirection:wide?'row':'column',gap:16,alignItems:'stretch'}}>
   <View style={{flex:1.8,minWidth:0,gap:13}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View style={{gap:3}}><Text style={{color:'#1A302D',fontSize:19,fontWeight:'900',letterSpacing:-.4}}>Feedback stream</Text><Text style={{color:'#78857D',fontSize:11}}>Every item deserves context.</Text></View><Text style={{color:'#77857D',fontSize:10,fontWeight:'800'}}>{visible.length} ITEMS</Text></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7}}>
     {(['All','Needs review','Suggestion','Question','Positive','Critical'] as const).map(k=><TouchableOpacity key={k} onPress={()=>setFilter(k)} style={{paddingHorizontal:13,paddingVertical:9,borderRadius:22,backgroundColor:filter===k?'#1B3431':'#FFFEFA',borderWidth:1,borderColor:filter===k?'#1B3431':'#E0E3D9'}}><Text style={{color:filter===k?'#FFFFFF':'#6C7A72',fontSize:10,fontWeight:'900'}}>{k}</Text></TouchableOpacity>)}
    </ScrollView>
    {!loaded?<Surface><Text style={{color:'#738078',fontSize:12}}>Loading saved feedback…</Text></Surface>:visible.length===0?<Surface><View style={{width:48,height:48,borderRadius:15,backgroundColor:'#E0EEE6',alignItems:'center',justifyContent:'center'}}><Ionicons name="chatbubbles-outline" size={23} color="#287565"/></View><Text style={{color:'#1B302D',fontSize:17,fontWeight:'900'}}>{entries.length===0?'Your listening space is ready':'Nothing in this view yet'}</Text><Text style={{color:'#718078',fontSize:12,lineHeight:19}}>{entries.length===0?'Add feedback you are authorised to use. SafeSpace will organise it into a first-pass review queue.':'Try a different filter or add another item.'}</Text><TouchableOpacity onPress={()=>setModal(true)} style={{alignSelf:'flex-start',backgroundColor:'#1C6257',borderRadius:11,paddingHorizontal:15,paddingVertical:12}}><Text style={{color:'#FFFFFF',fontSize:11,fontWeight:'900'}}>Add first feedback  →</Text></TouchableOpacity></Surface>:visible.map(item=><Surface key={item.id} style={{gap:12}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8}}><Tag label={item.kind.toUpperCase()} color={color(item.kind)}/><Text style={{color:item.reviewed?'#43806D':'#A87935',fontSize:10,fontWeight:'800'}}>{item.reviewed?'REVIEWED':'NEEDS REVIEW'}</Text></View>
     <Text style={{color:'#213632',fontSize:14,lineHeight:22,fontWeight:'600'}}>{item.text}</Text>
     <View style={{height:1,backgroundColor:'#E9E9E1'}}/>
     <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}><Text numberOfLines={1} style={{color:'#859088',fontSize:10,flex:1}}>{item.source}  ·  {new Date(item.createdAt).toLocaleDateString()}</Text><TouchableOpacity onPress={()=>setEntries(v=>v.map(x=>x.id===item.id?{...x,reviewed:!x.reviewed}:x))} style={{paddingHorizontal:11,paddingVertical:8,borderRadius:9,backgroundColor:item.reviewed?'#F0F0E9':'#E0EEE6'}}><Text style={{color:item.reviewed?'#697870':'#246B5B',fontSize:10,fontWeight:'900'}}>{item.reviewed?'Reopen':'Mark reviewed'}</Text></TouchableOpacity></View>
    </Surface>)}
   </View>
   <View style={{flex:1,minWidth:wide?250:0,gap:13}}>
    <Text style={{color:'#1A302D',fontSize:19,fontWeight:'900',letterSpacing:-.4}}>Audience signals</Text>
    <View style={{backgroundColor:'#E5E9DF',borderRadius:18,padding:16,gap:13}}>
     <Signal icon="bulb-outline" title="Content opportunities" value={loaded?String(counts.requests):'—'} note="Suggestions picked up by simple keyword rules"/>
     <View style={{height:1,backgroundColor:'#D3DCD2'}}/>
     <Signal icon="help-circle-outline" title="Open questions" value={loaded?String(counts.questions):'—'} note="Questions awaiting a creator's attention"/>
     <View style={{height:1,backgroundColor:'#D3DCD2'}}/>
     <Signal icon="eye-outline" title="Needs interpretation" value={loaded?String(entries.filter(x=>x.kind==='Needs review').length):'—'} note="Items not matched to a simple category"/>
    </View>
    <View style={{backgroundColor:'#FFFEFA',borderColor:'#E2E3DA',borderWidth:1,borderRadius:18,padding:16,gap:9}}>
     <View style={{flexDirection:'row',alignItems:'center',gap:8}}><Ionicons name="sparkles-outline" color="#B17D42" size={17}/><Text style={{color:'#253B35',fontSize:13,fontWeight:'900'}}>A note on intelligence</Text></View>
     <Text style={{color:'#748178',fontSize:11,lineHeight:18}}>These labels are keyword-based suggestions, not AI sentiment analysis. They can miss sarcasm, language nuance and context. Always review the original comment.</Text>
    </View>
    <View style={{backgroundColor:'#1D3934',borderRadius:18,padding:16,gap:8}}>
     <Text style={{color:'#B8D9CA',fontSize:9,fontWeight:'900',letterSpacing:1}}>YOUR MODERATION PRINCIPLE</Text>
     <Text style={{color:'#FFFFFF',fontSize:16,lineHeight:22,fontWeight:'900'}}>Understand first. Act with context.</Text>
     <Text style={{color:'#C4D7CE',fontSize:11,lineHeight:17}}>No automatic deletion, replies or moderation actions are performed.</Text>
    </View>
   </View>
  </View>
  <Text style={{color:'#8A948D',fontSize:10,lineHeight:16,textAlign:'center'}}>Local prototype · Manual comment entry · Saved on this device · No YouTube or Instagram connection in this version.</Text>
  <Modal visible={modal} transparent animationType="slide" onRequestClose={()=>setModal(false)}><View style={{flex:1,backgroundColor:'#10201F99',justifyContent:'flex-end'}}><View style={{backgroundColor:'#FFFEFA',borderTopLeftRadius:24,borderTopRightRadius:24,padding:22,gap:13}}>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View style={{gap:4}}><Eyebrow>NEW AUDIENCE SIGNAL</Eyebrow><Text style={{color:'#1A302D',fontSize:22,fontWeight:'900'}}>Add feedback</Text></View><TouchableOpacity onPress={()=>setModal(false)}><Ionicons name="close-circle-outline" size={27} color="#75827A"/></TouchableOpacity></View>
   <Text style={{color:'#718078',fontSize:11,lineHeight:17}}>Only add comments you are authorised to use. Avoid private or sensitive personal information.</Text>
   <Text style={{color:'#344A43',fontSize:10,fontWeight:'900',letterSpacing:.8}}>COMMENT</Text><TextInput value={comment} onChangeText={setComment} multiline placeholder="Paste or type an audience comment…" placeholderTextColor="#98A19A" textAlignVertical="top" style={{minHeight:110,backgroundColor:'#F1F1E9',borderColor:'#E0E3D9',borderWidth:1,borderRadius:12,padding:13,color:'#213632',fontSize:13}}/>
   <Text style={{color:'#344A43',fontSize:10,fontWeight:'900',letterSpacing:.8}}>SOURCE (OPTIONAL)</Text><TextInput value={source} onChangeText={setSource} placeholder="e.g. Video title or post" placeholderTextColor="#98A19A" style={{minHeight:47,backgroundColor:'#F1F1E9',borderColor:'#E0E3D9',borderWidth:1,borderRadius:12,paddingHorizontal:13,color:'#213632',fontSize:13}}/>
   <TouchableOpacity onPress={add} style={{minHeight:50,backgroundColor:'#1C6257',borderRadius:12,alignItems:'center',justifyContent:'center'}}><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:12}}>Save to feedback stream</Text></TouchableOpacity>
   <TouchableOpacity onPress={()=>setModal(false)} style={{minHeight:38,alignItems:'center',justifyContent:'center'}}><Text style={{color:'#7B8981',fontSize:12,fontWeight:'800'}}>Cancel</Text></TouchableOpacity>
  </View></View></Modal>
 </ScrollView>
}
function Surface({children,style}:{children:React.ReactNode;style?:object}){return <View style={[{backgroundColor:'#FFFEFA',borderColor:'#E2E3DA',borderWidth:1,borderRadius:17,padding:16,gap:10},style]}>{children}</View>}
function HeroStat({value,label}:{value:string;label:string}){return <View style={{minWidth:112,flex:1,backgroundColor:'#24433D',borderWidth:1,borderColor:'#42665B',borderRadius:15,padding:14,justifyContent:'center',gap:7}}><Text style={{color:'#FFFFFF',fontSize:29,fontWeight:'900'}}>{value}</Text><Text style={{color:'#B9D1C6',fontSize:9,fontWeight:'900',letterSpacing:.7}}>{label}</Text></View>}
function Signal({icon,title,value,note}:{icon:React.ComponentProps<typeof Ionicons>['name'];title:string;value:string;note:string}){return <View style={{flexDirection:'row',alignItems:'center',gap:10}}><View style={{width:35,height:35,borderRadius:11,backgroundColor:'#F8FAF4',alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} color="#2C7664" size={18}/></View><View style={{flex:1,gap:3}}><Text style={{color:'#344A42',fontSize:11,fontWeight:'900'}}>{title}</Text><Text style={{color:'#78847C',fontSize:9,lineHeight:13}}>{note}</Text></View><Text style={{color:'#1B3731',fontSize:21,fontWeight:'900'}}>{value}</Text></View>}
