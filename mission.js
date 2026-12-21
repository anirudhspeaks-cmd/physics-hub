'use strict';
(()=>{
 const el=id=>document.getElementById(id),{api}=HubAPI,msg=t=>el('msg').textContent=t;
 function render(id,items){
  const box=el(id);box.replaceChildren();
  if(!items.length)box.textContent='Nothing here yet.';
  for(const t of items){let p=document.createElement('div');p.className='line';p.textContent=t;box.append(p)}
 }
 function run(id,fn,isForm=true){
  const node=el(id);
  node[isForm?'onsubmit':'onclick']=async e=>{
   e.preventDefault();msg('');
   const b=isForm?node.querySelector('button'):node;b.disabled=true;
   try{await fn()}catch(err){msg(err.message||'Check your connection.')}finally{b.disabled=false}
  }
 }
 async function verify(){
  if(await api('rpc/is_maintainer',{})!==true)throw Error('A maintainer account is required.')
 }
 async function refresh(){
  for(const id of ['summaries','messages','published'])el(id).replaceChildren();
  await verify();
  const [s,f,p,r]=await Promise.all([api('rpc/get_shared_academic_summaries',{}),api('feedback?select=category,title,message,created_at&order=created_at.desc&limit=50'),api('content_packs?select=id,title,version&published=eq.true&order=created_at.desc&limit=50'),api('app_releases?select=release_title,version&published=eq.true&order=released_at.desc&limit=10')]);
  render('summaries',s.map(x=>'Account …'+String(x.user_id).slice(-6)+' · '+new Date(x.updated_at).toLocaleString()+'\n'+x.study_minutes+' min · '+x.questions_attempted+' attempts · '+(x.accuracy_percent??'—')+'% accuracy · '+x.syllabus_completion+'% coverage'));
  render('messages',f.map(x=>new Date(x.created_at).toLocaleString()+' · '+x.category+'\n'+x.title+'\n'+x.message));
  render('published',[...r.map(x=>'Release '+x.version+' · '+x.release_title),...p.map(x=>x.title+' · '+x.id+' v'+x.version)])
 }
 run('login',async()=>{
  const pw=el('pw').value;el('pw').value='';
  try{await HubAPI.login(el('email').value.trim(),pw);await verify()}
  catch(e){await HubAPI.logout();throw e}
  el('login').hidden=true;el('desk').hidden=false;await refresh()
 });
 run('refresh',refresh,false);
 el('out').onclick=()=>{el('desk').hidden=true;HubAPI.logout().finally(()=>location.reload())};
 run('pack',async()=>{
  const file=el('file').files[0];if(file.size>1500000)throw Error('Split the pack into smaller files.');
  const p=HubAPI.pack(JSON.parse(await file.text()));
  const allowed=(obj,keys)=>Object.keys(obj).every(k=>keys.includes(k));
  if(!allowed(p,['id','version','source','items'])||!p.items.every(x=>allowed(x,['index','level','q','a','bad','h','solution'])))throw Error('Remove unexpected fields before publishing.');
  await verify();
  const prev=(await api('content_packs?select=version&id=eq.'+p.id))[0];
  if(prev&&p.version<=prev.version)throw Error('Increase the pack version.');
  let title=el('pt').value.trim();
  if(!title||!confirm('Publish '+title+' ('+p.id+' v'+p.version+') with '+p.items.length+' questions to signed-in users?'))return;
  const row={id:p.id,version:p.version,title,description:p.source,manifest:p,published:true};
  const res=prev?await api('content_packs?id=eq.'+p.id+'&version=eq.'+prev.version,row,'PATCH'):await api('content_packs',row);
  if(res.length!==1)throw Error('Version changed. Refresh first.');
  el('pack').reset();msg('Pack published.');await refresh()
 });
 run('release',async()=>{
  await verify();
  const version=el('version').value;
  if(!confirm('Announce '+version+' to signed-in users?'))return;
  await api('app_releases',{version,release_title:el('rt').value.trim(),release_notes:el('notes').value.trim(),schema_version:1,published:true});
  el('release').reset();msg('Notice published.');await refresh()
 });
 document.addEventListener('visibilitychange',()=>{
  if(el('desk').hidden)return;
  if(document.hidden){el('summaries').replaceChildren();el('messages').replaceChildren()}
  else refresh().catch(e=>msg(e.message))
 })
})();
