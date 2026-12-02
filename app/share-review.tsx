import React from 'react';
import {View,Text,Image} from 'react-native';
import {useLocalSearchParams,router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {C} from '../src/theme';
import {Screen,HeaderActions,Heading,Panel,ActionButton,Tag} from '../src/components';

export default function ShareReview(){
  const params=useLocalSearchParams<{sharedText?:string;sharedUrl?:string;sharedImage?:string;sharedTitle?:string}>();
  const sharedText=typeof params.sharedText==='string'?params.sharedText:'';
  const sharedUrl=typeof params.sharedUrl==='string'?params.sharedUrl:'';
  const sharedImage=typeof params.sharedImage==='string'?params.sharedImage:'';
  const sharedTitle=typeof params.sharedTitle==='string'?params.sharedTitle:'';
  const hasContent=!!(sharedText.trim()||sharedUrl.trim()||sharedImage.trim());
  const continueToReview=()=>{
    router.replace({pathname:'/(tabs)/review',params:{sharedText,sharedUrl,sharedImage,sharedTitle}});
  };
  return <Screen>
    <HeaderActions/>
    <Heading eyebrow="SHARED WITH SAFESPACE" title="Review before you save" subtitle="Content was shared from another app. Nothing has been analysed or saved yet."/>
    <Panel style={{gap:12}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
        <Ionicons name="shield-checkmark-outline" color={C.teal} size={19}/>
        <Text style={{color:C.text,fontSize:13,fontWeight:'900',flex:1}}>Your choice, your control</Text>
        <Tag label="NOT SAVED"/>
      </View>
      {sharedTitle?<Text style={{color:C.text,fontWeight:'800'}}>{sharedTitle}</Text>:null}
      {sharedText?<View style={{gap:5}}><Text style={{color:C.muted,fontSize:10,fontWeight:'900'}}>SHARED TEXT</Text><Text selectable style={{color:C.text,fontSize:12,lineHeight:19}}>{sharedText}</Text></View>:null}
      {sharedUrl?<View style={{gap:5}}><Text style={{color:C.muted,fontSize:10,fontWeight:'900'}}>SHARED LINK</Text><Text selectable style={{color:C.teal,fontSize:12,lineHeight:18}}>{sharedUrl}</Text></View>:null}
      {sharedImage?<View style={{gap:6}}><Text style={{color:C.muted,fontSize:10,fontWeight:'900'}}>SHARED IMAGE</Text><Image source={{uri:sharedImage}} resizeMode="contain" style={{width:'100%',height:220,borderRadius:12,backgroundColor:C.surface2}}/></View>:null}
      {!hasContent?<Text style={{color:C.muted,fontSize:12}}>SafeSpace could not read supported text or image content from this share. Try sharing text or a single image.</Text>:null}
      <Text style={{color:C.muted,fontSize:10,lineHeight:16}}>Check that you have permission to keep this content. Avoid sharing passwords, OTPs or sensitive images. SafeSpace does not contact the sender or the platform.</Text>
      <ActionButton title="Continue to Review" onPress={continueToReview} disabled={!hasContent} icon="arrow-forward-outline"/>
      <ActionButton title="Discard shared content" secondary onPress={()=>router.replace('/(tabs)/home')}/>
    </Panel>
  </Screen>;
}
