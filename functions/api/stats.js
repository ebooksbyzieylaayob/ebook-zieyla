import {json,authed,noKV} from '../_lib.js';
export async function onRequestGet({request,env}){
  const e=noKV(env)||authed(request,env);if(e)return e;
  let n=0,cursor;do{const l=await env.PUSH.list({prefix:'s:',cursor,limit:1000});n+=l.keys.length;cursor=l.list_complete?null:l.cursor}while(cursor);
  return json({count:n})}
