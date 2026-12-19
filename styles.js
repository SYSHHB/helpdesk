/* SYSHHB IT Helpdesk: all the styles live here and are added to the page by boot.js.
   To change the look, edit the CSS between the two backticks, then change the version
   number at the end of the script lines in index.html (styles.js?v=) and in sw.js. */
window.SYSHHB_CSS=`:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);
--f-display:"Bricolage Grotesque","Segoe UI",system-ui,sans-serif;--f-body:"Public Sans","Segoe UI",system-ui,sans-serif;
--bg:#F0F4EC;--surface:#FFFFFF;--surface2:#E6EDE0;--line:#D6DBC9;--text:#13241A;--muted:#55665A;--gold:#A89464;
--brand:#1D8A3A;--brand-ink:#FFFFFF;--sun:#7C6A2E;--moon:#1A7A38;
--nav:#0E3B22;--nav-text:#C3DCC8;--nav-active:#175131;
--s-open:#BE3B2A;--s-progress:#2160C4;--s-hold:#9A6A00;--s-purchase:#7B45B5;--s-resolved:#247A4C;--s-closed:#5F6E7E;
color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
--bg:#0B1810;--surface:#12251A;--surface2:#1A3324;--line:#2A4533;--text:#E5F0E6;--muted:#97AE9C;--gold:#B7A471;
--brand:#4CC864;--brand-ink:#05200E;--sun:#F3E35B;--moon:#8FE3A3;--nav:#07120B;--nav-text:#A9C7B0;--nav-active:#123222;
--s-open:#F0735F;--s-progress:#6FA2F5;--s-hold:#E3A93C;--s-purchase:#BB93EC;--s-resolved:#52C185;--s-closed:#9AA9B8;color-scheme:dark}}
:root[data-theme="dark"]{
--bg:#0B1810;--surface:#12251A;--surface2:#1A3324;--line:#2A4533;--text:#E5F0E6;--muted:#97AE9C;--gold:#B7A471;
--brand:#4CC864;--brand-ink:#05200E;--sun:#F3E35B;--moon:#8FE3A3;--nav:#07120B;--nav-text:#A9C7B0;--nav-active:#123222;
--s-open:#F0735F;--s-progress:#6FA2F5;--s-hold:#E3A93C;--s-purchase:#BB93EC;--s-resolved:#52C185;--s-closed:#9AA9B8;color-scheme:dark}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*,*::before,*::after{box-sizing:inherit}
body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 var(--f-body);-webkit-font-smoothing:antialiased}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--surface);z-index:40}
h1,h2,h3{font-family:var(--f-display);margin:0;letter-spacing:-.01em;line-height:1.15}
h1{font-size:1.7rem;font-weight:700}h2{font-size:1.1rem;font-weight:650}
p{margin:0}button{font:inherit;color:inherit;cursor:pointer}
input,select,textarea{font:inherit;color:var(--text);background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:9px 11px;width:100%;min-width:0}
textarea{resize:vertical;min-height:84px}
:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.muted{color:var(--muted)}.small{font-size:.86rem}
.link{background:none;border:0;padding:0;color:var(--brand);font-weight:600;text-decoration:underline;text-underline-offset:3px}
svg.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);background:var(--surface);border-radius:8px;padding:9px 14px;font-weight:600}
.btn:hover{background:var(--surface2)}
.btn.primary{background:var(--brand);border-color:var(--brand);color:var(--brand-ink)}
.btn.primary:hover{filter:brightness(1.07)}
.btn.sm{padding:5px 10px;font-size:.86rem}.btn.wide{width:100%}
.btn[disabled]{opacity:.55;cursor:default}
.icon-btn{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;border:0;background:transparent;position:relative}
.icon-btn:hover{background:var(--surface2)}

/* pills */
.pill{--c:var(--s-open);display:inline-block;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);border-radius:999px;padding:2px 10px;font-size:.82rem;font-weight:650;white-space:nowrap}
.s-open{--c:var(--s-open)}.s-progress{--c:var(--s-progress)}.s-hold{--c:var(--s-hold)}.s-purchase{--c:var(--s-purchase)}.s-resolved{--c:var(--s-resolved)}.s-closed{--c:var(--s-closed)}
.prio{--c:var(--s-closed);display:inline-flex;align-items:center;gap:6px;font-size:.84rem;white-space:nowrap}
.prio b{display:inline-flex;gap:2px;align-items:flex-end}
.prio i{width:3px;background:var(--line);border-radius:1px}
.prio i:nth-child(1){height:5px}.prio i:nth-child(2){height:7px}.prio i:nth-child(3){height:9px}.prio i:nth-child(4){height:11px}
.l1 i:nth-child(-n+1),.l2 i:nth-child(-n+2),.l3 i:nth-child(-n+3),.l4 i:nth-child(-n+4){background:var(--c)}
.l3{--c:var(--s-hold)}.l4{--c:var(--s-open)}.l2{--c:var(--s-progress)}
.dd{display:inline-flex;flex-direction:column;line-height:1.25}
.dd-h{font-size:.84em;color:var(--moon)}

/* auth */
.auth{min-height:calc(100vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:1.05fr 1fr}
.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(160deg,#17862F 0%,#25A241 100%);color:#fff;padding:48px clamp(24px,5vw,72px);display:flex;flex-direction:column;justify-content:space-between;gap:40px}
.brand{display:flex;align-items:center;gap:10px;font-family:var(--f-display);font-weight:700;font-size:1.2rem}
.brand .mark{width:38px;height:38px;border-radius:50%;background:#fff;display:grid;place-items:center;overflow:hidden;border:2px solid var(--gold);flex:none}
.brand .mark img{width:100%;height:100%;object-fit:contain;display:block}
.twin{display:grid;grid-template-columns:1fr 1px 1fr;gap:clamp(16px,3vw,40px);align-items:stretch}
.twin hr{border:0;background:rgba(255,255,255,.4);margin:0}
.twin-col{display:flex;flex-direction:column;gap:2px}
.twin .num{font-family:var(--f-display);font-weight:800;font-size:clamp(4.2rem,11vw,8rem);line-height:.9;letter-spacing:-.04em;color:#FFF23A}
.twin .hij .num{color:#FFFFFF}
.twin .lab{font-size:1.05rem;font-weight:600;margin-top:10px}
.twin .tag{color:#E3F4D8;font-size:.9rem}
.hero p.lead{max-width:36ch;color:#F0FAE8;font-size:1.02rem}
.hero>*{position:relative;z-index:1}
.hero::after{content:"";position:absolute;inset:18px;background:var(--logo) center/contain no-repeat;mix-blend-mode:multiply;opacity:.3;pointer-events:none}
.auth-side{display:grid;place-items:center;padding:32px 20px}
.auth-card{width:min(420px,100%);display:flex;flex-direction:column;gap:20px}
.tabs{display:flex;gap:4px;background:var(--surface2);border-radius:10px;padding:4px}
.tabs button{flex:1;border:0;background:transparent;border-radius:7px;padding:8px;font-weight:600;color:var(--muted)}
.tabs button.on{background:var(--surface);color:var(--text);box-shadow:0 1px 2px rgba(0,0,0,.12)}
.stack{display:flex;flex-direction:column;gap:14px}
.fld{display:flex;flex-direction:column;gap:5px;font-size:.9rem;font-weight:600}
.fld>span{color:var(--muted);font-weight:600}
.fld small{font-weight:400;color:var(--muted)}
.err{background:color-mix(in srgb,var(--s-open) 12%,transparent);color:var(--s-open);border-radius:8px;padding:9px 12px;font-size:.9rem}
.fuask{border-left:5px solid var(--s-resolved)}.fuask h2{margin:0 0 4px;font-size:1.05rem}.fuask p{margin:0 0 12px}.fuask .fubtns{display:flex;gap:8px;flex-wrap:wrap}
.note{background:color-mix(in srgb,var(--s-hold) 13%,transparent);color:var(--text);border-left:3px solid var(--s-hold);border-radius:6px;padding:9px 12px;font-size:.9rem}

/* shell */
.shell{display:grid;grid-template-columns:232px minmax(0,1fr);min-height:calc(100vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px))}
.nav .nv-sec-h{font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--nav-text);opacity:.5;font-weight:700;padding:14px 12px 2px}
.nav .nv-sec-h:first-child{padding-top:2px}
.nav{background:var(--nav);color:var(--nav-text);position:sticky;top:env(safe-area-inset-top,0px);align-self:start;height:calc(100vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));padding:20px 12px;display:flex;flex-direction:column;gap:4px}
.nav .brand{color:#fff;padding:0 8px 18px}
.nav button.nv{display:flex;align-items:center;gap:11px;border:0;background:transparent;color:inherit;padding:10px 12px;border-radius:9px;text-align:left;font-weight:550}
.nav button.nv:hover{background:var(--nav-active)}
.nav button.nv.on{background:var(--nav-active);color:#fff;box-shadow:inset 3px 0 0 #FFF23A}
.nav .sp{flex:1}
.nav .who{padding:10px 12px;font-size:.86rem;color:#A8C4AE;border-top:1px solid rgba(255,255,255,.12)}
.nav .who b{display:block;color:#E7EFF7;font-size:.94rem}
.top{position:sticky;top:env(safe-area-inset-top,0px);z-index:30;background:var(--surface);border-bottom:2px solid var(--gold);display:flex;align-items:center;gap:10px;padding:8px 20px;min-height:58px}
.top h1{font-size:1.15rem;flex:1}
.today{display:flex;gap:14px;align-items:center;font-size:.86rem;line-height:1.2}
.today span{display:flex;align-items:center;gap:6px;white-space:nowrap}
.today .sun{color:var(--sun)}.today .moon{color:var(--moon)}
.badge{position:absolute;top:1px;right:0;min-width:18px;height:18px;border-radius:9px;background:var(--s-open);color:#fff;font-size:.72rem;font-weight:700;display:grid;place-items:center;padding:0 4px}
.bellwrap{position:relative}
.bellpanel{position:absolute;right:0;top:44px;width:min(380px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 40px rgba(0,0,0,.22);z-index:50}
.bellpanel header{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line)}
.nt{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:transparent;padding:11px 14px}
.nt:hover{background:var(--surface2)}
.nt.un{background:color-mix(in srgb,var(--brand) 9%,transparent)}
.nt small{display:block;color:var(--muted)}
.content{padding:24px clamp(16px,3vw,32px) 48px;max-width:1240px;width:100%}
.page-h{display:flex;justify-content:space-between;gap:16px;align-items:flex-end;flex-wrap:wrap;margin-bottom:18px}
.crumb{margin-bottom:14px}

/* generic blocks */
.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:18px}
.panel>h2{margin-bottom:12px}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.mt{margin-top:16px}
.empty{padding:28px 16px;text-align:center;color:var(--muted)}
.empty b{display:block;color:var(--text);margin-bottom:4px}

/* dashboard */
.strip{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px}
.strip-bar{display:flex;height:16px;border-radius:8px;overflow:hidden;background:var(--surface2);gap:2px}
.strip-bar i{display:block;height:100%}
.strip-leg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:14px}
.stat{display:flex;flex-direction:column;align-items:flex-start;gap:0;border:1px solid transparent;border-radius:10px;background:transparent;padding:8px 10px;text-align:left}
.stat:hover{background:var(--surface2)}
.stat b{font-family:var(--f-display);font-size:2rem;line-height:1.1;font-weight:700}
.stat span{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:.88rem}
.stat span i{width:9px;height:9px;border-radius:50%}
.attn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;border:0;border-bottom:1px solid var(--line);background:transparent;padding:11px 2px;text-align:left}
.attn:last-child{border-bottom:0}
.attn b{font-family:var(--f-display);font-size:1.4rem}
.attn.hot b{color:var(--s-open)}
.bars{display:flex;flex-direction:column;gap:9px}
.bar{display:grid;grid-template-columns:130px 1fr 28px;align-items:center;gap:10px;font-size:.88rem}
.bar .tr{height:8px;border-radius:4px;background:var(--surface2);overflow:hidden}
.bar .tr i{display:block;height:100%;border-radius:4px;background:var(--brand)}
.bar span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bar b{text-align:right}
.legend{display:flex;gap:16px;font-size:.84rem;color:var(--muted);margin-top:8px}
.legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px}
svg.chart text{fill:var(--muted);font-size:9px;font-family:var(--f-body)}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.kpi b{font-family:var(--f-display);font-size:1.6rem;display:block;line-height:1.1}
.kpi span{color:var(--muted);font-size:.86rem}

/* ticket list */
.filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
.filters .q{flex:1;min-width:180px}
.filters select{width:auto}
.chip{border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:5px 12px;font-size:.88rem;font-weight:550}
.chip.on{background:var(--text);color:var(--surface);border-color:var(--text)}
.chk{display:flex;align-items:center;gap:6px;font-size:.88rem}.chk input{width:auto}
.tlist{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.trow{display:grid;grid-template-columns:136px minmax(0,1fr) 108px 96px 140px 128px;gap:12px;align-items:center;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:transparent;padding:12px 16px}
.trow:last-child{border-bottom:0}
.trow:hover{background:var(--surface2)}
.tid{font-variant-numeric:tabular-nums;color:var(--muted);font-size:.84rem}
.ttl strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ttl small{color:var(--muted)}
.tasg{font-size:.88rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.over{color:var(--s-open);font-weight:600;font-size:.8rem}

/* ticket detail */
.tdetail{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:20px;align-items:start}
.thead{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}
.thead .meta-line{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.tdesc{white-space:pre-wrap;line-height:1.6}
.meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 20px;margin:0}
.meta dt{color:var(--muted);font-size:.84rem}.meta dd{margin:0;font-weight:550}
.progress{height:8px;background:var(--surface2);border-radius:4px;overflow:hidden;margin-top:6px}
.progress i{display:block;height:100%;background:var(--s-progress)}
.thread{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.ev{display:flex;gap:10px;align-items:baseline;color:var(--muted);font-size:.88rem}
.ev::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--line);flex:none;transform:translateY(-1px)}
.cm{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--surface)}
.cm.staff{border-left:3px solid var(--brand)}
.cm.int{background:color-mix(in srgb,var(--s-hold) 11%,transparent);border-color:color-mix(in srgb,var(--s-hold) 45%,transparent)}
.cm header{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;margin-bottom:6px;font-size:.88rem}
.cm header b{font-weight:650}
.cm p{white-space:pre-wrap}
.who-tag{color:var(--muted);font-weight:500}
.upd{display:flex;flex-direction:column;gap:14px;position:sticky;top:calc(env(safe-area-inset-top,0px) + 74px)}
.upd output{font-weight:700;color:var(--text);margin-left:6px}
.upd input[type=range]{padding:0;border:0;background:transparent;accent-color:var(--brand)}
.hint{color:var(--moon);font-size:.84rem;font-weight:500}
.seg{display:flex;gap:6px;flex-wrap:wrap;border:0;padding:0;margin:0}
.seg label{position:relative}
.seg input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer}
.seg span{display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);border-radius:8px;padding:8px 14px;font-weight:600;background:var(--surface)}
.seg input:checked+span{border-color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand);background:color-mix(in srgb,var(--brand) 10%,transparent)}
.seg input:focus-visible+span{outline:2px solid var(--brand);outline-offset:2px}
.form{max-width:680px}

/* calendar */
.calbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.calbar .ttl2{flex:1;min-width:200px}
.calbar .ttl2 h2{font-size:1.5rem}
.calbar .ttl2 span{color:var(--moon);font-weight:600}
.callayout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:20px;align-items:start}
.cal{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.cal .wd,.cal .days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}
.cal .wd div{padding:8px 0;text-align:center;font-size:.84rem;color:var(--muted);border-bottom:1px solid var(--line);font-weight:600}
.cell{position:relative;min-height:84px;border:0;border-right:1px solid var(--line);border-bottom:1px solid var(--line);background:transparent;padding:8px;text-align:left;display:flex;flex-direction:column;gap:2px;align-items:flex-start}
.cell:nth-child(7n){border-right:0}
.cell b{font-family:var(--f-display);font-size:1.25rem;font-weight:650;line-height:1}
.cell small{color:var(--moon);font-size:.78rem}
.cal.hmode .cell b{color:var(--moon)}.cal.hmode .cell small{color:var(--muted)}
.cell.out{opacity:.4}
.cell:hover{background:var(--surface2)}
.cell.istoday b{background:var(--brand);color:var(--brand-ink);border-radius:6px;padding:2px 6px;margin:-2px -4px}
.cell.sel{box-shadow:inset 0 0 0 2px var(--brand)}
.dots{margin-top:auto;display:flex;gap:4px;align-items:center;font-size:.76rem;color:var(--muted)}
.dots i{width:8px;height:8px;border-radius:50%}
.dots .d-c{background:var(--s-progress)}
.dots .d-d{border:2px solid var(--sun);width:9px;height:9px}
.dots em{font-style:normal;font-weight:700}
.dayrow{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:transparent;padding:10px 0}
.dayrow:last-child{border-bottom:0}
.dayrow small{color:var(--muted);display:block}

/* audit & accounts */
.tbl{width:100%;border-collapse:collapse;font-size:.9rem}
.tbl th{text-align:left;color:var(--muted);font-weight:600;font-size:.84rem;padding:8px 10px;border-bottom:1px solid var(--line)}
.tbl td{padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.tbl tr:last-child td{border-bottom:0}
.scroll{overflow-x:auto}
.act{display:inline-block;border-radius:6px;padding:1px 8px;background:var(--surface2);font-size:.82rem;font-weight:600;white-space:nowrap}
.act.bad{background:color-mix(in srgb,var(--s-open) 14%,transparent);color:var(--s-open)}

/* toasts */
#toasts{position:fixed;right:14px;top:calc(env(safe-area-inset-top,0px) + 66px);display:flex;flex-direction:column;gap:8px;z-index:60;width:min(360px,calc(100vw - 28px))}
.toast{text-align:left;border:1px solid var(--line);border-left:4px solid var(--brand);background:var(--surface);color:var(--text);border-radius:10px;padding:11px 14px;box-shadow:0 10px 30px rgba(0,0,0,.2);animation:tin .22s ease-out}
.toast.warn{border-left-color:var(--s-hold)}.toast.bad{border-left-color:var(--s-open)}.toast.new{border-left-color:var(--s-open)}
@keyframes tin{from{transform:translateY(-8px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.toast{animation:none}}

.acctlayout{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;align-items:start}
[hidden]{display:none!important}
.fab,.actbar,.grab,.sheet-bd{display:none}
.content.enter{animation:fadein .18s ease-out}
@keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
@keyframes slp{from{transform:translateX(-24px);opacity:.3}to{transform:none;opacity:1}}
@keyframes sln{from{transform:translateX(24px);opacity:.3}to{transform:none;opacity:1}}
.cal.sl-p{animation:slp .22s ease-out}.cal.sl-n{animation:sln .22s ease-out}
.cm.me{background:color-mix(in srgb,var(--brand) 8%,var(--surface))}
@media (prefers-reduced-motion:reduce){.content.enter,.cal.sl-p,.cal.sl-n,.sheet.open,.bellpanel,.sheet-bd{animation:none!important}}
.hsrow{display:flex;gap:8px;align-items:flex-end;margin-bottom:8px}.hsrow .fld{flex:1}details.hs summary{cursor:pointer}
.shell>div{min-width:0}
html,body{max-width:100%;overflow-x:clip}
@media (max-width:1020px){
 .trow{grid-template-columns:136px minmax(0,1fr) 100px 90px}
 .trow .tasg,.trow .tdt{display:none}
 .tdetail,.callayout,.acctlayout{grid-template-columns:1fr}
 .upd{position:static}
}
@media (max-width:820px){
 .auth{grid-template-columns:1fr}
 .hero{padding:28px 22px;gap:24px}
 .twin .num{font-size:4.4rem}
 .shell{grid-template-columns:minmax(0,1fr)}
 .nav{position:fixed;left:0;right:0;bottom:0;top:auto;height:auto;flex-direction:row;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px));z-index:25;gap:0;border-top:1px solid rgba(255,255,255,.1)}
 .nav .brand,.nav .sp,.nav .who,.nav .nv-sec-h{display:none}
 .nav button.nv{flex-direction:column;gap:2px;font-size:.7rem;padding:6px 8px;flex:1;align-items:center;text-align:center}
 .nav button.nv.on{box-shadow:none}
 .content{padding-bottom:96px}
 .top{padding:8px 12px}
 .today .full{display:none}
 .grid2,.grid3{grid-template-columns:1fr}
 .strip-leg{grid-template-columns:repeat(3,1fr)}
 .meta{grid-template-columns:1fr}
 .cell{min-height:62px;padding:5px}
 .cell small{font-size:.7rem}.dots em{display:none}
 .bar{grid-template-columns:96px 1fr 24px}
 .whoname{display:none}
 input,select,textarea{font-size:16px;padding:12px}
 .btn{min-height:44px}.btn.sm{min-height:38px}
 .icon-btn{width:44px;height:44px}
 .top{flex-wrap:wrap;row-gap:0;padding:8px 8px 6px 14px}
 .top h1{order:1;font-size:1.2rem}
 .top .bellwrap,.top .icon-btn,.top .lang-btn{order:2}
 .today{order:3;flex:1 1 100%;justify-content:space-between;font-size:.8rem;padding:6px 0 2px;border-top:1px solid var(--line);margin-top:4px;gap:8px}
 .nav .nv-new{display:none}
 .nav button.nv{min-height:54px;border-radius:12px}
 .nav button.nv svg.i{width:22px;height:22px}
 .fab{display:grid;place-items:center;position:fixed;right:16px;bottom:calc(78px + env(safe-area-inset-bottom,0px));width:58px;height:58px;border-radius:50%;border:0;background:var(--brand);color:var(--brand-ink);box-shadow:0 8px 24px rgba(0,0,0,.35);z-index:28}
 .fab svg.i{width:26px;height:26px;stroke-width:2.2}
 .fab:active,.btn:active,.trow:active,.stat:active,.cell:active,.nt:active,.chip:active,.attn:active,.nav button.nv:active{transform:scale(.96);transition:transform .08s}
 .trow{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"id pill" "ttl ttl" "prio asg";gap:6px 10px;padding:14px 14px 14px 12px}
 .trow .tid{grid-area:id}.trow .ttl{grid-area:ttl}.trow .pill{grid-area:pill;justify-self:end}.trow .prio{grid-area:prio}
 .trow .tasg{grid-area:asg;display:block;justify-self:end;color:var(--muted)}
 .trow .tdt{display:none}
 .ttl strong{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
 .tlist{border:0;background:transparent;display:flex;flex-direction:column;gap:10px;overflow:visible}
 .tlist .trow{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--c);border-radius:12px}
 .filters.chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow:visible;margin-inline:0;padding:0}
 .filters.chips::-webkit-scrollbar{display:none}
 .chip{padding:11px 2px;text-align:center;white-space:nowrap;font-size:.8rem;min-width:0;letter-spacing:-.01em}
 .filters select{flex:1}
 .stat{padding:12px 10px}.stat b{font-size:1.7rem}
 .sheet-bd{display:block;position:fixed;inset:0;background:rgba(5,12,20,.55);z-index:44;animation:fadein .15s}
 .sheet.open{display:block;position:fixed;left:0;right:0;bottom:0;z-index:45;max-height:88vh;overflow:auto;background:var(--surface);border:0;border-radius:20px 20px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.35);padding:0 16px calc(18px + env(safe-area-inset-bottom,0px));animation:up .24s ease-out;overscroll-behavior:contain}
 .sheet:not(.open){display:none}
 .sheet.open .panel{border:0;padding:0;background:transparent}
 .grab{display:block;width:100%;padding:10px 0 12px;position:sticky;top:0;background:var(--surface);z-index:1}
 .grab::before{content:"";display:block;width:42px;height:5px;border-radius:3px;background:var(--line);margin:0 auto}
 .bellpanel{position:fixed;left:0;right:0;bottom:0;top:auto;width:auto;max-height:78vh;border-radius:20px 20px 0 0;border:0;z-index:50;animation:up .24s ease-out;padding-bottom:env(safe-area-inset-bottom,0px)}
 .bellpanel .grab{padding-bottom:4px}
 .nt{padding:14px 16px}
 .actbar{display:flex;gap:8px;position:sticky;bottom:calc(68px + env(safe-area-inset-bottom,0px));margin-top:14px;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.18);z-index:20}
 .actbar .btn{flex:1;padding-inline:8px}
 .cm.me{margin-left:22px}.cm:not(.me):not(.int){margin-right:22px}
 #toasts{top:auto;bottom:calc(150px + env(safe-area-inset-bottom,0px));right:12px;left:12px;width:auto}
 .nav button.nv.nv-new{display:none}
 .nav button.nv{min-width:0;white-space:nowrap;font-size:.68rem;padding:6px 2px}
 .nav button.nv span{overflow:hidden;text-overflow:ellipsis;max-width:100%}
 .top h1{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .icon-btn{width:40px;height:40px}
 .today{flex-wrap:wrap;gap:4px 12px}
 h1{font-size:1.45rem}
 .page-h{justify-content:flex-start;gap:10px;margin-bottom:14px}
 .page-h>div{min-width:0;flex-wrap:wrap}
 #content[data-view="tickets"] .page-h h1,#content[data-view="new"] .page-h h1,#content[data-view="audit"] .page-h h1,#content[data-view="accounts"] .page-h h1{display:none}
 .content{padding:14px 14px 100px}
 .panel{padding:14px}.form{max-width:none}
 .filters .q{flex:1 1 100%}
 .kpi b{font-size:1.25rem}.kpi span{font-size:.78rem}
 .stat b{font-size:1.5rem}
 .strip-leg{grid-template-columns:repeat(3,minmax(0,1fr))}
 .bar{grid-template-columns:92px minmax(0,1fr) 24px}
 .attn{font-size:.92rem}
 .cm header{flex-wrap:wrap}
 .thead h1,.ttl strong,.meta dd,.tdesc{overflow-wrap:anywhere}
 .thead h1{font-size:1.3rem}
 .cell b{font-size:1.05rem}
 .cell small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .calbar .ttl2 h2{font-size:1.3rem}
 .calbar .tabs{flex:1 1 100%}
 .tbl{font-size:.84rem}
 .hsrow{flex-wrap:wrap}
 .seg span{padding:10px 12px}
 .legend{flex-wrap:wrap;gap:6px 14px}
 .dupt,.page-h .dd,.page-h .btn.primary{display:none}
 .strip{padding:14px 8px}.stat{padding:10px 4px}.stat span{font-size:.76rem;gap:4px;white-space:nowrap}
 .meta{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .fab{width:52px;height:52px}
}
@media (max-width:350px){.chip{white-space:normal;line-height:1.15;padding:8px 2px}.stat span{white-space:normal}}
.ls{display:none}
.lang-btn{border:1px solid var(--line);background:transparent;border-radius:8px;padding:6px 10px;font-weight:700;font-size:.82rem;min-height:36px}
.auth-side{position:relative;padding-top:64px}
.langsw{position:absolute;top:16px;right:16px;display:flex;gap:4px;background:var(--surface2);border-radius:10px;padding:4px}
.langsw button{border:0;background:transparent;border-radius:7px;padding:6px 12px;font-weight:600;color:var(--muted)}
.langsw button.on{background:var(--surface);color:var(--text);box-shadow:0 1px 2px rgba(0,0,0,.14)}
.attach{display:flex;flex-direction:column;gap:8px;align-items:flex-start;font-weight:400}
.attach-btn{cursor:pointer}
.thumbs{display:flex;flex-wrap:wrap;gap:8px}
.th{position:relative;width:76px;height:76px;border-radius:10px;overflow:hidden;border:1px solid var(--line);background:var(--surface2);display:grid;place-items:center;font-size:.72rem;color:var(--muted);text-align:center}
.th img{width:100%;height:100%;object-fit:cover;display:block}
.th .x{position:absolute;top:3px;right:3px;width:24px;height:24px;border-radius:50%;border:0;background:rgba(0,0,0,.62);color:#fff;font-size:16px;line-height:1;display:grid;place-items:center;padding:0}
.pics{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.pic{width:min(150px,44%);aspect-ratio:1;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:zoom-in;background:var(--surface2)}
.pic-fail{font-size:.8rem;color:var(--muted);border:1px dashed var(--line);border-radius:10px;padding:10px}
.lb{position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:90;display:grid;place-items:center;padding:12px;cursor:zoom-out}
.lb img{max-width:100%;max-height:100%;border-radius:8px}
.seg legend span{border:0;padding:0;background:none;display:inline;font-weight:600}
.alertbar{display:flex;flex-direction:column;gap:2px;width:100%;text-align:left;border:0;border-left:5px solid var(--s-open);background:color-mix(in srgb,var(--s-open) 13%,var(--surface));color:var(--text);border-radius:10px;padding:12px 14px;margin-bottom:14px}
.alertbar b{color:var(--s-open)}.alertbar span{font-size:.88rem;color:var(--muted)}
.thead .tid{font-size:1rem;font-weight:700;color:var(--brand);letter-spacing:.02em}
.rp-sheet .bar{grid-template-columns:150px minmax(0,1fr) 28px}
.rp-controls summary{cursor:pointer;font-size:1.02rem}
.rp-controls .fld,.rp-controls .stack>*,.rp-grid>*{min-width:0}
.rp-controls input,.rp-controls select{max-width:100%}
.chiprow{display:flex;flex-wrap:wrap;gap:8px}
.rp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
.rp-checks{display:flex;flex-wrap:wrap;gap:10px 18px}
.rp-actions{display:flex;flex-wrap:wrap;gap:8px}
.rp-sheet{--surface:#fff;--surface2:#EDF1E7;--line:#D6DBC9;--text:#13241A;--muted:#55665A;--brand:#1D8A3A;--moon:#1A7A38;--sun:#7C6A2E;--gold:#A89464;--s-open:#BE3B2A;--s-progress:#2160C4;--s-hold:#9A6A00;--s-purchase:#7B45B5;--s-resolved:#247A4C;--s-closed:#5F6E7E;background:#fff;color:var(--text);border:1px solid var(--line);border-radius:12px;padding:28px;max-width:980px;margin:16px auto 0}
.rp-head{display:grid;grid-template-columns:68px minmax(0,1fr) auto;gap:16px;align-items:center;padding-bottom:14px;border-bottom:3px solid var(--gold)}
.rp-head img{width:68px;height:68px;border-radius:50%;border:2px solid var(--gold)}
.rp-head h1{font-size:1.5rem;color:#0E3B22;margin-bottom:4px}
.rp-head p{font-size:.88rem}
.rp-gen{text-align:right;font-size:.82rem;color:var(--muted)}
.rp-sec{margin-top:22px}
.rp-sec h2{font-size:1.05rem;color:#0E3B22;padding-bottom:6px;border-bottom:1px solid var(--line);margin-bottom:12px}
.rp-2 .rp-sec h2,.rp-2>div>h2{font-size:1.05rem;color:#0E3B22;padding-bottom:6px;border-bottom:1px solid var(--line);margin-bottom:12px}
.rp-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.rp-kpi{border:1px solid var(--line);border-left:5px solid var(--c);border-radius:8px;padding:10px 12px;background:#fff}
.rp-kpi b{display:block;font-family:var(--f-display);font-size:1.6rem;line-height:1.15;overflow-wrap:anywhere}
.rp-kpi span{color:var(--muted);font-size:.84rem}
.rp-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px}
.rp-donut{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.rp-leg{display:flex;flex-direction:column;gap:6px;font-size:.9rem}
.rp-leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:8px}
.rp-leg b{margin-left:8px}
.mix{display:flex;height:10px;border-radius:5px;overflow:hidden;background:var(--surface2);min-width:90px}
.mix i{display:block;height:100%}
.gb{display:grid;grid-template-columns:130px minmax(0,1fr);gap:4px 10px;align-items:center;margin-bottom:10px;font-size:.88rem}
.gbar{display:flex;align-items:center;gap:8px;margin:2px 0}
.gbar i{display:block;height:10px;border-radius:5px;min-width:2px}
.gbar em{font-style:normal;font-size:.78rem;color:var(--muted);white-space:nowrap}
.rp-tbl{width:100%;border-collapse:collapse;font-size:.84rem}
.rp-tbl th{text-align:left;color:var(--muted);font-weight:600;padding:6px 8px;border-bottom:2px solid var(--line)}
.rp-tbl td{padding:6px 8px;border-bottom:1px solid var(--line);vertical-align:top}
.rp-tbl .num{text-align:right;font-variant-numeric:tabular-nums}
.rp-tbl tr.rp-detail td{color:var(--muted);font-size:.78rem;padding-top:0;background:#FAFBF7;overflow-wrap:anywhere;white-space:normal}
.rp-tbl .hj{color:var(--moon);font-size:.9em}
.rp-tbl th.num,.rp-tbl td.num{width:68px}
.rpd{table-layout:fixed}.rpd th{font-size:.74rem}.rpd th.num,.rpd td.num{width:58px;padding-left:2px;padding-right:6px}
.rp-tech{border:1px solid var(--line);border-radius:10px;padding:14px;margin-bottom:12px}
.rp-foot{margin-top:24px;padding-top:10px;border-top:1px solid var(--line);color:var(--muted);font-size:.8rem;display:flex;justify-content:space-between;gap:10px}
@page{size:A4;margin:12mm}
@media print{
 .nav,.top,.fab,.actbar,#toasts,.noprint,.sheet-bd{display:none!important}
 .shell{display:block}
 .content{padding:0;max-width:none}
 :root,:root[data-theme]{color-scheme:light!important}
 html,body{background:#fff!important;color:#13241A!important;overflow:visible!important;max-width:none!important}
 body::before{display:none}
 :root{padding:0!important}
 *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
 .rp-sheet{border:0;border-radius:0;padding:0 3px 0 1px;margin:0;max-width:none}
 .rp-sec,.rp-tech{break-inside:avoid}
 .rp-tbl tr{break-inside:avoid}
 .rp-sheet .scroll{overflow:visible}
}
@media screen and (max-width:820px){
 .nav .lf{display:none}.nav .ls{display:inline}
 .rp-sheet{padding:14px;margin-top:12px}
 .rp-head{grid-template-columns:48px minmax(0,1fr)}
 .rp-head img{width:48px;height:48px}
 .rp-head h1{font-size:1.2rem}
 .rp-gen{grid-column:1/-1;text-align:left}
 .rp-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
 .rp-2{grid-template-columns:1fr}
 .gb{grid-template-columns:1fr}
 .chiprow .chip{padding:9px 12px;font-size:.84rem;white-space:nowrap}
 #content[data-view="reports"] .page-h{display:none}
 .nav button.nv{font-size:.64rem}
}
@keyframes riseIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes spinSlow{to{transform:rotate(360deg)}}
@keyframes rip{to{transform:scale(2.6);opacity:0}}
.hero .brand,.hero .greetrow,.twin,.hero p.lead{animation:riseIn .6s ease both}
.hero .greetrow{animation-delay:.05s}.twin{animation-delay:.15s}.hero p.lead{animation-delay:.3s}
.hero::after{animation:spinSlow 120s linear infinite}
.auth-card{animation:riseIn .6s .2s ease both}
.greetrow{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.greet{font-family:var(--f-display);font-size:1.15rem;font-weight:650}
.clock{font-variant-numeric:tabular-nums;color:#E3F4D8;font-size:.95rem}
.msbtn{position:relative;overflow:hidden;gap:10px;min-height:52px;font-size:1.05rem;transition:transform .15s,box-shadow .2s,filter .2s}
.msbtn:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.35)}
.msbtn:active{transform:scale(.97)}
.msbtn .ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.5);transform:scale(0);animation:rip .6s ease-out;pointer-events:none}
@media (prefers-reduced-motion:reduce){.hero *,.hero::after,.auth-card,.msbtn,.msbtn .ripple{animation:none!important;transition:none!important}}
@media (max-width:820px){
 .auth{height:calc(100vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));min-height:0;grid-template-rows:minmax(0,1fr) auto;overflow:hidden}
 .hero{padding:18px 22px 14px;gap:8px;min-height:0;justify-content:space-between}
 .hero .brand{font-size:1.05rem}.hero .brand .mark{width:34px;height:34px}
 .twin .num{font-size:clamp(3rem,15vw,4.4rem)}
 .twin .lab{font-size:.95rem;margin-top:4px}.twin .tag{font-size:.8rem}
 .hero p.lead{font-size:.88rem;max-width:none;line-height:1.35}
 .auth-side{padding:12px 20px 18px;display:block;overflow-y:auto;position:relative}
 .langsw{position:static;margin:0 0 10px auto;width:max-content}
 .auth-card{gap:12px;width:100%}.auth-card h2{font-size:1.25rem}.auth-card p{font-size:.9rem}
}
@media (max-width:820px) and (max-height:700px){.hero p.lead{display:none}}
@media (max-width:820px) and (max-height:600px){.greetrow{display:none}}
.hero .clock{font-size:1.2rem;font-weight:700;color:#fff;letter-spacing:.02em}
.today .clk{display:flex;align-items:center;gap:6px;font-variant-numeric:tabular-nums;white-space:nowrap}
.gwrap{max-width:1000px}
#gtoc-btn{display:none}
.gbody{display:flex;gap:26px;align-items:flex-start}
.gtoc{flex:none;width:250px;position:sticky;top:12px;max-height:calc(100vh - 90px);overflow:auto;padding-right:4px}
.gsec{margin-bottom:16px}
.gsec-h{font-size:.72rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);font-weight:700;padding:4px 12px;margin-bottom:2px}
.gitem{display:block;width:100%;text-align:left;border:0;background:transparent;padding:7px 12px 7px 15px;margin:1px 0;border-left:2px solid var(--line);border-radius:0 8px 8px 0;font-size:.9rem;color:var(--text);cursor:pointer;line-height:1.3}
.gitem:hover{background:var(--surface2)}
.gitem.on{border-left-color:var(--brand);background:color-mix(in srgb,var(--brand) 10%,transparent);color:var(--brand);font-weight:700}
.gtoc-bd{display:none}
.gdoc{flex:1;min-width:0;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:26px;animation:riseIn .3s ease both}
.gcrumb{font-size:.78rem;color:var(--muted);margin-bottom:12px}
.gcrumb span{margin:0 7px;opacity:.6}



.gicon{width:56px;height:56px;border-radius:16px;background:color-mix(in srgb,var(--brand) 15%,transparent);color:var(--brand);display:grid;place-items:center;margin:10px 0 12px}
.gicon svg.i{width:28px;height:28px}
.gdoc h2{font-size:1.35rem;margin-bottom:8px}
.gdoc p{line-height:1.6}
.gfoot{display:flex;gap:12px;margin-top:28px;border-top:1px solid var(--line);padding-top:18px}
.gprevnext{flex:1;text-align:left;border:1px solid var(--line);background:var(--surface2);border-radius:10px;padding:10px 14px;font-size:.78rem;color:var(--muted);cursor:pointer}
.gprevnext b{display:block;font-size:.92rem;color:var(--text);font-weight:600;margin-top:2px;line-height:1.25}
.gprevnext.right{text-align:right}
.gprevnext:hover{background:var(--line)}
@media screen and (max-width:820px){.nav button.nv.nv-gstaff{display:none}#content[data-view="guide"] .page-h h1{display:none}
#gtoc-btn{display:inline-flex}
.gbody{display:block}
.gtoc{position:fixed;top:0;left:0;bottom:0;width:82vw;max-width:300px;background:var(--bg);z-index:70;box-shadow:0 0 30px rgba(0,0,0,.35);transform:translateX(-100%);transition:transform .25s ease;padding:16px 12px;max-height:none;overflow:auto}
.gtoc.open{transform:translateX(0)}
.gtoc-bd{display:block;position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:65;opacity:0;pointer-events:none;transition:opacity .2s}
.gtoc-bd.open{opacity:1;pointer-events:auto}}
.wa{display:inline-block;margin-left:6px;padding:2px 9px;border-radius:999px;background:color-mix(in srgb,#25D366 20%,transparent);color:var(--text);font-size:.8rem;font-weight:650;text-decoration:none}
.wa.call{background:var(--surface2)}
.phone{font-variant-numeric:tabular-nums}
.tmeta{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin-top:6px;font-size:.84rem}
.tmeta .cat{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--brand) 14%,transparent);color:var(--brand);font-weight:600}
.tmeta .cat svg.i{width:15px;height:15px}
.tmeta .when{display:inline-flex;align-items:center;gap:5px;color:var(--muted)}
.tmeta .when svg.i{width:14px;height:14px}
@media (min-width:1021px){.tmeta .when{display:none}}
.act{padding:0;overflow:hidden}
.composer{padding:14px;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:10px}
.composer textarea{min-height:54px;border-radius:10px}
.composer:has(.vis option[value="1"]:checked) textarea{background:color-mix(in srgb,var(--s-hold) 12%,var(--surface));border-color:var(--s-hold)}
.crow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.crow .vis{width:auto;padding:8px 10px;font-weight:600}
.crow .clip{cursor:pointer}
.tickbox{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:.9rem;color:var(--muted);position:relative}
.tickbox input{position:absolute;opacity:0;width:1px;height:1px}
.tickbox .bx{width:22px;height:22px;border-radius:6px;border:2px solid var(--muted);background:var(--surface);flex:none;display:grid;place-items:center;transition:background .15s,border-color .15s}
.tickbox input:checked+.bx{background:var(--brand);border-color:var(--brand)}
.tickbox input:checked+.bx::after{content:"";width:6px;height:11px;border:solid var(--brand-ink);border-width:0 2.5px 2.5px 0;transform:rotate(45deg) translate(-1px,-1px)}
.tickbox input:checked~.sw-t{color:var(--text);font-weight:600}
.tickbox input:focus-visible+.bx{outline:2px solid var(--brand);outline-offset:2px}
.switch{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:.9rem;color:var(--muted);position:relative}
.switch input{position:absolute;opacity:0;width:1px;height:1px}
.switch .sl{width:40px;height:22px;border-radius:11px;background:var(--line);position:relative;transition:background .2s;flex:none}
.switch .sl::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}
.switch input:checked+.sl{background:var(--brand)}
.switch input:checked+.sl::after{transform:translateX(18px)}
.switch input:focus-visible+.sl{outline:2px solid var(--brand);outline-offset:2px}
.crow .send{margin-left:auto;min-width:64px}
.acttabs{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 8px 0 4px;border-bottom:1px solid var(--line)}
.acttabs [role=tablist]{display:flex;gap:2px;overflow-x:auto}
.acttabs [role=tab]{border:0;background:none;padding:12px 10px;font-weight:600;color:var(--muted);border-bottom:3px solid transparent;white-space:nowrap}
.acttabs [role=tab].on{color:var(--text);border-bottom-color:var(--text)}
.acttabs .n{font-size:.75rem;color:var(--muted);font-weight:500}
.alist{list-style:none;margin:0;padding:10px;display:flex;flex-direction:column;gap:8px}
.ai{display:grid;grid-template-columns:40px minmax(0,1fr);gap:12px;padding:12px;border-radius:10px}
.ev2{background:var(--surface2)}
.cm2.int{background:color-mix(in srgb,var(--s-hold) 12%,transparent)}
.av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;font-size:.95rem;overflow:hidden}
.av-logo{background:#fff;border:1px solid var(--line)}.av-logo img{width:100%;height:100%;object-fit:contain}
.ah{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}
.ah time{color:var(--muted);font-size:.85rem}
.ah .tag{font-size:.72rem;font-weight:700;padding:1px 8px;border-radius:999px;background:var(--surface2);color:var(--muted)}
.ah .tag.int{background:color-mix(in srgb,var(--s-hold) 22%,transparent);color:var(--s-hold)}
.ev-s{color:var(--muted);margin-top:2px}.ev-s b{color:var(--text)}
.ct{white-space:pre-wrap;margin-top:4px;line-height:1.55;overflow-wrap:anywhere}
.alist .ai,.alist .ai p,.alist .ai div{white-space:normal}
.alist .ai .ct{white-space:pre-wrap}
.alist .ev2{background:color-mix(in srgb,var(--text) 5%,transparent)}
.trow.has-new{box-shadow:0 0 0 2px color-mix(in srgb,var(--s-open) 60%,transparent)}
.nbadge{display:inline-flex;align-items:center;gap:6px;font-size:.74rem;font-weight:800;color:#fff;background:var(--s-open);border-radius:999px;padding:2px 10px;margin-bottom:6px;width:max-content;letter-spacing:.02em}
.nbadge i{width:7px;height:7px;border-radius:50%;background:#fff;animation:nbpulse 1.4s infinite}
@keyframes nbpulse{0%,100%{opacity:1}50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.nbadge i{animation:none}}
.nsnip{display:block;margin-top:6px;padding:6px 10px;border-left:3px solid var(--s-open);background:color-mix(in srgb,var(--s-open) 10%,transparent);border-radius:6px;font-size:.84rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);font-weight:400}
.nav button.nv{position:relative}
.nbn{min-width:18px;height:18px;border-radius:9px;background:var(--s-open);color:#fff;font-size:.7rem;font-weight:800;display:inline-grid;place-items:center;padding:0 5px;margin-left:auto}
@media screen and (max-width:820px){.nbn{position:absolute;top:2px;left:calc(50% + 6px);margin:0}}
.aulist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;max-width:900px}
.au-day{margin:12px 2px 0;font-weight:700;font-family:var(--f-display);display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
.au-day:first-child{margin-top:0}
.au-day small{color:var(--moon);font-weight:500;font-family:var(--f-body)}
.au{--kc:var(--s-closed);background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--kc);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}
.au.k-auth{--kc:var(--s-progress)}.au.k-tkt{--kc:var(--s-resolved)}.au.k-cmt{--kc:var(--brand)}.au.k-acct{--kc:var(--s-hold)}.au.k-mail{--kc:var(--sun)}.au.k-bad{--kc:var(--s-open)}
.au .act{background:color-mix(in srgb,var(--kc) 16%,transparent);color:var(--kc);white-space:normal}
.au-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.au-top time{color:var(--muted);font-size:.85rem;font-variant-numeric:tabular-nums;flex:none;white-space:nowrap}
.au-who{display:flex;gap:10px;align-items:center;min-width:0}
.au-who>div{min-width:0;overflow-wrap:anywhere}
.av.sm{width:32px;height:32px;font-size:.8rem;flex:none}
.au-row{display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px;font-size:.9rem;overflow-wrap:anywhere}
.au-row .lbl{color:var(--muted)}
.acf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px}
.acf .q{grid-column:1/-1}
.acf select{min-width:0}
.plist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.pc{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}
.pc.off{opacity:.72}
.pc-top{display:flex;gap:12px;align-items:center;min-width:0}
.pc-id{min-width:0;overflow-wrap:anywhere}
.pc-tags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.pc-phone{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.pc-acts{display:flex;flex-wrap:wrap;gap:6px;border-top:1px solid var(--line);padding-top:10px}
.pc-acts .btn{flex:1 1 auto}
.pc-acts .danger{color:var(--s-open)}
.pill.rp-admin{--c:var(--s-hold)}.pill.rp-technician{--c:var(--s-progress)}.pill.rp-user{--c:var(--s-closed)}.pill.rp-supervisor{--c:#9b7be0}
.acct-add summary{display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-family:var(--f-display);font-weight:700;font-size:1.1rem;list-style:none}
.acct-add summary::-webkit-details-marker{display:none}
.acct-add.only-m{display:none;margin-bottom:12px}
@media (max-width:1020px){.acct-add.only-m{display:block}.acct-add.only-d{display:none}.acf{grid-template-columns:repeat(2,minmax(0,1fr))}.acf select:last-child{grid-column:1/-1}}
.nt-id{display:block;font-weight:700;color:var(--muted);font-size:.8rem;letter-spacing:.02em}
.nt-l{display:block;font-weight:600;font-size:1.02rem;margin-top:2px}
.nt-sub{display:block;color:var(--muted);font-size:.85rem;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nt small{margin-top:4px}
.tmeta .cat{white-space:normal;line-height:1.25;max-width:100%;border-radius:14px}
.tmeta .cat span{overflow-wrap:anywhere}
.tmeta .cat svg.i{flex:none}
.ttl .kv{display:block;margin-top:2px;overflow-wrap:anywhere}
.ttl .kv .k{color:var(--muted);font-weight:500}
.ttl .kv b,.ttl .kv strong{display:inline;white-space:normal;overflow:visible;-webkit-line-clamp:unset;font-weight:700}
.ttl .kv strong{font-size:1.02rem}
.ttl>small{display:block;margin-top:2px}
.chk.big{align-items:flex-start;gap:10px;font-weight:600;line-height:1.35;font-size:.92rem}
.chk.big input{width:22px;height:22px;flex:none;margin-top:1px;accent-color:var(--brand)}
.note.ok{border-left-color:var(--s-resolved)}
.copyrow{display:flex;gap:8px;margin-top:6px}
.copyrow input{flex:1;min-width:0;font-size:.85rem}
.installbtn{margin-top:10px}
.instbar{margin-bottom:14px}
.ihelp{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:1000;display:grid;place-items:center;padding:20px}
.ihelp .ibox{background:var(--surface);color:var(--text);border-radius:16px;padding:20px;max-width:420px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.ihelp h2{margin-bottom:10px}
.ihelp ol{padding-left:22px;margin:0 0 12px;display:flex;flex-direction:column;gap:8px;line-height:1.45}
.ihelp .btn{margin-top:6px}
.idiag{margin:0 0 12px;padding:10px 12px;border-radius:10px;background:color-mix(in srgb,var(--text) 6%,transparent)}
.idiag .drow{margin:3px 0;overflow-wrap:anywhere}
.idiag .drow.ok{color:var(--s-resolved)}
.idiag .drow.no{color:var(--s-open);font-weight:700}
.splash{min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 38%,#22a846 0%,#12853a 55%,#0a5f28 100%)}
.sp-in{display:flex;flex-direction:column;align-items:center;gap:18px;animation:spin-in .45s ease both}
.sp-logo{position:relative;width:96px;height:96px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 10px 34px rgba(0,0,0,.25)}
.sp-logo img{width:84px;height:84px;object-fit:contain;border-radius:50%}
.sp-ring{position:absolute;inset:-9px;border-radius:50%;border:3px solid rgba(255,255,255,.28);border-top-color:#fff;animation:sprot 1s linear infinite}
.sp-title{margin:0;font-family:var(--f-display,inherit);font-size:1.3rem;font-weight:700;letter-spacing:.01em}
.sp-bar{width:190px;height:4px;border-radius:2px;background:rgba(255,255,255,.28);overflow:hidden}
.sp-bar i{display:block;height:100%;width:38%;border-radius:2px;background:#fff;animation:spbar 1.25s ease-in-out infinite}
.sp-text{margin:0;opacity:.88;font-size:.95rem}
@keyframes sprot{to{transform:rotate(360deg)}}
@keyframes spbar{0%{transform:translateX(-110%)}100%{transform:translateX(360%)}}
@keyframes spin-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes appin{from{opacity:0}to{opacity:1}}
#root[data-mode=app]>.shell{animation:appin .35s ease both}
#root[data-mode=auth]>*{animation:appin .3s ease both}
@media (prefers-reduced-motion:reduce){.sp-ring,.sp-bar i,.sp-in,#root[data-mode=app]>.shell,#root[data-mode=auth]>*{animation:none}}
.pick-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;font:inherit;font-weight:600;color:var(--text);background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:9px 11px;min-height:42px;cursor:pointer}
.pick-btn .pick-v{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pick-btn .pick-v.ph{color:var(--text)}
.pick-btn svg.i{width:18px;height:18px;flex:none;fill:none;stroke:var(--muted);stroke-width:2}
.pick-btn:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.pickov{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}
.pickbox{width:100%;max-width:520px;max-height:82vh;max-height:82dvh;background:var(--surface);color:var(--text);border-radius:16px 16px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom,0px);animation:pickup .22s ease both}
@keyframes pickup{from{transform:translateY(24px);opacity:.4}to{transform:none;opacity:1}}
.pickh{padding:16px 16px 10px;font-family:var(--f-display);font-weight:700;font-size:1.05rem}
.picklist{overflow:auto;padding:0 0 8px}
.pickopt{width:100%;display:grid;grid-template-columns:minmax(0,1fr) 22px;align-items:center;gap:10px;text-align:left;border:0;border-top:1px solid var(--line);background:none;color:var(--text);padding:0 16px;min-height:50px;cursor:pointer;font:inherit}
.pickopt .pt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;line-height:1.2}
.pickopt .pr{width:20px;height:20px;border-radius:50%;border:2px solid var(--muted);display:block;box-sizing:border-box}
.pickopt.on .pr{border-color:var(--brand);background:radial-gradient(circle,var(--brand) 0 45%,transparent 50%)}
.pickopt.on{background:color-mix(in srgb,var(--brand) 10%,transparent)}
.pickopt:hover,.pickopt:focus-visible{background:color-mix(in srgb,var(--text) 7%,transparent);outline:none}
@media (min-width:700px){.pickov{align-items:center}.pickbox{border-radius:16px}}
@media (prefers-reduced-motion:reduce){.pickbox{animation:none}}
.hm{font-size:.78em;font-weight:500;color:var(--muted);white-space:nowrap}
.tmeta .cat .hm{color:inherit;opacity:.75}
.secpanel{margin-bottom:14px}
.secpanel h2{margin-bottom:10px}
.srow{display:flex;gap:10px;align-items:flex-start;margin:6px 0;line-height:1.4}
.srow b{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:.8rem;color:#fff}
.srow.ok b{background:var(--s-resolved)}
.srow.no b{background:var(--s-hold)}
.idlewarn{position:fixed;left:12px;right:12px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:1100;max-width:520px;margin:0 auto;background:var(--surface);color:var(--text);border:2px solid var(--s-hold);border-radius:14px;padding:12px 14px;display:flex;gap:12px;align-items:center;justify-content:space-between;box-shadow:0 10px 36px rgba(0,0,0,.35)}
.idlewarn .iw-t{font-weight:600;line-height:1.35}
@media (display-mode: standalone){
 .auth-side{padding-bottom:calc(18px + max(env(safe-area-inset-bottom,0px),46px))}
}
@media (max-height:700px){
 .hero{padding-top:12px;padding-bottom:10px}
 .hero p.lead{font-size:.92rem}
}
.brand .bt{line-height:1.15;text-wrap:balance;min-width:0}
.hero .brand{font-size:clamp(1rem,4.7vw,1.2rem)}
.sp-title{font-size:clamp(1.15rem,5.4vw,1.5rem);line-height:1.2;text-wrap:balance;max-width:92vw;text-align:center}
.sp-in{max-width:92vw}
.top h1{min-width:0;overflow:visible;text-overflow:clip;white-space:normal;overflow-wrap:break-word;line-height:1.12;font-size:clamp(.98rem,4.5vw,1.2rem);text-wrap:balance;align-self:center}
/* ---------- login page theme ---------- */
.hero{--g1:#0E7A33;--g2:#169A3C;--g3:#2DB24F;--glow:rgba(255,214,102,.20);
 background:radial-gradient(900px 560px at 12% 6%,var(--glow),transparent 62%),radial-gradient(800px 520px at 96% 96%,rgba(0,52,26,.50),transparent 62%),linear-gradient(155deg,var(--g1) 0%,var(--g2) 48%,var(--g3) 100%)}
.hero[data-tod=morning]{--g1:#0F8A38;--g2:#25A247;--g3:#5CC25A;--glow:rgba(255,231,140,.22)}
.hero[data-tod=evening]{--g1:#0A5A38;--g2:#17793D;--g3:#B98F2A;--glow:rgba(255,190,90,.34)}
.hero[data-tod=night]{--g1:#05301D;--g2:#0A5430;--g3:#12794A;--glow:rgba(160,220,255,.16)}
.hero::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(420px circle at var(--mx,72%) var(--my,28%),rgba(255,255,255,.17),transparent 62%)}
.hero::after{translate:calc(var(--px,0)*-16px) calc(var(--py,0)*-16px)}
.hero>.orbs,.hero>.sparks{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.orbs i{position:absolute;border-radius:50%;filter:blur(46px);opacity:.9;translate:calc(var(--px,0)*var(--k,24px)) calc(var(--py,0)*var(--k,24px));transition:translate .5s ease-out;animation:orbfloat 18s ease-in-out infinite alternate}
.orbs i:nth-child(1){width:340px;height:340px;left:-90px;top:-70px;background:rgba(255,214,102,.20);--k:30px}
.orbs i:nth-child(2){width:300px;height:300px;right:-80px;top:26%;background:rgba(150,255,140,.16);--k:-22px;animation-duration:23s}
.orbs i:nth-child(3){width:380px;height:380px;left:22%;bottom:-170px;background:rgba(0,60,30,.5);--k:18px;animation-duration:27s}
.orbs i:nth-child(4){width:200px;height:200px;right:18%;top:-60px;background:rgba(255,255,255,.2);--k:-34px;animation-duration:20s}
@keyframes orbfloat{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(26px,-30px,0) scale(1.12)}}
.sparks b{position:absolute;width:5px;height:5px;border-radius:50%;background:#FFE9A3;box-shadow:0 0 10px 2px rgba(255,226,140,.8);opacity:0;animation:twinkle 5s ease-in-out infinite}
.sparks b:nth-child(1){left:9%;top:22%}.sparks b:nth-child(2){left:82%;top:14%;animation-delay:.9s}.sparks b:nth-child(3){left:64%;top:46%;animation-delay:1.8s}
.sparks b:nth-child(4){left:30%;top:68%;animation-delay:2.6s}.sparks b:nth-child(5){left:90%;top:72%;animation-delay:3.3s}.sparks b:nth-child(6){left:48%;top:12%;animation-delay:.4s}
.sparks b:nth-child(7){left:16%;top:86%;animation-delay:2.1s}.sparks b:nth-child(8){left:74%;top:88%;animation-delay:1.2s}.sparks b:nth-child(9){left:38%;top:40%;animation-delay:3.9s}.sparks b:nth-child(10){left:56%;top:78%;animation-delay:4.4s}
@keyframes twinkle{0%,100%{opacity:0;transform:scale(.5)}50%{opacity:1;transform:scale(1.25)}}
.twin .num{text-shadow:0 6px 28px rgba(0,0,0,.18)}
.twin .num{transition:transform .35s cubic-bezier(.2,.8,.2,1),text-shadow .35s}
.twin-col{transition:transform .35s cubic-bezier(.2,.8,.2,1)}
@media (hover:hover){.twin-col:hover{transform:translateY(-5px)}.twin-col:hover .num{text-shadow:0 10px 34px rgba(255,242,58,.45)}}
.hero .brand .mark{box-shadow:0 0 0 4px rgba(255,255,255,.18);transition:box-shadow .3s,transform .3s}
.hero .brand:hover .mark{transform:rotate(-8deg) scale(1.06);box-shadow:0 0 0 7px rgba(255,214,102,.35)}
.msbtn{background:linear-gradient(135deg,#17862F,#23A647);box-shadow:0 8px 22px rgba(23,134,47,.30);border:0;color:#fff}
.msbtn::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.38),transparent);transform:skewX(-18deg);transition:left .7s ease;pointer-events:none}
.msbtn:hover::after{left:130%}
.msbtn:focus-visible{outline:3px solid rgba(255,214,102,.8);outline-offset:3px}
.welcome,.feat,.secnote{display:none}
@media (min-width:821px){
 .auth-side{position:relative;background:radial-gradient(700px 500px at 100% 0%,rgba(34,168,70,.14),transparent 60%),radial-gradient(600px 460px at 0% 100%,rgba(217,180,91,.16),transparent 60%),var(--bg)}
 .auth-side::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(14,90,40,.10) 1.2px,transparent 1.4px);background-size:26px 26px;mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent);pointer-events:none}
 .auth-card{position:relative;background:var(--surface);border-radius:24px;padding:38px 38px 30px;gap:16px;width:min(450px,100%);box-shadow:0 26px 70px rgba(10,70,32,.18),0 2px 0 rgba(255,255,255,.6) inset;border:1px solid var(--line);overflow:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
 .auth-card::before{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:linear-gradient(90deg,#17862F,#D9B45B,#23A647)}
 .auth-card:hover{transform:translateY(-4px);box-shadow:0 34px 80px rgba(10,70,32,.24)}
 .welcome{display:block}
 .welcome h2{font-size:1.9rem;letter-spacing:-.01em;margin:0}
 .welcome p{margin:4px 0 0;font-size:1rem}
 .feat{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;list-style:none;margin:8px 0 0;padding:0}
 .feat li{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:14px 8px;border-radius:14px;background:color-mix(in srgb,var(--brand) 7%,var(--surface));border:1px solid color-mix(in srgb,var(--brand) 14%,transparent);font-size:.82rem;font-weight:600;line-height:1.2;transition:transform .25s,box-shadow .25s,background .25s;animation:riseIn .6s ease both}
 .feat li:nth-child(1){animation-delay:.45s}.feat li:nth-child(2){animation-delay:.55s}.feat li:nth-child(3){animation-delay:.65s}
 .feat li:hover{transform:translateY(-4px);box-shadow:0 12px 26px rgba(14,90,40,.16);background:color-mix(in srgb,var(--brand) 14%,var(--surface))}
 .feat .fi{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#17862F,#2DB24F);transition:transform .3s}
 .feat li:hover .fi{transform:rotate(-10deg) scale(1.1)}
 .feat .fi svg{width:19px;height:19px}
 .secnote{display:flex;align-items:center;justify-content:center;gap:8px;margin:2px 0 0;font-size:.82rem;color:var(--muted)}
 .secnote .sn-i svg{width:15px;height:15px;color:var(--brand)}
 .auth-card .msbtn{min-height:56px;font-size:1.08rem;border-radius:14px}
}
@media (prefers-reduced-motion:reduce){
 .orbs i,.sparks b,.feat li,.auth-card{animation:none!important;transition:none!important}
 .sparks b{opacity:.7}
}
@media (max-width:820px){.sparks{display:none}.orbs i{filter:blur(30px)}}
.hero::after{animation:none!important;transform:none!important;translate:none!important}
.hero .brand:hover .mark{transform:none}
.splash{min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px;color:#fff;background:linear-gradient(180deg,#104424 0%,#0c371f 52%,#0a2f1b 100%)}
.sp2{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;max-width:92vw;animation:spin-in .5s ease both}
.sp-orbit{position:relative;width:214px;height:214px;display:grid;place-items:center}
.sp-emblem{position:relative;z-index:2;width:148px;height:148px;border-radius:50%;object-fit:cover;background:#fff;box-shadow:0 0 0 6px #a8986f,0 0 0 10px #607927,0 12px 36px rgba(0,0,0,.45);animation:spemblem .8s cubic-bezier(.2,.9,.3,1.15) both,spbreathe 3.4s ease-in-out .8s infinite}
.sp-title{margin:8px 0 0;font-family:var(--f-display,inherit);font-weight:800;font-size:clamp(1.1rem,5.2vw,1.9rem);line-height:1.15;letter-spacing:.01em;text-wrap:balance;animation:sprise .7s .2s ease both}
.sp-sub{margin:0;color:#F8E830;font-weight:700;font-size:clamp(.85rem,3.6vw,1.05rem);letter-spacing:.03em;animation:sprise .7s .42s ease both}
@supports ((-webkit-background-clip:text) or (background-clip:text)){.sp-sub{background:linear-gradient(100deg,#F8E830 36%,#fffde6 50%,#F8E830 64%) 0 0/260% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:sprise .7s .42s ease both,spsheen 3.2s linear 1.4s infinite}}
.sp2 .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.sp-arc{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);overflow:visible}
.sp-arc circle{fill:none;stroke-linecap:round}
.sp-arc .rb{stroke:rgba(255,255,255,.14);stroke-width:1.2}
.sp-arc .rf{stroke:#e6d52e;stroke-width:2;stroke-dasharray:100;stroke-dashoffset:98;animation:spring 9s ease-out .6s forwards}
.sp-load{margin:2px 0 0;font-weight:800;font-size:.92rem;letter-spacing:.01em;color:#e9f1e9;animation:sprise .7s .7s ease both}
.sp-pct{display:inline-block;min-width:3ch;text-align:left;font-variant-numeric:tabular-nums}
.sp-wait{margin:-6px 0 0;font-size:.82rem;color:#9db3a0;animation:sprise .7s .85s ease both}
.sp-meter{width:clamp(210px,66vw,300px);height:6px;margin-top:14px;border-radius:999px;background:#414e43;overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.45);animation:sprise .7s .55s ease both}
.sp-meter i{display:block;position:relative;height:100%;width:2%;border-radius:999px;background:linear-gradient(90deg,#30b448 0%,#7dca40 40%,#c7df38 75%,#f9ed33 100%);animation:spmeter 9s ease-out .6s forwards}
.sp-meter i::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.28) 50%,transparent 70%) 0 0/230% 100%;animation:spmsheen 1.5s linear infinite}
@keyframes spmeter{0%{width:2%}25%{width:78%}100%{width:95%}}
@keyframes spmsheen{from{background-position:130% 0}to{background-position:-130% 0}}
@keyframes spring{0%{stroke-dashoffset:98}25%{stroke-dashoffset:22}100%{stroke-dashoffset:5}}
@keyframes spemblem{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes spbreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}
@keyframes spsheen{from{background-position:130% 0}to{background-position:-130% 0}}
@keyframes sprise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.sp-meter i{animation:none!important;width:60%}.sp-meter i::after{display:none}.sp-arc .rf{animation:none!important;stroke-dashoffset:40}.sp-emblem,.sp-title,.sp-sub,.sp2,.sp-meter,.sp-load,.sp-wait{animation:none!important}.sp-sub{background:none;-webkit-text-fill-color:currentColor}}

/* ===== v73: the Portal look: green gradient page, glossy green header panel, dark rounded cards ===== */
:root{--brand:#2E9B47}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#132114;--surface:#1f2a22;--surface2:#29372a;--line:#2d3a30;--text:#f2f7f2;--muted:#b4c9b6;--gold:#C9B26B;--brand:#62cf74;--brand-ink:#052410;--nav:#141f17;--nav-text:#b9cdb9;--nav-active:#2f7a35}}
:root[data-theme="dark"]{--bg:#132114;--surface:#1f2a22;--surface2:#29372a;--line:#2d3a30;--text:#f2f7f2;--muted:#b4c9b6;--gold:#C9B26B;--brand:#62cf74;--brand-ink:#052410;--nav:#141f17;--nav-text:#b9cdb9;--nav-active:#2f7a35}
body{background:linear-gradient(180deg,#e4f3e1 0%,#c3e1bf 100%) fixed;min-height:100vh}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) body{background:linear-gradient(180deg,#334d34 0%,#2a412d 30%,#1b2c1c 68%,#132114 100%) fixed}}
:root[data-theme="dark"] body{background:linear-gradient(180deg,#334d34 0%,#2a412d 30%,#1b2c1c 68%,#132114 100%) fixed}
body::before{background:#509e52}
.top{position:static;display:block;background:none;border:0;padding:0;min-height:0;margin:0;z-index:30}
.pghd{position:relative;margin:12px 12px 4px;border-radius:22px;padding:14px 14px 12px;background:linear-gradient(180deg,#4a864a 0%,#3a7440 38%,#2b5a30 70%,#244b2c 100%);border:1.5px solid rgba(214,246,205,.38);box-shadow:0 10px 26px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.35)}
.pghd::before{content:"";position:absolute;left:2px;right:2px;top:2px;height:46%;border-radius:20px 20px 60% 60%/20px 20px 24px 24px;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,0));pointer-events:none}
.ph-row{position:relative;display:flex;flex-direction:column;gap:6px}
.ph-title{min-width:0;text-align:center;padding:0}
.ph-h{font-family:var(--f-display);font-weight:800;font-size:clamp(1.1rem,5.2vw,1.9rem);letter-spacing:.01em;line-height:1.15;color:#fff;text-shadow:none;text-wrap:balance}
.ph-sub{margin-top:6px;color:#F8E830;font-weight:700;font-size:clamp(.85rem,3.6vw,1.05rem);letter-spacing:.03em;text-shadow:none}
.ph-btns{order:-1;display:flex;justify-content:flex-end;gap:5px;flex:none}
.ph-btns .bellwrap{width:34px;height:34px}
.pghd .icon-btn,.pghd .lang-btn{width:34px;height:34px;min-height:0;padding:0;border-radius:10px;border:1.5px solid rgba(255,255,255,.72);background:linear-gradient(180deg,#9bdc98,#58a85c 58%,#3f8844);color:#fff;font-weight:800;font-size:.8rem;display:inline-grid;place-items:center;box-shadow:0 3px 6px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.5)}
.pghd .lang-btn{background:linear-gradient(180deg,#d4f0c9,#9ed393 60%,#6fb468);color:#14391b}
.pghd .icon-btn:hover,.pghd .lang-btn:hover{filter:brightness(1.08);background:linear-gradient(180deg,#9bdc98,#58a85c 58%,#3f8844)}
.pghd .badge{top:-5px;right:-5px}
.ph-dates{position:relative;display:flex;gap:8px;margin-top:10px}
.ph-card{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:8px;background:rgba(16,28,19,.82);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:8px 10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
.ph-ic{flex:none;width:28px;height:28px;border-radius:8px;background:rgba(255,255,255,.1);display:grid;place-items:center;color:#ffd84a}
.ph-tx{min-width:0;display:flex;flex-direction:column;line-height:1.2}
.ph-tx small{color:#b9cdb9;font-size:.7rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ph-tx b{color:#fff;font-size:.8rem;font-weight:700;white-space:nowrap}
.ph-card:first-child{flex:.82 1 0}.ph-card:last-child:not(:first-child){flex:1.18 1 0}
.ph-clock{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;background:rgba(16,28,19,.82);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:5px 10px;color:#ffd84a;font-family:var(--f-display);font-weight:800;font-size:1.25rem;letter-spacing:.02em}
.ph-clock svg.i{color:#ffd84a}
.ph-clock span{color:#fff}.ph-clock i{font-style:normal;color:#ffd84a;font-size:.9em}.ph-clock em{font-style:normal;font-size:.55em;color:#b9cdb9;font-weight:700}
.top h1.pg-title{display:block;flex:none;margin:14px 18px 0;font-size:1.35rem;font-weight:800;color:var(--text);text-shadow:0 1px 2px rgba(0,0,0,.35);white-space:normal;overflow:visible;order:0}
:root:not([data-theme="dark"]) .top h1.pg-title{text-shadow:none}
.content{padding-top:10px}
.panel,.strip,.tlist,.cal,.au,.pc,.gdoc,.gtoc,.bellpanel{border-radius:18px;border-color:var(--line);box-shadow:0 8px 22px rgba(0,0,0,.26)}
:root:not([data-theme="dark"]) .panel,:root:not([data-theme="dark"]) .strip,:root:not([data-theme="dark"]) .tlist,:root:not([data-theme="dark"]) .cal,:root:not([data-theme="dark"]) .au,:root:not([data-theme="dark"]) .pc{box-shadow:0 6px 18px rgba(20,70,35,.16)}
.btn{border-radius:12px}
.btn.primary{background:linear-gradient(180deg,#7be08a,#3fae52);border-color:rgba(255,255,255,.55);box-shadow:0 3px 8px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.45)}
.nav{background:linear-gradient(180deg,#1b2a1f,#111a13);border-top:1px solid #2d3a30}
.nav button.nv{border-radius:14px}
.nav button.nv.on{background:linear-gradient(180deg,#63b563,#2f7a35);color:#fff;border:1px solid rgba(255,255,255,.4);box-shadow:0 3px 8px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.4)}
.fab{background:linear-gradient(180deg,#86e594,#3fae52);border:1.5px solid rgba(255,255,255,.6)}
@media (min-width:821px){.pghd{margin:16px clamp(16px,3vw,32px) 4px}.top h1.pg-title{margin-left:clamp(16px,3vw,32px)}.ph-row{display:block}.ph-btns{position:absolute;top:0;right:0}.ph-title{padding:6px 150px 0}.ph-h{font-size:1.9rem}}
@media (max-width:360px){.ph-h{font-size:1.02rem}}
@media (max-width:430px){.ph-card .ph-ic{display:none}.ph-card{padding:8px 11px}.ph-tx b{font-size:.78rem}}
@media (min-width:821px){.top h1.pg-title{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);margin:0;white-space:nowrap}}
.rp-controls input,.rp-controls select,.rp-controls textarea{box-sizing:border-box;max-width:100%}
/* ===== v80: wide screens follow the Document Storage layout (same frame, full-width content) ===== */
@media (min-width:821px){
 .shell{grid-template-columns:241px minmax(0,1fr)}
 .nav{padding:14px 12px 18px}
 .shell .nav .brand{padding:0 0 18px}
 .shell .nav .brand .mark{width:92px;height:92px;border-width:3px}
 .shell .nav button.nv{font-weight:700;font-size:1rem;padding:10px 14px;margin-bottom:6px;border-radius:12px}
 .content{max-width:none;padding:22px 28px 56px 29px}
 .pghd{margin:18px 28px 6px 29px;padding:20px 25px 22px;border-radius:28px}
 .ph-title{padding:4px 150px 0}
 .ph-h{font-size:2.3rem;line-height:1.1;letter-spacing:.005em}
 .ph-sub{font-size:1.06rem;margin-top:6px}
 .ph-btns{top:-2px;right:-6px;gap:7px}
 .pghd .icon-btn,.pghd .lang-btn{width:40px;height:40px;border-radius:11px}
 .ph-dates{gap:15px;margin-top:16px}
 .ph-card{min-height:64px;padding:8px 16px;border-radius:16px;gap:12px}
 .ph-ic{width:34px;height:34px;border-radius:10px}
 .ph-tx small{font-size:.76rem}
 .ph-tx b{font-size:1.05rem}
 .ph-clock{min-height:63px;margin-top:13px;font-size:2rem;border-radius:16px;gap:12px}
 .ph-clock em{font-size:.4em}
 .page-h h1{font-size:2.4rem;letter-spacing:-.01em}
 .page-h .muted{font-size:.95rem}
 .page-h .dd{display:none}
}

.nav .brand{justify-content:center;padding:6px 0 22px}
.nav .brand .mark{width:76px;height:76px;border-width:3px}
.cv-list{list-style:none;margin:0 0 12px;padding:0}
.cv-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}
.cv-row.off{opacity:.72}
.cv-row .av{flex:none}
.cv-id{flex:1;min-width:0}
.cv-form{display:grid;gap:10px;margin-top:10px}
.cv-form .chk{display:flex;align-items:flex-start;gap:10px;font-weight:500;line-height:1.35}
.cv-form .chk input{width:20px;height:20px;padding:0;flex:none;margin-top:1px}
.cv-form .btn{justify-self:start}
.dangerzone{margin-top:10px}
.dangerzone .btn{width:100%;justify-content:center}
:root{--nav:#F5F7F3;--nav-text:#3A4D40;--nav-active:#FFFFFF;--shadow:0 1px 2px rgba(16,24,40,.05),0 1px 1px rgba(16,24,40,.03)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--nav:#0E1D14;--nav-text:#B4CBB8;--nav-active:#1A3324;--shadow:0 1px 2px rgba(0,0,0,.4)}}
:root[data-theme="dark"]{--nav:#0E1D14;--nav-text:#B4CBB8;--nav-active:#1A3324;--shadow:0 1px 2px rgba(0,0,0,.4)}
h1,h2,h3{letter-spacing:-.02em}
.nav{background:var(--nav);border-right:1px solid var(--line);padding:18px 12px 14px;gap:2px}
.nav .brand{color:var(--text);padding:4px 8px 20px;font-size:1.05rem}
.nav .nv-sec-h{color:var(--muted);opacity:1;font-size:.68rem;letter-spacing:.09em;padding:16px 10px 6px}
.nav button.nv{color:var(--nav-text);font-size:.92rem;font-weight:500;padding:8px 10px;border-radius:8px;gap:10px}
.nav button.nv:hover{background:var(--surface2);color:var(--text)}
.nav button.nv.on{background:var(--nav-active);color:var(--text);font-weight:650;box-shadow:var(--shadow),inset 3px 0 0 var(--brand)}
.nav button.nv.nv-new{background:var(--brand);color:var(--brand-ink);font-weight:650;justify-content:center;margin:2px 0 8px;box-shadow:0 1px 2px rgba(0,0,0,.12)}
.nav button.nv.nv-new:hover{background:var(--brand);filter:brightness(1.07)}
.nav .who{color:var(--muted);border-top:1px solid var(--line);font-size:.84rem;padding:12px 10px}
.nav .who b{color:var(--text)}
.top{background:var(--surface);border-bottom:1px solid var(--line);box-shadow:none;padding:10px 28px;min-height:64px}
.top h1,.pg-title{font-size:1.9rem;font-weight:750;letter-spacing:-.025em}
.content{padding:30px clamp(18px,4vw,52px) 90px;max-width:1120px}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow)}
.btn{border-radius:8px;font-weight:600;box-shadow:var(--shadow)}
.btn:hover{background:var(--surface2)}
.btn.primary{box-shadow:0 1px 2px rgba(0,0,0,.12)}
input,select,textarea{border-radius:8px;box-shadow:var(--shadow)}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--brand) 22%,transparent)}
.pill{border-radius:6px}
.gitem.on{color:var(--brand);font-weight:650}
/* What's new page */
.callout{display:flex;gap:12px;align-items:flex-start;background:color-mix(in srgb,var(--brand) 8%,var(--surface));border:1px solid color-mix(in srgb,var(--brand) 30%,var(--line));border-radius:12px;padding:14px 16px;margin-bottom:28px}
.co-ic{width:36px;height:36px;border-radius:9px;background:var(--brand);color:var(--brand-ink);display:grid;place-items:center;flex:none}
.up-wrap{max-width:760px}
.up-rel{position:relative;padding:4px 0 30px 26px;border-left:2px solid var(--line);margin-left:6px}
.up-rel::before{content:"";position:absolute;left:-8px;top:6px;width:14px;height:14px;border-radius:50%;background:var(--surface);border:2px solid var(--line)}
.up-rel.latest::before{border-color:var(--brand);background:var(--brand)}
.up-h{display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap}
.up-t{font-size:1.4rem;margin-bottom:12px}
.up-list{margin:0;padding-left:18px;display:grid;gap:8px}
.up-list li::marker{color:var(--brand)}
/* align header, title and form on one column */
.content{margin:0 auto}
.top{flex-direction:column;align-items:stretch;gap:0;padding:0;min-height:0}
.pghd,.top>.pg-title{width:100%;max-width:1120px;margin:0 auto;box-sizing:border-box;padding-left:clamp(18px,4vw,52px);padding-right:clamp(18px,4vw,52px)}
.top>.pg-title{padding-top:4px;padding-bottom:14px;text-align:left}

/* simple audit log: one sentence per line */
.aul2{gap:0;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:4px 14px}
.aul2 .au-day{margin:0;padding:14px 0 6px;border-bottom:1px solid var(--line)}
.ar{--kc:var(--s-closed);display:grid;grid-template-columns:64px 10px minmax(0,1fr);gap:10px;align-items:start;padding:10px 0;border-bottom:1px solid var(--line)}
.ar:last-child{border-bottom:0}
.ar time{color:var(--muted);font-size:.85rem;font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:1px}
.ar-dot{width:10px;height:10px;border-radius:50%;background:var(--kc);margin-top:5px}
.ar.k-auth{--kc:var(--s-progress)}.ar.k-tkt{--kc:var(--s-resolved)}.ar.k-cmt{--kc:var(--brand)}.ar.k-acct{--kc:var(--s-hold)}.ar.k-mail{--kc:var(--sun)}.ar.k-bad{--kc:var(--s-open)}
.ar-body{min-width:0;overflow-wrap:anywhere;line-height:1.45}
.ar-sub{color:var(--muted);font-size:.88rem;margin-top:2px}

/* welcome question after a requester signs in */
.wm-bd{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:16px;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}
.wm{width:100%;max-width:440px;background:var(--surface);border:1px solid var(--line);border-top:3px solid var(--gold);border-radius:16px;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.4);animation:wmup .22s ease-out}
.wm h2{margin:0 0 6px;font-size:1.25rem;line-height:1.25}
.wm p{margin:0 0 12px}
.wm-list{list-style:none;margin:0 0 14px;padding:0;display:flex;flex-direction:column;gap:8px;max-height:30vh;overflow:auto}
.wm-list li{background:var(--surface2);border-radius:10px;padding:8px 10px;overflow-wrap:anywhere}
.wm-btns{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.wm-btns .btn{width:100%;padding:14px;font-size:1rem}
@keyframes wmup{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
@media (min-width:700px){.wm-bd{align-items:center}}
@media (prefers-reduced-motion:reduce){.wm{animation:none}}

/* technician report */
.tr-wm{max-height:92vh;overflow:auto}
.tr-card{background:var(--surface2);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.tr-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.tr-n{margin:4px 0 8px;font-size:.95rem}.tr-n b{font-size:2rem;font-family:var(--f-display);line-height:1}
.tr-bar{height:8px;border-radius:4px;background:color-mix(in srgb,var(--s-hold) 35%,transparent);overflow:hidden;margin-bottom:8px}
.tr-bar i{display:block;height:100%;background:var(--s-resolved);border-radius:4px}
.tr-chips{display:flex;gap:14px;flex-wrap:wrap;font-size:.92rem}
.tr-c{display:inline-flex;align-items:center;gap:6px}.tr-c i{width:10px;height:10px;border-radius:50%}
.tr-c.ok i{background:var(--s-resolved)}.tr-c.wait i{background:var(--s-hold)}
.tr-now{margin:4px 2px 10px}.tr-now b{font-size:1.1rem}

.tr-key{display:flex;gap:16px;margin:0 2px 10px;font-size:.88rem}
.tr-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}
.tr-cell{display:flex;flex-direction:column;gap:2px;align-items:flex-start}
.tr-cell>b{font-size:1.6rem;font-family:var(--f-display);line-height:1.1}
.tr-mini{display:flex;gap:10px;font-size:.88rem}
`;

/* ===== Theme: iPad SYSHHB (same look as tablet.syayasan.edu.bn) =====
   Green gradient page, glossy dark-green header with the crest in a white disc and a yellow line,
   light-green sidebar with a green gradient active item, white rounded cards, green gradient
   primary buttons and table headers, Arial text, bottom tab bar with a yellow line on phones.
   Everything below overrides the styles above. To go back to the old look, delete this block. */
(function () {
  var LIGHT = "--g:#146c2e;--g2:#1d8a3a;--bright:#33ac4d;--yellow:#fdf03c;--gold:#a8925a;--tint:#ecf8ee;" +
    "--bg:#f0f4ec;--surface:#fff;--surface2:#eef6ea;--line:#dbe6d8;--text:#13241a;--muted:#667085;--brand:#1d8a3a;--brand-ink:#fff;" +
    "--moon:#146c2e;--sun:#7C6A2E;--cardline:#d9e7d4;--cardsh:0 4px 16px #14532d14;" +
    "--page:linear-gradient(165deg,#f7fbef 0%,#e5f1df 55%,#d7ead3 100%);" +
    "--hd:linear-gradient(180deg,#1f7a3a 0%,#14532d 55%,#0e3f22 100%);--hdsh:inset 0 1px 0 #ffffff44,0 6px 18px #0b3d2040;" +
    "--pri:linear-gradient(180deg,#2fa04d,#1d8a3a 60%,#16722f);--prih:linear-gradient(180deg,#38b158,#22963f 60%,#1a7f34);" +
    "--pris:inset 0 1px 0 #ffffff66,0 3px 8px #14532d44;--pribd:#ffffff66;--gpi:#fff;" +
    "--navbg:linear-gradient(180deg,#fbfdf6,#eef6ea);--navon:linear-gradient(135deg,#1f8a3b,#146c2e);--navhov:#e3f1de;--navtxt:#3d4550;--sech:#7d6a37;" +
    "--btnbd:#cfdccb;--btnhov:#f1f8ee;--thbg:linear-gradient(180deg,#2fa04d,#1d8a3a);--h:#0e3f22;--inbd:#c9d9c5;--tabbg:#fff;--nav:#fbfdf6;--nav-text:#3d4550;--nav-active:#e3f1de;";
  var DARK = "--g:#62cf74;--g2:#4CC864;--bright:#33ac4d;--yellow:#fdf03c;--gold:#C9B26B;--tint:#1A3324;" +
    "--cardline:#2d3a30;--cardsh:0 8px 22px #0000004a;" +
    "--page:linear-gradient(180deg,#334d34 0%,#2a412d 30%,#1b2c1c 68%,#132114 100%);" +
    "--hd:linear-gradient(180deg,#1f7a3a 0%,#14532d 55%,#0e3f22 100%);--hdsh:inset 0 1px 0 #ffffff33,0 6px 18px #00000066;" +
    "--pri:#4CC864;--prih:#62cf74;--pris:none;--pribd:transparent;--gpi:#05200E;" +
    "--navbg:#0E1D14;--navon:linear-gradient(135deg,#2f7a35,#1f5a28);--navhov:#1A3324;--navtxt:#B4CBB8;--sech:#C9B26B;" +
    "--btnbd:#2d3a30;--btnhov:#1A3324;--thbg:#2f7a35;--h:#e5f0e6;--inbd:#2a4533;--tabbg:#12251A;";
  var css =
    "@media (prefers-color-scheme:light){:root:not([data-theme=\"dark\"]){" + LIGHT + "}}" +
    ":root[data-theme=\"light\"]{" + LIGHT + "}" +
    "@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){" + DARK + "}}" +
    ":root[data-theme=\"dark\"]{" + DARK + "}" +
    ":root{--f-display:Arial,Helvetica,sans-serif;--f-body:Arial,Helvetica,sans-serif}" +
    "html body{background:var(--page) fixed!important;min-height:100vh;color:var(--text);font-family:Arial,Helvetica,sans-serif}" +
    "body::before{background:#1f7a3a}" +
    "h1,h2,h3{font-weight:700;letter-spacing:0}" +
    "button:focus-visible,a:focus-visible{outline:2px solid var(--gold);outline-offset:1px}" +
    "input,select,textarea{border-radius:8px;border-color:var(--inbd);box-shadow:none}" +
    "input:focus,select:focus,textarea:focus{outline:0;border-color:var(--g2);box-shadow:0 0 0 3px #1d8a3a33}" +

    /* header: glossy dark green, crest in a white disc, yellow line, rounded bottom corners */
    ".top{position:static;background:none;border:0;box-shadow:none;padding:0;min-height:0}" +
    ".pghd{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 8px;max-width:none;" +
      "background:var(--hd);border:0;border-bottom:3px solid var(--yellow);border-radius:0 0 18px 18px;box-shadow:var(--hdsh);" +
      "padding:9px 16px 9px 78px;min-height:64px}" +
    ".pghd::before{content:\"\";display:block;position:absolute;left:16px;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;" +
      "background:#fff var(--logo) center/calc(100% - 4px) no-repeat;box-shadow:0 2px 6px #0005;pointer-events:none}" +
    ".ph-row{display:contents}" +
    ".ph-title{order:1;flex:1 1 200px;min-width:0;text-align:left;padding:0!important}" +
    ".ph-h{color:#fff;font-size:1.15rem!important;line-height:1.2;letter-spacing:.2px;text-shadow:0 1px 2px #0006;text-wrap:balance}" +
    ".ph-sub{margin-top:2px;color:var(--yellow);font-size:.8rem!important;letter-spacing:0;text-shadow:none}" +
    ".ph-dates{order:2;margin:0;gap:8px;flex:none}" +
    ".ph-card{flex:none!important;min-height:0;padding:4px 10px;gap:8px;background:#ffffff1f;border:1px solid #ffffff44;border-radius:10px;box-shadow:none}" +
    ".ph-ic{width:auto;height:auto;background:transparent;color:var(--yellow)}" +
    ".ph-tx small{color:#e3f3e3}.ph-tx b{color:#fff;font-size:.85rem!important}" +
    ".ph-clock{order:3;margin:0;min-height:0;padding:4px 10px;gap:6px;font-size:1rem!important;background:#ffffff1f;border:1px solid #ffffff44;border-radius:10px;color:var(--yellow)}" +
    ".ph-clock svg.i,.ph-clock i{color:var(--yellow)}.ph-clock span{color:#fff}.ph-clock em{color:#e3f3e3}" +
    ".ph-btns{order:4;position:static!important;flex:none;gap:6px}" +
    ".pghd .icon-btn,.pghd .lang-btn,.pghd .icon-btn:hover,.pghd .lang-btn:hover{width:38px;height:38px;border-radius:10px;border:1px solid #ffffff44;background:#ffffff1f;color:#fff;box-shadow:none;filter:none}" +
    ".pghd .icon-btn:hover,.pghd .lang-btn:hover{background:#ffffff38}" +
    ".top h1.pg-title{color:var(--h);text-shadow:none;margin:14px 16px 0;font-size:1.3rem}" +
    ".page-h h1{color:var(--h);font-size:28px;letter-spacing:0}" +

    /* sidebar */
    ".nav{background:var(--navbg);border-right:1px solid var(--cardline);border-top:0}" +
    ".nav .nv-sec-h{color:var(--sech)}" +
    ".nav button.nv{color:var(--navtxt);border-radius:6px;border:0;background:none}" +
    ".nav button.nv:hover:not(.on){background:var(--navhov);color:var(--navtxt)}" +
    ".nav button.nv.on{background:var(--navon);color:#fff;font-weight:700;border:0;box-shadow:0 3px 8px #14532d40}" +
    ".nav button.nv.nv-new,.nav button.nv.nv-new:hover{background:var(--pri);color:var(--gpi);border:1px solid var(--pribd);box-shadow:var(--pris)}" +
    ".nav .who{border-top:1px solid var(--cardline)}" +

    /* cards, buttons, tables, toasts */
    ".panel,.strip,.tlist,.cal,.au,.pc,.gdoc,.gtoc,.aul2,.tr-card,.wm{border-radius:16px!important;border:1px solid var(--cardline)!important;box-shadow:var(--cardsh)!important;background:var(--surface)}" +
    ".bellpanel{border-radius:16px;border:1px solid var(--cardline);box-shadow:0 16px 40px #14532d40;background:var(--surface)}" +
    ".tr-card{box-shadow:none!important}" +
    ".btn{border-radius:10px;border:1px solid var(--btnbd);background:var(--surface);box-shadow:none;padding:8px 14px;transition:background .15s,transform .05s}" +
    ".btn:hover:not([disabled]){background:var(--btnhov)}.btn:active:not([disabled]){transform:translateY(1px)}" +
    ".btn.primary,.btn.primary:hover{background:var(--pri);border:1px solid var(--pribd);color:var(--gpi);box-shadow:var(--pris);font-weight:700;filter:none}" +
    ".btn.primary:hover:not([disabled]){background:var(--prih)}" +
    ".btn.red,.btn.danger,.pc-acts .danger{color:#b42318;border-color:#f3c4bf}" +
    ".fab{background:var(--pri);color:var(--gpi);border:1.5px solid var(--pribd)}" +
    ".tbl th{background:var(--thbg);color:#fff}" +
    ".cal .wd div{background:linear-gradient(180deg,#3bb956,#2a9b45);color:#fff;border-bottom:0}" +
    ".trow:hover,.cell:hover{background:var(--navhov)}" +
    ".cell.istoday b{background:var(--navon);color:#fff}.cell.sel{box-shadow:inset 0 0 0 3px var(--gold)}" +
    ".chip.on{background:var(--navon);border-color:transparent;color:#fff}" +
    ".tabs button.on{background:var(--tint)}" +
    ".pill{border-radius:20px;font-weight:700}" +
    ".toast{background:#101828;color:#fff;border:0;border-left:4px solid var(--bright);border-radius:10px;box-shadow:0 10px 30px #0004}" +
    ".toast.warn{border-left-color:var(--s-hold)}.toast.bad,.toast.new{border-left-color:var(--s-open)}" +

    /* wide screens */
    "@media (min-width:821px){" +
      ".top{position:sticky;top:env(safe-area-inset-top,0px);z-index:30}" +
      ".shell{grid-template-columns:256px minmax(0,1fr)}" +
      ".nav .brand{display:none}" +
      ".pghd{margin:0 8px;padding:9px 24px 9px 88px;min-height:70px}" +
      ".pghd::before{left:24px;width:46px;height:46px}" +
      ".ph-h{font-size:1.3rem!important}" +
      ".content{padding:24px 28px 56px}" +
    "}" +
    /* phones: header, then a bottom tab bar with a yellow line */
    "@media (max-width:820px){" +
      ".pghd{margin:0 6px;border-radius:0 0 16px 16px;padding:8px 12px 8px 72px;min-height:64px}" +
      ".pghd::before{left:12px;top:8px;transform:none}" +
      ".ph-title{order:1;flex:1 1 0}.ph-btns{order:2}.ph-h{font-size:1rem!important}.ph-sub{font-size:.72rem!important}" +
      ".ph-dates{order:3;flex:1 1 100%;margin:0 -12px 0 -60px;padding:6px 12px 0 12px;border-top:1px solid #ffffff2e}" +
      ".ph-card{flex:1 1 0!important;padding:5px 8px}" +
      ".ph-clock{display:none}" +
      ".pghd .icon-btn,.pghd .lang-btn{width:36px;height:36px}" +
      ".page-h h1{font-size:22px}" +
      ".nav{background:var(--tabbg);border-top:3px solid var(--yellow);border-right:0;box-shadow:0 -2px 12px #0b4d3318}" +
      ".nav button.nv{color:var(--muted);border-radius:12px}" +
      ".nav button.nv.on{background:var(--tint);color:var(--g);box-shadow:none}" +
      ".tlist .trow{border-left:4px solid var(--c)!important}" +
    "}";
  window.SYSHHB_CSS += "\n" + css;
})();
