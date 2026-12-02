import React,{useCallback,useState} from 'react';
import {View,Text,TouchableOpacity,ScrollView,useWindowDimensions} from 'react-native';
import {router,useFocusEffect} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {HeaderActions} from '../../src/components';
import {getWorkspaceSummary,Incident} from '../../src/data/store';
import {C} from '../../src/theme';

export default function Home(){
 const {width}=useWindowDimensions(),wide=width>=760;
 const [data,setData]=useState<{incidents:Incident[];totalEvidence:number;open:number}>({incidents:[],totalEvidence:0,open:0});
 const [ready,setReady]=useState(false);
 const refresh=useCallback(async()=>{try{setData(await getWorkspaceSummary())}finally{setReady(true)}},[]);
 useFocusEffect(useCallback(()=>{refresh()},[refresh]));
 return <ScrollView style={{flex:1,backgroundColor:C.bg}} contentContainerStyle={{paddingHorizontal:width<360?14:20,paddingTop:18,paddingBottom:112,gap:18,width:'100%',maxWidth:1120,alignSelf:'center'}}>
  <HeaderActions/>
  <View style={{gap:5}}><Text style={{color:C.teal,fontSize:10,fontWeight:'900',letterSpacing:1.6}}>YOUR PRIVATE SPACE</Text><Text style={{color:C.text,fontSize:width<360?28:33,lineHeight:39,fontWeight:'900',letterSpacing:-1.2}}>A little more clarity.</Text><Text style={{color:C.muted,fontSize:12}}>Your space. Your pace. Your choices.</Text></View>
  <View style={{backgroundColor:'#102B3D',borderRadius:25,padding:20,overflow:'hidden',gap:15,flexDirection:wide?'row':'column',alignItems:wide?'center':'stretch'}}>
   <View style={{flex:1,gap:13}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:7,alignSelf:'flex-start',backgroundColor:'#16485A',paddingHorizontal:10,paddingVertical:7,borderRadius:30}}><Ionicons name="shield-checkmark" color="#B6F5EA" size={13}/><Text style={{color:'#D3F8F2',fontSize:9,fontWeight:'900',letterSpacing:1}}>SAFE SPACE</Text></View>
    <Text style={{color:'#EAF4FA',fontSize:27,lineHeight:33,fontWeight:'900',letterSpacing:-.8}}>Pause. Review.{ '\n' }Decide what’s next.</Text>
    <Text style={{color:'#A7C5D7',fontSize:12,lineHeight:18}}>Understand an interaction or keep a private record.</Text>
    <View style={{flexDirection:wide?'row':'column',gap:9}}>
     <TouchableOpacity onPress={()=>router.push('/(tabs)/review')} style={{backgroundColor:C.teal,borderRadius:13,padding:14,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8}}><Ionicons name="scan-outline" color={C.bg} size={17}/><Text style={{color:C.bg,fontWeight:'900',fontSize:12}}>Review interaction</Text><Ionicons name="arrow-forward" color={C.bg} size={14}/></TouchableOpacity>
     <TouchableOpacity onPress={()=>router.push('/incident/new')} style={{borderWidth:1,borderColor:'#34758B',borderRadius:13,padding:13,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8}}><Ionicons name="add" color="#EAF4FA" size={17}/><Text style={{color:'#EAF4FA',fontWeight:'800',fontSize:12}}>New private record</Text></TouchableOpacity>
    </View>
   </View>
   <View style={{height:wide?190:130,alignItems:'center',justifyContent:'center',flex:wide?0.7:1}}>
    <View style={{position:'absolute',width:wide?180:132,height:wide?180:132,borderRadius:100,borderWidth:1,borderColor:'#287C91'}}/>
    <View style={{position:'absolute',width:wide?140:100,height:wide?140:100,borderRadius:100,backgroundColor:'#153D50'}}/>
    <View style={{width:76,height:76,borderRadius:25,backgroundColor:'#1D6377',alignItems:'center',justifyContent:'center',transform:[{rotate:'-7deg'}]}}><Ionicons name="shield-checkmark" color="#C7F8F0" size={43}/></View>
   </View>
  </View>
  <View style={{flexDirection:'row',gap:9}}>
   <Metric icon="folder-open-outline" label="RECORDS" value={ready?String(data.open):'—'} tint="#173E43"/>
   <Metric icon="albums-outline" label="SAVED ITEMS" value={ready?String(data.totalEvidence):'—'} tint="#26394A"/>
   <Metric icon="shield-checkmark-outline" label="CONTROL" value="YOURS" tint="#1C4057"/>
  </View>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{color:C.text,fontSize:18,fontWeight:'900'}}>Recent records</Text><TouchableOpacity onPress={()=>router.push('/(tabs)/vault')}><Text style={{color:C.teal,fontSize:10,fontWeight:'900'}}>VIEW ALL  ↗</Text></TouchableOpacity></View>
  {data.incidents.length===0?<TouchableOpacity onPress={()=>router.push('/incident/new')} activeOpacity={.85} style={{backgroundColor:C.surface,borderWidth:1,borderColor:C.line,borderRadius:19,padding:17,flexDirection:'row',alignItems:'center',gap:13}}>
    <View style={{width:46,height:46,borderRadius:15,backgroundColor:C.tealSoft,alignItems:'center',justifyContent:'center'}}><Ionicons name="bookmark-outline" color={C.teal} size={22}/></View>
    <View style={{flex:1,gap:4}}><Text style={{color:C.text,fontSize:13,fontWeight:'900'}}>Your timeline starts here</Text><Text style={{color:C.muted,fontSize:10}}>Add something only when you choose.</Text></View><Ionicons name="arrow-forward" color={C.teal} size={17}/>
   </TouchableOpacity>:<View style={{gap:9}}>{data.incidents.slice(0,3).map(i=><TouchableOpacity key={i.id} onPress={()=>router.push({pathname:'/incident/[id]',params:{id:i.id}})} style={{backgroundColor:C.surface,borderWidth:1,borderColor:C.line,borderRadius:16,padding:14,flexDirection:'row',alignItems:'center',gap:11}}><View style={{width:39,height:39,borderRadius:13,backgroundColor:C.tealSoft,alignItems:'center',justifyContent:'center'}}><Ionicons name="document-text-outline" color={C.teal} size={19}/></View><View style={{flex:1,gap:3}}><Text numberOfLines={1} style={{color:C.text,fontSize:13,fontWeight:'900'}}>{i.title}</Text><Text style={{color:C.muted,fontSize:10}}>{i.platform} · {i.evidence.length} saved items</Text></View><Ionicons name="chevron-forward" color={C.muted} size={17}/></TouchableOpacity>)}</View>}
  <View style={{backgroundColor:C.surface2,borderRadius:16,padding:13,flexDirection:'row',alignItems:'center',gap:9}}><Ionicons name="lock-closed-outline" color={C.teal} size={17}/><Text style={{color:C.muted,fontSize:10,flex:1,lineHeight:15}}>Records stay on this device. Local workspace encryption and automatic backup are not enabled.</Text></View>
 </ScrollView>
}
function Metric({icon,label,value,tint}:{icon:React.ComponentProps<typeof Ionicons>['name'];label:string;value:string;tint:string}){return <View style={{flex:1,minWidth:0,backgroundColor:C.surface,borderWidth:1,borderColor:C.line,borderRadius:16,padding:12,gap:9}}><View style={{width:30,height:30,borderRadius:10,backgroundColor:tint,alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} size={16} color={C.teal}/></View><Text style={{color:C.text,fontSize:19,fontWeight:'900'}}>{value}</Text><Text numberOfLines={1} style={{color:C.muted,fontSize:8,fontWeight:'900',letterSpacing:.7}}>{label}</Text></View>}
