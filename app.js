const KEY='aaldixyz_profiles_v1';
const $=id=>document.getElementById(id);
let profiles=loadProfiles(), editingId=null;
function loadProfiles(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
function save(){localStorage.setItem(KEY,JSON.stringify(profiles));render()}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 $('profile-count').textContent=profiles.length;
 $('empty').classList.toggle('hidden',profiles.length!==0);
 $('profile-list').innerHTML=profiles.map(p=>`<article class="profile-card"><div class="profile-top"><div class="avatar">${esc((p.name||'A').slice(0,1).toUpperCase())}</div><span class="tag">LOCAL PROFILE</span></div><h3>${esc(p.name)}</h3><p>${esc(p.notes||'No notes added.')}</p><div class="card-actions"><button class="small-btn" onclick="editProfile('${p.id}')">Edit</button><button class="small-btn danger" onclick="deleteProfile('${p.id}')">Delete</button></div></article>`).join('');
}
function openDialog(p=null){editingId=p?.id||null;$('dialog-title').textContent=p?'Edit profile':'New profile';$('profile-name').value=p?.name||'';$('profile-notes').value=p?.notes||'';$('profile-dialog').showModal()}
function editProfile(id){const p=profiles.find(x=>x.id===id);if(p)openDialog(p)}
function deleteProfile(id){if(confirm('Delete this profile record?')){profiles=profiles.filter(p=>p.id!==id);save()}}
$('add-profile').onclick=$('empty-add').onclick=()=>openDialog();
$('profile-form').addEventListener('submit',e=>{if(e.submitter?.value==='cancel')return;e.preventDefault();const name=$('profile-name').value.trim();if(!name)return;const item={id:editingId||crypto.randomUUID(),name,notes:$('profile-notes').value.trim(),updatedAt:new Date().toISOString()};if(editingId)profiles=profiles.map(p=>p.id===editingId?item:p);else profiles.unshift(item);$('profile-dialog').close();save()});
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{document.querySelectorAll('.nav').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.view').forEach(x=>x.classList.add('hidden'));$(b.dataset.view+'-view').classList.remove('hidden');$('page-title').textContent={profiles:'Browser profiles',browser:'Browser',proxy:'Proxy settings'}[b.dataset.view]});
$('url-form').onsubmit=e=>{e.preventDefault();let u=$('url-input').value.trim();if(!/^https?:\/\//i.test(u))u='https://'+u;try{const parsed=new URL(u);if(!['http:','https:'].includes(parsed.protocol))throw 0;$('web-frame').src=parsed.href}catch{$('url-input').setCustomValidity('Enter a valid HTTP or HTTPS address.');$('url-input').reportValidity()}};
$('save-proxy').onclick=()=>{localStorage.setItem('aaldixyz_proxy_notes',JSON.stringify({type:$('proxy-type').value,host:$('proxy-host').value,port:$('proxy-port').value,user:$('proxy-user').value}));$('proxy-status').textContent='Configuration notes saved on this device. Proxy routing is not active in this MVP.'};
render();
