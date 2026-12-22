'use strict';
const Hub=(()=>{
 const {api}=HubAPI,{read,write,clean,decide,parse}=HubStore;
 const pointer='offlineAccess';
 let id,record,logged=false,active=false,stopped=false,conflict=false,remote,serial=0;
 let writes=Promise.resolve(),syncing,timer,broken=false;
 const name=()=>record?.identity?.display_name||'Explorer';
 const nick=()=>record?.identity?.preferences?.nickname||name();
 const possessive=()=>name()==='Explorer'?'Your':name()+'’s';
 const info=s=>$('info53').textContent=s;
 function status(s){$('status53').textContent=$('badge53').textContent=s}
 function persist(){
  const next=structuredClone(record);
  writes=writes.then(async()=>{
   next.serial=serial+1;
   await write(id,next,serial);serial++
  });
  writes.catch(e=>{broken=true;$('warning').hidden=false;$('warning').textContent=e.message+' Export a backup now.';status('Save failed')});
  return writes
 }
 function queue(){
  clearTimeout(timer);
  if(logged&&!conflict&&!stopped)timer=setTimeout(()=>sync(),1400)
 }
 function save(data){
  if(!active||broken||stopped)return false;
  record.data=structuredClone(data);
  if(id!=='guest')record.op=crypto.randomUUID();
  persist();queue();status(conflict?'Review versions':logged?'Saving…':id==='guest'?'Device only':'Offline · sync on sign-in');
  return true
 }
 function hydrate(doc){
  return init(parse(JSON.stringify({...doc,notes:record.data.notes})))
 }
 function showConflict(){
  conflict=true;$('conflict53').hidden=false;status('Review versions');
  if(active)notify('Open Account to review the two copies.')
 }
 async function server(){
  return (await api('hub_workspaces?select=rev,document,write_id,updated_at&user_id=eq.'+id))[0]
 }
 async function reconcile(initial){
  await writes;if(!logged||conflict||stopped)return;
  remote=await server();
  if(stopped)return;
  const action=decide(record,remote);
  if(action==='conflict'||action==='pull'&&!initial)return showConflict();
  if(action==='pull'){
   let next=hydrate(remote.document);
   if(record.rev)record.previous=record.data;
   record.data=next;record.rev=remote.rev;await persist()
  }
  if(action==='ack'){record.rev=remote.rev;record.op=null;await persist()}
  if(action==='push'){
   await writes;
   const {op,rev,data}=record;
   const payload=clean(data);
   if(new Blob([JSON.stringify(payload)]).size>7800000)throw Error('Cloud copy too large. Export a backup.');
   let n=await api('rpc/hub_save',{expected:rev,payload,op});
   if(!Number.isInteger(n))throw Error('Unexpected response');
   if(n===0){remote=await server();return showConflict()}
   record.rev=n;if(record.op===op)record.op=null;
   await persist()
  }
  if(record.op){status('Saving…');queue()}else status('Synced · revision '+record.rev)
 }
 function sync(initial=false){
  if(syncing)return syncing;
  syncing=reconcile(initial).catch(e=>{
   status(broken?'Save failed':'Sync paused · retry');
   info(e.message+' Changes stay on this device until sync succeeds.');
   if(initial)throw e
  }).finally(()=>syncing=null);
  return syncing
 }
 async function replace(next){
  if(conflict||stopped||broken)throw Error('Resolve versions first.');
  record.previous=record.data;state=next;save(state);
  await writes;
  if(logged){await sync();if(record.op&&!conflict)await sync()}
  location.reload()
 }
 const stats=()=>{
  const m=metrics();
  return {minutes_total:Math.round(state.minutes),attempts_total:state.history.length,accuracy:parseInt(m.accuracy,10)||0,coverage:m.percent}
 };
 async function consent(){
  const row=(await api('sharing_preferences?user_id=eq.'+id+'&select=share_academic_summary'))[0];
  $('consent53').textContent=row?.share_academic_summary?'A summary is shared.':'No summary shared.'
 }
 function task(el,fn,event='onclick'){
  $(el)[event]=async e=>{
   e.preventDefault();const b=$(el).querySelector('button')||$(el);b.disabled=true;info('');
   try{await fn()}catch(err){info(err.message||'Try again when online.')}finally{b.disabled=false}
  }
 }
 async function reconcileChoice(push){
  if(!conflict||!confirm(push?'Replace the server copy with this device’s progress?':'Replace local progress with the cloud copy? Notes stay here.'))return;
  await writes;
  if(push){
   if(remote)record.previous=hydrate(remote.document);
   record.rev=remote?.rev||0;record.op=crypto.randomUUID()
  }else{
   if(!remote)throw Error('No cloud copy was found.');
   const next=hydrate(remote.document);
   record.previous=record.data;record.data=next;record.rev=remote.rev;record.op=null;
   stopped=true;await persist();location.reload();return
  }
  conflict=false;$('conflict53').hidden=true;await persist();await sync();$('undo53').hidden=!record.previous
 }
 async function catalog(){
  const [packs,releases]=await Promise.all([
   api('content_packs?select=id,title,manifest,version&published=eq.true&order=created_at.desc&limit=50'),
   api('app_releases?select=version,release_title,release_notes&published=eq.true&order=released_at.desc&limit=5')
  ]);
  const box=$('catalog53');box.textContent=releases.map(r=>r.version+' · '+r.release_title+'\n'+r.release_notes).join('\n\n')||'No release notes yet.';
  if(!packs.length)box.append(document.createTextNode('\nNo packs published yet.'));
  for(let row of packs){
   const p=HubAPI.pack(row.manifest);
   if(p.id!==row.id||p.version!==row.version)throw Error('Pack metadata mismatch.');
   const button=document.createElement('button'),installed=state.packs.some(x=>x.id===p.id&&x.version>=p.version);
   button.textContent=(installed?'Installed · ':'Install · ')+row.title+' v'+row.version+' · '+p.items.length+' items';
   button.disabled=installed;
   button.onclick=()=>{if(conflict)return info('Resolve the two copies first.');if(state.run)return info('Finish the session first.');
    $('account53').close();importData({files:[new Blob([JSON.stringify(p)])]},true)};
   box.append(button)
  }
  if('serviceWorker' in navigator)(await navigator.serviceWorker.getRegistration())?.update().catch(()=>{});
  info('Close all app tabs and reopen to apply a downloaded site update.')
 }
 async function account(){
  $('who53').textContent=id==='guest'?'Local study':name();
  $('guestInfo').hidden=id!=='guest';$('signed53').hidden=!logged;
  $('logout53').textContent=logged?'Sign out':'Back to sign-in';
  $('undo53').hidden=!record.previous;
  $('account53').showModal();
  if(!logged)return;
  const v=stats();$('summary53').textContent=v.minutes_total+' focus minutes · '+v.attempts_total+' attempts · '+v.accuracy+'% accuracy · '+v.coverage+'% coverage';
  $('consent53').textContent='Checking sharing status…';
  try{await consent()}catch{$('consent53').textContent='Sharing status unavailable. Reconnect to check.'}
 }
 task('enable53',async()=>{
  if((await read(pointer))===id){await write(pointer,null);$('enable53').textContent='Enable offline access';return}
  if(!confirm('Anyone with this browser can open the saved copy without a password. Enable access?'))return;
  await write(pointer,id);$('enable53').textContent='Disable offline access'
 });
 task('retry53',()=>sync());task('pull53',()=>reconcileChoice(false));task('push53',()=>reconcileChoice(true));
 task('check53',catalog);
 task('restore53',()=>{$('account53').close();openPage('Backup')});
 task('undo53',()=>{
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(record.previous)],{type:'application/json'}));
  a.download='PhysicsHub-previous.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 });
 for(let enabled of [true,false])task(enabled?'share53':'stop53',async()=>{
  if(!confirm(enabled?'Share the current totals with the maintainer?':'Remove your summary from Mission Control?'))return;
  const result=await api('rpc/hub_share',{enabled,...stats()});
  if(result!==enabled)throw Error('Check sharing status again.');
  await consent();info(enabled?'Shared once.':'Summary removed.')
 });
 task('feedback53',async()=>{
  const title=$('subject53').value.trim(),message=$('message53').value.trim();
  if(!title||!message)throw Error('Enter a subject and message.');
  await api('feedback',{user_id:id,category:$('category53').value,title,message,app_version:'5.4.0'});
  $('feedback53').reset();info('Feedback sent.')
 },'onsubmit');
 task('logout53',async()=>{
  if(broken&&!confirm('Your changes may be lost. Leave without saving?'))return;
  stopped=true;clearTimeout(timer);await writes.catch(()=>{});
  if(logged&&(await read(pointer))===id)await write(pointer,null);
  $('account53').close();document.body.classList.remove('ready53');
  await Promise.race([HubAPI.logout(),new Promise(r=>setTimeout(r,1500))]);location.reload()
 });
 $('accountButton').onclick=account;
 let opening=false;
 async function open(mode){
  if(opening)return;opening=true;
  $('error53').textContent='Opening…';
  try{
   logged=mode==='online';
   id=logged?await HubAPI.login($('mail53').value.trim(),$('pass53').value):mode==='guest'?'guest':await read(pointer);
   $('pass53').value='';
   if(!id)throw Error('Offline access is disabled.');
   let local=await read(id);
   if(!local&&mode==='offline')throw Error('Sign in to download this workspace.');
   record=local||{rev:0,op:null,data:structuredClone(state)};
   serial=record.serial||0;
   if(logged){
    const profile=(await api('profiles?id=eq.'+id+'&select=display_name,preferences,target_date'))[0];
    record.identity=profile||{};
    $('error53').textContent='Welcome, '+nick()+'. Opening your observatory…';
    if(!local&&profile){
     record.data.profile.degree=profile.preferences?.degree||'Physics';
     record.data.profile.dates=[profile.target_date||'','',''];
     record.data.profile.confidence=Array(10).fill(0)
    }
    await sync(true);
    if(await read(pointer)===id)$('enable53').textContent='Disable offline access'
   }else status(id==='guest'?'Device only':'Offline · sync on sign-in');
   state=init(parse(JSON.stringify(record.data)));await persist();
   $('gate').hidden=true;document.body.classList.add('ready53');active=true;startHub();
   if(conflict&&!$('welcome52')?.open)await account()
  }catch(e){
   $('pass53').value='';$('error53').textContent=e.message+' Check your login and connection, or study locally.';
   if(logged)await HubAPI.logout();logged=false;opening=false
  }
 }
 $('sign53').onsubmit=e=>{e.preventDefault();open('online')};
 $('guest53').onclick=()=>open('guest');$('offline53').onclick=()=>open('offline');
 read(pointer).then(uid=>$('offline53').hidden=!uid).catch(()=>$('error53').textContent='Enable browser storage to continue.');
 addEventListener('online',()=>{if(active&&logged)sync()});
 document.addEventListener('visibilitychange',()=>{if(active&&logged&&!document.hidden)sync()});
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{$('error53').textContent='Offline app installation unavailable.'});
 return {save,name,nick,possessive,parse,replace}
})();
