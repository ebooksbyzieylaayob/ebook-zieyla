import {json,sha,noKV} from '../_lib.js';
export async function onRequestPost({request,env}){
  const e=noKV(env);if(e)return e;
  let b;try{b=await request.json()}catch{return json({error:'bad'},400)}
  const s=b&&b.subscription;
  if(!s||typeof s.endpoint!=='string'||!s.endpoint.startsWith('https://')||s.endpoint.length>700||!s.keys||typeof s.keys.p256dh!=='string'||typeof s.keys.auth!=='string')return json({error:'bad'},400);
  const sub={endpoint:s.endpoint,expirationTime:null,keys:{p256dh:s.keys.p256dh,auth:s.keys.auth}};
  const val=JSON.stringify(sub),meta={e:sub.endpoint,p:sub.keys.p256dh,a:sub.keys.auth};
  const opt=JSON.stringify(meta).length<=900?{metadata:meta}:{};
  await env.PUSH.put('s:'+await sha(s.endpoint),val,opt);
  return json({ok:true})}
