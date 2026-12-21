'use strict';
const HubStore=(()=>{
 let db;
 function open(){
  if(!db)db=new Promise((resolve,reject)=>{
   const r=indexedDB.open('PhysicsHub53:'+location.pathname.replace(/index\.html$/,''),1);
   r.onupgradeneeded=()=>r.result.createObjectStore('workspaces');
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
  });
  return db
 }
 async function read(key){
  const database=await open();
  return new Promise((res,rej)=>{
   const r=database.transaction('workspaces').objectStore('workspaces').get(key);
   r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)
  })
 }
 async function write(key,record,expected){
  const database=await open();
  return new Promise((res,rej)=>{
   const tx=database.transaction('workspaces','readwrite'),s=tx.objectStore('workspaces'),r=s.get(key);
   tx.oncomplete=()=>res(true);
   tx.onabort=()=>rej(tx.error||Error('Another tab changed this workspace. Export a backup and reload.'));
   r.onsuccess=()=>{
    if(expected!==undefined&&(r.result?.serial||0)!==expected)return tx.abort();
    s.put(record,key)
   }
  })
 }
 function parse(str){
  return JSON.parse(str,(k,v)=>{
   if(['constructor','__proto__','prototype'].includes(k))throw Error('Invalid field');
   return v
  })
 }
 function clean(data){const {notes,...doc}=data;return doc}
 function decide(local,remote){
  if(!remote)return local.rev?'conflict':local.op?'push':'idle';
  if(local.op&&local.op===remote.write_id)return 'ack';
  if(local.rev===remote.rev)return local.op?'push':'idle';
  return local.op||local.rev>remote.rev?'conflict':'pull'
 }
 return {read,write,parse,clean,decide}
})();
