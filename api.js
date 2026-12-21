'use strict';
const HubAPI=(()=>{
 const origin='https://ksnlhxcghpheffqnivsa.supabase.co';
 const key='sb_publishable_IueWt11g6G2NOERyiRDcrQ_-FQfaIhe';
 let session,refreshing,epoch=0;
 async function fetchJSON(path,body,token,method=body===undefined?'GET':'POST'){
  const c=new AbortController(),timeout=setTimeout(()=>c.abort(),18000);
  try{
   const headers={apikey:key,'Content-Type':'application/json'};
   if(token)headers.Authorization='Bearer '+token;
   if(method==='PATCH'||method==='POST'&&path.startsWith('/rest/'))headers.Prefer='return=representation';
   const r=await fetch(origin+path,{method,headers,cache:'no-store',redirect:'error',credentials:'omit',signal:c.signal,body:JSON.stringify(body)});
   if(!r.ok)throw Error(r.status===401?'Session expired. Sign in again.':r.status===403?'Access denied.':r.status===409?'Record already exists. Refresh and check the version.':'Request failed ('+r.status+'). Check connection and database setup.');
   let txt=await r.text();return txt?JSON.parse(txt):null
  }finally{clearTimeout(timeout)}
 }
 async function token(grant,data){
  const generation=epoch;
  const s=await fetchJSON('/auth/v1/token?grant_type='+grant,data);
  if(generation!==epoch||!s.user?.id||!s.access_token||session&&session.user.id!==s.user.id)throw Error('Sign in again.');
  session=s;session.expiry=Date.now()+1000*s.expires_in;return s.user.id
 }
 async function api(path,data,method){
  if(!session)throw Error('Sign in first.');
  if(session.expiry-Date.now()<60000){
   refreshing??=token('refresh_token',{refresh_token:session.refresh_token}).finally(()=>refreshing=null);
   await refreshing
  }
  return fetchJSON('/rest/v1/'+path,data,session.access_token,method)
 }
 async function logout(){
  let s=session;session=null;epoch++;
  if(s)await fetchJSON('/auth/v1/logout?scope=local',{},s.access_token).catch(()=>{})
 }
 function pack(p){
  if(!p||typeof p.id!=='string'||!/^[a-z0-9_-]{1,70}$/i.test(p.id)||!Number.isSafeInteger(p.version)||p.version<1||p.version>2147483647||typeof p.source!=='string'||!p.source.trim()||!Array.isArray(p.items)||!p.items.length||p.items.length>3000)throw Error('Check pack ID, version, source and items.');
  p.items.forEach((x,i)=>{
   if(!Number.isInteger(x.index)||x.index<0||x.index>=50||!Number.isInteger(x.level)||x.level<1||x.level>5||!Array.isArray(x.bad)||x.bad.length!==3||![x.q,x.a,x.h,x.solution,...x.bad].every(y=>typeof y==='string'&&y.trim())||new Set([x.a,...x.bad].map(y=>y.trim())).size!==4)throw Error('Check question '+(i+1)+'.')
  });
  return p
 }
 return {login:(email,password)=>token('password',{email,password}),api,logout,pack}
})();
