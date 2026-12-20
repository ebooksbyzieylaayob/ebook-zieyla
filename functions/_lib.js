export const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
export const b64u=u8=>{let s='';for(const c of u8)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
export async function sha(t){const h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));return b64u(h).slice(0,32)}
export async function vapid(env){
  let v=await env.PUSH.get('vapid','json');if(v)return v;
  const kp=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
  const pub=new Uint8Array(await crypto.subtle.exportKey('raw',kp.publicKey));
  const jwk=await crypto.subtle.exportKey('jwk',kp.privateKey);
  v={publicKey:b64u(pub),privateKey:jwk.d,subject:'https://ebookszieylaayob.pages.dev'};
  const again=await env.PUSH.get('vapid','json');if(again)return again;
  await env.PUSH.put('vapid',JSON.stringify(v));return v}
export function authed(request,env){
  if(!env.ADMIN_KEY)return json({error:'ADMIN_KEY belum ditetapkan di Cloudflare'},503);
  const t=(request.headers.get('authorization')||'').replace(/^Bearer\s+/i,'');
  const a=new TextEncoder().encode(t),b=new TextEncoder().encode(env.ADMIN_KEY);
  let d=a.length^b.length;for(let i=0;i<Math.max(a.length,b.length);i++)d|=(a[i]||0)^(b[i]||0);
  return d===0?null:json({error:'Kata laluan salah'},401)}
export const noKV=env=>env.PUSH?null:json({error:'KV PUSH belum disambung di Cloudflare'},503);
