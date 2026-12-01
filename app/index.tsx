import React,{useEffect} from 'react';
import {View,ActivityIndicator} from 'react-native';
import {router} from 'expo-router';
const BG='#F3F1E9';
export default function Index(){
 useEffect(()=>{router.replace('/rethink' as never)},[]);
 return <View style={{flex:1,backgroundColor:BG,alignItems:'center',justifyContent:'center'}}><ActivityIndicator color="#101D27"/></View>;
}
