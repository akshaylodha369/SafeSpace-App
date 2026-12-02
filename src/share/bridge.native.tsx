import {useEffect,useRef} from 'react';
import {router} from 'expo-router';
import {useShareIntent} from 'expo-share-intent';

export default function ShareIntentBridge(){
  const {hasShareIntent,shareIntent,resetShareIntent}=useShareIntent();
  const handled=useRef(false);
  useEffect(()=>{
    if(!hasShareIntent){handled.current=false;return;}
    if(handled.current)return;
    handled.current=true;
    const file=shareIntent?.files?.find((item:any)=>String(item.mimeType||'').startsWith('image/'));
    router.replace({
      pathname:'/share-review',
      params:{
        sharedText:shareIntent?.text||'',
        sharedUrl:shareIntent?.webUrl||'',
        sharedImage:file?.path||'',
        sharedTitle:shareIntent?.meta?.title||''
      }
    });
    resetShareIntent();
  },[hasShareIntent,shareIntent,resetShareIntent]);
  return null;
}
