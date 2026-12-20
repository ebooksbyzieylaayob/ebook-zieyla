import {json,sha,noKV} from '../_lib.js';
export async function onRequestPost({request,env}){
  const e=noKV(env);if(e)return e;
  let b;try{b=await request.json()}catch{return json({error:'bad'},400)}
  if(!b||typeof b.endpoint!=='string')return json({error:'bad'},400);
  await env.PUSH.delete('s:'+await sha(b.endpoint));return json({ok:true})}
