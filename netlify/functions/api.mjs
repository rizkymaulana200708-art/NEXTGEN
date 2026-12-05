import {getStore} from '@netlify/blobs';
import crypto from 'node:crypto';
export const config={path:'/api'};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json','cache-control':'no-store'}});
const sign=t=>crypto.createHmac('sha256',process.env.AUTH_SECRET||process.env.ADMIN_PASSWORD||'x').update(t).digest('hex');
const mk=()=>{const e=String(Date.now()+12*3600e3);return e+'.'+sign(e)};
function ok(r){const[e,h]=(r.headers.get('authorization')||'').replace('Bearer ','').split('.');if(!e||!h||+e<Date.now())return false;const x=sign(e);return h.length===x.length&&crypto.timingSafeEqual(Buffer.from(h),Buffer.from(x))}
export default async req=>{
 const st=getStore('nextgen');
 if(req.method==='GET')return J({data:await st.get('state',{type:'json'})});
 if(req.method==='POST'){const{password}=await req.json().catch(()=>({}));const a=Buffer.from(String(password||'')),b=Buffer.from(process.env.ADMIN_PASSWORD||'');
  if(!b.length||a.length!==b.length||!crypto.timingSafeEqual(a,b)){await new Promise(r=>setTimeout(r,800));return J({error:'salah'},401)}return J({token:mk()})}
 if(req.method==='PUT'){if(!ok(req))return J({error:'unauthorized'},401);const d=await req.json().catch(()=>null);
  if(!d||!Array.isArray(d.teams)||JSON.stringify(d).length>200000)return J({error:'bad'},400);await st.setJSON('state',d);return J({ok:true})}
 return J({error:'method'},405)}
