import {json,vapid,noKV} from '../_lib.js';
export async function onRequestGet({env}){const e=noKV(env);if(e)return e;const v=await vapid(env);return json({key:v.publicKey})}
