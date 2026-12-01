import React,{useCallback,useState} from 'react';
import {View,Text,TouchableOpacity,ScrollView,useWindowDimensions} from 'react-native';
import {router,useFocusEffect} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {C} from '../../src/theme';
import {HeaderActions,Panel,ActionButton,Tag} from '../../src/components';
import {getWorkspaceSummary,Incident} from '../../src/data/store';

export default function Home(){
 const {width}=useWindowDimensions();
 const wide=width>=760;
 const [data,setData]=useState<{incidents:Incident[];totalEvidence:number;open:number}>({incidents:[],totalEvidence:0,open:0});
 const [ready,setReady]=useState(false);
 const refresh=useCallback(async()=>{try{setData(await getWorkspaceSummary())}finally{setReady(true)}},[]);
 useFocusEffect(useCallback(()=>{refresh()},[refresh]));
 return <ScrollView style={{flex:1,backgroundColor:'#F3F0E8'}} contentContainerStyle={{paddingHorizontal:wide?36:20,paddingTop:wide?30:22,paddingBottom:110,gap:wide?26:20,width:'100%',maxWidth:1240,alignSelf:'center'}}>
  <HeaderActions/>
  <View style={{flexDirection:wide?'row':'column',alignItems:wide?'flex-end':'flex-start',justifyContent:'space-between',gap:18}}>
   <View style={{gap:9,flex:1}}>
    <Text style={{color:'#6A7972',fontSize:10,fontWeight:'900',letterSpacing:2}}>YOUR PRIVATE DIGITAL WELLBEING SPACE</Text>
    <Text style={{color:'#142B29',fontSize:wide?43:34,lineHeight:wide?49:40,fontWeight:'900',letterSpacing:-1.8}}>Take back your{ '\n' }space online.</Text>
    <Text style={{color:'#64736D',fontSize:14,lineHeight:22,maxWidth:510}}>Understand difficult interactions, keep important context together, and choose what happens next — on your terms.</Text>
   </View>
   <View style={{flexDirection:'row',gap:9,alignItems:'center'}}>
    <View style={{width:9,height:9,borderRadius:8,backgroundColor:'#3C927B'}}/>
    <Text style={{color:'#45675D',fontSize:11,fontWeight:'800'}}>PRIVATE BY DESIGN</Text>
   </View>
  </View>
  <View style={{backgroundColor:'#142E2B',borderRadius:25,padding:wide?28:21,overflow:'hidden',gap:18,flexDirection:wide?'row':'column',alignItems:wide?'center':'stretch'}}>
   <View style={{flex:1,gap:13,zIndex:1}}>
    <Tag label="YOUR PERSONAL SHIELD" color="#A8D8C7"/>
    <Text style={{color:'#FFFFFF',fontSize:wide?29:25,lineHeight:wide?36:31,fontWeight:'900',letterSpacing:-.7}}>A clearer next step{ '\n' }starts here.</Text>
    <Text style={{color:'#D2E0D9',fontSize:13,lineHeight:20,maxWidth:440}}>Review a message or online interaction. Get a structured view of possible warning signs — without losing the context.</Text>
    <View style={{flexDirection:wide?'row':'column',gap:9,marginTop:3}}>
     <ActionButton title="Review an interaction" onPress={()=>router.push('/(tabs)/review')} icon="scan-outline"/>
     <ActionButton title="Create a private record" onPress={()=>router.push('/incident/new')} secondary icon="add-outline"/>
    </View>
    <Text style={{color:'#AFC7BC',fontSize:10,lineHeight:15}}>Your choices stay yours. No automatic reporting, posting or blocking.</Text>
   </View>
   <View style={{width:wide?300:'100%',minHeight:wide?235:188,justifyContent:'center',alignItems:'center'}}>
    <View style={{position:'absolute',width:205,height:205,borderRadius:110,borderWidth:1,borderColor:'#5A9382',opacity:.35}}/>
    <View style={{position:'absolute',width:160,height:160,borderRadius:90,borderWidth:1,borderColor:'#5A9382',opacity:.45}}/>
    <View style={{width:112,height:112,borderRadius:35,backgroundColor:'#D6E9DF',alignItems:'center',justifyContent:'center',transform:[{rotate:'-7deg'}]}}>
     <Ionicons name="shield-checkmark" size={57} color="#1B6255"/>
    </View>
    <View style={{position:'absolute',right:wide?12:24,top:18,backgroundColor:'#F2E9D7',borderRadius:14,padding:11,flexDirection:'row',alignItems:'center',gap:7}}>
     <Ionicons name="lock-closed" color="#7C633D" size={14}/><Text style={{color:'#655339',fontSize:10,fontWeight:'900'}}>YOUR SPACE</Text>
    </View>
    <View style={{position:'absolute',left:wide?0:12,bottom:13,backgroundColor:'#DCEDE6',borderRadius:14,padding:11,flexDirection:'row',alignItems:'center',gap:7}}>
     <Ionicons name="leaf" color="#267361" size={15}/><Text style={{color:'#285E51',fontSize:10,fontWeight:'900'}}>YOU'RE IN CONTROL</Text>
    </View>
   </View>
  </View>
  <View style={{flexDirection:wide?'row':'column',gap:12}}>
   <Stat label="OPEN RECORDS" value={ready?String(data.open):'—'} detail="Incidents you're tracking" icon="folder-open-outline"/>
   <Stat label="SAVED EVIDENCE" value={ready?String(data.totalEvidence):'—'} detail="Items kept in your records" icon="file-tray-full-outline"/>
   <Stat label="YOUR CONTROL" value="100%" detail="You decide what action to take" icon="hand-left-outline"/>
  </View>
  <View style={{flexDirection:wide?'row':'column',gap:18,alignItems:'stretch'}}>
   <View style={{flex:1,gap:12}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
     <View style={{gap:4}}><Text style={{color:'#18312E',fontSize:20,fontWeight:'900',letterSpacing:-.5}}>Your private records</Text><Text style={{color:'#728079',fontSize:11}}>A clear timeline of what matters.</Text></View>
     <TouchableOpacity onPress={()=>router.push('/(tabs)/vault')}><Text style={{color:'#237666',fontSize:11,fontWeight:'900'}}>VIEW ALL  ↗</Text></TouchableOpacity>
    </View>
    {data.incidents.length===0?<View style={{backgroundColor:'#FFFEFA',borderWidth:1,borderColor:'#E3E3D9',borderRadius:18,padding:20,gap:10}}>
      <View style={{width:42,height:42,borderRadius:14,backgroundColor:'#E2EEE7',alignItems:'center',justifyContent:'center'}}><Ionicons name="archive-outline" size={22} color="#287564"/></View>
      <Text style={{color:'#1A302D',fontSize:16,fontWeight:'900'}}>Your timeline starts when you need it.</Text>
      <Text style={{color:'#718078',fontSize:12,lineHeight:19}}>Create a private record if you want to keep details and supporting material organised.</Text>
      <TouchableOpacity onPress={()=>router.push('/incident/new')} style={{alignSelf:'flex-start',backgroundColor:'#1C6558',borderRadius:11,paddingHorizontal:15,paddingVertical:12}}><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:11}}>Create a record  →</Text></TouchableOpacity>
     </View>:data.incidents.slice(0,3).map(i=><TouchableOpacity key={i.id} onPress={()=>router.push({pathname:'/incident/[id]',params:{id:i.id}})} style={{backgroundColor:'#FFFEFA',borderWidth:1,borderColor:'#E3E3D9',borderRadius:15,padding:15,gap:7}}>
      <View style={{flexDirection:'row',justifyContent:'space-between'}}><Tag label={i.status.toUpperCase()}/><Text style={{color:'#7B8982',fontSize:10}}>{new Date(i.updatedAt).toLocaleDateString()}</Text></View><Text style={{color:'#1A302D',fontSize:15,fontWeight:'900'}}>{i.title}</Text><Text style={{color:'#718078',fontSize:11}}>{i.platform} · {i.evidence.length} saved items</Text>
     </TouchableOpacity>)}
   </View>
   <View style={{width:wide?340:'100%',backgroundColor:'#E8EAE1',borderRadius:20,padding:18,gap:13}}>
    <Text style={{color:'#203A35',fontSize:16,fontWeight:'900'}}>Your toolkit</Text>
    <Tool icon="scan-outline" title="Review a message" desc="Look at context and possible warning signs" onPress={()=>router.push('/(tabs)/review')}/>
    <Tool icon="document-text-outline" title="Prepare a report" desc="Build an editable factual summary" onPress={()=>router.push('/complaint')}/>
    <Tool icon="book-outline" title="Learn a safety skill" desc="Practical, short guides" onPress={()=>router.push('/(tabs)/learn')}/>
    <Tool icon="chatbubble-ellipses-outline" title="Creator Studio" desc="Organise audience feedback" onPress={()=>router.push('/(tabs)/studio')}/>
   </View>
  </View>
  <Text style={{color:'#839088',fontSize:10,lineHeight:16,textAlign:'center'}}>SafeSpace is an independent companion, not an emergency service or legal adviser. This version stores records locally; data is not encrypted at rest or automatically backed up.</Text>
 </ScrollView>
}
function Stat({label,value,detail,icon}:{label:string;value:string;detail:string;icon:React.ComponentProps<typeof Ionicons>['name']}){return <View style={{flex:1,minWidth:150,backgroundColor:'#FFFEFA',borderColor:'#E3E3D9',borderWidth:1,borderRadius:16,padding:16,gap:7}}><Ionicons name={icon} size={19} color="#267666"/><Text style={{color:'#18312E',fontSize:27,fontWeight:'900',letterSpacing:-1}}>{value}</Text><Text style={{color:'#51665D',fontSize:9,fontWeight:'900',letterSpacing:1}}>{label}</Text><Text style={{color:'#87928B',fontSize:10}}>{detail}</Text></View>}
function Tool({icon,title,desc,onPress}:{icon:React.ComponentProps<typeof Ionicons>['name'];title:string;desc:string;onPress:()=>void}){return <TouchableOpacity onPress={onPress} style={{flexDirection:'row',alignItems:'center',gap:11,paddingVertical:7}}><View style={{width:36,height:36,borderRadius:12,backgroundColor:'#FFFEFA',alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} color="#267666" size={18}/></View><View style={{flex:1,gap:3}}><Text style={{color:'#203A35',fontSize:12,fontWeight:'900'}}>{title}</Text><Text style={{color:'#75837B',fontSize:10}}>{desc}</Text></View><Ionicons name="arrow-forward-outline" color="#718078" size={16}/></TouchableOpacity>}
