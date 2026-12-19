(function(){
'use strict';
// Microsoft's hidden sign-in frame loads this page too: leave the address untouched so the main page can read it
if (window.parent !== window && /[#&?](code|error)=/.test(location.hash)) return;
const CFG = window.APP_CONFIG, DEMO = !CFG.clientId;
const CREST = (window.ASSETS||{}).crest || 'crest.png?v=13', JAWI = (window.ASSETS||{}).jawi || 'jawi.png?v=13';

/* ---------- language ---------- */
const T = {
 ms:{title:'iPad SYSHHB',dept:'Bahagian Teknologi Maklumat',cal:'Kalendar',mine:'Tempahan Saya',rules:'Tatacara',admin:'Admin',set:'Tetapan',out:'Log keluar',signin:'Log masuk dengan Microsoft',book:'Tempah iPad',total:'Jumlah iPad',freeNow:'Boleh ditempah',myAct:'Tempahan aktif saya',free:'kosong',full:'Penuh',closed:'Tutup',nowork:'Tidak bekerja',soon:'—',pick:'Pilih tarikh pada kalendar.',ok:'OK, saya faham dan setuju',read:'Sila baca sampai habis untuk teruskan.',cancel:'Batal',close:'Tutup',
     from:'Tarikh penggunaan',to:'Tarikh pemulangan',start:'Masa mula',end:'Masa pulang',qty:'Berapa unit iPad',purpose:'Tujuan penggunaan',name:'NAMA',job:'JAWATAN',div:'BAHAGIAN',avail:'unit tersedia untuk masa ini',submit:'Hantar tempahan',sent:'Tempahan dihantar. Menunggu kelulusan Bahagian IT.',none:'Tiada rekod.',print:'Cetak borang',cancelB:'Batalkan',sign:'Tandatangan peminjam (lukis dalam kotak)',clear:'Padam tandatangan',
     pending:'Menunggu',approved:'Diluluskan',rejected:'Ditolak',cancelled:'Dibatalkan',collected:'Sedang dipinjam',returned:'Dipulangkan',late:'Lewat pulang'},
 en:{title:'iPad SYSHHB',dept:'IT Department',cal:'Calendar',mine:'My Bookings',rules:'Rules',admin:'Admin',set:'Settings',out:'Sign out',signin:'Sign in with Microsoft',book:'Book iPad',total:'Total iPads',freeNow:'Free to book',myAct:'My active bookings',free:'free',full:'Full',closed:'Closed',nowork:'Non-working',soon:'—',pick:'Pick a date on the calendar.',ok:'OK, I understand and agree',read:'Please read to the end to continue.',cancel:'Cancel',close:'Close',
     from:'Date of use',to:'Return date',start:'Start time',end:'Return time',qty:'How many iPads',purpose:'What is it for',name:'NAME',job:'POSITION',div:'DEPARTMENT',avail:'units available for this time',submit:'Submit booking',sent:'Booking sent. Waiting for IT approval.',none:'No records.',print:'Print form',cancelB:'Cancel booking',sign:'Borrower signature (draw in the box)',clear:'Clear signature',
     pending:'Pending',approved:'Approved',rejected:'Rejected',cancelled:'Cancelled',collected:'On loan',returned:'Returned',late:'Overdue'}
};
let lang = 'ms'; try{lang = localStorage.getItem('ipad-lang') || 'ms'}catch(e){}
const t = k => T[lang][k] || k;

/* ---------- TATACARA (from TATACARA.docx) ---------- */
const INTRO = 'Bagi memastikan pengurusan penggunaan dan peminjaman iPad dilaksanakan secara teratur, sistematik dan terkawal, Bahagian Teknologi Maklumat (IT) akan menyelaras urusan peminjaman tertakluk kepada tatacara berikut:';
const RULES = [
 ['Rekod Peminjaman','Bahagian IT akan menyediakan borang permohonan dan rekod peminjaman yang mengandungi maklumat peminjam, bahagian, tujuan penggunaan, tarikh peminjaman serta tarikh pemulangan bagi memastikan setiap pergerakan aset dapat dipantau dan direkodkan.'],
 ['Tempahan Awal','Permohonan peminjaman hendaklah dikemukakan kepada Bahagian IT sekurang-kurangnya dua (2) hingga tiga (3) hari bekerja sebelum tarikh penggunaan, tertakluk kepada ketersediaan peranti.'],
 ['Pemulangan Peranti','Peminjam hendaklah mengembalikan iPad kepada Bahagian IT dengan segera setelah selesai digunakan, dalam keadaan baik dan lengkap dengan aksesori yang dipinjam.'],
 ['Keselamatan dan Kerahsiaan Maklumat','Peminjam bertanggungjawab memastikan keselamatan serta kerahsiaan maklumat yang digunakan, khususnya dokumen mesyuarat, temuduga dan maklumat peribadi. Sebelum pemulangan, peminjam hendaklah memastikan semua fail atau data sementara dipadamkan dan akaun pengguna telah dilog keluar bagi mengelakkan akses tanpa kebenaran atau kebocoran maklumat.'],
 ['Keutamaan Penggunaan','Keutamaan peminjaman hendaklah diberikan kepada keperluan rasmi Sekolah Yayasan Sultan Haji Hassanal Bolkiah, diikuti permohonan daripada bahagian-bahagian lain berdasarkan jadual tempahan dan ketersediaan peranti.'],
 ['Tanggungjawab Peminjam','Peminjam bertanggungjawab menjaga keselamatan dan keadaan fizikal iPad sepanjang tempoh peminjaman. Sebarang kerosakan, kehilangan atau masalah teknikal hendaklah dilaporkan dengan segera kepada Bahagian IT untuk tindakan selanjutnya.'],
 ['Pemantauan dan Penyelenggaraan','Bahagian IT akan melaksanakan pemeriksaan berkala, penyelenggaraan asas serta pemantauan rekod penggunaan bagi memastikan semua iPad sentiasa berada dalam keadaan baik, selamat dan sedia untuk digunakan.']
];
const rulesHtml = () => `<p>${INTRO}</p><ol>${RULES.map(r=>`<li><b>${r[0]}</b><br>${r[1]}</li>`).join('')}</ol>`;

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2,'0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse = s => new Date(s+'T00:00:00');
const dmy = s => /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.split('-').reverse().join('/') : '';
const mins = s => +s.slice(0,2)*60 + +s.slice(3,5);
const hm = m => `${pad(m/60|0)}:${pad(m%60)}`;
const addDays = (s,n) => {const d=parse(s); d.setDate(d.getDate()+n); return ymd(d)};
const today = () => ymd(new Date());
// (older bookings keep their TABLET-... IDs)
// older bookings keep their TABLET- file names, but are shown with the IPAD- prefix everywhere
const stamp = iso => { const d=new Date(iso); if(isNaN(d)) return ''; const z=n=>String(n).padStart(2,'0'); return `${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()} ${z(d.getHours())}:${z(d.getMinutes())}` };
const localNow = () => { const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,16) };
// the same person must wait 2 minutes between bookings (stops accidental double submits)
const COOL=120;
const lastKey=()=>'ipad-last-'+(S.user&&S.user.email||'');
const lastBook=()=>{ let t=0; try{ t=+localStorage.getItem(lastKey())||0 }catch(e){}
  (S.bookings||[]).filter(x=>x.email===(S.user&&S.user.email)&&x.at).forEach(x=>{ const v=Date.parse(x.at); if(v>t&&v<=Date.now()+30000) t=v }) /* ignore times ahead of this device's clock */; return t };
const coolLeft=()=>Math.max(0,Math.ceil(COOL-(Date.now()-lastBook())/1000));
const coolMsg=()=>{ const n=coolLeft(), m=Math.floor(n/60)+':'+String(n%60).padStart(2,'0'); return lang==='ms'?`⏳ Anda baru membuat tempahan. Sila tunggu ${m} minit sebelum membuat tempahan baharu.`:`⏳ You just made a booking. Please wait ${m} minutes before making another one.` };
const shown = id => String(id).replace(/^TABLET-/,'IPAD-');
const slug = n => String(n||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40).replace(/-+$/,'');
// Booking ID: IPAD-01-18122026 (running number, then the booking date). The number is the next free one.
const idNo = ids => Math.max(0,...ids.map(i=>{ const m=/^IPAD-(\d+)-\d{8}$/.exec(shown(i)); return m?+m[1]:0 }))+1;
const mkId = n => `IPAD-${String(n).padStart(2,'0')}-${today().split('-').reverse().join('')}`;
const newId = () => 'IPAD-NEW';
const uniqueId = (id,taken) => { const used=new Set(taken); let x=id, n=2; while(used.has(x)) x=`${id}-${n++}`; return x };
const toast = m => {const e=$('#toast'); e.textContent=m; e.style.display='block'; clearTimeout(toast.t); toast.t=setTimeout(()=>e.style.display='none',3800)};
const sigOk = s => typeof s==='string' && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(s);

/* ---------- iPad list (serial, model, name) ---------- */
function parseDevices(text){
  const list=[], dup=[], seen=new Set();
  String(text).replace(/^\uFEFF/,'').split(/\r?\n/).forEach(line=>{
    if(!line.trim()) return;
    const sep = line.includes('\t') ? '\t' : (!line.includes(',') && line.includes(';')) ? ';' : ',';
    const c=[]; let cur='', q=false;
    for(let i=0;i<line.length;i++){ const ch=line[i];
      if(q){ if(ch==='"'){ if(line[i+1]==='"'){cur+='"'; i++} else q=false } else cur+=ch }
      else if(ch==='"' && !cur.trim()){ q=true; cur='' }
      else if(ch===sep){ c.push(cur); cur='' } else cur+=ch }
    c.push(cur);
    const [sn='',model='',name='']=c.map(x=>x.trim());
    if(!sn || /^(serial( (number|no\.?))?|no\.? siri|nombor siri)$/i.test(sn)) return;   // header row
    const k=sn.toUpperCase(); if(seen.has(k)) return dup.push(sn); seen.add(k);
    list.push({sn:k,model,name});
  });
  return {list,dup};
}
const devices = () => S.settings.devices || [];
const deviceText = l => l.map(d=>[d.sn,d.model,d.name].map(v=>/[",\t]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v).join(', ')).join('\n');

/* ---------- state ---------- */
let S = {user:null, settings:{...CFG.defaults}, days:{}, bookings:[], view:'cal', month:today().slice(0,7), sel:null, filter:'active', edit:false};

/* ---------- roles and email recipients ----------
   owner: listed in config.js (cannot be changed in the app). admin / entry / user: added on the Admin page. */
const lc = v => String(v||'').trim().toLowerCase();
const OWNERS = CFG.admins.map(lc);
const ROLE = {owner:'Owner',admin:'Admin',entry:'Data Entry',user:'Pengguna biasa'};
const people = st => (st&&st.users)||[];
const roleOf = (st,u) => u.owner ? 'owner' : (people(st).find(x=>x.email===u.email)||{}).role || 'user';
const isStaff = (st,u) => ['owner','admin','entry'].includes(roleOf(st,u));
function applyRole(){
  const u=S.user; if(!u) return;
  u.role=roleOf(S.settings,u); u.admin=u.role==='owner'||u.role==='admin'; u.staff=u.admin||u.role==='entry';
}
const notifyOn = (st,email) => { const x=people(st).find(p=>p.email===email); return x ? !!x.notify : email===OWNERS[0] };
const recipients = st => [...new Set([...OWNERS,...people(st).map(p=>p.email)])].filter(e=>notifyOn(st,e));
const appUrl = () => location.origin+location.pathname;
// wording of the approval email to the borrower
const approvedText = name => `<p>Assalamualaikum dan Salam Sejahtera,</p>
<p>Yang Dihormati ${esc(name)},</p>
<p>Dimaklumkan bahawa permohonan peminjaman iPad anda telah <b>DILULUSKAN</b>. Butiran tempahan dan nombor iPad yang diperuntukkan adalah seperti di bawah.</p>
<p>Sila ambil iPad di <b>Bahagian Teknologi Maklumat (IT)</b> pada <b>tarikh penggunaan yang ditempah</b> dan <b>bawa bersama borang yang telah dicetak</b>:</p>
<ol><li>Buka sistem <b>iPad SYSHHB</b> melalui pautan di bawah dan pergi ke <b>Tempahan Saya</b>.</li>
<li>Klik <b>Cetak borang</b> untuk mencetak Borang Penyerahan Peralatan Teknologi Maklumat (BTM-02) yang mengandungi butiran tempahan dan nombor iPad anda.</li>
<li>Serahkan borang yang telah dicetak kepada Bahagian IT pada hari pengambilan. IT akan menerima borang fizikal tersebut sebelum menyerahkan iPad kepada anda.</li></ol>
<p><b>Makluman penting:</b> iPad hanya boleh diambil pada <b>tarikh tempahan</b> anda, bukan pada hari sebelumnya, kerana iPad yang sama mungkin telah ditempah oleh pengguna lain pada hari tersebut. Sila pulangkan iPad pada hari yang sama seperti yang dijadualkan.</p>
<p>Sekian, terima kasih.</p>
<p>Bahagian Teknologi Maklumat<br>Sekolah Yayasan Sultan Haji Hassanal Bolkiah</p>
<hr>
<p><i>Dear ${esc(name)},<br>Your iPad leasing request has been <b>APPROVED</b>. The booking details and the iPads allocated to you are shown below. Before collection, please open the <b>iPad SYSHHB</b> system, go to <b>My Bookings</b>, click <b>Print form</b> to print the handover form (BTM-02). Please collect your iPad from the <b>IT Department</b> on your <b>booked date</b> and bring the <b>printed form</b> with you.<br><br><b>Important:</b> iPads may only be collected on the <b>booked date</b>, not on the day before, as the same devices may be reserved by other users. Please return them on the scheduled day. Thank you.</i></p>`;
// wording of the thank-you email after the iPads are returned
const thanksText = name => `<p>Assalamualaikum dan Salam Sejahtera,</p>
<p>${esc(name)},</p>
<p>Terima kasih. Pulangan iPad anda telah <b>diterima dan disahkan</b> oleh Bahagian Teknologi Maklumat.</p>
<p>Kami menghargai kerjasama anda dalam menjaga peralatan sekolah serta memulangkannya untuk kegunaan warga sekolah yang lain.</p>
<p>Untuk peminjaman seterusnya, sila buat tempahan melalui sistem <b>iPad SYSHHB</b> sekurang-kurangnya <b>${leadDays()} hari bekerja</b> sebelum tarikh penggunaan. Tempahan hanya diterima melalui sistem ini.</p>
<p>Sekian, terima kasih.</p>
<p>Bahagian Teknologi Maklumat<br>Sekolah Yayasan Sultan Haji Hassanal Bolkiah</p>
<hr>
<p><i>Dear ${esc(name)},<br>Thank you. The return of your iPad has been <b>received and confirmed</b> by the IT Department. We appreciate the care you have taken of the school's equipment.<br>For your next booking, please use the <b>iPad SYSHHB</b> system at least <b>${leadDays()} working days</b> before the date you need it. Bookings are accepted through the system only.</i></p>`;
async function sendMail(to,subject,b,extra,intro,attach){
  if(!to.length) return true;
  const rows=[['ID',shown(b.id)],['Nama',b.name],...(b.phone?[['No. telefon',b.phone]]:[]),['Jawatan',b.jawatan],['Bahagian',b.bahagian],['Tarikh',when(b)],['Bilangan',b.qty+' iPad'],['Tujuan',b.purpose],...(extra||[])];
  const html=`<h3>${esc(subject)}</h3>${intro||''}<table cellpadding="4">${rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join('')}</table><p><a href="${esc(appUrl())}">Buka iPad SYSHHB</a></p>`;
  try{ return await store.mail(to,subject,html,attach) }catch(e){ console.warn('mail',e); return false }
}

/* ---------- availability ---------- */
const SESS = ['am','pm','day'];
const span = (k,set) => k==='day' ? [set.amStart,set.pmEnd] : [set[k+'Start'],set[k+'End']]; // full day: morning start to afternoon end
const sName = k => k==='day' ? (lang==='ms'?'Sepanjang Hari':'Full day') : k==='am' ? (lang==='ms'?'Sesi Pagi':'Morning session') : (lang==='ms'?'Sesi Petang':'Afternoon session');
const sTime = k => span(k,S.settings);
const sFree = (d,k) => freeIn(S.days,d,...sTime(k).map(mins));
const chip = (k,f) => `<i class="chip ${level(f)}">${k==='am'?(lang==='ms'?'Pagi':'AM'):(lang==='ms'?'<span class="lg">Petang</span><span class="sm">Ptg</span>':'PM')} <b>${f===0?(lang==='ms'?'PENUH':'FULL'):f}</b></i>`;
const level = f => f===0?'full':f<=S.settings.total*0.3?'few':'ok';
const when = b => `${dmy(b.from)}, ${b.session?sName(b.session)+' ':''}(${b.start}–${b.end})`;
const NOWORK = [0,5]; // Sunday, Friday: never bookable
const noWork = d => NOWORK.includes(parse(d).getDay());
const isClosed = d => noWork(d) || S.settings.closed.includes(d) || (!(S.settings.opened||[]).includes(d) && S.settings.offDays.includes(parse(d).getDay()));
function earliest(){ // first bookable date = today + N working days
  let d=today(), n=leadDays();
  while(n>0){ d=addDays(d,1); if(!isClosed(d)) n--; }
  while(isClosed(d)) d=addDays(d,1);
  return d;
}
const leadDays = () => Math.max(2,+S.settings.leadDays||0);   // never less than 2 working days
const soonText = () => lang==='ms'
  ? `Terlalu awal. Tempahan mesti sekurang-kurangnya ${leadDays()} hari bekerja sebelum tarikh penggunaan.`
  : `Too soon. Book at least ${leadDays()} working days before the date of use.`;
function warnSoon(d){
  $('#modal').innerHTML=`<div class="bg"><div class="box"><h3 style="margin-top:0;color:#b42318">⚠️ ${lang==='ms'?'Tidak boleh ditempah':'Cannot book'}</h3>
    <p><b>${dmy(d)}</b></p><p>${soonText()}</p><p>${lang==='ms'?'Tarikh paling awal':'Earliest date'}: <b>${dmy(earliest())}</b></p>
    <div class="row" style="justify-content:flex-end"><button class="pri" data-a="closem">OK</button></div></div></div>`;
}
function segments(from,to,start,end){
  const out=[]; for(let d=from; d<=to; d=addDays(d,1)) out.push({d, s:d===from?mins(start):0, e:d===to?mins(end):1440});
  return out;
}
function peak(items,s,e){ // most units in use at any moment inside [s,e)
  const list=Object.values(items||{}).filter(i=>i.s<e && i.e>s);
  const points=[s,...list.map(i=>i.s).filter(x=>x>s)];
  return Math.max(0,...points.map(p=>list.reduce((n,i)=>n+(i.s<=p&&i.e>p?i.q:0),0)));
}
const freeIn = (days,d,s,e) => Math.max(0, S.settings.total - peak((days[d]||{}).items,s,e));
// deleted bookings stop counting, but their slot stays so they can be restored
const liveDays = (days,gone) => Object.fromEntries(Object.entries(days).map(([d,v])=>[d,{items:Object.fromEntries(Object.entries(v.items||{}).filter(([id])=>!gone(id)))}]));
const freeRange = (days,f,to,a,b) => Math.min(...segments(f,to,a,b).map(x=>freeIn(days,x.d,x.s,x.e)));

/* ---------- profile: full name, phone, department, confirmed once ---------- */
const DEPTS=[['guru-menengah','Guru Menengah','Secondary teacher'],['guru-rendah','Guru Rendah','Primary teacher'],['guru-taska','Guru Taska','Taska teacher'],['bukan-pengajar','Staf Bukan Pengajar','Non-teaching staff']];
const deptName = k => { const d=DEPTS.find(x=>x[0]===k); return d?(lang==='ms'?d[1]:d[2]):(k||''); };
const phoneOk = v => /^\+?\d{7,15}$/.test(String(v).replace(/[\s-]/g,''));
const profileOk = p => !!p && String(p.name||'').trim().length>=3 && phoneOk(p.phone) && DEPTS.some(d=>d[0]===p.dept) && p.confirmed===true;
const profileKey = e => 'ipad-profile-'+e;
const localProfile = e => { try{ const p=JSON.parse(localStorage.getItem(profileKey(e))); return profileOk(p)?p:null }catch(_){ return null } };

/* ---------- storage: demo (this browser) ---------- */
function DemoStore(){
  let mem = {settings:{...CFG.defaults}, days:{}, bookings:{}, profiles:{}, user:null}, cb, authCb;
  try{ mem = JSON.parse(localStorage.getItem('ipad-demo')) || mem }catch(e){}
  const save=()=>{ try{localStorage.setItem('ipad-demo',JSON.stringify(mem))}catch(e){} };
  const days=()=>liveDays(mem.days,id=>mem.bookings[id]&&mem.bookings[id].deleted);
  const emit=()=>{ if(!mem.user||!cb) return; cb({settings:mem.settings, days:days(), profile:(mem.profiles||{})[mem.user.email]||localProfile(mem.user.email),
      bookings:Object.values(mem.bookings).filter(b=>isStaff(mem.settings,mem.user)||b.uid===mem.user.uid)}) };
  return {
    init(a){authCb=a; a(mem.user)},
    login(u){mem.user=u; save(); authCb(u)},
    logout(){mem.user=null; save(); authCb(null)},
    watch(f){cb=f; emit(); return ()=>{cb=null}},
    async saveProfile(p){ (mem.profiles ||= {})[mem.user.email]=p; save(); emit() },
    async create(b){
      if(freeRange(days(),b.from,b.to,b.start,b.end) < b.qty) throw new Error('FULL');
      b.id=mkId(idNo(Object.keys(mem.bookings))); b.at=b.at||new Date().toISOString();
      segments(b.from,b.to,b.start,b.end).forEach(x=>{ (mem.days[x.d] ||= {items:{}}).items[b.id]={s:x.s,e:x.e,q:b.qty} });
      mem.bookings[b.id]=b; save(); emit();
    },
    async update(id,patch,release){
      const b=mem.bookings[id]; Object.assign(b,patch);
      if(release) segments(b.from,b.to,b.start,b.end).forEach(x=>{ if(mem.days[x.d]) delete mem.days[x.d].items[id] });
      save(); emit();
    },
    async purge(id){
      const b=mem.bookings[id]; segments(b.from,b.to,b.start,b.end).forEach(x=>{ if(mem.days[x.d]) delete mem.days[x.d].items[id] });
      delete mem.bookings[id]; delete (mem.forms||{})[id]; save(); emit();
    },
    async mail(){ return 'demo' },
    async saveForm(id,data){ (mem.forms ||= {})[id]=data; try{ localStorage.setItem('ipad-demo',JSON.stringify(mem)) }catch(e){ delete mem.forms[id]; throw new Error('Storan demo penuh') } },
    async loadForm(id){ return (mem.forms||{})[id] },
    async saveSettings(s){mem.settings=s; save(); emit()}
  };
}

/* ---------- storage: Microsoft Entra sign-in + files in a OneDrive folder (Microsoft Graph) ----------
   OneDrive of CFG.store.owner, folder "Ipad SYSHHB":
     Bookings  : b-<ID>.json, one per booking; personal details encrypted   (all school accounts: can edit)
     Control   : settings.json, publickey.json                              (all: view; admins: edit)
     Decisions : d-<ID>.json IT decisions and the locked approved details   (all: view; admins, data entry: edit)
     Keys      : privatekey.json, to read the personal details              (admins, data entry: view)
   Each person also keeps a readable copy of their own bookings in their own OneDrive. */
const ROOT = 'Ipad SYSHHB';
const FREED = ['rejected','cancelled','returned'];
function OneDriveStore(){
  const GRAPH='https://graph.microsoft.com/v1.0', SCOPES=['User.Read','Files.ReadWrite.All'];
  const redirectUri = location.origin + location.pathname.replace(/index\.html$/,'');
  let pca, account, me, ids={...CFG.store}, cb, timer, lastJson='', raw={data:[],control:[],decisions:[]};
  const cache={};
  const load = (src,hash) => new Promise((ok,no)=>{const s=document.createElement('script'); s.src=src; s.integrity=hash; s.crossOrigin='anonymous'; s.onload=ok; s.onerror=()=>no(new Error('Tidak dapat memuatkan '+src)); document.head.appendChild(s)});
  const why=m=>{ try{ localStorage.setItem('ipad-why',new Date().toISOString().slice(11,16)+' '+m) }catch(_){} };
  const pending={}; // parallel requests share one token call
  function token(scopes){
    const k=scopes.join(' ');
    return pending[k] ||= getToken(scopes).finally(()=>delete pending[k]);
  }
  async function getToken(scopes){
    try{ return (await pca.acquireTokenSilent({scopes,account})).accessToken }
    catch(e){
      const needsPage = e instanceof msal.InteractionRequiredAuthError || /monitor_window_timeout|iframe/i.test((e.errorCode||'')+' '+e.message);
      if(!needsPage) throw e;
      why('token: '+(e.errorCode||e.message));
      // go to the Microsoft page instead, at most once a minute so it can never loop
      let last=0; try{ last=+sessionStorage.getItem('ipad-reauth')||0 }catch(_){}
      if(Date.now()-last<60000) throw new Error('Log masuk Microsoft gagal. Log keluar dan log masuk semula. ('+(e.errorCode||e.message)+')');
      try{ sessionStorage.setItem('ipad-reauth',Date.now()) }catch(_){}
      await pca.acquireTokenRedirect({scopes,account,loginHint:account.username});
      return new Promise(()=>{}); // the page is leaving
    }
  }
  const fail = (status,message) => Object.assign(new Error(message),{status});
  async function api(url,method='GET',body,what,extra){
    const r=await fetch(url.startsWith('http')?url:GRAPH+url,{method,headers:{Authorization:'Bearer '+await token(SCOPES),...(body?{'Content-Type':'application/json'}:{}),...extra},body:body?JSON.stringify(body):undefined});
    if(!r.ok){
      const j=await r.json().catch(()=>({}));
      if(r.status===403) throw fail(403,`Akses ditolak pada folder ${what||ROOT} untuk ${me.email} (${method==='GET'?'baca':'simpan'}). Minta IT kongsi folder itu.`);
      throw fail(r.status,(j.error&&j.error.message)||('Ralat '+r.status));
    }
    return r.status===204?null:r.json();
  }
  const isOwner = () => me.email===lc(CFG.store.owner);
  const ready = () => !!(ids.driveId&&ids.dataId&&ids.controlId);
  async function find(){ // the storage owner can look the folders up by name before config.js is filled in
    if(ready() && (ids.decisionsId&&ids.keysId || !isOwner())) return true;
    if(!isOwner()) return false;
    try{
      const at=n=>api(`/me/drive/root:/${encodeURIComponent(ROOT)}/${n}`);
      const [d,c]=[await at('Bookings'),await at('Control')];
      ids={...ids,driveId:d.parentReference.driveId,dataId:d.id,controlId:c.id};
      for(const [key,n] of [['decisionsId','Decisions'],['keysId','Keys']])
        try{ ids[key]=(await at(n)).id }catch(e){ if(e.status!==404) throw e }
      return true;
    }catch(e){ if(e.status===404) return false; throw e }
  }
  const folder = k => `/drives/${ids.driveId}/items/${ids[k+'Id']}`;
  const label = k => ({data:'Bookings',control:'Control',decisions:'Decisions',keys:'Keys'})[k];
  async function all(k){ // every file in a folder; unchanged files come from memory
    let url=folder(k)+'/children?$top=200', items=[];
    while(url){ const j=await api(url,'GET',undefined,label(k)); items=items.concat(j.value.filter(i=>!(i.size>300000)&&!i.name.startsWith('f-'))); url=j['@odata.nextLink'] }
    return (await Promise.all(items.filter(i=>i.name.endsWith('.json')).map(async i=>{
      if(!cache[i.id]||cache[i.id].tag!==i.eTag){
        try{ const r=await fetch(i['@microsoft.graph.downloadUrl']); if(!r.ok) return null; cache[i.id]={tag:i.eTag,data:await r.json()} }catch(e){ return null }
      }
      return {itemId:i.id, name:i.name.slice(0,-5), data:cache[i.id].data, tag:i.eTag, at:i.createdDateTime,
              by:lc(i.createdBy&&i.createdBy.user&&i.createdBy.user.email),
              mod:lc(i.lastModifiedBy&&i.lastModifiedBy.user&&i.lastModifiedBy.user.email)};
    }))).filter(Boolean);
  }
  const put = (k,name,data,onlyNew) => api(`${folder(k)}:/${encodeURIComponent(name)}.json:/content${onlyNew?'?@microsoft.graph.conflictBehavior=fail':''}`,'PUT',data,label(k));
  const del = (k,itemId) => api(`/drives/${ids.driveId}/items/${itemId}`,'DELETE',undefined,label(k));

  /* ---- encryption of personal details ---- */
  const PRIVATE=['name','jawatan','bahagian','purpose','signature'];
  const RSA={name:'RSA-OAEP',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'};
  const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
  const bin=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0));
  let publicKey=null, privateKey=null;
  const settingsNow=()=>({...CFG.defaults,...((raw.control.find(c=>c.name==='settings')||{}).data||{})});
  async function seal(obj){
    const jwk=(raw.control.find(c=>c.name==='publickey')||{}).data;
    if(!jwk) throw new Error('Sistem belum sedia: Bahagian IT perlu klik "Kongsi folder automatik" dahulu.');
    const pub=await crypto.subtle.importKey('jwk',jwk,RSA,false,['encrypt']);
    const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt']);
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(obj)));
    return {k:b64(await crypto.subtle.encrypt({name:'RSA-OAEP'},pub,await crypto.subtle.exportKey('raw',key))),iv:b64(iv),d:b64(data)};
  }
  async function unseal(box){
    if(!box||!privateKey) return null;
    try{
      const key=await crypto.subtle.importKey('raw',await crypto.subtle.decrypt({name:'RSA-OAEP'},privateKey,bin(box.k)),'AES-GCM',false,['decrypt']);
      return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bin(box.iv)},key,bin(box.d))));
    }catch(e){ return null }
  }

  /* ---- reading bookings: nothing from a booking file is trusted ---- */
  const text=(v,n)=>String(v??'').slice(0,n);
  const realDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(parse(d))&&ymd(parse(d))===d;
  function clean(f,settings){ // only the fields a requester may set, each checked
    const qty=Number(f.qty);
    if(!f||!realDate(f.from)||!SESS.includes(f.session)||!Number.isInteger(qty)||qty<1||qty>500) return null;
    const [start,end]=span(f.session,settings).map(v=>text(v,5));
    return {from:f.from,to:f.from,session:f.session,start,end,qty};
  }
  const personal=p=>({name:text(p.name,80),phone:text(p.phone,20),dept:text(p.dept,30),jawatan:text(p.jawatan,80),bahagian:text(p.bahagian,80),purpose:text(p.purpose,300),signature:sigOk(p.signature)?p.signature:'',signature2:sigOk(p.signature2)?p.signature2:''});
  const IT_FIELDS=['reminded','form','status','reason','note','serials','models','names','collectedOn','deleted','approvedBy','sealedRet'];
  const itFields=d=>{
    const o={}; IT_FIELDS.forEach(k=>{ if(d[k]!==undefined) o[k]=d[k] });
    if(o.status && !['pending','approved','rejected','collected','returned','cancelled'].includes(o.status)) delete o.status;
    for(const k of ['serials','models','names']) if(o[k] && !Array.isArray(o[k])) delete o[k];
    return o;
  };
  async function combine(){
    const settings=settingsNow();
    const staffMail=e=>OWNERS.includes(e)||people(settings).some(p=>p.email===e&&(p.role==='admin'||p.role==='entry'));
    const dec={};
    for(const c of [...raw.control,...raw.decisions]) if(c.name.startsWith('d-')&&c.data) dec[c.name.slice(2)]={...dec[c.name.slice(2)],...c.data};
    const files=Object.fromEntries(raw.data.filter(x=>/^b-(TABLET|IPAD)-/.test(x.name)&&x.data).map(x=>[x.name.slice(2),x]));
    const list=[];
    for(const id of new Set([...Object.keys(files),...Object.keys(dec).filter(k=>dec[k].approved)])){
      try{
        const x=files[id], d=dec[id]||{}, lock=d.approved;
        const own=lc(lock?lock.email:(x.by||x.data.email));
        const src=lock||x.data, core=clean(src,settings); if(!core) continue;
        const mine=own===me.email;
        let info = src.sealed ? await unseal(src.sealed) : src;
        if(!info && mine) info=myCopy[id];
        const warn=[];
        if(!lock){ // rules the form enforces, checked again against the server's creation date
          const made=new Date(x.at); if(!isNaN(made) && (core.from<addDays(ymd(made),2) || noWork(core.from))) warn.push('Melanggar peraturan 2 hari / hari tidak bekerja');
          if(x.mod && x.mod!==own && !staffMail(x.mod)) warn.push('Fail diubah oleh '+x.mod);
        }
        const cancelled = x && x.data.status==='cancelled' && (!x.mod || x.mod===own || staffMail(x.mod));
        const it=itFields(d), ret=await unseal(it.sealedRet);
        list.push({...core, ...personal(info||{name:own,purpose:'(disulitkan)'}), id, itemId:x&&x.itemId, tag:x&&x.tag, at:x?x.at:lock.at,
                   email:own, uid:own, created:ymd(new Date(x?x.at:lock.at)), ...it, ...(ret?{ret}:{}), warn, locked:!!lock,
                   status: cancelled ? 'cancelled' : (it.status||'pending')});
      }catch(e){ console.warn('booking',id,e) }
    }
    // pending requests beyond the number of iPads do not count: approved first, then by time sent
    const items={};
    list.filter(b=>!b.deleted&&!FREED.includes(b.status)).sort((a,b)=>(b.locked-a.locked)||String(a.at).localeCompare(String(b.at))||a.id.localeCompare(b.id)).forEach(b=>{
      const s=mins(b.start), e=mins(b.end), slot=(items[b.from] ||= {});
      if(!b.locked && peak(slot,s,e)+b.qty > settings.total){ b.over=true; b.warn.push('Melebihi bilangan iPad'); return }
      slot[b.id]={s,e,q:b.qty};
    });
    return {control:Object.fromEntries(raw.control.map(c=>[c.name,c.data])), list};
  }
  /* ---- the requester's readable copy, in their own OneDrive ---- */
  const MINE='Ipad SYSHHB Tempahan Saya';
  let myCopy={}, profile=null;
  async function loadMine(){
    try{
      const j=await api(`/me/drive/root:/${encodeURIComponent(MINE)}:/children?$top=200`);
      for(const i of j.value){
        if(i.name==='profile.json'){ if(!profile){ const r=await fetch(i['@microsoft.graph.downloadUrl']); if(r.ok){ const p=await r.json(); if(profileOk(p)) profile=p } } continue }
        if(!i.name.startsWith('b-')) continue;
        const id=i.name.slice(2,-5); if(myCopy[id]) continue;
        const r=await fetch(i['@microsoft.graph.downloadUrl']); if(r.ok) myCopy[id]=await r.json();
      }
    }catch(e){ if(e.status!==404) console.warn('my copies',e) }
  }
  async function saveProfile(p){ // kept in the person's own OneDrive and in this browser
    profile=p; try{ localStorage.setItem(profileKey(me.email),JSON.stringify(p)) }catch(_){}
    try{ await api(`/me/drive/root:/${encodeURIComponent(MINE)}/profile.json:/content`,'PUT',p) }catch(e){ console.warn('profile',e) }
    lastJson='-'; await refresh(); // not empty: the loading meter is only for the first load
  }
  async function saveMine(id,info){
    myCopy[id]=info;
    try{ await api(`/me/drive/root:/${encodeURIComponent(MINE)}/${encodeURIComponent('b-'+id)}.json:/content`,'PUT',info) }catch(e){ console.warn('my copy',e) }
  }
  async function loadKey(){ // only admins and data entry are able to read this folder
    if(privateKey||!ids.keysId) return;
    try{
      const k=(await all('keys')).find(x=>x.name==='privatekey');
      if(k) privateKey=await crypto.subtle.importKey('jwk',k.data,RSA,false,['decrypt']);
    }catch(e){ if(e.status!==403&&e.status!==404) console.warn('key',e) }
  }
  function daysOf(list){
    const days={};
    list.filter(b=>!b.deleted&&!b.over&&!FREED.includes(b.status)).forEach(b=>
      segments(b.from,b.to,b.start,b.end).forEach(x=>{ (days[x.d] ||= {items:{}}).items[b.id]={s:x.s,e:x.e,q:b.qty} }));
    return days;
  }
  async function pull(){
    const [data,control,decisions]=await Promise.all([all('data'),all('control'),ids.decisionsId?all('decisions'):[]]);
    raw={data,control,decisions};
    await loadMine();
    const st=settingsNow(); if(isStaff(st,me)) await loadKey();
  }
  // Automatic access: opening the organisation links below gives a school account permission to the folders
  let redeemed=false;
  async function redeem(){
    if(redeemed||isOwner()) return;
    for(const link of [ids.controlLink,ids.decisionsLink,ids.dataLink].filter(Boolean)){
      const code='u!'+btoa(link).replace(/=+$/,'').replace(/\//g,'_').replace(/\+/g,'-');
      try{ await api(`/shares/${code}/driveItem`,'GET',undefined,undefined,{Prefer:'redeemSharingLink'}) }
      catch(e){ console.warn('share link',e); return }   // try again on the next refresh
    }
    redeemed=true;
  }
  async function refresh(){
    if(!cb) return;
    const missing={missing:true,settings:{},days:{},bookings:[]};
    try{
      meterTo(35);
      if(!await find() || (!ids.decisionsId&&!isOwner())) return cb(missing);
      await redeem();
      meterTo(60);
      await pull();
      meterTo(92);
      const {control,list}=await combine();
      const d={settings:{...(control.settings||{})}, days:daysOf(list), bookings:list.filter(b=>isStaff(control.settings,me)||b.email===me.email), profile:profile||localProfile(me.email)};
      const j=JSON.stringify(d);
      if(j!==lastJson){
        if(!lastJson){ meterTo(100); await new Promise(r=>setTimeout(r,700)); if(!cb) return } // let the meter reach 100%
        lastJson=j; cb(d) }
    }catch(e){
      if(e.status===404) cb(missing);
      else { toast(e.message); if(!lastJson) cb({failed:e.message,settings:{},days:{},bookings:[]}) }
    }
  }
  async function decide(id,patch){
    if(!ids.decisionsId) throw new Error('Klik Tetapan > Kongsi folder automatik dahulu.');
    await pull();
    const old=raw.decisions.find(x=>x.name==='d-'+id)||raw.control.find(x=>x.name==='d-'+id);
    const next={...(old&&old.data),...patch};
    if(['approved','collected','rejected'].includes(patch.status) && !next.approved){ // lock what was approved
      const x=raw.data.find(x=>x.name==='b-'+id);
      if(x){
        const d=x.data;
        next.approved={email:lc(x.by||d.email),from:d.from,session:d.session,qty:d.qty,at:x.at,
          sealed:d.sealed||await seal(personal(d))};
      }
    }
    if(next.ret){ next.sealedRet=await seal(next.ret); delete next.ret }
    await put('decisions','d-'+id,next);
  }
  const shrink = src => new Promise(ok=>{ const i=new Image(); i.onload=()=>{ const c=document.createElement('canvas'); c.width=420; c.height=130; c.getContext('2d').drawImage(i,0,0,420,130); ok(c.toDataURL('image/png')) }; i.onerror=()=>ok(''); i.src=src });

  return {
    async init(authCb){
      await load('https://cdn.jsdelivr.net/npm/@azure/msal-browser@3.28.1/lib/msal-browser.min.js','sha256-gfwXqBycgiEx25vzo8tk/zWlCWuOawWe8YskOc6vBY8=');
      pca=new msal.PublicClientApplication({auth:{clientId:CFG.clientId,authority:'https://login.microsoftonline.com/'+CFG.tenantId,redirectUri},cache:{cacheLocation:'localStorage'}});
      await pca.initialize();
      let r=null; try{ r=await pca.handleRedirectPromise() }catch(e){ why('redirect: '+(e.errorCode||e.message)) } // a stale sign-in attempt must never log the user out
      const lastMail=(()=>{ try{ return localStorage.getItem('ipad-last')||'' }catch(_){ return '' } })();
      const all=pca.getAllAccounts();
      account=(r&&r.account)||all.find(a=>a.username.toLowerCase()===lastMail)||all[0];
      if(!account&&lastMail){ // the cache was lost but the Microsoft session may still be alive: sign in again without asking
        try{ const q=await pca.ssoSilent({scopes:SCOPES,loginHint:lastMail}); account=q.account }catch(e){ why('sso: '+(e.errorCode||e.message)) }
      }
      if(account) pca.setActiveAccount(account);
      if(!account) return authCb(me=null);
      const email=account.username.toLowerCase();
      if(!email.endsWith('@'+CFG.emailDomain)){ toast('Guna akaun @'+CFG.emailDomain); return authCb(me=null) }
      try{ localStorage.setItem('ipad-last',email) }catch(_){}
      me={uid:email,email,name:account.name||email,owner:OWNERS.includes(email)};
      authCb(me);
    },
    login(){ if(!pca) return toast('Sebentar, sedang dimuatkan'); pca.loginRedirect({scopes:SCOPES,prompt:'select_account',domainHint:CFG.emailDomain}).catch(e=>toast(e.message)) },
    logout(){ pca.logoutRedirect({account,postLogoutRedirectUri:redirectUri}) },
    watch(f){
      cb=f; lastJson=''; refresh();
      const vis=()=>{ if(!document.hidden) refresh() };
      timer=setInterval(vis,30000); document.addEventListener('visibilitychange',vis);
      return ()=>{ cb=null; clearInterval(timer); document.removeEventListener('visibilitychange',vis) };
    },
    async create(b){
      if(!ids.decisionsId&&!isOwner()) throw new Error('Sistem belum sedia.');
      const [s,e]=[mins(b.start),mins(b.end)];
      const free=list=>S.settings.total-peak((daysOf(list)[b.from]||{}).items,s,e);
      await pull();
      if(free((await combine()).list) < b.qty) throw new Error('FULL');
      const info=personal({...b,signature:await shrink(b.signature),signature2:await shrink(b.signature2)});
      let no=idNo((await combine()).list.map(x=>x.id));
      const file={from:b.from,session:b.session,qty:b.qty,email:b.email,sealed:await seal(info)};
      let saved;
      for(let n=0; !saved; n++,no++){ // the ID is the file name, so two bookings can never share one
        b.id=mkId(no);
        try{ saved=await put('data','b-'+b.id,file,true) }catch(err){ if(err.status!==409||n>50) throw err }
      }
      await saveMine(b.id,info);
      await pull(); // only count bookings saved before mine, so two people cannot take the last iPad
      const mine=(await combine()).list.find(x=>x.id===b.id);
      if(!mine||mine.over){ await del('data',saved.id); throw new Error('FULL') }
      await refresh();
    },
    async update(id,patch,release,seen){
      // cancelling your own booking is written to your own file; everything else is an IT decision
      const x=patch.status==='cancelled' ? (await all('data')).find(x=>x.name==='b-'+id && (x.by||x.data.email)===me.email) : null;
      if(x) await put('data',x.name,{...x.data,status:'cancelled'});
      else {
        if(patch.status==='approved'){
          await pull();
          const now=(await combine()).list.find(b=>b.id===id);
          if(!now||now.tag!==seen) throw new Error('Tempahan ini telah berubah. Semak semula sebelum meluluskan.');
          if(now.over) throw new Error('Tidak boleh lulus: melebihi bilangan iPad.');
        }
        await decide(id,patch);
      }
      await refresh();
    },
    saveProfile,
    async saveForm(id,data){ // encrypted: only admins and data entry can open it
      if(!ids.decisionsId) throw new Error('Klik Tetapan > Kongsi folder automatik dahulu.');
      await pull(); // needs the public key
      await put('decisions','f-'+id,{sealed:await seal({data})});
    },
    async loadForm(id){
      await loadKey();
      const item=await api(`${folder('decisions')}:/${encodeURIComponent('f-'+id)}.json`,'GET',undefined,'Decisions');
      const r=await fetch(item['@microsoft.graph.downloadUrl']); if(!r.ok) return null;
      return ((await unseal((await r.json()).sealed))||{}).data;
    },
    async purge(id){ // admin only: remove every trace
      await pull();
      try{ await api(`${folder('decisions')}:/${encodeURIComponent('f-'+id)}.json`,'DELETE',undefined,'Decisions') }catch(e){ if(e.status!==404) throw e }
      for(const k of ['data','control','decisions'])
        for(const x of raw[k].filter(x=>x.name===(k==='data'?'b-':'d-')+id)) await del(k,x.itemId);
      await refresh();
    },
    async mail(to,subject,html,attach){ // sent from the signed-in person's own mailbox; never redirects the page
      const t=(await pca.acquireTokenSilent({scopes:['Mail.Send'],account})).accessToken;
      const r=await fetch(GRAPH+'/me/sendMail',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},
        body:JSON.stringify({message:{subject,body:{contentType:'HTML',content:html},toRecipients:to.map(address=>({emailAddress:{address}})),...(attach&&attach.length?{attachments:attach.map(a=>({'@odata.type':'#microsoft.graph.fileAttachment',name:a.name,contentType:a.type,contentBytes:a.data}))}:{})},saveToSentItems:false})});
      return r.ok;
    },
    async saveSettings(s){
      const old=(await all('control')).find(x=>x.name==='settings');
      await put('control','settings',{...(old&&old.data),...s}); await refresh();
    },
    folderLine(){ return ready()?`store: { owner: "${CFG.store.owner}", driveId: "${ids.driveId}", dataId: "${ids.dataId}", controlId: "${ids.controlId}"${ids.dataLink?`, decisionsId: "${ids.decisionsId}", keysId: "${ids.keysId}", dataLink: "${ids.dataLink}", controlLink: "${ids.controlLink}", decisionsLink: "${ids.decisionsLink}"`:''} },`:'' },
    canSetup(){ return isOwner() },
    async share(){ // storage owner: folders, key, links for all school accounts, rights for admins and data entry
      await find();
      const item=id=>`/drives/${ids.driveId}/items/${id}`;
      const root=(await api('/me/drive/root:/'+encodeURIComponent(ROOT))).id;
      for(const [key,name] of [['decisionsId','Decisions'],['keysId','Keys']]) if(!ids[key]){
        try{ ids[key]=(await api(item(root)+'/children','POST',{name,folder:{},'@microsoft.graph.conflictBehavior':'fail'})).id }
        catch(e){ if(e.status!==409) throw e; ids[key]=(await api(`/me/drive/root:/${encodeURIComponent(ROOT)}/${name}`)).id }
      }
      let priv=(await all('keys')).find(x=>x.name==='privatekey');
      if(!priv){
        const pair=await crypto.subtle.generateKey(RSA,true,['encrypt','decrypt']);
        await put('keys','privatekey',await crypto.subtle.exportKey('jwk',pair.privateKey),true);
        await put('control','publickey',await crypto.subtle.exportKey('jwk',pair.publicKey));
      }
      const link=async (id,type)=>(await api(item(id)+'/createLink','POST',{type,scope:'organization'})).link.webUrl;
      ids.dataLink=await link(ids.dataId,'edit'); ids.controlLink=await link(ids.controlId,'view'); ids.decisionsLink=await link(ids.decisionsId,'view');
      const users=people(((await all('control')).find(x=>x.name==='settings')||{}).data);
      const roles=new Map(users.filter(x=>x.role==='admin'||x.role==='entry').map(x=>[x.email,x.role]));
      OWNERS.forEach(e=>roles.set(e,'owner')); roles.delete(me.email);
      const staff=[], failed=[];
      for(const [email,role] of roles){
        const rights=[[ids.dataId,'write'],[ids.decisionsId,'write'],[ids.keysId,'read'],[ids.controlId,role==='entry'?'read':'write']];
        try{ for(const [id,r] of rights) await api(item(id)+'/invite','POST',{recipients:[{email}],roles:[r],requireSignIn:true,sendInvitation:false}); staff.push(email) }
        catch(e){ console.warn('invite',email,e); failed.push(email) }
      }
      lastJson=''; await refresh();
      return {staff,failed};
    },
    async setup(){ // storage owner, once: create the folders in their own OneDrive
      const drive=(await api('/me/drive')).id;
      const make=async (parent,name,path)=>{
        try{ return await api(`/drives/${drive}/items/${parent}/children`,'POST',{name,folder:{},'@microsoft.graph.conflictBehavior':'fail'}) }
        catch(e){ if(e.status!==409) throw e; return api(`/me/drive/root:/${path}`) }
      };
      const root=await make('root',ROOT,encodeURIComponent(ROOT));
      const d=await make(root.id,'Bookings',encodeURIComponent(ROOT)+'/Bookings');
      const c=await make(root.id,'Control',encodeURIComponent(ROOT)+'/Control');
      ids={...ids,driveId:drive,dataId:d.id,controlId:c.id};
      lastJson=''; await refresh();
    }
  };
}
const store = DEMO ? DemoStore() : OneDriveStore();
let unwatch;

/* ---------- install as an app ---------- */
let installEvent = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const isPhone = () => isIOS || /android/i.test(navigator.userAgent);
const installBtn = cls => !standalone() && (installEvent || isPhone()) ? `<button type="button" class="install ${cls||''}" data-a="install">📲 ${lang==='ms'?'Pasang app':'Install app'}</button>` : '';
function installHelp(){
  const ms=lang==='ms';
  const steps = isIOS
    ? (ms?['Buka laman ini dalam <b>Safari</b>.','Tekan butang <b>Share</b> (kotak dengan anak panah ke atas).','Pilih <b>Add to Home Screen</b>, kemudian <b>Add</b>.']
         :['Open this page in <b>Safari</b>.','Tap the <b>Share</b> button (box with an up arrow).','Choose <b>Add to Home Screen</b>, then <b>Add</b>.'])
    : (ms?['Buka laman ini dalam <b>Chrome</b>.','Tekan menu <b>⋮</b>.','Pilih <b>Install app</b> atau <b>Add to Home screen</b>.']
         :['Open this page in <b>Chrome</b>.','Tap the <b>⋮</b> menu.','Choose <b>Install app</b> or <b>Add to Home screen</b>.']);
  $('#modal').innerHTML=`<div class="bg"><div class="box"><h3 style="margin-top:0">${ms?'Pasang iPad SYSHHB':'Install iPad SYSHHB'}</h3><ol class="steps">${steps.map(x=>`<li>${x}</li>`).join('')}</ol><div class="row" style="justify-content:flex-end"><button data-a="closem">${t('close')}</button></div></div></div>`;
}
const refreshInstall = () => { if(!$('#bf') && !$('#sf')) render() };   // never wipe a half-filled form
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); installEvent=e; refreshInstall() });
window.addEventListener('appinstalled',()=>{ installEvent=null; refreshInstall() });
if('serviceWorker' in navigator && location.protocol!=='file:' && window.parent===window) navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- screens ---------- */
function profileScreen(app){
  const p=S.profile||{}, ms=lang==='ms', editing=!!S.profile;
  app.innerHTML=`<div class="login card profile"><div class="lhead"><img src="${CREST}" alt=""></div>
   <h2>${ms?'Lengkapkan maklumat anda':'Complete your details'}</h2>
   <p class="mut">${ms?'Isi dan sahkan sebelum meneruskan. Maklumat ini digunakan untuk tempahan iPad anda.':'Fill in and confirm before you continue. These details are used for your iPad bookings.'}</p>
   <form id="pf" novalidate style="text-align:left">
    <label>${ms?'Nama penuh':'Full name'}</label><input name="name" maxlength="80" autocomplete="name" value="${esc(p.name||S.user.name)}">
    <label style="margin-top:10px">${ms?'No. telefon':'Phone number'}</label><input name="phone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" placeholder="+673 xxx xxxx" value="${esc(p.phone||'')}">
    <label style="margin-top:10px">${ms?'Jabatan':'Department'}</label><select name="dept"><option value="">-- ${ms?'Pilih':'Choose'} --</option>${DEPTS.map(d=>`<option value="${d[0]}" ${p.dept===d[0]?'selected':''}>${ms?d[1]:d[2]}</option>`).join('')}</select>
    <p class="mut" style="margin:10px 0 0">Email: <b>${esc(S.user.email)}</b></p>
    <label class="okrow" id="okrow"><input type="checkbox" name="ok"> <span>${ms?'Saya mengesahkan maklumat di atas adalah betul.':'I confirm that the details above are correct.'}</span></label>
    <button class="pri" type="submit" style="width:100%;margin-top:12px">${ms?'Sahkan dan teruskan':'Confirm and continue'}</button>
    ${editing?`<button type="button" data-a="cancelprofile" style="width:100%;margin-top:8px">${t('close')}</button>`:`<button type="button" data-a="logout" style="width:100%;margin-top:8px">↩ ${t('out')}</button>`}
   </form><p><button type="button" data-a="lang">${ms?'English':'Bahasa Melayu'}</button></p></div>`;
  const f=$('#pf'), paint=()=>{ // yellow = still to fill in
    const v=n=>f.elements[n].value.trim();
    f.elements.name.classList.toggle('need',v('name').length<3);
    f.elements.phone.classList.toggle('need',!phoneOk(v('phone')));
    f.elements.dept.classList.toggle('need',!v('dept'));
    $('#okrow').classList.toggle('need',!f.elements.ok.checked) };
  f.addEventListener('input',paint); f.addEventListener('change',paint); paint();
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const v=n=>f.elements[n].value.trim(), bad=[];
    if(v('name').length<3) bad.push(ms?'Nama penuh':'Full name');
    if(!phoneOk(v('phone'))) bad.push(ms?'No. telefon (7 hingga 15 nombor)':'Phone number (7 to 15 digits)');
    if(!v('dept')) bad.push(ms?'Jabatan':'Department');
    if(!f.elements.ok.checked) bad.push(ms?'Tanda pengesahan':'Confirmation tick');
    if(bad.length) return toast((ms?'Sila isi: ':'Please complete: ')+bad.join(', '));
    const btn=f.querySelector('.pri'); btn.disabled=true;
    try{ const q={name:v('name'),phone:v('phone'),dept:v('dept'),confirmed:true,on:today()};
      await store.saveProfile(q); S.profile=q; S.editProfile=false; S.view='cal'; render(); scrollTo(0,0) }
    catch(err){ toast(err.message); btn.disabled=false }
  });
}
function render(){
  const app=$('#app');
  if(!S.user) return loginScreen(app);
  applyRole();
  if(!S.loading&&!S.failed&&!S.missing&&(!S.profile||S.editProfile)) return profileScreen(app); // confirm your details first
  if((S.view==='set'&&!S.user.admin)||(S.view==='admin'&&!S.user.staff)) S.view='cal';
  const waiting=S.user.staff?S.bookings.filter(b=>b.status==='pending'&&!b.deleted).length:0;
  const item=x=>`<button data-a="view" data-v="${x[0]}" class="${S.view===x[0]||(x[0]==='cal'&&S.view==='form')?'on':''}"><span>${x[1]}</span>${x[2]}${x[0]==='admin'&&waiting?`<em class="count">${waiting}</em>`:''}</button>`;
  const main=[['cal','📅',t('cal')],['mine','🧾',t('mine')],['rules','📋',t('rules')]], adm=S.user.staff?[['admin','🛠',t('admin')+(overdue().length?' ⏰'+overdue().length:'')],...(S.user.admin?[['set','⚙️',t('set')]]:[])]:[];
  const here=[...main,...adm].find(x=>x[0]===S.view);
  const links=(CFG.links||[]).filter(l=>/^https:\/\//.test(l[1])).map(l=>`<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])} <span>↗</span></a>`).join('');
  app.innerHTML=`<header><button class="burger" data-a="menu" aria-label="Menu">☰</button><img src="${CREST}" alt="">
   <b>${t('title')}<small>Sekolah Yayasan Sultan Haji Hassanal Bolkiah</small></b>
   <span class="who" data-a="profile" title="${lang==='ms'?'Ubah maklumat saya':'Edit my details'}" style="cursor:pointer">${esc(S.user.name)}${S.user.staff?` <em>${ROLE[S.user.role]}</em>`:''}</span>
   ${installBtn('desk')}<button class="desk" data-a="lang">${lang==='ms'?'EN':'BM'}</button><button class="desk" data-a="logout">${t('out')}</button></header>
  ${DEMO?'<div class="demo"><b>DEMO</b>: data disimpan dalam pelayar ini sahaja. Isi config.js untuk guna sebenar.</div>':''}
  <div class="wrap" id="wrap"><div class="shade" data-a="menu"></div>
   <nav><div class="me"><b>${esc(S.user.name)}</b><span>${esc(S.user.email)}</span><button data-a="profile" style="margin-top:8px">✏️ ${lang==='ms'?'Ubah maklumat saya':'Edit my details'}</button></div><h6>${t('title')}</h6>${main.map(item).join('')}${adm.length?`<h6>${lang==='ms'?'Pentadbiran':'Administration'}</h6>${adm.map(item).join('')}`:''}
    ${links?`<h6>${lang==='ms'?'Sistem SYSHHB':'SYSHHB Systems'}</h6>${links}`:''}<div class="mob">${installBtn()}<button data-a="lang">🌐 ${lang==='ms'?'English':'Bahasa Melayu'}</button><button data-a="logout">↩ ${t('out')}</button></div><p>${t('dept')}</p></nav>
   <div class="page"><div class="crumb">${t('title')} <span>/</span> ${here?here[2]:t('book')}</div><main id="main"></main></div></div>
  <div class="tabs">${[...main,...adm].map(x=>item([x[0],x[1],x[0]==='mine'?(lang==='ms'?'Tempahan':'Bookings'):x[2]])).join('')}</div>`;
  (S.loading?loadingView:S.failed?failView:S.missing?setupView:{cal:calView,mine:mineView,rules:rulesView,admin:adminView,set:setView,form:formView}[S.view])($('#main'));
}
/* ---------- loading meter ---------- */
// real stages set the goal; the needle glides there and creeps a little while it waits
const meter={shown:0,goal:12,timer:null};
function meterTo(v){ meter.goal=Math.max(meter.goal,v) }
function meterReset(){ meter.shown=0; meter.goal=12 }
function meterHtml(){
  const ms=lang==='ms';
  return `<div class="meter" id="meter" role="progressbar" aria-label="${ms?'Memuatkan':'Loading'}" aria-valuemin="0" aria-valuemax="100">
    <div class="dial" id="mdial"><div class="face"><img src="${CREST}" alt=""><b id="mpct">0%</b></div></div></div>`;
}
function meterPaint(){
  if(!$('#meter')){ clearInterval(meter.timer); meter.timer=null; return }
  const cap=meter.goal>=100?100:Math.min(96,meter.goal+18);
  meter.shown=Math.min(cap, meter.shown + (meter.shown<meter.goal ? Math.max(1,(meter.goal-meter.shown)/6) : 0.15));
  const n=Math.floor(meter.shown);
  $('#meter').setAttribute('aria-valuenow',n); $('#mpct').textContent=n+'%';
  $('#mdial').style.setProperty('--p',n);
}
function meterRun(){ meterPaint(); if(!meter.timer && $('#meter')) meter.timer=setInterval(meterPaint,60) }
function loadingView(m){ m.innerHTML=meterHtml(); meterRun() }
function failView(m){
  m.innerHTML=`<div class="card"><p>${lang==='ms'?'Data tidak dapat dimuatkan.':'The data could not be loaded.'}<br><span class="mut">${esc(S.failed)}</span></p><button class="pri" data-a="reload">🔄 ${lang==='ms'?'Cuba semula':'Try again'}</button></div>`;
}
function setupView(m){
  m.innerHTML=!DEMO&&store.canSetup()
    ? `<h2>Persediaan OneDrive</h2><div class="card"><p>Folder data belum dibuat. Klik sekali untuk membuatnya dalam OneDrive akaun ini.</p><button class="pri" data-a="setup">Buat folder OneDrive</button></div>`
    : `<div class="card">Sistem belum sedia. Sila hubungi Bahagian Teknologi Maklumat.${S.user.admin?` <span class="mut">(Log masuk sebagai ${esc((CFG.store||{}).owner)} untuk persediaan.)</span>`:''}</div>`;
}
function loginScreen(app){
  app.innerHTML=`<div class="login card"><div class="lhead"><img src="${CREST}" alt=""></div><h2>${t('title')}</h2><p class="mut">Sekolah Yayasan Sultan Haji Hassanal Bolkiah<br>${t('dept')}</p>
  ${DEMO?`<div style="text-align:left"><label>Nama</label><input id="dn" placeholder="Nama penuh"><label style="margin-top:8px">Email</label><input id="de" placeholder="nama@${CFG.emailDomain}">
     <p><label><input type="checkbox" id="da"> Log masuk sebagai Admin (demo)</label></p></div><button class="pri" data-a="demologin" style="width:100%">Log masuk (DEMO)</button>`
   :`<button class="pri" data-a="login" style="width:100%">${t('signin')}</button>${(()=>{ let w=''; try{ w=localStorage.getItem('ipad-why')||'' }catch(_){} return w?`<p class="mut" style="font-size:11px;word-break:break-all;margin:8px 0 0">Sebab log masuk semula: ${esc(w)}</p>`:'' })()}`}
  <p class="mut">${lang==='ms'?'Log masuk menggunakan email sekolah':'Sign in using your school email'} <b>(@${esc(CFG.emailDomain)})</b></p>
  <p><button data-a="lang">${lang==='ms'?'English':'Bahasa Melayu'}</button></p>${installBtn()}</div>`;
}
function calView(m){
  const [y,mo]=S.month.split('-').map(Number), first=new Date(y,mo-1,1), n=new Date(y,mo,0).getDate();
  const min=earliest();
  const loc=lang==='ms'?'ms-MY':'en-GB';
  let cells=''; for(let i=0;i<7;i++) cells+=`<div class="h">${new Date(2023,0,1+i).toLocaleDateString(loc,{weekday:'short'})}</div>`;
  cells+='<div></div>'.repeat(first.getDay());
  for(let i=1;i<=n;i++){
    const d=`${S.month}-${pad(i)}`, am=sFree(d,'am'), pm=sFree(d,'pm');
    let cls,txt,dis=false;
    if(S.edit){ const shut=isClosed(d); dis=d<today()||noWork(d); cls=dis?'off':shut?'full':'ok'; txt=noWork(d)?t('nowork'):dis?t('soon'):shut?t('closed'):(lang==='ms'?'Buka':'Open') }
    else if(isClosed(d)){cls='off';txt=noWork(d)?t('nowork'):t('closed');dis=true}
    else if(d<today()){cls='off';txt=t('soon');dis=true}
    else if(d<min){cls='off';txt=t('soon')}
    else {cls=am+pm===0?'full':level(Math.min(am,pm)); txt=chip('am',am)+chip('pm',pm)}
    cells+=`<button class="day ${cls} ${S.sel===d?'sel':''}" data-a="day" data-d="${d}" ${dis?'disabled':''}><b>${i}</b><span>${txt}</span></button>`;
  }
  m.innerHTML=`<h2 style="margin-bottom:4px">${lang==='ms'?'Pilih tarikh':'Pick a date'}</h2>
${(()=>{const ms=lang==='ms'; const st=ms?[['Pilih tarikh','Tekan tarikh pada kalendar di bawah.'],['Pilih sesi','Pagi, Petang atau Sepanjang Hari.'],['Baca tatacara','Baca sehingga habis, kemudian tekan OK.'],['Isi dan hantar borang','Isi maklumat, tandatangan, kemudian hantar.']]:[['Pick a date','Tap a date on the calendar below.'],['Choose a session','Morning, Afternoon or Full Day.'],['Read the rules','Read to the end, then tap OK.'],['Fill in and submit','Fill in the details, sign, then submit.']];
  return `<div class="howto">${st.map((x,i)=>`<div><b>${i+1}</b><span><strong>${x[0]}</strong><br>${x[1]}</span></div>`).join('')}</div><p class="mut howtip">ℹ️ ${ms?`Tempah sekurang-kurangnya ${leadDays()} hari bekerja lebih awal. Hari Jumaat dan Ahad tidak boleh ditempah. Jumlah iPad: <b>${S.settings.total}</b>.`:`Book at least ${leadDays()} working days ahead. Fridays and Sundays cannot be booked. Total iPads: <b>${S.settings.total}</b>.`}</p>`})()}
  ${S.user.admin?editBar():''}<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:10px"><button data-a="month" data-n="-1">‹</button>
   <b>${first.toLocaleDateString(loc,{month:'long',year:'numeric'})}</b><button data-a="month" data-n="1">›</button></div><div class="cal">${cells}</div>
   <p class="mut">🟩 ${lang==='ms'?'Banyak':'Plenty'} &nbsp; 🟨 ${lang==='ms'?'Hampir habis':'Few left'} &nbsp; 🟥 ${t('full')} &nbsp; ⬜ ${lang==='ms'?'Tidak dibuka':'Not open'}<br>${lang==='ms'?'Tempahan paling awal':'Earliest booking'}: <b>${dmy(min)}</b></p></div>`;
}
function editBar(){
  if(!S.edit) return `<p style="margin-top:0"><button data-a="edit">✏️ Edit tarikh boleh tempah</button></p>`;
  return `<div class="card"><b>Mod edit:</b> klik tarikh untuk BUKA atau TUTUP. Disimpan terus. Jumaat dan Ahad tidak boleh ditempah.
    <div class="row" style="margin-top:10px;align-items:flex-end"><div><label>Dari</label><input type="date" id="r1" min="${today()}"></div><div><label>Hingga</label><input type="date" id="r2" min="${today()}"></div>
    <button data-a="range" data-v="open">Buka julat</button><button data-a="range" data-v="shut" class="red">Tutup julat</button><button data-a="edit" class="pri">Selesai</button></div></div>`;
}
async function setDates(list,open){
  const closed=new Set(S.settings.closed), opened=new Set(S.settings.opened||[]);
  list.forEach(d=>{ closed.delete(d); opened.delete(d);
    if(!open) closed.add(d); else if(S.settings.offDays.includes(parse(d).getDay())) opened.add(d); });
  await store.saveSettings({...S.settings, closed:[...closed].sort(), opened:[...opened].sort()});
  render();
  const hit=open?0:S.bookings.filter(b=>!b.deleted&&['pending','approved'].includes(b.status)&&list.some(d=>d>=b.from&&d<=b.to)).length;
  toast(hit?`Ditutup. Perhatian: ${hit} tempahan sedia ada pada tarikh ini masih aktif, semak di Admin.`:'Disimpan');
}
function dayPanel(){
  return `<b>${dmy(S.sel)}</b><p class="mut">${lang==='ms'?'Pilih sesi untuk menempah.':'Choose a session to book.'}</p><div class="sess">${SESS.map(k=>{const f=sFree(S.sel,k);
    return `<button class="day ${level(f)}" data-a="start" data-s="${k}" ${f===0?'disabled':''}><b>${sName(k)}</b><span>${sTime(k).join('–')}</span><span>${f===0?t('full'):f+'/'+S.settings.total+' '+t('free')}</span></button>`}).join('')}</div>`;
}
function rulesView(m){ m.innerHTML=`<h2>TATACARA PENGGUNAAN DAN PEMINJAMAN iPAD</h2><div class="card" style="line-height:1.5">${rulesHtml()}</div>` }

/* TATACARA gate: OK only unlocks after reading to the end */
function gate(){
  $('#modal').innerHTML=`<div class="bg"><div class="box"><h3 style="margin-top:0">TATACARA PENGGUNAAN DAN PEMINJAMAN iPAD</h3><div class="rules" id="rb">${rulesHtml()}</div>
  <p class="mut" id="hint">${t('read')}</p><div class="row" style="justify-content:flex-end"><button data-a="closem">${t('cancel')}</button><button class="pri" id="okb" data-a="agree" disabled>${t('ok')}</button></div></div></div>`;
  const b=$('#rb'), check=()=>{ if($('#okb') && b.scrollTop+b.clientHeight>=b.scrollHeight-8){$('#okb').disabled=false; $('#hint').textContent=''} };
  b.addEventListener('scroll',check); setTimeout(check,50);
}

/* ---------- booking form in Borang style ---------- */
const head = () => `<div class="bhead"><div style="font-size:17px;line-height:1.5">YAYASAN SULTAN<br>HAJI HASSANAL BOLKIAH</div><img class="crest" src="${CREST}" alt="">
  <div><span class="bcode">BTM-02 V.2</span><br><img class="jawi" src="${JAWI}" alt=""></div></div>
  <div class="bar" style="margin-top:12px">BAHAGIAN TEKNOLOGI MAKLUMAT</div><div class="bar grey">BORANG PENYERAHAN PERALATAN TEKNOLOGI MAKLUMAT</div>`;
const agreement = `<ol><li>Akan menjaga peralatan dengan baik dan mengunakan untuk tujuan pejabat sahaja.</li><li>Akan bertangungjawab diatas sebarang kerosakan dan kehilangan disebabkan kecuaian diri sendiri.</li><li>Akan menyerahkan semula peralatan tersebut pada tarikh yang telah dipersetujui atau dikehendaki berbuat demikian pada bila-bila masa.</li></ol>`;
let draft={}, signed=false, signed2=false, busy=false;
function formView(m){
  const d=draft;
  m.innerHTML=`<form id="bf" class="borang" novalidate>${head()}
   <p class="needbar" id="nb"></p>
   <div class="fl"><span>${t('name')} :</span><input name="name" required maxlength="80" value="${esc(d.name)}"></div>
   <div class="fl"><span>${t('job')} :</span><input name="jawatan" required maxlength="80" value="${esc(d.jawatan)}"></div>
   <div class="fl"><span>${t('div')} :</span><input name="bahagian" required maxlength="80" list="bl" value="${esc(d.bahagian)}"><datalist id="bl"><option>Sekolah Yayasan SHHB - Primary<option>Sekolah Yayasan SHHB - Secondary<option>Taska<option>Bahagian Teknologi Maklumat</datalist></div>
   <div class="bar grey" style="margin:14px 0 4px">MAKLUMAT PEMINJAMAN</div>
   <div class="grid2"><div><label>${t('from')}</label><input type="date" name="from" required value="${d.from}" min="${earliest()}"></div>
    <div><label>${lang==='ms'?'Sesi':'Session'}</label><select name="session" required><option value="">-- ${lang==='ms'?'Pilih sesi':'Choose session'} --</option>${SESS.map(k=>`<option value="${k}" ${d.session===k?'selected':''}>${sName(k)} (${sTime(k).join('–')})</option>`).join('')}</select></div></div>
   <div style="margin-top:12px"><label>${t('qty')}</label><input type="number" name="qty" min="1" required value="${d.qty}" style="max-width:120px"> <b id="av"></b></div>
   <div style="margin-top:12px"><label>${t('purpose')}</label><textarea name="purpose" rows="2" required maxlength="300">${esc(d.purpose)}</textarea></div>
   <p style="margin-bottom:4px">Dengan ini saya</p>
   <div id="ag"><label style="color:#000"><input type="radio" name="agree" value="yes" required> <b>Bersetuju dan berjanji bahawa</b></label>${agreement}
   <label style="color:#000"><input type="radio" name="agree" value="no"> <b>Tidak bersetuju</b> <span class="mut">(tempahan tidak boleh dihantar)</span></label></div>
   <div class="sigs"><div><p style="margin-bottom:4px">${lang==='ms'?'Tandatangan peminjam/penerima':'Borrower / receiver signature'}</p><canvas class="sig" id="sig" width="840" height="260"></canvas><button type="button" data-a="clearsig">${t('clear')}</button></div>
   <div><p style="margin-bottom:4px">${lang==='ms'?'Tandatangan Ketua Bahagian':'Head of Department signature'}</p><canvas class="sig" id="sig2" width="840" height="260"></canvas><button type="button" data-a="clearsig2">${t('clear')}</button></div></div>
   <div class="row" style="justify-content:flex-end;margin-top:14px"><button type="button" data-a="view" data-v="cal">${t('cancel')}</button><button class="pri" id="sb">${t('submit')}</button></div></form>`;
  const f=$('#bf');
  pen($('#sig'),0); pen($('#sig2'),1);
  const needed=()=>{ // yellow = still to be filled in
    const ms=lang==='ms', el=n=>f.elements[n];
    const list=[
      [el('name'),ms?'Nama':'Name',!el('name').value.trim()],
      [el('jawatan'),ms?'Jawatan':'Position',!el('jawatan').value.trim()],
      [el('bahagian'),ms?'Bahagian':'Department',!el('bahagian').value.trim()],
      [el('from'),t('from'),!el('from').value||el('from').value<earliest()],
      [el('session'),ms?'Sesi':'Session',!el('session').value],
      [el('qty'),t('qty'),!(+el('qty').value>=1)],
      [el('purpose'),ms?'Tujuan penggunaan':'Purpose',!el('purpose').value.trim()],
      [$('#ag'),ms?'Persetujuan':'Agreement',el('agree').value!=='yes'],
      [$('#sig'),ms?'Tandatangan peminjam':'Borrower signature',!signed],
      [$('#sig2'),ms?'Tandatangan Ketua Bahagian':'Head of Department signature',!signed2]];
    list.forEach(([e,,empty])=>e.classList.toggle('need',empty));
    const left=list.filter(x=>x[2]);
    $('#nb').textContent = left.length ? `✏️ ${ms?'Sila isi bahagian berwarna kuning':'Please fill in the yellow parts'} (${left.length}): ${left.map(x=>x[1]).join(', ')}` : `✅ ${ms?'Lengkap. Boleh hantar.':'Complete. Ready to submit.'}`;
    $('#nb').classList.toggle('done',!left.length);
    return left;
  };
  const sync=()=>{
    const v=Object.fromEntries(new FormData(f)); Object.assign(draft,v);
    const soon = !!draft.from && draft.from<earliest();
    draft.to=draft.from; [draft.start,draft.end]=draft.session?sTime(draft.session):['',''];
    const problem = soon ? soonText() : draft.from&&isClosed(draft.from) ? t('closed') : '';
    const chosen = !!(draft.from&&draft.session);
    const free = chosen&&!problem ? freeRange(S.days,draft.from,draft.to,draft.start,draft.end) : 0;
    f.qty.max=free||1;
    const over = chosen&&+draft.qty>free;
    $('#av').textContent = problem || (chosen?`${free} ${t('avail')}`:(lang==='ms'?'Pilih tarikh dan sesi dahulu':'Choose a date and session first'));
    $('#av').style.color = problem||over ? '#b42318' : chosen ? '#166534' : '#8a5a00';
    $('#sb').disabled = !!problem || over || draft.agree==='no' || busy;
    needed();
  };
  f.addEventListener('input',sync); f.addEventListener('change',sync); sync();
  f.elements.from.addEventListener('change',e=>{ if(e.target.value>=today()&&e.target.value<earliest()) warnSoon(e.target.value) });
  f.addEventListener('submit',async e=>{
    e.preventDefault(); sync(); if(busy||$('#sb').disabled||$('#modal').innerHTML) return;
    if(coolLeft()>0) return dialog(lang==='ms'?'Sila tunggu':'Please wait',`<p style="border:2px solid #b42318;background:#fef3f2;color:#b42318;border-radius:8px;padding:10px"><b>${coolMsg()}</b></p>`,()=>true);
    const left=needed();
    if(left.length){ f.classList.add('tried'); left[0][0].scrollIntoView({block:'center',behavior:'smooth'}); return toast((lang==='ms'?'Belum diisi: ':'Still empty: ')+left.map(x=>x[1]).join(', ')) }
    const b={id:newId(),uid:S.user.uid,email:S.user.email,name:draft.name.trim(),phone:S.profile.phone,dept:S.profile.dept,jawatan:draft.jawatan.trim(),bahagian:draft.bahagian.trim(),
      qty:parseInt(draft.qty,10),purpose:draft.purpose.trim(),from:draft.from,to:draft.to,session:draft.session,start:draft.start,end:draft.end,status:'pending',signature:$('#sig').toDataURL('image/png'),signature2:$('#sig2').toDataURL('image/png'),created:today()};
    const ms=lang==='ms';
    dialog(ms?'Sahkan tempahan':'Confirm booking',`<p>${ms?'Sila semak maklumat sebelum menghantar:':'Please check the details before you submit:'}</p>
      <div style="border:2px solid #b42318;background:#fef3f2;color:#b42318;border-radius:8px;padding:8px 10px;margin-bottom:8px">⚠️ <b>${ms?'Semak semua maklumat dengan teliti. Selepas dihantar, tempahan tidak boleh diubah.':'Check all details carefully. Once submitted, the booking cannot be edited.'}</b></div>
      <table class="mini"><tr><td>${ms?'Tarikh':'Date'}</td><td><b>${esc(dmy(b.from))}</b></td></tr><tr><td>${ms?'Sesi':'Session'}</td><td><b>${esc(sName(b.session))}</b> (${esc(b.start)}–${esc(b.end)})</td></tr><tr><td>iPad</td><td><b>${+b.qty}</b></td></tr><tr><td>${ms?'Nama':'Name'}</td><td>${esc(b.name)}</td></tr><tr><td>${ms?'Jawatan':'Position'}</td><td>${esc(b.jawatan)}</td></tr><tr><td>${ms?'Bahagian':'Department'}</td><td>${esc(b.bahagian)}</td></tr><tr><td>${ms?'Tujuan':'Purpose'}</td><td>${esc(b.purpose)}</td></tr></table>
      <div class="row" style="gap:8px;margin:8px 0"><div style="flex:1"><div class="mut" style="font-size:12px">${ms?'Tandatangan peminjam':'Borrower signature'}</div><img src="${b.signature}" alt="" style="width:100%;border:1px solid #d0d5dd;border-radius:8px;background:#fff"></div><div style="flex:1"><div class="mut" style="font-size:12px">${ms?'Tandatangan Ketua Bahagian':'Head of Department signature'}</div><img src="${b.signature2}" alt="" style="width:100%;border:1px solid #d0d5dd;border-radius:8px;background:#fff"></div></div>
      <label style="color:#000"><input type="checkbox" required> ${ms?'Saya telah menyemak semua maklumat di atas dan ia betul.':'I have checked all the details above and they are correct.'}</label>
      <label style="color:#000"><input type="checkbox" required> ${ms?'<b>Ketua Bahagian sendiri</b> yang menandatangani di ruang Tandatangan Ketua Bahagian (bukan peminjam).':'The <b>Head of Department personally</b> signed the Head of Department box (not the borrower).'}</label>`,
      async()=>{
        $('#sb').disabled=busy=true;
        try{ if(coolLeft()>0) throw new Error(coolMsg()); await store.create(b); try{ localStorage.setItem(lastKey(),String(Date.now())) }catch(e){} S.view='mine'; render(); toast(t('sent'));
          sendMail(recipients(S.settings),'Tempahan iPad baharu: '+b.id,b).then(ok=>{ if(!ok) toast(lang==='ms'?'Tempahan disimpan, tetapi email kepada IT tidak dapat dihantar.':'Booking saved, but the email to IT could not be sent.') }) }
        catch(err){ toast(err.message==='FULL'?(lang==='ms'?'Maaf, unit tidak mencukupi. Pilih masa lain.':'Sorry, not enough units. Pick another time.'):err.message); if($('#bf')) sync() }
        finally{ busy=false; if($('#bf')) sync() }
      });
  });
}
function pen(c,w){
  const x=c.getContext('2d'); let down=false; if(w) signed2=false; else signed=false; x.lineWidth=3; x.lineCap='round'; x.strokeStyle='#1a3fb8'; // blue pen
  const pos=e=>{const r=c.getBoundingClientRect(); return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.onpointerdown=e=>{down=true; c.setPointerCapture(e.pointerId); x.beginPath(); x.moveTo(...pos(e))};
  c.onpointermove=e=>{if(down){x.lineTo(...pos(e)); x.stroke(); if(w) signed2=true; else signed=true}};
  c.onpointerup=c.onpointercancel=()=>{down=false; c.dispatchEvent(new Event('input',{bubbles:true}))};
}

/* ---------- lists ---------- */
const isLate = b => b.status==='collected' && `${b.to} ${b.end}` < `${today()} ${hm(new Date().getHours()*60+new Date().getMinutes())}`;
const badge = b => `<span class="badge s-${isLate(b)?'late':b.status}">${t(isLate(b)?'late':b.status)}</span>`;
// the borrower may print only after IT has approved and said which iPads
const canPrint = b => ['approved','collected'].includes(b.status) && !!(b.serials&&b.serials.length);
function waitText(b){
  const ms=lang==='ms';
  const msg = b.status==='pending' ? (ms?'Menunggu kelulusan IT.':'Waiting for IT approval.')
    : b.status==='approved' && !canPrint(b) ? (ms?'Diluluskan. Menunggu IT menetapkan iPad.':'Approved. Waiting for IT to assign your iPad.') : '';
  return msg ? `<br><span class="note">⏳ ${msg}</span>` : '';
}
function cardOf(b,admin){
  const btn=(a,l,c='')=>`<button class="${c}" data-a="${a}" data-id="${esc(b.id)}">${l}</button>`;
  let actions=admin&&['approved','collected'].includes(b.status)?btn('print',t('print')):(admin?'':(canPrint(b)&&b.status!=='returned'?btn('print',lang==='ms'?'🖨 Cetak borang':'🖨 Print form'):''));
  if(admin&&b.status==='returned')
    actions+=(b.form?btn('viewform','📄 Lihat borang'):'')+btn('upform',b.form?'📎 Ganti borang':'📎 Muat naik borang',b.form?'':'pri');
  if(admin){
    if(b.status==='pending') actions+=btn('approve','✔ Luluskan','pri')+btn('reject','✖ Tolak','red');
    if(b.status==='approved') actions+=(b.from===today()?btn('collect','📤 Serah iPad','pri'):`<button disabled title="Hanya pada ${dmy(b.from)}" style="opacity:.5">📤 Serah iPad</button><span class="mut" style="flex-basis:100%">🔒 Serah iPad hanya pada ${dmy(b.from)}</span>`)+(b.serials&&b.serials.length?btn('wa','💬 WhatsApp'):'')+btn('assign',b.serials&&b.serials.length?'📱 Tukar iPad':'📱 Pilih iPad')+btn('reject','Batal','red');
    if(b.status==='collected') actions+=btn('return','📥 Terima pulangan','pri')+(b.serials&&b.serials.length?btn('wa','💬 WhatsApp'):'');
    actions+=btn('note','📝 Nota');
    if(b.status!=='collected' && S.user.admin) actions+=btn('del','🗑 Padam','red');
    if(b.deleted) actions=btn('restore','↩ Pulihkan','pri')+btn('purge','Padam kekal','red');
  } else if(['pending','approved'].includes(b.status)) actions+=btn('cancel',t('cancelB'),'red');
  return `<div class="card"><div class="row" style="justify-content:space-between"><b>${esc(shown(b.id))} · ${+b.qty} × iPad</b>${badge(b)}</div>${admin&&b.status==='pending'&&b.at&&waitedH(b)>=remindHours()?`<div style="color:#b45309;font-weight:700;margin-top:4px">⏰ ${lang==='ms'?'Menunggu keputusan':'Waiting'} ${esc(waitedText(b))}</div>`:''}
   <p>${esc(when(b))}${b.at?`<br><span class="mut">🕒 ${lang==='ms'?'Ditempah':'Booked'}: ${esc(stamp(b.at))}</span>`:''}${b.ret&&b.ret.date?`<br><span class="mut">📥 ${lang==='ms'?'Dipulangkan':'Returned'}: ${esc(dmy(b.ret.date))}${b.ret.time?' '+esc(b.ret.time):''}${admin&&b.ret.it?`<br>👤 ${lang==='ms'?'Diterima oleh (IT)':'Received by (IT)'}: ${esc(b.ret.it)} · ${lang==='ms'?'Dipulangkan oleh':'Returned by'}: ${esc(b.ret.by||'')}`:''}${admin&&b.ret.nota?`<br>📝 ${esc(b.ret.nota)}`:''}</span>`:''}<br>${admin?`<b>${esc(b.name)}</b> · ${esc(b.jawatan)} · ${esc(b.bahagian)}${b.phone||b.dept?`<br>${b.dept?esc(deptName(b.dept)):''}${b.phone?` · 📞 <a href="tel:${esc(b.phone.replace(/[^\d+]/g,''))}">${esc(b.phone)}</a>`:''}`:''}<br>`:''}<span class="mut">${esc(b.purpose)}</span>
   ${b.serials&&b.serials.length?ipadTable(b.serials):''}${b.reason?`<br><span class="mut">Sebab: ${esc(b.reason)}</span>`:''}${b.warn&&b.warn.length?`<br><b style="color:#b42318">⚠️ ${b.warn.map(esc).join(' · ')}</b>`:''}${b.note?`<br><span class="note">📝 Nota IT: ${esc(b.note)}</span>`:''}${b.form&&!b.deleted?`<br><span class="mut">✅ ${lang==='ms'?'Borang bertandatangan telah dimuat naik':'Signed form uploaded'} ${dmy(b.form.on)}</span>`:''}${!admin?waitText(b):''}${!admin&&canPrint(b)&&b.status==='approved'?`<br><span class="note">📌 ${lang==='ms'?'Diluluskan. Sila ambil iPad pada '+dmy(b.from)+' dan bawa borang yang telah dicetak.':'Approved. Please collect your iPad on '+dmy(b.from)+' and bring the printed form.'}</span>`:''}${b.deleted?`<br><span class="mut">Dipadam ${dmy(b.deleted.on)} oleh ${esc(b.deleted.by)}</span>`:''}</p><div class="row">${actions}</div></div>`;
}
// each iPad with its number, lowest first
const ipadRows = sns => sns.map(sn=>[devices().findIndex(d=>d.sn===sn)+1||'-', sn]).sort((a,b)=>(+a[0]||999)-(+b[0]||999));
function ipadTable(sns){
  const cell='border:1px solid #d5e5d9;padding:5px 10px';
  return `<table style="border-collapse:collapse;width:100%;max-width:360px;margin:8px 0;color:#1d2433">
    <tr style="background:#ecf8ee"><th style="${cell};width:34%">iPad No.</th><th style="${cell};text-align:left">${lang==='ms'?'No. siri':'Serial no.'}</th></tr>
    ${ipadRows(sns).map(([no,sn])=>`<tr><td style="${cell};text-align:center;font-weight:bold">${no}</td><td style="${cell};font-family:monospace;font-size:15px">${esc(sn)}</td></tr>`).join('')}</table>`;
}
const sorted = l => [...l].sort((a,b)=>(b.from+b.start).localeCompare(a.from+a.start));
function mineView(m){
  const l=sorted(S.bookings.filter(b=>b.uid===S.user.uid&&!b.deleted));
  m.innerHTML=`<h2>${t('mine')}</h2>${l.map(b=>cardOf(b,false)).join('')||`<div class="card mut">${t('none')}</div>`}`;
}
/* ---------- reports and statistics ---------- */
const MONTHS=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
function reportData(){
  const by=S.rby||'from', ok=b=>!b.deleted&&!['rejected','cancelled'].includes(b.status);
  const dateOf=b=>by==='from'?b.from:b.created;
  const all=S.bookings.filter(b=>!b.deleted&&/^\d{4}-\d{2}-\d{2}$/.test(dateOf(b)||''));
  const years=[...new Set(all.map(b=>dateOf(b).slice(0,4)).concat(today().slice(0,4)))].sort().reverse();
  const y=S.ry&&years.includes(S.ry)?S.ry:years[0], mo=S.rm||'all';
  const inYear=all.filter(b=>dateOf(b).startsWith(y)), scope=mo==='all'?inYear:inYear.filter(b=>dateOf(b).slice(5,7)===mo);
  return {by,ok,dateOf,years,y,mo,all,inYear,scope};
}
function reportHtml(){
  const R=reportData(), {ok,dateOf,y,mo}=R, ms=lang==='ms';
  const cnt=l=>({n:l.length,q:l.reduce((a,b)=>a+(+b.qty||0),0)});
  const valid=R.scope.filter(ok), tot=cnt(valid);
  const st=k=>R.scope.filter(b=>b.status===k).length;
  const bar=(v,max)=>`<div style="background:#e5efe6;border-radius:6px;height:10px;min-width:80px"><div style="background:#3f8a47;height:10px;border-radius:6px;width:${max?Math.round(100*v/max):0}%"></div></div>`;
  const tbl=(head,rows)=>`<div class="tbl"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.join('')||`<tr><td colspan="${head.length}" class="mut">${t('none')}</td></tr>`}</table></div>`;
  const monthRows=(()=>{ const per=MONTHS.map((_,i)=>cnt(R.inYear.filter(b=>ok(b)&&dateOf(b).slice(5,7)===String(i+1).padStart(2,'0')))); const mx=Math.max(1,...per.map(x=>x.n));
    return per.map((c,i)=>`<tr><td>${MONTHS[i]}</td><td style="text-align:center"><b>${c.n}</b></td><td style="text-align:center">${c.q}</td><td>${bar(c.n,mx)}</td></tr>`) })();
  const dayRows=(()=>{ if(mo==='all') return null; const m=new Map(); valid.forEach(b=>{ const k=dateOf(b); (m.get(k)||m.set(k,[]).get(k)).push(b) });
    const ks=[...m.keys()].sort(), mx=Math.max(1,...ks.map(k=>m.get(k).length));
    return ks.map(k=>{ const c=cnt(m.get(k)); return `<tr><td>${dmy(k)}</td><td style="text-align:center"><b>${c.n}</b></td><td style="text-align:center">${c.q}</td><td>${bar(c.n,mx)}</td></tr>` }) })();
  const people=new Map(); valid.forEach(b=>{ const k=b.email||b.name, o=people.get(k)||{name:b.name,email:b.email,dept:b.dept,n:0,q:0,last:''}; o.n++; o.q+=+b.qty||0; if(dateOf(b)>o.last) o.last=dateOf(b); people.set(k,o) });
  const plist=[...people.values()].sort((a,b)=>b.n-a.n||b.q-a.q||String(a.name).localeCompare(b.name)); const pmax=Math.max(1,...plist.map(x=>x.n));
  const depts=new Map(); valid.forEach(b=>{ const k=b.dept||'-', o=depts.get(k)||{n:0,q:0}; o.n++; o.q+=+b.qty||0; depts.set(k,o) });
  const sel=(name,opts,cur)=>`<select data-rpt="${name}">${opts.map(o=>`<option value="${o[0]}" ${String(o[0])===String(cur)?'selected':''}>${o[1]}</option>`).join('')}</select>`;
  return `<div class="card"><div class="row" style="margin-bottom:10px">
    <label>${ms?'Tahun':'Year'} ${sel('ry',R.years.map(v=>[v,v]),y)}</label>
    <label>${ms?'Bulan':'Month'} ${sel('rm',[['all',ms?'Semua bulan':'All months'],...MONTHS.map((n,i)=>[String(i+1).padStart(2,'0'),n])],mo)}</label>
    <label>${ms?'Kira ikut':'Count by'} ${sel('rby',[['from',ms?'Tarikh pinjam':'Borrow date'],['created',ms?'Tarikh tempah':'Booking date']],R.by)}</label>
    <button data-a="rptcsv">⬇ CSV</button></div>
   <div class="row" style="gap:10px;margin-bottom:6px">${[[ms?'Tempahan':'Bookings',tot.n],[ms?'Jumlah iPad':'iPads',tot.q],[ms?'Menunggu':'Pending',st('pending')],[ms?'Diluluskan':'Approved',st('approved')],[ms?'Sedang dipinjam':'On loan',st('collected')],[ms?'Dipulangkan':'Returned',st('returned')],[ms?'Ditolak/Dibatal':'Rejected/Cancelled',st('rejected')+st('cancelled')]].map(x=>`<div class="card" style="margin:0;padding:8px 12px;text-align:center;min-width:92px"><div style="font-size:22px;font-weight:700;color:#2e6b34">${x[1]}</div><div class="mut" style="font-size:12px">${x[0]}</div></div>`).join('')}</div>
   <p class="mut" style="margin:0">${ms?'Jumlah tempahan dan iPad tidak termasuk yang ditolak atau dibatalkan.':'Booking and iPad totals exclude rejected and cancelled bookings.'}</p></div>
   <div class="card"><b>${ms?'Ikut bulan':'By month'} · ${y}</b>${tbl([ms?'Bulan':'Month',ms?'Tempahan':'Bookings','iPad',''],monthRows)}</div>
   ${dayRows?`<div class="card"><b>${ms?'Ikut hari':'By day'} · ${MONTHS[+mo-1]} ${y}</b>${tbl([ms?'Tarikh':'Date',ms?'Tempahan':'Bookings','iPad',''],dayRows)}</div>`:`<p class="mut">${ms?'Pilih satu bulan untuk melihat laporan ikut hari.':'Pick a month to see the day-by-day report.'}</p>`}
   <div class="card"><b>${ms?'Ikut peminjam':'By borrower'} · ${mo==='all'?y:MONTHS[+mo-1]+' '+y}</b>${tbl([ms?'Nama':'Name',ms?'Jabatan':'Department',ms?'Tempahan':'Bookings','iPad',ms?'Terakhir':'Last',''],plist.map(x=>`<tr><td>${esc(x.name)}<br><span class="mut" style="font-size:12px">${esc(x.email||'')}</span></td><td>${esc(deptName(x.dept))}</td><td style="text-align:center"><b>${x.n}</b></td><td style="text-align:center">${x.q}</td><td>${dmy(x.last)}</td><td>${bar(x.n,pmax)}</td></tr>`))}</div>
   <div class="card"><b>${ms?'Ikut jabatan':'By department'}</b>${tbl([ms?'Jabatan':'Department',ms?'Tempahan':'Bookings','iPad'],[...depts.entries()].sort((a,b)=>b[1].n-a[1].n).map(([k,v])=>`<tr><td>${esc(k==='-'?(ms?'(tiada maklumat)':'(not recorded)'):deptName(k))}</td><td style="text-align:center"><b>${v.n}</b></td><td style="text-align:center">${v.q}</td></tr>`))}</div>`;
}
function reportCsv(){
  const R=reportData(), cell=v=>`"${String(v??'').replace(/"/g,'""')}"`;
  const l=R.scope.filter(R.ok).sort((a,b)=>R.dateOf(a).localeCompare(R.dateOf(b)));
  const h=['ID','Tarikh','Sesi','Nama','Email','Jabatan','Telefon','Bilangan iPad','Status','Ditempah pada'];
  const rows=l.map(b=>[shown(b.id),R.dateOf(b),b.session,b.name,b.email,deptName(b.dept),b.phone,b.qty,b.status,b.at?stamp(b.at):''].map(cell).join(','));
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['\ufeff'+[h.join(','),...rows].join('\r\n')],{type:'text/csv'})); a.download=`laporan-ipad-${R.y}${R.mo==='all'?'':'-'+R.mo}.csv`; a.click();
}
function adminView(m){
  if(!S.user.staff) return;
  if(!S.user.admin && ['deleted','users'].includes(S.filter)) S.filter='active';
  const F={active:['pending','approved','collected'],pending:['pending'],collected:['collected'],all:null}[S.filter];
  const bin=S.bookings.filter(b=>b.deleted);
  const l=sorted(S.filter==='deleted'?bin:S.bookings.filter(b=>!b.deleted&&(!F||F.includes(b.status))));
  m.innerHTML=`<h2>Admin</h2><div class="row" style="margin-bottom:12px">${[['active','Aktif'],['pending','Menunggu'],['collected','Dipinjam'],['all','Semua'],['report','📊 Laporan'],...(S.user.admin?[['deleted',`🗑 Dipadam (${bin.length})`],['users','👥 Pengguna']]:[])].map(x=>`<button data-a="filter" data-v="${x[0]}" class="${S.filter===x[0]?'pri':''}">${x[1]}</button>`).join('')}<button data-a="csv">⬇ CSV</button>${'Notification' in window&&Notification.permission==='default'?'<button data-a="askn">🔔 Hidupkan notifikasi</button>':''}</div>
   ${S.filter==='report'||S.filter==='users'||S.filter==='deleted'||!overdue().length?'':`<div class="card" style="border:2px solid #d97706;background:#fff7e6"><b>⏰ ${overdue().length} ${lang==='ms'?'tempahan menunggu keputusan lebih '+remindHours()+' jam':'bookings waiting more than '+remindHours()+' hours'}</b><br><span class="mut">${lang==='ms'?'Sila luluskan atau tolak. Peringatan juga dihantar melalui email kepada penerima.':'Please approve or reject. A reminder email is also sent to the recipients.'}</span></div>`}
   ${S.filter==='users'?usersHtml():S.filter==='report'?reportHtml():l.map(b=>cardOf(b,true)).join('')||`<div class="card mut">${t('none')}</div>`}`;
}
function setView(m){
  if(!S.user.admin) return;
  const s=S.settings, names=['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];
  m.innerHTML=`<h2>${t('set')}</h2><form id="sf" class="card"><div class="grid2">
   <div><label>Jumlah iPad</label><input type="number" name="total" min="0" required value="${+s.total}" ${devices().length?'readonly':''}></div>
   <div><label>Peringatan kepada IT jika belum dilulus/ditolak (jam)</label><input type="number" name="remindHours" min="1" max="168" required value="${+s.remindHours||24}"></div>
   <div><label>Hari bekerja minimum sebelum penggunaan</label><input type="number" name="leadDays" min="0" max="14" required value="${+s.leadDays}"></div>
   ${[['amStart','Sesi Pagi: mula'],['amEnd','Sesi Pagi: tamat'],['pmStart','Sesi Petang: mula'],['pmEnd','Sesi Petang: tamat']].map(x=>`<div><label>${x[1]}</label><input type="time" name="${x[0]}" required value="${esc(s[x[0]])}"></div>`).join('')}</div>
   <p><label>Hari tidak beroperasi</label>${names.map((n,i)=>`<span style="margin-right:12px"><input type="checkbox" name="off" value="${i}" ${NOWORK.includes(i)?'checked disabled':s.offDays.includes(i)?'checked':''}> ${n}</span>`).join('')}</p>
   <label>Senarai iPad</label>
   <div class="row" style="margin-bottom:8px"><label style="margin:0">Muat naik CSV <input type="file" id="csvf" accept=".csv,.txt" style="width:auto"></label><button type="button" data-a="template">⬇ Contoh CSV</button><b id="dc"></b></div>
   <div class="tbl" id="dt"></div>
   <details id="dd" style="margin:8px 0 14px"><summary>✏️ Tambah atau edit (boleh salin terus dari Excel)</summary>
   <p class="mut">Satu iPad setiap baris: <b>Nombor siri, Model, Nama</b></p>
   <textarea name="devices" rows="10" placeholder="DMPXX0001, iPad 10th Gen, IPAD-01&#10;DMPXX0002, iPad 10th Gen, IPAD-02">${esc(deviceText(devices()))}</textarea></details>
   <div><label>Tarikh cuti / ditutup (YYYY-MM-DD, satu setiap baris). Boleh juga klik terus di Kalendar.</label><textarea name="closed" rows="8">${esc(s.closed.join('\n'))}</textarea></div></div>
   <button class="pri">Simpan</button></form>${DEMO?'':`${store.canSetup()?`<div class="card"><b>Akses automatik</b><p class="mut">Klik sekali supaya semua akaun @${esc(CFG.emailDomain)} boleh masuk dan menempah, dan Admin / Data Entry boleh mengurus. Klik semula selepas menambah Admin atau Data Entry. Kemudian salin baris di bawah ke config.js.</p><button type="button" class="pri" data-a="share">🔗 Kongsi folder automatik</button></div>`:''}<div class="card mut">ID folder (salin ke config.js): <code style="word-break:break-all">${esc(store.folderLine())}</code></div>`}`;
  const f0=$('#sf'), count=()=>{ const r=parseDevices(f0.devices.value);
    f0.total.readOnly=r.list.length>0; if(r.list.length) f0.total.value=r.list.length;
    $('#dc').textContent = `${r.list.length} iPad`+(r.dup.length?` · nombor siri berulang: ${r.dup.join(', ')}`:''); $('#dc').style.color=r.dup.length?'#b42318':'#166534';
    $('#dt').innerHTML = r.list.length
      ? `<table><tr><th>Bil</th><th>Nombor siri</th><th>Model</th><th>Nama</th><th></th></tr>${r.list.map((d,i)=>`<tr><td>${i+1}</td><td>${esc(d.sn)}</td><td>${esc(d.model)}</td><td>${esc(d.name)}</td><td><button type="button" class="red" data-rm="${i}" aria-label="Buang ${esc(d.sn)}">✖</button></td></tr>`).join('')}</table>`
      : '<p class="mut">Belum ada iPad. Muat naik CSV atau tambah di bawah.</p>' };
  $('#dt').onclick=e=>{ const x=e.target.closest('[data-rm]'); if(!x) return;
    const l=parseDevices(f0.devices.value).list; l.splice(+x.dataset.rm,1); f0.devices.value=deviceText(l); count() };
  f0.devices.addEventListener('input',count); count();
  $('#csvf').onchange=async e=>{ const file=e.target.files[0]; if(!file) return;
    const txt=(await file.text()).replace(/^\uFEFF/,''); f0.devices.value=[f0.devices.value.trim(),txt.trim()].filter(Boolean).join('\n'); e.target.value=''; count() };
  f0.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(e.target), lines=k=>f.get(k).split('\n').map(x=>x.trim()).filter(Boolean);
    const n={...S.settings,total:+f.get('total'),leadDays:+f.get('leadDays'),remindHours:Math.min(168,Math.max(1,+f.get('remindHours')||24)),amStart:f.get('amStart'),amEnd:f.get('amEnd'),pmStart:f.get('pmStart'),pmEnd:f.get('pmEnd'),offDays:[...new Set([...NOWORK,...f.getAll('off').map(Number)])],devices:parseDevices(f.get('devices')).list,closed:lines('closed')};
    const dup=parseDevices(f.get('devices')).dup; if(dup.length) return toast('Nombor siri berulang: '+dup.join(', '));
    if(n.devices.length) n.total=n.devices.length;
    if(n.amEnd<=n.amStart||n.pmEnd<=n.pmStart||n.pmStart<n.amEnd||n.offDays.length>6) return toast('Semak masa dan hari operasi');
    try{await store.saveSettings(n); toast('Disimpan')}catch(err){toast(err.message)} };
}

/* ---------- users and email recipients ---------- */
function usersHtml(){
  const emails=[...new Set([...OWNERS,...people(S.settings).map(p=>p.email)])];
  const rows=emails.map(e=>{ const owner=OWNERS.includes(e), p=people(S.settings).find(x=>x.email===e)||{};
    return `<tr><td>${esc(e)}</td><td>${owner?'Owner':ROLE[p.role]||ROLE.user}</td><td>${notifyOn(S.settings,e)?'✅ Ya':'—'}</td>
      <td><button data-a="uedit" data-e="${esc(e)}">✏️ Edit</button> ${owner?'':`<button class="red" data-a="udel" data-e="${esc(e)}">🗑 Padam</button>`}</td></tr>`}).join('');
  return `<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:10px"><b>Pengguna & penerima email</b><button class="pri" data-a="uedit" data-e="">➕ Tambah pengguna</button></div>
    <div class="tbl"><table><tr><th>Email</th><th>Peranan</th><th>Terima email tempahan</th><th></th></tr>${rows}</table></div>
    <p class="mut"><b>Admin</b>: semua fungsi. <b>Data Entry</b>: lulus, tolak, nota, serah dan terima iPad. <b>Pengguna biasa</b>: tempah sahaja (boleh dipilih terima email).${DEMO?'':'<br>Selepas menambah Admin atau Data Entry, klik <b>Kongsi folder automatik</b> di Tetapan (akaun penyimpan).'}</p></div>`;
}
function userDialog(email){
  const owner=OWNERS.includes(email), p=people(S.settings).find(x=>x.email===email)||{role:'entry'};
  dialog(email?'Edit pengguna':'Tambah pengguna',`
    <p><label>Email sekolah</label><input type="email" name="email" required list="emailhints" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(email)}" ${email?'readonly':''} placeholder="nama@${CFG.emailDomain}"><datalist id="emailhints"></datalist></p>
    ${owner?'<p class="mut">Owner (ditetapkan dalam config.js).</p>':`<p><label>Peranan</label><select name="role">${['admin','entry','user'].map(r=>`<option value="${r}" ${p.role===r?'selected':''}>${ROLE[r]}</option>`).join('')}</select></p>`}
    <label style="color:#000"><input type="checkbox" name="notify" ${email&&notifyOn(S.settings,email)?'checked':''}> Terima email apabila ada tempahan baharu</label>`,
  async f=>{
    const e=lc(f.get('email'));
    if(!e.endsWith('@'+CFG.emailDomain)){ toast('Guna email @'+CFG.emailDomain); return false }
    if(!email && (OWNERS.includes(e)||people(S.settings).some(x=>x.email===e))){ toast('Email ini sudah ada. Guna Edit.'); return false }
    const users=people(S.settings).filter(x=>x.email!==e).concat({email:e,role:OWNERS.includes(e)?'owner':f.get('role'),notify:f.has('notify')});
    await store.saveSettings({...S.settings,users}); render(); toast('Disimpan');
  });
  // suggest emails while typing: type "mahmoud" and @domain is offered, known school emails are listed too
  const inp=$('#df [name=email]'), dl=$('#emailhints'); if(!inp||inp.readOnly) return;
  const known=[...new Set([...people(S.settings).map(x=>x.email),...OWNERS,...S.bookings.map(b=>lc(b.email))])].filter(e=>e&&e.endsWith('@'+CFG.emailDomain));
  const hint=()=>{ const v=lc(inp.value.trim()), local=v.split('@')[0];
    const opts=new Set(); if(local&&!v.includes('@')) opts.add(local+'@'+CFG.emailDomain);
    known.filter(e=>local&&e.startsWith(v)&&e!==v).slice(0,6).forEach(e=>opts.add(e));
    dl.innerHTML=[...opts].map(o=>`<option value="${esc(o)}"></option>`).join('') };
  inp.addEventListener('input',hint);
  inp.addEventListener('blur',()=>{ const v=inp.value.trim(); if(v&&!v.includes('@')) inp.value=lc(v)+'@'+CFG.emailDomain });
  inp.focus();
}

/* ---------- decisions and notes to the requester ---------- */
const mailBox = `<label style="color:#000;margin-top:10px"><input type="checkbox" name="mail" checked> Hantar email kepada peminjam</label>`;
async function decideAndTell(b,patch,release,subject,f){
  await store.update(b.id,patch,release,b.tag);
  if(!f.has('mail')) return toast('Disimpan');
  const sent=await sendMail([b.email],subject,b,[...(patch.reason?[['Sebab',patch.reason]]:[]),...(patch.note?[['Nota IT',patch.note]]:[]), ...(patch.serials?ipadRows(patch.serials).map(([no,sn])=>['iPad No. '+no,sn]):[])], patch.status==='approved'?approvedText(b.name):'');
  toast(sent==='demo'?'Disimpan (DEMO: email tidak dihantar)':sent?'Disimpan dan email dihantar':'Disimpan, tetapi email gagal dihantar');
}

/* ---------- admin dialogs ---------- */
function dialog(title,body,onOk){
  $('#modal').innerHTML=`<div class="bg"><form class="box" id="df"><h3 style="margin-top:0">${title}</h3>${body}<div class="row" style="justify-content:flex-end;margin-top:12px"><button type="button" data-a="closem">${t('cancel')}</button><button class="pri">OK</button></div></form></div>`;
  let working=false; // a second tap while the first is still running does nothing
  $('#df').onsubmit=async e=>{e.preventDefault(); if(working) return; working=true; const ok=$('#df button.pri'); ok.disabled=true; try{ if(await onOk(new FormData(e.target))!==false) $('#modal').innerHTML='' }catch(err){toast(err.message)} finally{ working=false; if(ok) ok.disabled=false }};
}
/* ---------- choosing the actual iPads ---------- */
function takenBy(b){ // iPads that cannot be given to this booking: on loan, or set aside for the same session
  const taken=new Map();
  S.bookings.filter(x=>x.id!==b.id&&!x.deleted).forEach(x=>{
    const sameTime = x.from===b.from && mins(x.start)<mins(b.end) && mins(b.start)<mins(x.end); // full day overlaps both sessions
    const why = x.status==='collected' ? 'SEDANG DIPINJAM' : x.status==='approved'&&sameTime ? 'SUDAH DITETAPKAN' : '';
    if(why) (x.serials||[]).forEach(sn=>taken.set(sn,why));
  });
  return taken;
}
function pickerHtml(b,taken){
  const chosen=new Set((b.serials||[]).filter(sn=>!taken.has(sn)));
  if(devices().filter(d=>!taken.has(d.sn)).length < b.qty)
    return `<p>Taip ${+b.qty} nombor siri (satu setiap baris):</p><textarea name="snt" rows="6" required>${esc((b.serials||[]).join('\n'))}</textarea>`;
  return `<p>Pilih ${+b.qty} iPad · <b id="pc">${chosen.size}/${+b.qty} dipilih</b></p><div class="pick">${devices().map((d,i)=>{const why=taken.get(d.sn); return `<label class="${why?'gone':''}"><input type="checkbox" name="sn" value="${esc(d.sn)}" ${why?'disabled':chosen.has(d.sn)?'checked':''}><i class="no">${i+1}</i><span><b>${esc(d.name||d.sn)}</b><small>${esc([d.model,d.sn].filter(Boolean).join(' · '))}${why?' · '+why:''}</small></span></label>`}).join('')}</div>`;
}
function picked(b,taken,f){ // the chosen iPads, or null when the choice is not right
  const sn=f.has('snt')?f.get('snt').split('\n').map(x=>x.trim()).filter(Boolean):f.getAll('sn');
  const up=sn.map(x=>x.toUpperCase());
  if(up.length!==b.qty){ toast(`Perlu pilih ${b.qty} iPad`); return null }
  if(new Set(up).size!==up.length){ toast('Nombor siri berulang'); return null }
  const used=up.find(x=>taken.has(x)); if(used){ toast(`${used}: ${taken.get(used)}`); return null }
  const info=up.map(x=>devices().find(d=>d.sn===x)||{});
  return {serials:up,models:info.map(d=>d.model||''),names:info.map(d=>d.name||'')};
}
function countPicked(b){
  $('#df').addEventListener('change',()=>{ const c=$('#pc'); if(!c) return; const n=$('#df').querySelectorAll('[name=sn]:checked').length;
    c.textContent=`${n}/${b.qty} dipilih`; c.style.color=n===b.qty?'#166534':'#b42318' });
}
function approve(b){ // also used to set or change the iPads of an approved booking
  const taken=takenBy(b), first=b.status==='pending';
  dialog((first?'Luluskan · ':'Pilih iPad · ')+esc(shown(b.id)), pickerHtml(b,taken)+
    `<label style="margin-top:10px">Nota kepada peminjam (tidak wajib)</label><textarea name="n" rows="3" maxlength="500">${esc(b.note)}</textarea>${mailBox}`,
    f=>{ const ipads=picked(b,taken,f); if(!ipads) return false;
      return decideAndTell(b,{status:'approved',approvedBy:S.user.email,note:f.get('n').trim(),...ipads},false,'Tempahan iPad diluluskan: '+shown(b.id),f) });
  countPicked(b);
}
function collect(b){
  const taken=takenBy(b);
  dialog('Serah iPad · '+esc(shown(b.id)),pickerHtml(b,taken),async f=>{
    const ipads=picked(b,taken,f); if(!ipads) return false;
    await store.update(b.id,{status:'collected',...ipads,collectedOn:today()});
  });
  countPicked(b);
}
function inkPad(c){ // simple blue pen; marks the canvas once something is drawn
  const x=c.getContext('2d'); let down=false; x.lineWidth=2.4; x.lineCap='round'; x.strokeStyle='#1a3fb8';
  const pos=e=>{const r=c.getBoundingClientRect(); return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.onpointerdown=e=>{down=true; c.setPointerCapture(e.pointerId); x.beginPath(); x.moveTo(...pos(e))};
  c.onpointermove=e=>{ if(down){ x.lineTo(...pos(e)); x.stroke(); c.dataset.d='1' } };
  c.onpointerup=c.onpointercancel=()=>{ down=false; c.dispatchEvent(new Event('input',{bubbles:true})) };
}
function returnedPopup(b){ // the finished form, ready to print or share
  const ms=lang==='ms';
  $('#modal').innerHTML=`<div class="bg"><div class="box"><h3 style="margin-top:0">✅ ${ms?'Pulangan disahkan':'Return confirmed'}</h3>
   <p>${ms?'Borang telah diisi secara automatik bahagian pengesahan pulangan. Sila cetak atau simpan sebagai PDF.':'The return confirmation on the form has been filled in. Print it or save it as a PDF.'}</p>
   <div class="row" style="flex-direction:column;align-items:stretch;gap:8px"><button class="pri" id="rp-print">🖨 ${ms?'Cetak borang / Simpan PDF':'Print form / Save as PDF'}</button><button id="rp-wa">💬 ${ms?'Kongsi PDF melalui WhatsApp':'Share PDF on WhatsApp'}</button><button id="rp-close">${t('close')}</button></div></div></div>`;
  $('#rp-print').onclick=()=>printForm(b);
  $('#rp-wa').onclick=async e=>{ e.target.disabled=true; try{ await shareWhatsApp(b) } finally{ e.target.disabled=false } };
  $('#rp-close').onclick=()=>{ $('#modal').innerHTML='' };
}
function giveBack(b){
  let sure=false; // the first OK only warns; the second one saves
  dialog('Pengesahan pulangan · '+esc(shown(b.id)),`
   <label style="color:#000"><input type="checkbox" name="all" required> Semua item telah dipulangkan dan disemak (${+b.qty} iPad, keadaan baik, aksesori lengkap)</label>
   <p><label>Diterima oleh (Bahagian IT)</label><input name="it" required value="${esc(S.user.name)}"></p>
   <p><label>Dipulangkan oleh</label><input name="by" required value="${esc(b.name)}"></p>
   <p><label>Tarikh dan masa dipulangkan</label><input id="rnow" readonly style="font-weight:700"></p>
   <p><label>Nota (kerosakan, dll.)</label><textarea name="nota" rows="2"></textarea></p>
   <div id="warn" role="alert" hidden style="border:2px solid #b42318;background:#fef3f2;color:#b42318;border-radius:8px;padding:10px 12px"><b>⚠️ Sahkan pulangan ${+b.qty} iPad?</b><br>${b.serials&&b.serials.length?ipadTable(b.serials):''}Pastikan iPad sudah diterima dan disemak. Tindakan ini tidak boleh diubah. Tekan <b>Ya, sahkan</b> untuk teruskan.</div>`,
   async f=>{
    const ok=$('#df button.pri');
    if(!sure){
      sure=true; $('#warn').hidden=false; ok.textContent='Ya, sahkan'; $('#warn').scrollIntoView({block:'nearest'});
      ok.disabled=true; setTimeout(()=>ok.disabled=false,1200); // a double tap cannot confirm by accident
      return false;
    }
    const wh=localNow(); // the live date and time at the moment of confirming
    const retObj={it:f.get('it'),by:f.get('by'),date:wh.slice(0,10),time:wh.slice(11,16),nota:f.get('nota')};
    await store.update(b.id,{status:'returned',ret:retObj},true);
    sendMail([b.email],'Terima kasih, pulangan iPad telah diterima: '+shown(b.id),b,[['Tarikh dan masa dipulangkan',dmy(wh.slice(0,10))+' '+wh.slice(11,16)]],thanksText(b.name)).then(sent=>
      toast(sent==='demo'?'Pulangan disahkan (DEMO: email tidak dihantar)':sent?'Pulangan disahkan dan email terima kasih dihantar':'Pulangan disahkan, tetapi email gagal dihantar'));
  });
  const tick=()=>{ const e=$('#rnow'); if(!e) return clearInterval(iv); const n=localNow(); e.value=dmy(n.slice(0,10))+' '+n.slice(11,16)+':'+String(new Date().getSeconds()).padStart(2,'0') }, iv=setInterval(tick,1000); tick();
  $('#df').addEventListener('input',()=>{ if(!sure) return; sure=false; $('#warn').hidden=true; const ok=$('#df button.pri'); ok.textContent='OK'; ok.disabled=false }); // changed something: warn again
}

/* ---------- the signed form, uploaded by IT ---------- */
const FORM_MAX = 3*1024*1024;
const formOk = d => typeof d==='string' && /^data:(image\/jpeg|image\/png|application\/pdf);base64,[A-Za-z0-9+/=]+$/.test(d);
const readURL = file => new Promise((ok,no)=>{ const r=new FileReader(); r.onload=()=>ok(r.result); r.onerror=()=>no(new Error('Fail tidak dapat dibaca')); r.readAsDataURL(file) });
function shrinkPhoto(file){ // phone photos are large: at most 1800 pixels, saved as JPEG
  return new Promise((ok,no)=>{ const url=URL.createObjectURL(file), i=new Image();
    i.onload=()=>{ const k=Math.min(1,1800/Math.max(i.width,i.height)), c=document.createElement('canvas'); c.width=Math.round(i.width*k); c.height=Math.round(i.height*k);
      const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(i,0,0,c.width,c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg',0.8)) };
    i.onerror=()=>{ URL.revokeObjectURL(url); no(new Error('Gambar tidak dapat dibaca. Guna JPG, PNG atau PDF.')) }; i.src=url });
}
function uploadForm(b){
  dialog('Muat naik borang · '+esc(shown(b.id)),`<p>Ambil gambar atau pilih fail borang yang telah <b>ditandatangani</b> (JPG, PNG atau PDF, maksimum 3 MB).</p>
    <input type="file" name="file" required accept="image/jpeg,image/png,application/pdf">`,
  async f=>{
    const file=f.get('file'), pdf=file.type==='application/pdf';
    if(!pdf && !/^image\/(jpeg|png)$/.test(file.type)){ toast('Guna fail JPG, PNG atau PDF'); return false }
    if(pdf && file.size>FORM_MAX){ toast('Fail PDF melebihi 3 MB'); return false }
    const ok=$('#df button.pri'); ok.disabled=true; ok.textContent='Memuat naik…';
    try{
      const data=pdf?await readURL(file):await shrinkPhoto(file);
      if(!formOk(data)) throw new Error('Fail tidak sah');
      await store.saveForm(b.id,data);
      await store.update(b.id,{form:{on:today(),by:S.user.email}});
      render(); toast('Borang dimuat naik');
    }finally{ ok.disabled=false; ok.textContent='OK' }
  });
}
async function viewForm(b){
  toast('Sedang dibuka…');
  const data=await store.loadForm(b.id);
  if(!formOk(data)) return toast('Borang tidak dapat dibuka');
  const [head,body]=data.split(','), type=head.slice(5,head.indexOf(';'));
  const url=URL.createObjectURL(new Blob([Uint8Array.from(atob(body),c=>c.charCodeAt(0))],{type}));
  const ext={'image/jpeg':'jpg','image/png':'png','application/pdf':'pdf'}[type];
  $('#modal').innerHTML=`<div class="bg"><div class="box"><h3 style="margin-top:0">Borang · ${esc(shown(b.id))}</h3>
    ${ext==='pdf'?'<p>Fail PDF. Tekan Muat turun untuk membukanya.</p>':`<img src="${data}" alt="Borang bertandatangan" style="max-width:100%;border:1px solid #ddd">`}
    <div class="row" style="justify-content:flex-end;margin-top:12px"><a href="${url}" download="borang-${esc(shown(b.id))}.${ext}">⬇ Muat turun</a><button data-a="closem">${t('close')}</button></div></div></div>`;
}


/* ---------- PDF of the form, to share by WhatsApp (built here, no library) ---------- */
async function pdfJpeg(src,blue){
  const img=new Image(); img.src=src; await img.decode();
  const c=document.createElement('canvas'); c.width=img.naturalWidth; c.height=img.naturalHeight;
  const x=c.getContext('2d'); x.drawImage(img,0,0);
  if(blue){ x.globalCompositeOperation='source-in'; x.fillStyle='#1a3fb8'; x.fillRect(0,0,c.width,c.height) } // old black signatures turn blue too
  x.globalCompositeOperation='destination-over'; x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height);
  return {w:c.width,h:c.height,bin:atob(c.toDataURL('image/jpeg',.9).split(',')[1])};
}
async function formPdfK(b,k,PM=34){ // k = how much the page is scaled up, so the form fills the A4 sheet
  const W=595/k,H=842/k,M=PM/k,CW=W-2*M, pages=[], imgs=[];
  const mc=document.createElement('canvas').getContext('2d');
  const tw=(t,z,bd)=>{ mc.font=`${bd?'bold ':''}${z}px Helvetica,Arial,sans-serif`; return mc.measureText(t).width*1.04 };
  const pe=t=>String(t??'').replace(/[^\x20-\x7e\u00a0-\u00ff]/g,'?').replace(/[\\()]/g,m=>'\\'+m);
  let cs, y;
  const add=()=>{ cs=[]; pages.push(cs); y=H-M };
  const need=h=>{ if(y-h<M) add() };
  const text=(t,x,yy,z=10,bd=false,col=0)=>cs.push(`${col} g BT /F${bd?2:1} ${z} Tf ${x.toFixed(1)} ${yy.toFixed(1)} Td (${pe(t)}) Tj ET 0 g`);
  const ctext=(t,x,w,yy,z=9,bd=false,col=0)=>text(t,x+(w-tw(t,z,bd))/2,yy,z,bd,col);
  const fill=(x,yy,w,h,g)=>cs.push(`${g} g ${x} ${yy} ${w} ${h} re f 0 g`);
  const box=(x,yy,w,h)=>cs.push(`0.6 w ${x} ${yy} ${w} ${h} re S`);
  const hline=(x1,x2,yy)=>cs.push(`0.6 w ${x1} ${yy} m ${x2} ${yy} l S`);
  const wrap=(t,w,z,bd)=>{ const out=[]; let cur=''; for(const word of String(t??'').split(/\s+/)){ const n=cur?cur+' '+word:word; if(cur&&tw(n,z,bd)>w){out.push(cur);cur=word}else cur=n } out.push(cur); return out };
  const bar=(t,g,h=19)=>{ need(h+2); fill(M,y-h,CW,h,g); ctext(t,M,CW,y-h+6,9.5,true,1); y-=h };
  const BX=M+135;
  const field=(k,v)=>{ const ls=wrap(v||'',CW-140,10); need(20*ls.length); text(k+' :',M,y-14,10); ls.forEach((l,i)=>{ text(l,BX+3,y-14-16*i,10); hline(BX,M+CW,y-18-16*i) }); y-=16*ls.length+4 };
  const tick=(t,x,on)=>{ box(x,y-12,8,8); if(on) text('X',x+1.2,y-11,8,true); text(t,x+13,y-11,10) };
  const para=(t,x,z=8.5)=>{ for(const l of wrap(t,CW-(x-M),z)){ need(12); text(l,x,y-10,z); y-=11.5 } };
  const pic=(im,x,yy,w,h)=>{ let i=imgs.indexOf(im); if(i<0){imgs.push(im);i=imgs.length-1} cs.push(`q ${w} 0 0 ${h} ${x} ${yy} cm /Im${i} Do Q`) };
  add();
  const crest=await pdfJpeg(CREST), jawi=await pdfJpeg(JAWI);
  const ch=62; pic(crest,M+CW/2-ch/2,y-ch-6,ch,ch);
  text('YAYASAN SULTAN',M+10,y-34,12); text('HAJI HASSANAL BOLKIAH',M+10,y-50,12);
  const jw=130, jh=jw*jawi.h/jawi.w; pic(jawi,M+CW-jw-4,y-62,jw,jh);
  cs.push(`1 w ${M+CW-92} ${y-30} 92 20 re S`); ctext('BTM-02 V.2',M+CW-92,92,y-24,10,true);
  y-=74; bar('BAHAGIAN TEKNOLOGI MAKLUMAT',.07); bar('BORANG PENYERAHAN PERALATAN TEKNOLOGI MAKLUMAT',.5); y-=12;
  const no=i=>devices().findIndex(d=>d.sn===(b.serials||[])[i])+1;
  const order=[...Array(+b.qty).keys()].sort((x,z)=>(no(x)||999)-(no(z)||999));
  const sess=b.session==='day'?'Sepanjang Hari':b.session==='am'?'Sesi Pagi':'Sesi Petang';
  field('NAMA',b.name); field('JAWATAN',b.jawatan); field('BAHAGIAN',b.bahagian);
  need(22); text('JENIS PERALATAN :',M,y-11,10); tick('LAPTOP',BX,false); tick('KOMPUTER',BX+95,false); tick('PRINTER',BX+200,false); y-=22;
  field('LAIN-LAIN',`iPad (${+b.qty} unit)`);
  need(22); text('JENIS PERKHIDMATAN :',M,y-11,10); tick('PEMBELIAN',BX,true); tick('SEWA',BX+95,false); y-=26;
  field('TUJUAN',b.purpose); field('TEMPOH PINJAMAN',`${dmy(b.from)}, ${sess} (${b.start}-${b.end})`); field('ID TEMPAHAN',shown(b.id));
  y-=4; bar('PERALATAN',.5,17);
  const cols=[[M,30,'BIL'],[M+30,CW-30-50-120,'PERALATAN'],[M+CW-170,50,'iPad No.'],[M+CW-120,120,'NOMBOR SIRI']];
  need(40); cols.forEach(c=>{ fill(c[0],y-18,c[1],18,.85); box(c[0],y-18,c[1],18); ctext(c[2],c[0],c[1],y-12,9) }); y-=18;
  order.forEach((i,n)=>{ const row=[String(n+1),((b.models||[])[i]||'iPad')+((b.names||[])[i]?` (${b.names[i]})`:''),String(no(i)||''),(b.serials||[])[i]||''];
    const ls=wrap(row[1],cols[1][1]-12,9), h=Math.max(20,ls.length*11+9); need(h+2);
    cols.forEach((c,k)=>{ box(c[0],y-h,c[1],h); const mid=y-h/2-3;
      if(k===1) ls.forEach((l,j)=>text(l,c[0]+6,y-(h-ls.length*11)/2-8.5-11*j,9)); else ctext(row[k],c[0],c[1],mid,k===3?10:9,k===2) }); y-=h });
  y-=14; need(70); text('Dengan ini saya',M,y-8,8.5); y-=12;
  box(M,y-10,8,8); text('X',M+1.2,y-9,8,true); text('Bersetuju dan berjanji bahawa',M+13,y-9,8.5,true); y-=14;
  ['I.','II.','III.'].forEach((r,i)=>{ const t=['Akan menjaga peralatan dengan baik dan mengunakan untuk tujuan pejabat sahaja.','Akan bertangungjawab diatas sebarang kerosakan dan kehilangan disebabkan kecuaian diri sendiri.','Akan menyerahkan semula peralatan tersebut pada tarikh yang telah dipersetujui atau dikehendaki berbuat demikian pada bila-bila masa.'][i];
    need(12); text(r,M+70,y-10,8.5); const ls=wrap(t,CW-110,8.5); ls.forEach((l,k)=>{ text(l,M+90,y-10-11.5*k,8.5) }); y-=11.5*ls.length });
  y-=3; box(M,y-10,8,8); text('Tidak bersetuju',M+13,y-9,8.5,true); y-=14;
  text('Ulasan tidak Bersetuju :',M,y-10,8.5); hline(M+100,M+CW,y-12); y-=28; hline(M,M+CW,y); y-=18;
  need(100); const h2=CW/2;
  [[M,'TANDATANGAN PEMINJAM/PENERIMA'],[M+h2,'TANDATANGAN KETUA BAHAGIAN']].forEach(c=>{ fill(c[0],y-18,h2,18,.88); box(c[0],y-18,h2,18); ctext(c[1],c[0],h2,y-12,8.5); box(c[0],y-72,h2,54); box(c[0],y-92,h2,20); text('TARIKH :',c[0]+8,y-85,8.5); cs.push(`${c[0]+62} ${y-92} m ${c[0]+62} ${y-72} l S`) });
  if(sigOk(b.signature)){ const sg=await pdfJpeg(b.signature,true), hh=48, ww=Math.min(h2-12,hh*sg.w/sg.h); pic(sg,M+(h2-ww)/2,y-69,ww,hh) }
  if(sigOk(b.signature2)){ const sg=await pdfJpeg(b.signature2,true), hh=48, ww=Math.min(h2-12,hh*sg.w/sg.h); pic(sg,M+h2+(h2-ww)/2,y-69,ww,hh) }
  text(dmy(b.created),M+68,y-85,9); if(sigOk(b.signature2)) text(dmy(b.created),M+h2+68,y-85,9); y-=110;
  need(120); bar('PENGESAHAN PERALATAN DITERIMA DENGAN BAIK SEMASA DIKEMBALIKAN',.5,17);
  [[M,'BAHAGIAN TEKNOLOGI MAKLUMAT'],[M+h2,'PENGAKUAN PEMINJAM/PENERIMA']].forEach(c=>{ box(c[0],y-18,h2,18); ctext(c[1],c[0],h2,y-12,8.5) }); y-=22;
  const r=b.ret||{}, rdt=r.date?dmy(r.date)+(r.time?' '+r.time:''):'';
  const rv=[[r.it,r.by],[rdt,rdt],['','']];
  for(const [li,l] of ['NAMA :','TARIKH :','TANDATANGAN :'].entries()){ y-=li===2?30:22;
    for(const [k,x] of [M,M+h2+8].entries()){ text(l,x,y+4,8.5); hline(x+82,x+h2-12,y+2); const v=rv[li][k]; if(v) text(String(v).slice(0,48),x+86,y+5,9);
      if(li===2){ const sg=k?r.sigBy:r.sig; if(sigOk(sg)){ const im=await pdfJpeg(sg,true), hh=26, ww=Math.min(h2-110,hh*im.w/im.h); pic(im,x+88,y+3,ww,hh) } } } }
  y-=22; text('NOTA :',M,y+4,8.5); hline(M+82,M+CW,y+2); if(r.nota) wrap(r.nota,CW-90,9)[0]&&text(wrap(r.nota,CW-90,9)[0],M+86,y+5,9);
  // assemble
  const parts=[]; const offs=[]; let len=0; const out=t=>{ parts.push(t); len+=t.length };
  const obj=(n,body)=>{ offs[n]=len; out(`${n} 0 obj\n${body}\nendobj\n`) };
  const N=pages.length, imgBase=5+2*N;
  out('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,`<< /Type /Pages /Count ${N} /Kids [${pages.map((_,i)=>`${5+2*i} 0 R`).join(' ')}] >>`);
  obj(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  obj(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const xo=imgs.map((_,i)=>`/Im${i} ${imgBase+i} 0 R`).join(' ');
  pages.forEach((c,i)=>{ const st=`q ${k} 0 0 ${k} 0 0 cm\n`+c.join('\n')+'\nQ';
    obj(5+2*i,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << ${xo} >> >> /Contents ${6+2*i} 0 R >>`);
    obj(6+2*i,`<< /Length ${st.length} >>\nstream\n${st}\nendstream`) });
  imgs.forEach((im,i)=>obj(imgBase+i,`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bin.length} >>\nstream\n${im.bin}\nendstream`));
  const total=imgBase+imgs.length, xr=len;
  out(`xref\n0 ${total}\n0000000000 65535 f \n`+offs.slice(1,total).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
  const str=parts.join(''), u=new Uint8Array(str.length); for(let i=0;i<str.length;i++) u[i]=str.charCodeAt(i)&255;
  return {u,used:(pages.length-1)*(H-2*M)+(H-M-y)+(pages.length>1?0:0),avail:H-2*M};
}
// first lay the form out at normal size, then scale it so it fills one A4 page with even margins
async function formPdf(b){
  const t=await formPdfK(b,1), k=Math.max(.6,Math.min(1.22,t.avail/(t.used+4)));
  return (await formPdfK(b,k)).u;
}
async function shareWhatsApp(b){
  const name=`Borang-${shown(b.id)}.pdf`, pdf=await formPdf(b), file=new File([pdf],name,{type:'application/pdf'});
  const msg=`Salam ${b.name},\nBerikut borang penyerahan iPad (${shown(b.id)}) untuk ${dmy(b.from)}. Sila cetak, tandatangan dan serahkan kepada Bahagian IT.\n- iPad SYSHHB`;
  if(navigator.canShare&&navigator.canShare({files:[file]})){ try{ await navigator.share({files:[file],text:msg,title:name}); return }catch(e){ if(e&&e.name==='AbortError') return } }
  // computer: save the PDF, then open WhatsApp so it can be attached
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'})); a.download=name; a.click();
  let ph=String(b.phone||'').replace(/\D/g,''); if(ph.length===7) ph='673'+ph;
  window.open(`https://wa.me/${ph}?text=${encodeURIComponent(msg)}`,'_blank','noopener');
  toast('PDF disimpan. Lampirkan fail PDF itu dalam WhatsApp.');
}

/* ---------- print: BTM-02 ---------- */
function formHtml(b){
  // same order and iPad No. as on the booking card
  const no=i=>devices().findIndex(d=>d.sn===(b.serials||[])[i])+1;
  const order=[...Array(+b.qty).keys()].sort((x,y)=>(no(x)||999)-(no(y)||999));
  const r=b.ret||{}, rdt=r.date?dmy(r.date)+(r.time?' '+r.time:''):'', rows=order.map((i,n)=>`<tr><td>${n+1}</td><td>${esc((b.models||[])[i]||'iPad')}${(b.names||[])[i]?` (${esc(b.names[i])})`:''}</td><td style="text-align:center;vertical-align:middle;font-weight:bold">${no(i)||''}</td><td style="text-align:center;vertical-align:middle">${esc((b.serials||[])[i])}</td></tr>`).join('');
  return `<div class="borang">${head()}
  <div class="fl"><span>NAMA :</span><div>${esc(b.name)}</div></div><div class="fl"><span>JAWATAN :</span><div>${esc(b.jawatan)}</div></div>
  <div class="fl"><span>BAHAGIAN :</span><div>${esc(b.bahagian)}</div></div>
  <div class="fl"><span>JENIS PERALATAN :</span><div class="plain">☐ LAPTOP &nbsp;&nbsp; ☐ KOMPUTER &nbsp;&nbsp; ☐ PRINTER</div></div>
  <div class="fl"><span>LAIN-LAIN :</span><div>iPad (${+b.qty} unit)</div></div>
  <div class="fl"><span>JENIS PERKHIDMATAN :</span><div class="plain">☒ PEMBELIAN &nbsp;&nbsp; ☐ SEWA</div></div>
  <div class="fl"><span>TUJUAN :</span><div>${esc(b.purpose)}</div></div>
  <div class="fl"><span>TEMPOH PINJAMAN :</span><div>${dmy(b.from)}, ${b.session==='day'?'Sepanjang Hari':b.session==='am'?'Sesi Pagi':'Sesi Petang'} (${esc(b.start)}–${esc(b.end)}) &nbsp; (${esc(shown(b.id))})</div></div>
  <div class="bar grey" style="margin-top:10px">PERALATAN</div><table><tr><th style="width:36px">BIL</th><th>PERALATAN</th><th style="width:52px">iPad No.</th><th style="width:30%">NOMBOR SIRI</th></tr>${rows}</table>
  <p style="margin:8px 0 2px">Dengan ini saya</p><div>☒ <b>Bersetuju dan berjanji bahawa</b></div>${agreement}
  <div>☐ <b>Tidak bersetuju</b></div><div class="fl"><span>Ulasan tidak Bersetuju :</span><div></div></div>
  <div style="break-inside:avoid"><table style="margin-top:12px"><tr><th colspan="2">TANDATANGAN PEMINJAM/PENERIMA</th><th colspan="2">TANDATANGAN KETUA BAHAGIAN</th></tr>
   <tr><td colspan="2" style="height:54px;text-align:center">${sigOk(b.signature)?`<img class="sigimg" src="${b.signature}" alt="">`:''}</td><td colspan="2" style="text-align:center">${sigOk(b.signature2)?`<img class="sigimg" src="${b.signature2}" alt="">`:''}</td></tr>
   <tr><td style="width:70px">TARIKH :</td><td>${dmy(b.created)}</td><td style="width:70px">TARIKH :</td><td>${sigOk(b.signature2)?dmy(b.created):''}</td></tr></table>
  <div class="bar grey" style="margin-top:12px">PENGESAHAN PERALATAN DITERIMA DENGAN BAIK SEMASA DIKEMBALIKAN</div>
  <table><tr><td style="width:50%;text-align:center">BAHAGIAN TEKNOLOGI MAKLUMAT</td><td style="text-align:center">PENGAKUAN PEMINJAM/PENERIMA</td></tr></table>
  <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:16px">${[['NAMA',esc(r.it),esc(r.by)],['TARIKH',esc(rdt),esc(rdt)],['TANDATANGAN',sigOk(r.sig)?`<img class="sigimg" src="${r.sig}" alt="">`:'',sigOk(r.sigBy)?`<img class="sigimg" src="${r.sigBy}" alt="">`:'']].map(x=>`<div class="fl" style="grid-template-columns:115px 1fr;margin-top:10px"><span>${x[0]} :</span><div>${x[1]}</div></div><div class="fl" style="grid-template-columns:115px 1fr;margin-top:10px"><span>${x[0]} :</span><div>${x[2]}</div></div>`).join('')}</div>
  <div class="fl" style="grid-template-columns:115px 1fr"><span>NOTA :</span><div>${esc(r.nota)}</div></div></div>`;
}
// recolour a signature to blue as a real transparent PNG (no CSS filter, which prints with a grey box)
async function blueSig(src){
  if(!src) return src;
  try{ const img=new Image(); img.src=src; await img.decode();
    const c=document.createElement('canvas'); c.width=img.naturalWidth; c.height=img.naturalHeight;
    const x=c.getContext('2d'); x.drawImage(img,0,0); x.globalCompositeOperation='source-in'; x.fillStyle='#1a3fb8'; x.fillRect(0,0,c.width,c.height);
    return c.toDataURL('image/png') }catch(e){ return src }
}
async function printForm(b){
  b={...b,signature:await blueSig(b.signature),signature2:await blueSig(b.signature2)};
  if(b.ret) b.ret={...b.ret,sig:await blueSig(b.ret.sig),sigBy:await blueSig(b.ret.sigBy)};
  const P=$('#print'); P.innerHTML=formHtml(b); P.classList.add('pm');
  const bo=P.querySelector('.borang'); bo.style.zoom=1; const h=bo.scrollHeight; P.classList.remove('pm');
  if(h>1030) bo.style.zoom=(1030/h).toFixed(3); // always one A4 page
  Promise.all([...$('#print').querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>window.print());
}
// read-only view for the borrower (no print)
function showForm(b){
  const ms=lang==='ms';
  $('#modal').innerHTML=`<div class="bg" style="align-items:flex-start;overflow:auto"><div class="box" style="max-width:780px;width:100%;margin:12px auto"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>${ms?'Borang penyerahan':'Handover form'}</b><span class="row"><button class="pri" id="vf-print">🖨 ${ms?'Cetak borang':'Print form'}</button><button id="vf-close">${t('close')}</button></span></div><div style="overflow-x:auto">${formHtml(b)}</div></div></div>`;
  $('#vf-close').onclick=()=>$('#modal').innerHTML='';
  $('#vf-print').onclick=()=>printForm(b);
}
function csv(){
  const h=['id','status','reason','note','name','phone','dept','jawatan','bahagian','qty','purpose','from','session','start','to','end','serials','models','names'];
  const cell=v=>{v=String(Array.isArray(v)?v.join(' '):v??''); if(/^[=+\-@\t\r]/.test(v)) v="'"+v; return '"'+v.replace(/"/g,'""')+'"'};
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['\ufeff'+[h.join(','),...S.bookings.filter(b=>!b.deleted).map(b=>h.map(k=>cell(b[k])).join(','))].join('\r\n')],{type:'text/csv'}));
  a.download='rekod-peminjaman-ipad.csv'; a.click();
}

/* ---------- events ---------- */
document.addEventListener('change',e=>{ const n=e.target.dataset&&e.target.dataset.rpt; if(!n) return; S[n]=e.target.value; render() });
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-a]'); if(!el) return;
  const a=el.dataset.a, b=S.bookings.find(x=>x.id===el.dataset.id);
  try{
    if(a==='lang'){lang=lang==='ms'?'en':'ms'; try{localStorage.setItem('ipad-lang',lang)}catch(_){} render()}
    else if(a==='reload') location.reload();
    else if(a==='menu') $('#wrap').classList.toggle('open');
    else if(a==='install'){ if(installEvent){ const ev=installEvent; installEvent=null; ev.prompt(); await ev.userChoice; refreshInstall() } else installHelp() }
    else if(a==='login') store.login();
    else if(a==='share'){ el.disabled=true; try{ const r=await store.share(); render(); toast(`Folder dikongsi.${r.staff.length?' Boleh urus: '+r.staff.join(', ')+'.':''}${r.failed.length?' GAGAL: '+r.failed.join(', ')+'.':''} Sekarang salin baris ID folder ke config.js.`) } finally{ el.disabled=false } }
    else if(a==='setup'){ el.disabled=true; try{ await store.setup(); toast('Folder dibuat. Salin ID folder dari Tetapan, kemudian kongsi folder (README).') } finally{ el.disabled=false } }
    else if(a==='demologin'){ const n=$('#dn').value.trim(), m=$('#de').value.trim().toLowerCase();
      if(!n||!m.endsWith('@'+CFG.emailDomain)) return toast('Isi nama dan email @'+CFG.emailDomain);
      store.login({uid:m,email:m,name:n,owner:$('#da').checked}) }
    else if(a==='logout') store.logout();
    else if(a==='profile'){ S.editProfile=true; render(); scrollTo(0,0) }
    else if(a==='cancelprofile'){ S.editProfile=false; render() }
    else if(a==='view'){S.view=el.dataset.v; S.edit=false; render()}
    else if(a==='filter'){S.filter=el.dataset.v; render()}
    else if(a==='rptcsv') reportCsv();
    else if(a==='month'){const d=parse(S.month+'-01'); d.setMonth(d.getMonth()+ +el.dataset.n); S.month=ymd(d).slice(0,7); S.sel=null; render()}
    else if(a==='day'){ if(S.edit) await setDates([el.dataset.d],isClosed(el.dataset.d)); else if(el.dataset.d<earliest()) warnSoon(el.dataset.d);
      else {S.sel=el.dataset.d; render(); $('#modal').innerHTML=`<div class="bg"><div class="box">${dayPanel()}<div class="row" style="justify-content:flex-end;margin-top:14px"><button data-a="closem">${t('close')}</button></div></div></div>`} }
    else if(a==='edit'){S.edit=!S.edit; S.sel=null; render()}
    else if(a==='range'){ const x=$('#r1').value, y=$('#r2').value;
      if(!x||!y||y<x||x<today()||y>addDays(x,365)) return toast('Pilih julat tarikh yang betul');
      await setDates(segments(x,y,'00:00','00:00').map(s=>s.d), el.dataset.v==='open') }
    else if(a==='start'){ if(coolLeft()>0) return dialog(lang==='ms'?'Sila tunggu':'Please wait',`<p style="border:2px solid #b42318;background:#fef3f2;color:#b42318;border-radius:8px;padding:10px"><b>${coolMsg()}</b></p>`,()=>true); S.session=el.dataset.s; S.pre={d:S.sel,s:el.dataset.s}; gate() }
    else if(a==='closem') $('#modal').innerHTML='';
    else if(a==='agree'){ $('#modal').innerHTML=''; draft={name:(S.profile&&S.profile.name)||'',jawatan:'',bahagian:'',from:(S.pre&&S.pre.d)||S.sel||'',to:'',session:(S.pre&&S.pre.s)||S.session||'',qty:'',purpose:''}; S.pre=null; S.view='form'; render(); scrollTo(0,0) }
    else if(a==='clearr'){ const c=$('#'+el.dataset.c); c.getContext('2d').clearRect(0,0,c.width,c.height); delete c.dataset.d }
    else if(a==='clearsig2'){const c=$('#sig2'); c.getContext('2d').clearRect(0,0,c.width,c.height); signed2=false; c.dispatchEvent(new Event('input',{bubbles:true}))}
    else if(a==='clearsig'){const c=$('#sig'); c.getContext('2d').clearRect(0,0,c.width,c.height); signed=false; c.dispatchEvent(new Event('input',{bubbles:true}))}
    else if(a==='wa'){ if(S.user.staff&&b){ el.disabled=true; try{ await shareWhatsApp(b) } finally{ el.disabled=false } } }
    else if(a==='showform'){ if(canPrint(b)) showForm(b) }
    else if(a==='print'){ if(S.user.staff||canPrint(b)) printForm(b) }
    else if(a==='csv') csv();
    else if(a==='template'){ const l=document.createElement('a'); l.href=URL.createObjectURL(new Blob(['\uFEFFSerial Number,Model,Name\r\nDMPXX0001,iPad 10th Gen,IPAD-01\r\n'],{type:'text/csv'})); l.download='contoh-senarai-ipad.csv'; l.click() }
    else if(a==='cancel') dialog(t('cancelB'),`<p>${esc(shown(b.id))}?</p>`,()=>store.update(b.id,{status:'cancelled'},true));
    else if(a==='approve'||a==='assign') approve(b);
    else if(a==='reject') dialog('Tolak / batal tempahan',`<label>Sebab</label><input name="r" required maxlength="200"><label style="margin-top:8px">Nota tambahan (tidak wajib)</label><textarea name="n" rows="3" maxlength="500">${esc(b.note)}</textarea>${mailBox}`,
      f=>decideAndTell(b,{status:'rejected',reason:f.get('r').trim(),note:f.get('n').trim()},true,'Tempahan iPad ditolak',f));
    else if(a==='note') dialog('Nota kepada peminjam · '+esc(shown(b.id)),`<textarea name="n" rows="4" maxlength="500">${esc(b.note)}</textarea>${mailBox}`,
      f=>decideAndTell(b,{note:f.get('n').trim()},false,'Nota untuk tempahan iPad anda',f));
    else if(a==='uedit') userDialog(el.dataset.e);
    else if(a==='udel') dialog('Padam pengguna',`<p>${esc(el.dataset.e)}</p>`,async()=>{ await store.saveSettings({...S.settings,users:people(S.settings).filter(x=>x.email!==el.dataset.e)}); render() });
    else if(a==='askn'){ await Notification.requestPermission(); render() }
    else if(a==='del') dialog('Padam tempahan',`<p><b>${esc(shown(b.id))}</b><br>Rekod akan dipindahkan ke tab <b>Dipadam</b>. Anda boleh pulihkannya semula.</p>`,
      ()=>store.update(b.id,{deleted:{on:today(),by:S.user.email}}));
    else if(a==='restore'){
      if(['pending','approved'].includes(b.status) && freeRange(S.days,b.from,b.to,b.start,b.end)<b.qty) return toast('Tidak boleh pulihkan: unit iPad untuk sesi ini sudah penuh.');
      await store.update(b.id,{deleted:null}); toast('Dipulihkan') }
    else if(a==='purge') dialog('Padam kekal',`<p><b>${esc(shown(b.id))}</b><br><b style="color:#b42318">Tindakan ini tidak boleh dibatalkan.</b></p>`,()=>store.purge(b.id));
    else if(a==='collect'){ if(b.from!==today()) return toast('Serah iPad hanya boleh pada '+dmy(b.from)); collect(b) }
    else if(a==='upform') uploadForm(b);
    else if(a==='viewform') await viewForm(b);
    else if(a==='return') giveBack(b);
  }catch(err){toast(err.message)}
});

/* ---------- reminders: bookings that wait too long for approve / reject ---------- */
const remindHours = () => Math.min(168,Math.max(1,+S.settings.remindHours||24));
const waitedH = b => (Date.now()-new Date(b.at))/36e5;
const overdue = () => S.bookings.filter(b=>b.status==='pending'&&!b.deleted&&b.at&&waitedH(b)>=remindHours()).sort((a,b)=>String(a.at).localeCompare(String(b.at)));
const waitedText = b => { const h=Math.floor(waitedH(b)); return h>=48?`${Math.floor(h/24)} ${lang==='ms'?'hari':'days'}`:`${h} ${lang==='ms'?'jam':'hours'}` };
async function remindStaff(){ // runs for staff while the app is open; one digest email per booking per interval
  if(!S.user||!S.user.staff||S.reminding||DEMO) return;
  const due=overdue().filter(b=>!b.reminded||(Date.now()-new Date(b.reminded))/36e5>=remindHours());
  if(!due.length) return;
  S.reminding=true;
  try{
    const stamp0=new Date().toISOString(), claimed=[];
    for(const b of due){ try{ await store.update(b.id,{reminded:stamp0},false,b.tag); claimed.push(b) }catch(e){ console.warn('remind claim',e) } }
    if(!claimed.length) return;
    const to=recipients(S.settings); if(!to.length) return;
    const rows=claimed.map(b=>`<tr><td>${esc(shown(b.id))}</td><td>${esc(b.name)}</td><td>${esc(when(b))}</td><td>${+b.qty} iPad</td><td>${esc(waitedText(b))}</td></tr>`).join('');
    const html=`<p>Assalamualaikum dan Salam Sejahtera,</p><p>Peringatan: <b>${claimed.length}</b> tempahan iPad masih <b>menunggu keputusan</b> (lulus atau tolak) melebihi ${remindHours()} jam. Sila semak dan ambil tindakan di sistem iPad SYSHHB.</p>
<table cellpadding="5" border="1" style="border-collapse:collapse"><tr><th>ID</th><th>Peminjam</th><th>Tarikh pinjam</th><th>Bilangan</th><th>Menunggu</th></tr>${rows}</table>
<p><a href="${esc(appUrl())}">Buka iPad SYSHHB</a></p><p>Bahagian Teknologi Maklumat<br>Sekolah Yayasan Sultan Haji Hassanal Bolkiah</p>
<hr><p><i>Reminder: ${claimed.length} iPad booking(s) have been waiting more than ${remindHours()} hours for approval or rejection. Please review them in the iPad SYSHHB system.</i></p>`;
    await store.mail(to,`Peringatan: ${claimed.length} tempahan iPad menunggu kelulusan`,html);
  }catch(e){ console.warn('remind',e) } finally{ S.reminding=false }
}
function alertNew(){ // staff: tell them when a new booking arrives while the app is open
  if(!S.user.staff){ S.known=null; return }
  remindStaff();
  const wait=S.bookings.filter(b=>b.status==='pending'&&!b.deleted);
  const fresh=S.known ? wait.filter(b=>!S.known.has(b.id)&&b.email!==S.user.email) : [];
  if(!S.known && wait.length) toast(`🔔 ${wait.length} tempahan menunggu kelulusan`);
  S.known=new Set([...(S.known||[]),...wait.map(b=>b.id)]);
  if(!fresh.length) return;
  const text=fresh.map(b=>`${b.name}: ${b.qty} iPad, ${when(b)}`).join('\n');
  toast('🔔 Tempahan baharu\n'+text);
  if('Notification' in window && Notification.permission==='granted'){
    const opt={body:text,icon:'app-192.png'};
    if(navigator.serviceWorker&&navigator.serviceWorker.controller) navigator.serviceWorker.ready.then(r=>r.showNotification('Tempahan iPad baharu',opt));
    else try{ new Notification('Tempahan iPad baharu',opt) }catch(e){}
  }
}

// the first screen, while the sign-in is being checked
$('#app').innerHTML=`<div class="loading splash" role="status">${meterHtml()}</div>`; meterRun();

Promise.resolve(store.init(u=>{
  if(unwatch){unwatch(); unwatch=null}
  meterReset(); if(u) meterTo(35);
  S.user=u; S.profile=null; S.editProfile=false; S.loading=!!u; S.failed=''; S.known=null; applyRole(); S.edit=false; S.view='cal'; S.sel=null; S.bookings=[]; $('#modal').innerHTML=''; $('#print').innerHTML='';
  render();
  if(u) unwatch=store.watch(d=>{
    S.loading=false; S.failed=d.failed||''; S.missing=!!d.missing; S.settings={...CFG.defaults,...d.settings}; S.days=d.days; S.bookings=d.bookings; S.profile=d.profile||null;
    applyRole(); alertNew();
    if(S.view!=='form' && !(S.view==='set' && $('#sf')) && !$('#pf')) render();   // never wipe a half-filled form
    else if(S.view==='form') $('#bf') && $('#bf').dispatchEvent(new Event('input'));
  });
})).catch(e=>{ toast(e.message); render() });   // the loading screen stays until sign-in is checked
})();
