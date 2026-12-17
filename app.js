'use strict';

const $ = selector => document.querySelector(selector);
const main = $('#main');
const modal = $('dialog');
const live=document.documentElement.dataset.mode==='server';
let state={user:null,items:[],active:{},payments:[],saved:[]};
const kinds=['Lesson','Video','Practice questions','Study notes','E-books','ECZ past papers'];
const syllabus=groups.slice(0,6).map(g=>g.subjects);
const levels=groups.map(g=>g.name);
const escapeHTML = value => String(value ?? '').replaceAll('&','&amp;')
  .replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url, text, css='') => `<a class="${css}" href="#${url}">${text}</a>`;
const options = list => list.map(x => `<option>${escapeHTML(x)}</option>`).join('');
const section = html => `<section class="wrap section">${html}</section>`;
const heading = (name, action='') => `<div class="sectionTitle"><h2>${name}</h2>${action}</div>`;
const labels = ['Secondary','Secondary','Secondary','O-Level','A-Level','A-Level'];

// Line drawings use an imperfect gold fill like a marker on paper.
const drawings = [
  '<path fill="currentColor" fill-opacity=".16" stroke="none" d="M6 12Q16 9 27 16V37Q17 31 6 33Z"/><path d="M3 9Q16 6 28 13Q40 5 53 9V35Q40 32 28 39Q17 32 3 35ZM28 13V39M8 15Q16 14 23 18M8 21Q16 20 23 24M34 18L47 14M34 24L47 20"/>',
  '<path fill="currentColor" fill-opacity=".16" d="M8 37L40 5L49 14L17 45L5 48Z"/><path d="M8 37L17 45M34 11L43 20M14 37L36 15M6 44L9 47M34 36H53M28 43H47"/>',
  '<path fill="currentColor" fill-opacity=".16" stroke="none" d="M15 29Q24 24 32 29L39 26L49 44H7Z"/><path d="M19 4H37M22 4V18L7 41Q5 45 10 45H46Q51 45 48 40L34 18V4M15 29Q21 24 28 29T41 28M34 11H29M34 16H31"/><circle cx="24" cy="35" r="2"/><circle cx="31" cy="25" r="1"/>',
  '<path fill="currentColor" fill-opacity=".16" d="M2 18L28 6L55 17L28 30Z"/><path d="M11 23V35Q27 46 45 34V22M28 18L50 23V36M47 42L50 34L53 42Z"/>',
  '<circle cx="28" cy="25" r="12" fill="currentColor" fill-opacity=".2" stroke="none"/><ellipse cx="28" cy="25" rx="26" ry="9"/><ellipse cx="28" cy="25" rx="26" ry="9" transform="rotate(60 28 25)"/><ellipse cx="28" cy="25" rx="26" ry="9" transform="rotate(-60 28 25)"/><circle cx="28" cy="25" r="3"/>',
  '<path fill="currentColor" fill-opacity=".16" d="M10 21L43 5L50 20L16 31Z"/><path d="M36 9L42 23M8 23L3 26L6 32L13 29M28 27L16 46M28 27L40 46M28 27V43M42 3L51 22"/>'
];
function forms(selected) {
  return '<div class="forms">'+syllabus.map((_, i) =>
    link('form/'+i,`<svg aria-hidden="true" viewBox="0 0 56 50">${drawings[i]}</svg>
      <b>${levels[i]}</b><small>${labels[i]}</small>`,selected===i?'current':'')).join('')+'</div>';
}

const slides = [
  ['Welcome to','Big Jack','Institute','Online tuition for Zambian learners, from Form 1 to university.','Choose your level','levels'],
  ['School courses','Form 1 to','Form 6','Choose your form and find the subject you’re studying today.','Browse subjects','levels'],
  ['University courses','Tertiary','studies','Find your course in Natural Sciences or Medicine.','View courses','university']
];
let slide=0;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function banner() {
  const [tag,title,accent,description,action,target]=slides[slide];
  return `<div class="eyebrow">${tag}</div>
    <h1>${title}<br><em>${accent}</em></h1>
    <p>${description}</p>
    <div class="line">
      <button class="btn" onclick="document.getElementById('${target}').scrollIntoView()">${action}</button>
      <a class="play" href="#videos"><svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="11"/><path fill="currentColor" d="M11 9L17 13L11 17Z"/></svg>Video lessons</a>
    </div>
    <div class="slides">${slides.map((_,i)=>`<button aria-label="Slide ${i+1}" aria-pressed="${slide===i}" onclick="changeSlide(${i})"></button>`).join('')}</div>`;
}
function changeSlide(i) {
  slide=i;
  $('#copy').innerHTML=banner();
}
function updateMotion() {
  const atom=$('#atom');
  if(!atom) return;
  $('#motion').setAttribute('aria-label',paused?'Play animation':'Pause animation');
  $('#motion').textContent=paused?'▶':'Ⅱ';
  $('#still').hidden=!paused;
  atom.hidden=paused;
  if(paused) {
    const draw=()=>$('#still')?.getContext('2d').drawImage(atom,0,0,300,300);
    if(atom.complete) draw(); else atom.onload=draw;
  }
}
setInterval(()=>{
  if(!paused && $('#copy') && !document.hidden && !modal.open && !$('.hero:hover') && !$('.hero:focus-within')) {
    changeSlide((slide+1)%slides.length);
  }
},14000);

function university() {
  return `<div id="university">${heading('University courses')}
    <div class="links">
      <a href="#science"><b>Natural Sciences</b><small>Mathematics, physics, biology and chemistry</small></a>
      <a href="#medicine"><b>Medicine</b><small>MBChB 2, Pharmacy and Biomedical Sciences</small></a>
      <a href="#library"><b>Study library</b><small>Notes, e-books and past papers</small></a>
    </div></div>`;
}
function home() {
  slide=0;
  return `<section class="hero">
    <div class="wrap"><div id="copy" class="heroCopy">${banner()}</div></div>
    <div class="board">
      <span class="chalk">E = mc²</span>
      <img id="atom" src="atom.gif" alt="Animated model of an atom">
      <canvas hidden width="300" height="300" id="still"></canvas>
      <span class="chalk last">F = ma</span>
      <button id="motion" onclick="paused=!paused;updateMotion()">Ⅱ</button>
    </div></section>`+
    section(heading('Institute updates',link('updates','View updates','under'))+updates(2))+
    section(`<div id="levels">${heading('Choose your form',link('fees','Registration fees','under'))}${forms()}</div>`)+section(university());
}
function school(i) {
  return section(heading('Choose your form')+forms(i))+section(
    heading(levels[i]+' subjects')+'<div class="subjects">'+syllabus[i].map((s,j)=>
      link('course/'+i+'-'+j,escapeHTML(s))).join('')+'</div>');
}
function dialog(title,html) {
  modal.innerHTML=`<button class="close" aria-label="Close" onclick="modal.close()">×</button>
    <h2 id="dialog-title">${escapeHTML(title)}</h2>${html}`;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
function searchBox() {
  dialog('Search the library','<form id="query" class="filters"><input autofocus type="search" aria-label="Search" placeholder="Subject, form or title" required><button class="dark">Search</button></form>');
  $('#query').onsubmit=e=>{
    e.preventDefault();
    modal.close();
    location.hash='search/'+encodeURIComponent($('#query input').value.trim());
  };
}

const esc=escapeHTML;
const student=()=>state.user;
const buttons=(id,label,style='under')=>link(id,label,style);
const courseList=groups.flatMap((g,i)=>g.subjects.map((subject,j)=>({...g,subject,id:i+'-'+j,index:i})));
const course=id=>courseList.find(c=>c.id===id);
const courseTitle=id=>{const c=course(id);return c?c.name+' · '+c.subject:'Institute update'};
const menuOptions=(list,value)=>list.map(([id,title])=>`<option value="${esc(id)}" ${String(id)===String(value)?'selected':''}>${esc(title)}</option>`).join('');
const benefits=[
 ['Subject videos','Practice questions','Premium documents'],
 ['Premium videos','High-yield questions','Simplified documents','Direct WhatsApp support for course questions'],
 ['Premium videos','Practice questions','Documents','WhatsApp mentorship on how to approach your course']
];
const levelNames=['O Level','Natural Sciences','Medicine'];
const prices=[85,100,150];
const wa='<a class="under" href="https://wa.me/260968014743" target="_blank" rel="noopener">WhatsApp 0968014743</a>';
const pay=`<div class="info"><b>Jackson Mwepu</b><p>MTN Mobile Money · 0968014743<br>Airtel Money · 0776079278</p>Confirm the recipient name before paying. Never share your PIN or a verification code.</div>`;
const previewNote='<p class="info">Preview only. No accounts or payments are processed. Use the connected website to register.</p>';
const btn=(text,fn,cls='dark')=>`<button type="button" class="${cls}" onclick="${fn}">${text}</button>`;
const field=(label,name,type='text',attrs='required')=>`<label>${label}<input name="${name}" type="${type}" ${attrs}></label>`;
const photo=field('Profile picture (optional)','photo','file','accept="image/jpeg,image/png,image/webp"');
const profileImage=()=>student()?.photo?'<img class="avatar" src="/api/photo" alt="Profile picture">':'';
async function api(path,data){
  if(!live)throw Error('Start the connected server to use this feature.');
  const response=await fetch('/api/'+path,data?{method:'POST',body:data instanceof FormData?data:new URLSearchParams({action:path,...data})}:{cache:'no-store'});
  if(!response.ok)throw Error((await response.json().catch(()=>({}))).detail||'Unable to complete this action. Check your connection.');
  return response.json();
}
async function sync(){if(live)state=await api('state')}
async function change(action,data={},target=''){
  try{
    await api(action,data);modal.close();await sync();
    if(target)location.hash=target;
    render();
  }catch(e){alert(e.message)}
}
function submitForm(id,action,target){
  const f=$(id);
  f.onsubmit=async e=>{
    e.preventDefault();const button=f.querySelector('[type=submit]');
    button.disabled=true;
    await change(action,new FormData(f),target);
    button.disabled=false;
  };
}
function account(register=false,next='dashboard'){
  dialog(register?'Student registration':'Student login',`
   ${live?'':previewNote}<form id="auth">
   <fieldset ${live?'':'disabled'}>
    ${register?field('First name','first','text','required maxlength="40"')+field('Surname','last','text','required maxlength="40"'):''}
    ${field('Email','email','email')}
    ${field('Password (12–128 characters)','password','password','required minlength="12" maxlength="128"')}
    ${register?photo:''}
    <button class="dark" type="submit">${register?'Create free account':'Log in'}</button>
   </fieldset></form>
   ${btn(register?'Already registered? Log in':'Create an account',`account(${!register},'${next}')`,'under')}`);
  submitForm('#auth',register?'signup':'login',next);
}
function chooseLevel(){
 return `<div class="links">${levelNames.map((n,i)=>link('fees/'+i,'<b>'+n+'</b><small>K'+prices[i]+' per '+(i?'course':'subject')+' per month</small>')).join('')}</div>`;
}
function picker(selected='',level=-1){
 const available=groups.map((g,i)=>[i,g.name]).filter(([i])=>level<0||groups[i].level===levelNames[level]);
 return `<div class="filters"><select aria-label="Form, semester or programme" id="block">${menuOptions(available,course(selected)?.index)}</select>
 <select required name="course" aria-label="Course or subject" id="subject" data-selected="${selected}"></select></div>`;
}
function bindPicker(){
 if(!$('#block'))return;
 const load=()=>{
  const i=Number($('#block').value);
  $('#subject').innerHTML=menuOptions(groups[i].subjects.map((name,j)=>[i+'-'+j,name]),$('#subject').dataset.selected);
 };
 $('#block').onchange=load;load();
}
function fees(l,id){
 if(!levelNames[l])return section('<h1>Registration fees</h1><p>Choose your level to see benefits and registration details.</p>'+chooseLevel());
 return section(link('fees','All levels','under')+`<h1>${levelNames[l]}</h1>
 <h2>K${prices[l]} per ${l?'course':'subject'} per month</h2>
 <ul>${benefits[l].map(t=>'<li>'+t+'</li>').join('')}</ul>
 <p>Access covers only your selected ${l?'course':'subject'}. It starts on approval and ends on the same date next month, or the last day of a shorter month. Dates follow Zambia time.</p>
 ${l?wa:''}
 <h3>Choose your ${l?'course':'subject'}</h3>
 <form id="request">${picker(id,l)}
 ${pay}
 ${live&&student()? '<label>Payment network<select name="network"><option>MTN</option><option>Airtel</option></select></label>'+
 field('Amount paid (K)','amount','number','required value="'+prices[l]+'" readonly')+field('Mobile money transaction reference','ref','text','required minlength="4" maxlength="40"')+
 '<button type="submit" class="btn">Submit for approval</button><p>We check your transaction before granting access.</p>':
 (live?'':previewNote)+btn('Create account',"startAuth(true)",'btn')+' '+btn('Log in',"startAuth(false)")}</form>`);
}
function startAuth(reg){account(reg,'fees/'+levelNames.indexOf(groups[Number($('#block').value)].level)+'/'+$('#subject').value)}
function programmes(l){
 return section(link('courses','All courses','under')+'<h1>'+levelNames[l]+'</h1>'+
 '<div class="programmes">'+groups.map((g,i)=>g.level===levelNames[l]?link('group/'+i,'<b>'+g.name+'</b><small>'+g.subjects.length+' courses</small>'):'').join('')+'</div>'+
 link('fees/'+l,'Registration and benefits','under'));
}
function groupPage(i){
 const g=groups[i];
 return section(link(i<8?'science':'medicine',g.level,'under')+'<h1>'+g.name+'</h1><div class="subjects">'+g.subjects.map((s,j)=>link('course/'+i+'-'+j,esc(s))).join('')+'</div>');
}
function coursePage(c){
 const active=state.active[c.id];
 return section(link((c.index<6?'form/':'group/')+c.index,c.name,'under')+`<h1>${esc(c.subject)}</h1>
 <p>${active?'Access until '+active:'🔒 Premium access · K'+c.fee+' per month'}</p>
 ${link('fees/'+levelNames.indexOf(c.level)+'/'+c.id,active?'Renew access':'View benefits and register','btn')}
 ${active&&c.index>=6?wa:''}`)+section(heading('Learning materials')+rows(state.items.filter(r=>r.course===c.id)));
}
function rows(list){
 if(!list.length)return '<p>No materials here yet.</p>';
 return list.map(r=>{
  const locked=r.premium&&!state.active[r.course]&&!student()?.admin;
  return `<div class="row"><button class="grow" onclick="openItem(${r.id})"><b>${locked?'🔒 ':''}${esc(r.title)}</b>
  <small>${esc(courseTitle(r.course))} · ${esc(r.kind)} · ${r.premium?(locked?'Locked':'Premium'):'Free'}</small></button>
  ${student()?btn(state.saved.includes(r.id)?'Unsave':'Save',"change('save',{id:"+r.id+"})",'under'):''}</div>`;
 }).join('');
}
function updates(n){const posts=state.items.filter(x=>x.kind==='Update');return posts.length?rows(posts.slice(0,n)):'<p>No announcements yet.</p>'}
async function openItem(id){
 const r=state.items.find(x=>x.id===id);
 if(!r)return;
 if(r.premium&&!student()?.admin&&!state.active[r.course]){
  const c=course(r.course);
  return dialog('🔒 Course locked','<p>'+esc(courseTitle(c.id))+' · K'+c.fee+' per month</p>'+link('fees/'+levelNames.indexOf(c.level)+'/'+c.id,'Register for this course','btn'));
 }
 try{
  const src='/api/item/'+id;
  const data=await api('description/'+id);
  let html='<p class="text">'+esc(data.body)+'</p>';
  if(r.media)html+=['Update','Video'].includes(r.kind)?`<video src="${src}" controls controlslist="nodownload" playsinline></video>`:`<iframe title="PDF" src="${src}#toolbar=0"></iframe>`;
  dialog(r.title,r.premium?'<div class="protected">'+html+'<span class="mark">'+esc(student().first+' '+student().last)+' · BJI '+student().id+'</span></div><small>Personal use only. Screenshots and sharing are prohibited.</small>':html);
  if(r.premium&&!student()?.admin){
   const expiry=state.active[r.course];
   const closeExpired=()=>{if(Date.now()>=Date.parse(expiry+'T00:00:00+02:00')){modal.close();sync().then(render)}};
   const timer=setInterval(closeExpired,1000);modal.addEventListener('close',()=>clearInterval(timer),{once:true});
  }
 }catch(e){alert(e.message);await sync();render()}
}
modal.addEventListener('close',()=>{if(!modal.open)modal.innerHTML=''});
function library(title,list,term=''){
 window.filtered=list;
 return section('<h1>'+esc(title)+'</h1><div class="filters"><input type="search" id="term" aria-label="Search" placeholder="Search by course or title" value="'+esc(term)+'"><select id="level" aria-label="Level"><option value="">All levels</option>'+options(levelNames)+'</select><select id="kind" aria-label="Type"><option value="">All types</option>'+options(kinds)+'</select></div><div id="results"></div>')+
 section('<div class="line">'+[['notes','Study notes'],['books','E-books'],['papers','ECZ past papers'],['registered','Registered videos'],['paid','Paid materials']].map(([k,v])=>link(k,v,'under')).join('')+'</div>');
}
function filterResources(){
 const term=$('#term').value.toLowerCase().trim(),l=$('#level').value,k=$('#kind').value;
 const matches=courseList.filter(c=>(!l||c.level===l)&&courseTitle(c.id).toLowerCase().includes(term));
 const list=window.filtered.filter(x=>(!l||course(x.course)?.level===l)&&(!k||x.kind===k)&&(x.title+' '+courseTitle(x.course)).toLowerCase().includes(term));
 $('#results').innerHTML=(term&&matches.length?'<div class="subjects">'+matches.map(c=>link('course/'+c.id,esc(courseTitle(c.id)))).join('')+'</div>':'')+(list.length||!term||!matches.length?rows(list):'');
}
function payments(admin=false){
 const list=state.payments.filter(p=>admin||p.uid===student().id);
 return list.map(p=>`<article class="payment"><b>${esc(courseTitle(p.course))} · K${p.amount}</b>
 <p>${admin?esc(p.first+' '+p.last+' · '+p.email)+'<br>':''}${p.network} · ${esc(p.ref)} · ${p.created} · ${p.status}</p>
 ${p.status==='Approved'?`<p>Registered ${p.registered} · Next payment ${p.due} · ${esc(p.mail)}</p><a class="under" href="/api/receipt/${p.id}">Download receipt</a> ${admin?btn('Resend email',"change('resend',{id:"+p.id+"})")+btn('Revoke',"reviewPayment("+p.id+",'revoke')",'danger'):''}`:''}
 ${admin&&p.status==='Pending'?btn('Verify & approve',"reviewPayment("+p.id+",'approve')")+btn('Reject',"reviewPayment("+p.id+",'reject')",'danger'):''}</article>`).join('')||'<p>No registrations yet.</p>';
}
function reviewPayment(id,action){
 const p=state.payments.find(x=>x.id===id);
 if(action!=='approve')return confirm('Confirm '+action+' for '+p.ref+'?')&&change(action,{id});
 const amount=prompt('Check your '+p.network+' statement for '+p.ref+'. Enter the actual amount received in kwacha.');
 if(amount===null)return;
 if(Number(amount)!==p.amount)return alert('Amount does not match this course.');
 change('approve',{id,amount:p.amount});
}
function dashboard(){
 const u=student();
 if(!u)return section('<h1>Student dashboard</h1>'+btn('Log in','account()')+' '+btn('Register','account(true)','btn'));
 return section(`<div class="line">${profileImage()}<h1>${esc(u.first+' '+u.last)}</h1></div>
 <p>${esc(u.email)} · ${Object.keys(state.active).length?'Enrolled':'Free mode'}</p>
 <div class="line">${link('fees','Register for a course','btn')}${u.admin?link('admin','Admin dashboard','dark'):''}${btn('Log out',"change('logout',{},'home')",'under')}</div>
 <details><summary>Change profile picture</summary><form id="photo">${photo}<button type="submit" class="dark">Update photo</button></form></details>`)+
 section(heading('My courses')+(Object.entries(state.active).map(([id,due])=>link('course/'+id,esc(courseTitle(id))+' · Next payment '+due,'row')).join('')||'<p>No active subscriptions.</p>'))+
 section(heading('Payments and receipts')+payments())+section(heading('Saved materials')+rows(state.items.filter(x=>state.saved.includes(x.id))));
}
function admin(){
 if(live&&!student()?.admin)return section('<h1>Admin dashboard</h1>'+btn('Administrator login','account()'));
 return section('<h1>Admin dashboard</h1>'+(live?'':previewNote)+'<p>Check each reference against your mobile money statement before approval.</p>'+payments(true))+
 section(heading('Home updates')+`<form id="post"><input type="hidden" name="kind" value="Update">${field('Headline','title')}<label>Post<textarea name="body"></textarea></label>${field('Optional video clip','file','file','accept="video/mp4"')}<button type="submit" class="btn">Post update</button></form>`)+
 section(heading('Add a material')+`<form id="material">${picker()}${field('Title','title')}
 <label>Type<select name="kind">${options(kinds)}</select></label>
 <label><input type="checkbox" name="premium" checked> Lock for this course</label>
 <label>Lesson or description<textarea name="body"></textarea></label>${field('PDF or MP4 (100 MB maximum)','file','file','accept="application/pdf,video/mp4"')}
 <button type="submit" class="dark">Save material</button></form>`)+
 section(heading('Manage posts and materials')+state.items.map(r=>`<div class="row">${esc(r.title)} · ${esc(courseTitle(r.course))}${btn('Remove',"if(confirm('Remove permanently?'))change('delete',{id:"+r.id+"})",'danger')}</div>`).join(''));
}
function page(route,id,sub){
 switch(route){
 case 'courses':return section(heading('School courses')+forms())+section(university());
 case 'form':if(syllabus[Number(id)])return school(Number(id));break;
 case 'course':if(course(id))return coursePage(course(id));break;
 case 'subject':if(course(id+'-'+sub))return coursePage(course(id+'-'+sub));break;
 case 'group':if(groups[Number(id)])return groupPage(Number(id));break;
 case 'science':return programmes(1);
 case 'medicine':return programmes(2);
 case 'fees':return fees(Number(id),sub);
 case 'dashboard':return dashboard();
 case 'admin':return admin();
 case 'updates':return section(heading('Institute updates')+updates());
 case 'contact':return section('<h1>Contact & payment</h1>'+wa+pay+chooseLevel()+(live?'':previewNote));
 }
 const all=state.items.filter(x=>x.kind!=='Update');
 const key={videos:'Video',notes:'Study notes',papers:'ECZ past papers',books:'E-books'}[route];
 if(typeof key==='string')return library(key==='Video'?'Video lessons':key,all.filter(x=>x.kind===key));
 if(route==='paid'||route==='registered')return library(route==='paid'?'Paid materials':'Registered videos',all.filter(x=>x.premium&&(route==='paid'||x.kind==='Video')));
 if(route==='library')return library('Study library',all);
 if(route==='search'){let term=location.hash.slice(8);try{term=decodeURIComponent(term)}catch{}return library('Search results',all,term)}
 return home();
}
function render(){
 const [route,id,sub]=(location.hash.slice(1)||'home').split('/');
 $('#profile').innerHTML=student()?link('dashboard',profileImage()+'My studies','under'):btn('Log in','account()','under')+btn('Register','account(true)');
 main.innerHTML=page(route,id,sub);
 if(!live&&!document.querySelector('.foot a[href="#admin"]')) document.querySelector('.foot').insertAdjacentHTML('beforeend',link('admin','Admin preview','under'));
 updateMotion();bindPicker();
 const active=['science','medicine','course','group','form'].includes(route)?'courses':route;
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if($('#results')){document.querySelectorAll('.filters input,.filters select').forEach(el=>el.oninput=filterResources);filterResources()}
 if($('#request'))submitForm('#request','request','dashboard');
 if($('#photo'))submitForm('#photo','photo');
 if(!live&&$('#post')) document.querySelectorAll('main form button').forEach(b=>b.disabled=true);
 if($('#post')){submitForm('#post','publish');submitForm('#material','publish')}
}
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open))}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu'))menu(false);
 if(e.target.closest('.skip')){e.preventDefault();main.focus();return}
 if(e.target.closest('a[href^="#"]'))modal.close();
});
window.onhashchange=()=>{modal.close();render();scrollTo(0,0)};
setInterval(()=>{
 const now=Date.now();
 for(const [id,due] of Object.entries(state.active)){
   if(now>=Date.parse(due+'T00:00:00+02:00')){delete state.active[id];render()}
 }
},5000);
async function boot(){
 try{await sync();render()}catch(e){main.textContent='Unable to load the portal. '+e.message}
}
boot();
