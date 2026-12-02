import React,{useCallback,useState} from 'react';
import {View,Text,TouchableOpacity,ScrollView,useWindowDimensions} from 'react-native';
import {router,useFocusEffect} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {HeaderActions,Tag} from '../../src/components';
import {getWorkspaceSummary,Incident} from '../../src/data/store';

const ink='#142B2B',muted='#718078',teal='#216C5D',paper='#F3F0E8',line='#E3E4DA';
export default function Home(){
 const {width}=useWindowDimensions(),wide=width>=900,tablet=width>=650;
 const [data,setData]=useState<{incidents:Incident[];totalEvidence:number;open:number}>({incidents:[],totalEvidence:0,open:0});
 const [ready,setReady]=useState(false);
 const refresh=useCallback(async()=>{try{setData(await getWorkspaceSummary())}finally{setReady(true)}},[]);
 useFocusEffect(useCallback(()=>{refresh()},[refresh]));
 return <ScrollView style={{flex:1,backgroundColor:paper}} contentContainerStyle={{paddingHorizontal:wide?42:20,paddingTop:wide?30:20,paddingBottom:112,gap:24,width:'100%',maxWidth:1360,alignSelf:'center'}}>
  <HeaderActions/>
  <View style={{flexDirection:wide?'row':'column',justifyContent:'space-between',alignItems:wide?'flex-end':'flex-start',gap:16}}>
   <View style={{gap:9,flex:1}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:8}}><View style={{width:7,height:7,borderRadius:8,backgroundColor:'#3C927B'}}/><Text style={{color:'#58736A',fontSize:10,fontWeight:'900',letterSpacing:2}}>YOUR SPACE, ON YOUR TERMS</Text></View>
    <Text style={{color:ink,fontSize:wide?49:36,lineHeight:wide?54:42,fontWeight:'900',letterSpacing:-2}}>The internet is{ '\n' }yours to navigate.</Text>
    <Text style={{color:'#66766F',fontSize:14,lineHeight:22,maxWidth:520}}>A calmer way to make sense of difficult interactions, keep your context together, and decide what comes next.</Text>
   </View>
   <View style={{backgroundColor:'#E3EBE3',borderRadius:16,paddingHorizontal:14,paddingVertical:11,flexDirection:'row',alignItems:'center',gap:8}}><Ionicons name="lock-closed" size={14} color="#276858"/><Text style={{color:'#315E50',fontSize:10,fontWeight:'900',letterSpacing:.6}}>PRIVATE WORKSPACE</Text></View>
  </View>
  <View style={{backgroundColor:'#142E2B',borderRadius:28,minHeight:wide?330:0,overflow:'hidden',flexDirection:wide?'row':'column',padding:wide?32:22,gap:22}}>
   <View style={{flex:1,justifyContent:'center',gap:15,zIndex:2}}>
    <View style={{alignSelf:'flex-start',borderWidth:1,borderColor:'#52786D',borderRadius:30,paddingHorizontal:12,paddingVertical:7}}><Text style={{color:'#B8D8CA',fontSize:9,fontWeight:'900',letterSpacing:1.4}}>PERSONAL SHIELD  /  01</Text></View>
    <Text style={{color:'#F7F5ED',fontSize:wide?34:28,lineHeight:wide?40:34,fontWeight:'900',letterSpacing:-1.2}}>Pause. Understand.{ '\n' }Choose your next move.</Text>
    <Text style={{color:'#C7D8D0',fontSize:13,lineHeight:21,maxWidth:440}}>Review an interaction with its context intact. Spot possible warning signs without jumping to conclusions.</Text>
    <View style={{flexDirection:tablet?'row':'column',gap:9,marginTop:5}}>
     <TouchableOpacity onPress={()=>router.push('/(tabs)/review')} style={{backgroundColor:'#DDECE3',paddingHorizontal:17,paddingVertical:14,borderRadius:13,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:9}}><Ionicons name="scan-outline" color="#1B5B4D" size={17}/><Text style={{color:'#1B5145',fontSize:12,fontWeight:'900'}}>Review an interaction</Text><Ionicons name="arrow-forward" color="#1B5B4D" size={15}/></TouchableOpacity>
     <TouchableOpacity onPress={()=>router.push('/incident/new')} style={{borderColor:'#64857A',borderWidth:1,paddingHorizontal:16,paddingVertical:13,borderRadius:13,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8}}><Ionicons name="add" color="#F3F2E9" size={17}/><Text style={{color:'#F3F2E9',fontSize:12,fontWeight:'800'}}>Create a private record</Text></TouchableOpacity>
    </View>
    <Text style={{color:'#A9C4B8',fontSize:10}}>No automatic reporting, posting or blocking. You stay in control.</Text>
   </View>
   <View style={{flex:wide?0.85:1,minHeight:wide?255:205,alignItems:'center',justifyContent:'center'}}>
    <View style={{position:'absolute',width:250,height:250,borderRadius:150,borderWidth:1,borderColor:'#477568',opacity:.55}}/>
    <View style={{position:'absolute',width:205,height:205,borderRadius:120,borderWidth:1,borderColor:'#477568',opacity:.7}}/>
    <View style={{position:'absolute',width:160,height:160,borderRadius:100,backgroundColor:'#1C4940'}}/>
    <View style={{width:112,height:112,borderRadius:34,backgroundColor:'#DDECE3',alignItems:'center',justifyContent:'center',transform:[{rotate:'-8deg'}]}}><Ionicons name="shield-checkmark" size={59} color="#1D6554"/></View>
    <View style={{position:'absolute',right:wide?0:5,top:12,backgroundColor:'#F3E9D6',borderRadius:13,paddingHorizontal:12,paddingVertical:10,flexDirection:'row',alignItems:'center',gap:7}}><Ionicons name="eye-off-outline" size={15} color="#7D6746"/><Text style={{color:'#65543A',fontSize:9,fontWeight:'900'}}>ONLY YOU</Text></View>
    <View style={{position:'absolute',left:wide?0:4,bottom:12,backgroundColor:'#D8E8DD',borderRadius:13,paddingHorizontal:12,paddingVertical:10,flexDirection:'row',alignItems:'center',gap:7}}><Ionicons name="leaf-outline" size={15} color="#286C59"/><Text style={{color:'#285B4E',fontSize:9,fontWeight:'900'}}>CALM BY DESIGN</Text></View>
   </View>
  </View>
  <View style={{flexDirection:tablet?'row':'column',gap:12}}>
   <Metric icon="folder-open-outline" label="OPEN RECORDS" value={ready?String(data.open):'—'} note="Your ongoing timeline" tint="#E7ECE4"/>
   <Metric icon="albums-outline" label="SAVED EVIDENCE" value={ready?String(data.totalEvidence):'—'} note="Items you chose to keep" tint="#F1E5D9"/>
   <Metric icon="hand-left-outline" label="YOUR DECISIONS" value="100%" note="Every next step is yours" tint="#E4E9EF"/>
  </View>
  <View style={{flexDirection:wide?'row':'column',gap:20,alignItems:'stretch'}}>
   <View style={{flex:1.45,gap:13}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end'}}><View style={{gap:5}}><Text style={{color:ink,fontSize:22,fontWeight:'900',letterSpacing:-.7}}>Your private timeline</Text><Text style={{color:muted,fontSize:12}}>Keep the details together, at your pace.</Text></View><TouchableOpacity onPress={()=>router.push('/(tabs)/vault')}><Text style={{color:teal,fontSize:10,fontWeight:'900',letterSpacing:.6}}>OPEN ARCHIVE  ↗</Text></TouchableOpacity></View>
    {data.incidents.length===0?<View style={{backgroundColor:'#FFFEFA',borderWidth:1,borderColor:line,borderRadius:20,padding:20,gap:11}}>
      <View style={{width:48,height:48,borderRadius:16,backgroundColor:'#E4EEE6',alignItems:'center',justifyContent:'center'}}><Ionicons name="bookmark-outline" size={23} color={teal}/></View>
      <Text style={{color:ink,fontSize:17,fontWeight:'900'}}>A place for the things you want to remember.</Text>
      <Text style={{color:muted,fontSize:12,lineHeight:19,maxWidth:490}}>Nothing needs to be added until you want it to. If an interaction matters to you, create a private record and organise its details here.</Text>
      <TouchableOpacity onPress={()=>router.push('/incident/new')} style={{alignSelf:'flex-start',backgroundColor:teal,borderRadius:12,paddingHorizontal:16,paddingVertical:12,flexDirection:'row',gap:9,alignItems:'center'}}><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:11}}>Create a record</Text><Ionicons name="arrow-forward" color="#FFFFFF" size={14}/></TouchableOpacity>
     </View>:data.incidents.slice(0,3).map(i=><Record key={i.id} item={i}/>)}
   </View>
   <View style={{flex:1,backgroundColor:'#E8EAE1',borderRadius:22,padding:19,gap:14}}>
    <View style={{gap:4}}><Text style={{color:ink,fontSize:18,fontWeight:'900'}}>A little support, when you need it.</Text><Text style={{color:muted,fontSize:11,lineHeight:17}}>Small tools for clearer next steps.</Text></View>
    <Tool icon="scan-outline" title="Review an interaction" desc="Explore context and possible warning signs" onPress={()=>router.push('/(tabs)/review')}/>
    <Tool icon="document-text-outline" title="Prepare a report" desc="Create an editable, factual summary" onPress={()=>router.push('/complaint')}/>
    <Tool icon="book-outline" title="Learn a safety skill" desc="Practical guidance, one step at a time" onPress={()=>router.push('/(tabs)/learn')}/>
    <View style={{height:1,backgroundColor:'#D4DCD2'}}/>
    <TouchableOpacity onPress={()=>router.push('/(tabs)/studio')} style={{backgroundColor:'#183A34',borderRadius:15,padding:15,flexDirection:'row',alignItems:'center',gap:11}}><View style={{width:38,height:38,borderRadius:12,backgroundColor:'#31584D',alignItems:'center',justifyContent:'center'}}><Ionicons name="chatbubbles-outline" color="#D7E8DE" size={19}/></View><View style={{flex:1,gap:3}}><Text style={{color:'#F5F3EA',fontSize:12,fontWeight:'900'}}>Creator Studio</Text><Text style={{color:'#B9D0C5',fontSize:10}}>Understand your audience voice</Text></View><Ionicons name="arrow-forward" color="#D7E8DE" size={16}/></TouchableOpacity>
   </View>
  </View>
  <View style={{backgroundColor:'#E9E7DD',borderRadius:14,padding:13,flexDirection:'row',gap:9,alignItems:'flex-start'}}><Ionicons name="information-circle-outline" color="#7B806F" size={16}/><Text style={{color:'#777D70',fontSize:10,lineHeight:16,flex:1}}>SafeSpace is an independent companion, not an emergency service or legal adviser. This version stores records locally; data is not encrypted at rest or automatically backed up.</Text></View>
 </ScrollView>
}
function Metric({icon,label,value,note,tint}:{icon:React.ComponentProps<typeof Ionicons>['name'];label:string;value:string;note:string;tint:string}){return <View style={{flex:1,minWidth:160,backgroundColor:'#FFFEFA',borderWidth:1,borderColor:line,borderRadius:19,padding:16,gap:8}}><View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text style={{color:'#718078',fontSize:9,fontWeight:'900',letterSpacing:1}}>{label}</Text><View style={{width:32,height:32,borderRadius:11,backgroundColor:tint,alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} size={17} color={teal}/></View></View><Text style={{color:ink,fontSize:30,fontWeight:'900',letterSpacing:-1.3}}>{value}</Text><Text style={{color:muted,fontSize:10}}>{note}</Text></View>}
function Record({item}:{item:Incident}){return <TouchableOpacity onPress={()=>router.push({pathname:'/incident/[id]',params:{id:item.id}})} style={{backgroundColor:'#FFFEFA',borderWidth:1,borderColor:line,borderRadius:17,padding:15,gap:9}}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Tag label={item.status.toUpperCase()}/><Text style={{color:'#849087',fontSize:10}}>{new Date(item.updatedAt).toLocaleDateString()}</Text></View><Text style={{color:ink,fontSize:15,fontWeight:'900'}}>{item.title}</Text><Text style={{color:muted,fontSize:11}}>{item.platform}  ·  {item.evidence.length} saved items</Text></TouchableOpacity>}
function Tool({icon,title,desc,onPress}:{icon:React.ComponentProps<typeof Ionicons>['name'];title:string;desc:string;onPress:()=>void}){return <TouchableOpacity onPress={onPress} style={{flexDirection:'row',alignItems:'center',gap:11,paddingVertical:5}}><View style={{width:36,height:36,borderRadius:12,backgroundColor:'#FFFEFA',alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} color={teal} size={18}/></View><View style={{flex:1,gap:3}}><Text style={{color:ink,fontSize:12,fontWeight:'900'}}>{title}</Text><Text style={{color:muted,fontSize:10}}>{desc}</Text></View><Ionicons name="arrow-forward-outline" color="#849087" size={15}/></TouchableOpacity>}
