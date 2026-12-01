import React,{useEffect} from 'react';
import {View,ActivityIndicator} from 'react-native';
import {router} from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {C} from '../src/theme';

export default function Index(){
  useEffect(()=>{
    let active=true;
    AsyncStorage.getItem('safespace.onboarding.v1')
      .then(value=>{
        if(active) router.replace(value==='complete'?('/(tabs)' as never):('/onboarding' as never));
      })
      .catch(()=>{
        if(active) router.replace('/onboarding');
      });
    return ()=>{active=false};
  },[]);
  return <View style={{flex:1,backgroundColor:C.bg,alignItems:'center',justifyContent:'center'}}>
    <ActivityIndicator color={C.teal}/>
  </View>;
}
