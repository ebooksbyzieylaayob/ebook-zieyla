import {json,vapid,authed,noKV} from '../_lib.js';
import {buildPushPayload} from '../_vendor/webpush.js';
const BATCH=35;
export async function onRequestPost({request,env}){
  const e=noKV(env)||authed(request,env);if(e)return e;
  let b;try{b=await request.json()}catch{return json({error:'bad'},400)}
  const title=String(b.title||'eBooks by Zieyla Ayob').slice(0,80),body=String(b.body||'').slice(0,200);
  let url=String(b.url||'/#promo');if(!url.startsWith('/'))url='/#promo';
  if(!body)return json({error:'Mesej kosong'},400);
  const v=await vapid(env);
  const l=await env.PUSH.list({prefix:'s:',cursor:b.cursor||undefined,limit:BATCH});
  let sent=0,failed=0,removed=0;
  await Promise.all(l.keys.map(async k=>{
    try{
      let sub=k.metadata&&k.metadata.e?{endpoint:k.metadata.e,expirationTime:null,keys:{p256dh:k.metadata.p,auth:k.metadata.a}}:JSON.parse(await env.PUSH.get(k.name));
      const payload=await buildPushPayload({data:JSON.stringify({title,body,url,tag:'promo'}),options:{ttl:172800,urgency:'normal'}},sub,v);
      const r=await fetch(sub.endpoint,payload);
      if(r.status===404||r.status===410){await env.PUSH.delete(k.name);removed++}
      else if(r.ok)sent++;else failed++;
    }catch(_){failed++}
  }));
  return json({sent,failed,removed,next:l.list_complete?null:l.cursor})}
