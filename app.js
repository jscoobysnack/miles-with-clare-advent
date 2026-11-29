(function(){
const C=window.CALENDAR_CONTENT,app=document.getElementById("app");let test=!!C.allowPreview;
try{if(sessionStorage.getItem("mwc-test")==="1")test=true;const q=new URLSearchParams(location.search).get("test");if(q&&C.testHash&&window.crypto&&crypto.subtle)crypto.subtle.digest("SHA-256",new TextEncoder().encode(q)).then(b=>{if([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")===C.testHash){sessionStorage.setItem("mwc-test","1");location.replace(location.pathname+location.hash)}})}catch(e){}
const KEY="mwc-advent-"+C.year+(test?"-test":"");
let offset=0,state={done:{},quiz:{},act:{}},lastU=-1,mem=null;
function load(){try{const r=localStorage.getItem(KEY);if(r)state=Object.assign(state,JSON.parse(r))}catch(e){if(mem)state=mem}}
function save(){mem=state;try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
load();
const now=()=>Date.now()+offset;
function nyKey(){const p={};new Intl.DateTimeFormat("en-US",{timeZone:C.timezone,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date(now())).forEach(x=>p[x.type]=+x.value);return p.year*10000+p.month*100+p.day}
function unlocked(){const p={};new Intl.DateTimeFormat("en-US",{timeZone:C.timezone,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date(now())).forEach(x=>p[x.type]=+x.value);
const k=p.year*10000+p.month*100+p.day,b=C.year*10000+1200;
if(k<b+1)return 0;if(k>=b+24)return 24;return p.day}
function h(t,a,...k){const e=document.createElement(t);for(const n in(a||{})){if(a[n]==null)continue;if(n==="class")e.className=a[n];else if(n.startsWith("on"))e.addEventListener(n.slice(2),a[n]);else e.setAttribute(n,a[n])}
k.flat().forEach(c=>{if(c!=null)e.append(c.nodeType?c:document.createTextNode(c))});return e}
const doneCount=()=>C.days.filter(d=>state.done[d.day]).length;
function toast(m){document.querySelectorAll(".toast").forEach(x=>x.remove());const t=h("div",{class:"toast",role:"status"},m);document.body.append(t);setTimeout(()=>t.remove(),2200)}
function cdParts(){let s=Math.max(0,Math.floor((Date.parse(C.startISO)-now())/1000));return[["days",Math.floor(s/86400)],["hours",Math.floor(s%86400/3600)],["min",Math.floor(s%3600/60)],["sec",s%60]]}
function cdEl(){const w=h("div",{class:"cd",id:"cd","aria-label":"Countdown to December 1"});cdParts().forEach(([l,v])=>w.append(h("div",{},h("b",{},String(v).padStart(2,"0")),h("span",{},l))));return w}
function home(){const u=unlocked(),n=doneCount(),live=nyKey()<C.year*10000+1225;app.replaceChildren();
const w=h("div",{class:"wrap home"});
const bd=[h("b",{},"Miles With Clare"),h("span",{class:"l2"},ic("shoe wide"),"Christmas Running Club"),h("i",{},"Holiday Edition \u2022 2026")];
const bg=C.instagramUrl?h("a",{class:"badge-club",href:C.instagramUrl,target:"_blank",rel:"noopener"},...bd):h("div",{class:"badge-club"},...bd),qs=C.intro.split("questionable"),ds=qs.length>1?[qs[0],h("em",{},"questionable"),qs.slice(1).join("questionable")]:[C.intro];
w.append(h("header",{class:"hero"},h("div",{class:"brow"},ic("holly hl"),bg,ic("holly hr")),h("h1",{},C.siteTitle),h("p",{class:"intro"},...ds),h("div",{class:"divider"},h("i",{class:"cs"}),ic("holly"),h("i",{class:"cs"})),...["s1","s2","s3","s4","s5","s6"].map(k=>ic("star4 sp "+k))));
const xtra=[C.gifts?h("p",{style:"text-align:center;margin:10px 0 14px"},h("a",{class:"gift sm",href:"#gifts"},ic("shoe wide"),C.gifts.linkLabel)):null];
if(u===0)w.append(h("section",{class:"panel cdp"},h("h2",{},"Your daily dose of running joy starts in..."),cdEl(),h("p",{class:"cdnote"},"Stretch those calves. Grab your coffee. We\u2019re almost there.")));
w.append(...xtra.filter(Boolean));
w.append(h("div",{class:"prog"},h("p",{},h("span",{class:"t"},"Your Holiday Running Club Scorecard"),h("span",{class:"cnt"},n+" of 24")),h("div",{class:"bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":24,"aria-valuenow":n},h("i",{style:"width:"+n/24*100+"%"}))));
const nx=nextEl();if(nx)w.append(nx);
if(n===24)w.append(h("div",{class:"done-wrap"},h("button",{class:"btn gold",onclick:celebrate},"\u{1F389} Replay your celebration")));
const g=h("ul",{class:"grid"});
C.days.forEach(d=>{const lock=d.day>u,dn=state.done[d.day];
const b=h("button",{class:"door "+(lock?"locked":dn?"done":d.day===u&&live?"today":""),"aria-label":"Day "+d.day+(lock?", locked":dn?", completed":", open"),
onclick:()=>{if(lock){b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");toast("Bib "+d.day+" opens Dec "+d.day+". Patience, runner.")}else go(b,d.day)}},
h("span",{class:"bt"},h("span",{class:"sm"},"Holiday 2026"),h("span",{class:"lg"},"Christmas Running Club")),h("span",{class:"n"},d.day),lock?h("span",{class:"s"},ic("lock"),"Opens Dec "+d.day):dn?h("span",{class:"s fin"},"\u2605 Finished"):h("span",{class:"s"},d.day===u&&live?"Open today":"Open"));
g.append(h("li",{},b))});
w.append(g,note(),foot());app.append(w)}
function go(b,n){if(b.dataset.go)return;b.dataset.go=1;if(matchMedia("(prefers-reduced-motion: reduce)").matches){location.hash="day-"+n;return}b.parentNode.classList.add("lit");b.classList.add("opening");setTimeout(()=>{location.hash="day-"+n},450)}
function nextText(){const u=unlocked();if(u<1||u>=24||nyKey()>=C.year*10000+1225)return"";const s=Math.max(0,Math.floor((Date.parse(C.startISO)+u*864e5-now())/1000)),z=v=>String(v).padStart(2,"0");return"Door "+(u+1)+" opens in "+Math.floor(s/3600)+"h "+z(Math.floor(s%3600/60))+"m "+z(s%60)+"s"}
function nextEl(){const t=nextText();return t?h("div",{class:"nxw"},ic("holly"),h("span",{id:"nx",class:"nx"},t),ic("holly flip")):null}
function note(){const W=C.welcome,sg=C.sign.flatMap((t,i)=>i?[h("br"),t]:[t]);
const rest=h("div",{class:"prest","aria-hidden":"true"},h("div",{class:"pinner pcb"},...W.slice(2).map(t=>h("p",{},t)),h("p",{class:"sign"},...sg),h("p",{class:"from"},C.from)));
const btn=h("button",{class:"pbtn","aria-expanded":"false","aria-controls":"note-rest",onclick:()=>{const o=rest.classList.toggle("open");btn.setAttribute("aria-expanded",String(o));rest.setAttribute("aria-hidden",String(!o));btn.textContent=o?"Close note \u2191":"Read my note \u2193";if(!o)card.scrollIntoView({behavior:"smooth",block:"nearest"})}},"Read my note \u2193");rest.id="note-rest";
const card=h("section",{class:"postcard"},h("h2",{class:"ptitle"},ic("env"),"A Christmas Note From Clare \u{1F48C}"),h("div",{class:"pcb"},h("span",{class:"pstamp"},h("b",{},"\u2605"),"2026"),h("p",{class:"hi"},W[0]),h("p",{},W[1])),rest,btn);return card}
function foot(){const f=h("footer",{class:"foot"});if(C.gifts)f.append(h("a",{class:"gift",href:"#gifts"},ic("shoe wide"),h("span",{},C.gifts.footerLabel||C.gifts.linkLabel),ic("star")),h("p",{class:"disc"},C.disclosure));
const lk=h("div",{class:"flinks"});if(C.blogUrl)lk.append(h("a",{class:"pill",href:C.blogUrl,target:"_blank",rel:"noopener"},ic("cup"),"The Blog"));if(C.instagramUrl)lk.append(h("a",{class:"pill",href:C.instagramUrl,target:"_blank",rel:"noopener"},ic("star"),C.instagramHandle||"Instagram"));
f.append(lk,h("p",{class:"tag"},ic("cup"),C.closing),h("p",{class:"signoff"},ic("holly"),C.introTitle,ic("holly")));
f.append(h("div",{},"\u00A9 "+C.year+" "+C.byline.replace(/^by /,"")));
if(test){const s=h("select",{"aria-label":"Simulate date",onchange:e=>{const v=e.target.value;offset=v?Date.parse(v)-Date.now():0;route()}});
[["","Real date"],["2026-11-30T12:00:00-05:00","Preview: Nov 30 (countdown)"],["2026-12-01T09:00:00-05:00","Preview: Dec 1"],["2026-12-05T09:00:00-05:00","Preview: Dec 5"],["2026-12-12T09:00:00-05:00","Preview: Dec 12"],["2026-12-24T09:00:00-05:00","Preview: Dec 24 (all doors open)"]].forEach(([v,l])=>s.append(h("option",{value:v},l)));
f.append(h("div",{},s),h("p",{class:"disc"},"TEST MODE: progress here is saved separately from real progress."),h("button",{class:"btn ghost",style:"margin:4px",onclick:()=>{state.done={};state.act={};save();route()}},"Reset test progress"));if(!C.allowPreview)f.append(h("button",{class:"btn ghost",style:"margin:4px",onclick:()=>{sessionStorage.removeItem("mwc-test");location.replace(location.pathname+location.hash)}},"Exit test mode"))}return f}
function day(n,keep){const y=window.scrollY,d=C.days.find(x=>x.day===n),u=unlocked();if(!d||n>u){location.hash="";return}
const dn=!!state.done[n];app.replaceChildren();
const w=h("div",{class:"wrap"});
w.append(h("button",{class:"btn ghost back",onclick:()=>{location.hash=""}},"\u2190 Back to calendar"));
w.append(h("header",{class:"dayhead"},h("div",{class:"badge"},n),h("h1",{},d.title),h("p",{},"December "+n+", "+C.year)));
w.append(h("section",{class:"panel"},h("h3",{},"Today\u2019s surprise"),h("div",{class:"mp"},d.mission.split("\n").map(l=>h("p",{},...fmt(l))))));
if(d.type)w.append(h("section",{class:"panel"},h("h3",{},"Today\u2019s game"),d.intro?h("p",{class:"gi"},...fmt(d.intro)):null,act(d)));
const btn=h("button",{class:"btn "+(dn?"berry":"gold"),onclick:()=>{if(state.done[n])delete state.done[n];else state.done[n]=true;save();
if(state.done[n]&&doneCount()===24){celebrate()}else{day(n,1);if(state.done[n])toast("Nice work! Day "+n+" complete.")}}},dn?"\u2713 Completed (tap to undo)":"I did it! \u2605");
w.append(h("div",{class:"done-wrap"},btn,h("div",{class:"note"},doneCount()+" of 24 days complete"),dn&&d.done?h("p",{class:"cm"},d.done):null),pickCard(d),bonusBox(d),blogLine(d),h("button",{class:"btn ghost back",onclick:()=>{location.hash=""}},"\u2190 Back to calendar"),foot());
app.append(w);window.scrollTo(0,keep?y:0)}
const SV={shoe:'<svg viewBox="0 0 32 20" aria-hidden="true"><path fill="currentColor" d="M2.5 15.5v-5.2c0-1.1.7-1.9 1.8-2.1l3.6-.7 2.4-4.6c.4-.8 1.4-1 2.1-.5l1.5 1.2 2.7 2.8 6 1.6c3.2.9 5.6 2.5 6.2 4.6.2.6.2 1.2.2 1.9z"/><path fill="#c9a13b" d="M1.5 16h29.5v2.6H1.5z"/><path stroke="#16402f" stroke-width="1.1" stroke-linecap="round" fill="none" d="M13.2 6.6l2.3 1.9M15.6 8.4l2.3 1.9M18 10l2.2 1.7M4.5 12.8h6.2"/></svg>',
env:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="1.5" fill="#f6ecd2" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 6l9.5 7.5L21.5 6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="13" r="2" fill="#c9a13b"/></svg>',
lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
star4:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0L12 8 20 10 12 12 10 20 8 12 0 10 8 8z" fill="currentColor"/></svg>',
star:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7-6.1-3.4-6.1 3.4 1.5-6.7L2.3 8.9l6.8-.7z"/></svg>',
holly:'<svg viewBox="0 0 56 34" aria-hidden="true"><g fill="currentColor" stroke="#2f6a42" stroke-width=".6" stroke-linejoin="round"><path transform="translate(28 21) rotate(-158) scale(1.3)" d="M0 0C3-4 5-3 7-5 8-3 10-3 12-5 13-3 15-2 17-4 16-2 18-1 20 0 18 1 16 2 17 4 15 2 13 3 12 5 10 3 8 3 7 5 5 3 3 4 0 0Z"/><path transform="translate(28 21) rotate(-22) scale(1.3)" d="M0 0C3-4 5-3 7-5 8-3 10-3 12-5 13-3 15-2 17-4 16-2 18-1 20 0 18 1 16 2 17 4 15 2 13 3 12 5 10 3 8 3 7 5 5 3 3 4 0 0Z"/></g><g stroke="#f6ecd2" stroke-opacity=".4" stroke-width=".7" fill="none"><path transform="translate(28 21) rotate(-158) scale(1.3)" d="M1 0H17"/><path transform="translate(28 21) rotate(-22) scale(1.3)" d="M1 0H17"/></g><g fill="#b3202f" stroke="#7d1220" stroke-width=".6"><circle cx="28" cy="21" r="3.2"/><circle cx="24.2" cy="24" r="2.9"/><circle cx="31.8" cy="24" r="2.9"/></g><g fill="#fff" fill-opacity=".55"><circle cx="27" cy="20" r=".8"/><circle cx="23.4" cy="23" r=".7"/><circle cx="31" cy="23" r=".7"/></g></svg>',
cup:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2c-1 1 1 2 0 3m4-3c-1 1 1 2 0 3"/></svg>',
medal:'<svg viewBox="0 0 24 24"><path fill="#8f1d2c" d="M6 2h4l2 6H8zm8 0h4l-3 6h-3z"/><circle cx="12" cy="15" r="6.5" fill="#c9a13b" stroke="#9c7a22" stroke-width="1.5"/><path fill="#8f1d2c" d="M12 11l1.2 2.5 2.7.3-2 1.8.6 2.7-2.5-1.4-2.5 1.4.6-2.7-2-1.8 2.7-.3z"/></svg>'};
function ic(n){const [k,...c]=n.split(" "),s=document.createElement("span");s.className="ic"+(c.length?" "+c.join(" "):"");s.innerHTML=SV[k];return s}
const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],lines=m=>LN.filter(l=>l.every(i=>m[i])).length,levelFor=(l,n)=>l.filter(x=>n>=x[0]).pop()[1];
const timerMsg=d=>d<=5?"Suspiciously good internal clock.":d<=15?"Respectable. Your watch can relax.":"Your watch is fine. You live in vibes.";
const shuf=x=>{x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};
const fmt=t=>t.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(x=>x.startsWith('**')?h('b',{},x.slice(2,-2)):x);
const R=t=>h("div",{class:"res"},t),P=t=>h("p",{},t),B=(t,f,c)=>h("button",{class:"opt"+(c?" "+c:""),onclick:f},t);
let tr=null;const T={};
T.personality=(a,s,u)=>s.p==null?[P(h("b",{},a.q)),h("div",{class:"opts"},a.o.map((x,i)=>B(x[0],()=>{s.p=i;u()})))]:[P(h("b",{},a.q)),B(a.o[s.p][0],()=>{},"on"),R(a.o[s.p][1]),B("Pick again",()=>{s.p=null;u()},"alt")];
T.quiz=(a,s,u)=>{s.q=s.q||{};return a.qs.flatMap((q,i)=>{const p=s.q[i];return[P(h("b",{},q.q)),h("div",{class:"opts"},q.o.map((x,j)=>B(x,()=>{if(p==null){s.q[i]=j;u()}},p==null?"":j===q.a?"right":j===p?(q.f?"soft":"wrong"):"dim"))),...(p==null?[]:[R(q.f?q.f[p]:(p===q.a?"Right! ":"Not quite. ")+(q.e||"")),...(q.n?[h("p",{class:"qn"},q.n)]:[])])]})};
T.match2=(a,s,u)=>{const N=a.pairs.length;s.d=s.d||[];if(!s.o){let o;do{o=shuf(a.pairs.map((_,i)=>i))}while(o.every((v,i)=>v===i));s.o=o}
const pk=(k,v)=>()=>{s[k]=s[k]===v?null:v;s.m=null;if(s.a!=null&&s.b!=null){if(s.a===s.b){s.d.push(s.a);s.m={ok:1,i:s.a}}else s.m={ok:0};s.a=s.b=null}u()},o=[];
if(s.d.length)o.push(h("div",{class:"matched"},s.d.map(i=>h("div",{class:"mt"},h("b",{},"\u2713 "+a.pairs[i][0]),h("span",{},a.pairs[i][1])))));
if(s.m)o.push(R(s.m.ok?"\u2713 Nice match! "+a.pairs[s.m.i][2]:a.retry));
if(s.d.length<N)o.push(P(s.a==null&&s.b==null?"Tap a workout, then the description that fits it.":"Now tap its partner."),h("div",{class:"chips"},a.pairs.map((p,i)=>s.d.includes(i)?null:B(p[0],pk("a",i),s.a===i?"on":""))),h("div",{class:"opts"},s.o.filter(j=>!s.d.includes(j)).map(j=>B(a.pairs[j][1],pk("b",j),s.b===j?"on":""))));
else o.push(R(a.win),P(a.tip),B("Play again",()=>{s.d=[];s.o=null;s.a=s.b=s.m=null;u()},"alt"));return o};
T.swipe=(a,s,u)=>{s.r=s.r||[];const n=s.r.length,N=a.items.length,L=n-1;
if(s.f&&n)return[P(a.items[L].s),R((s.r[L]===a.items[L].a?"Yes. ":"Not this time. ")+(a.items[L].a?a.yes:a.no)+". "+a.items[L].e),B(n<N?"Next":"See my result",()=>{s.f=false;u()})];
if(n>=N)return[R("You matched "+s.r.filter((x,k)=>x===a.items[k].a).length+" of "+N+". No grades here, just vibes."),B("Play again",()=>{s.r=[];s.f=false;u()},"alt")];
return[P("Statement "+(n+1)+" of "+N),P(h("b",{},a.items[n].s)),h("div",{class:"row"},B(a.yes,()=>{s.r.push(true);s.f=true;u()}),B(a.no,()=>{s.r.push(false);s.f=true;u()}))]};
T.bingo=(a,s,u)=>{s.m=s.m||Array(9).fill(false);s.m[4]=true;const c=lines(s.m),full=s.m.every(Boolean);
return[P(a.hint),h("div",{class:"bingo"},a.cells.map((t,i)=>h("button",{class:"cell"+(s.m[i]?" on":""),"aria-pressed":String(!!s.m[i]),onclick:()=>{if(i!==4){s.m[i]=!s.m[i];u()}}},t))),...(full?[R("\u{1F389} "+a.full)]:c?[R("\u{1F389} "+a.bingo)]:[])]};
T.match=(a,s,u)=>{s.d=s.d||[];s.o=s.o||shuf(a.pairs.map((_,i)=>i));
const L=a.pairs.map((p,i)=>B(p[0],()=>{if(!s.d.includes(i)){s.sel=i;s.x=0;u()}},s.d.includes(i)?"right":s.sel===i?"on":"")),
Rt=s.o.map(j=>B(a.pairs[j][1],()=>{if(s.sel==null||s.d.includes(j))return;if(s.sel===j){s.d.push(j);s.x=0}else s.x=1;s.sel=null;u()},s.d.includes(j)?"right":""));
return[P(s.sel==null?"Tap an item on the left, then its match on the right.":"Now tap its match."),h("div",{class:"cols"},h("div",{class:"opts"},L),h("div",{class:"opts"},Rt)),...(s.x?[R("Not that one. Try again, no penalty.")]:[]),...(s.d.length===a.pairs.length?[R(a.take)]:[])]};
T.gen=(a,s,u)=>{const c=s.n==null?null:a.cards[s.n];return[...(c?[R(Array.isArray(c)?[h("b",{},c[0]),h("br"),c[1]]:c)]:[]),B(s.n==null?a.btn:"Draw another",()=>{let k;do{k=Math.floor(Math.random()*a.cards.length)}while(k===s.n&&a.cards.length>1);s.n=k;u()},"alt")]};
T.sort=(a,s,u)=>{s.p=s.p||{};const N=a.items.length,o=[P(s.sel==null?"Tap a snack, then tap when it works for you.":"When would "+a.items[s.sel].t.toLowerCase()+" work for you?"),h("div",{class:"opts"},a.items.map((it,i)=>B(it.t+(s.p[i]==null?"":" \u2192 "+a.slots[s.p[i]]),()=>{s.sel=i;u()},s.sel===i?"on":s.p[i]!=null?"right":"")))];
if(s.sel!=null)o.push(h("div",{class:"row"},a.slots.map((t,j)=>B(t,()=>{s.p[s.sel]=j;s.last=s.sel;s.sel=null;u()}))));
if(s.last!=null&&s.p[s.last]!=null){const it=a.items[s.last],p=s.p[s.last],al=it.ok.filter(x=>x!==p).map(x=>a.slots[x].toLowerCase());o.push(R((it.ok.includes(p)?"Works. ":"Less common, but if it sits well for you, it works. ")+(al.length?"Also popular: "+al.join(" or ")+". ":"")+(it.n||"")))}
if(Object.keys(s.p).length===N)o.push(R(a.take));return o};
T.build=(a,s,u)=>{s.p=s.p||[];return[P("Pick "+a.pick+" ("+s.p.length+" of "+a.pick+")."),h("div",{class:"opts"},a.items.map((it,i)=>B(it[0],()=>{const k=s.p.indexOf(i);if(k>=0)s.p.splice(k,1);else if(s.p.length<a.pick)s.p.push(i);u()},s.p.includes(i)?"on":""))),...(s.p.length===a.pick?[R(s.p.some(i=>a.items[i][1])?a.bad:a.good)]:[])]};
T.check=(a,s,u)=>{s.c=s.c||[];const n=s.c.filter(Boolean).length;return[P("Check off what you spot."),h("div",{class:"opts"},a.items.map((t,i)=>B((s.c[i]?"\u2611 ":"\u2610 ")+t,()=>{s.c[i]=!s.c[i];u()},s.c[i]?"on":""))),R(n+" of "+a.items.length+" spotted: "+levelFor(a.levels,n))]};
T.steps=(a,s,u)=>{const k=s.k||0,N=a.steps.length;if(k>=N)return[R(a.take),B("Do it again",()=>{s.k=0;u()},"alt")];return[P("Step "+(k+1)+" of "+N),R(h("b",{},a.steps[k])),B(k+1<N?"Next":"Done",()=>{s.k=k+1;u()})]};
T.timer=(a,s,u)=>{if(tr!=null)return[P("Tap Stop when you think 60 seconds have passed. No counting out loud, no peeking."),B("Stop",()=>{s.ms=Math.round(performance.now()-tr);tr=null;u()},"alt")];
const d=s.ms==null?0:Math.abs(s.ms-60000)/1000;return[s.ms!=null?R("You stopped at "+(s.ms/1000).toFixed(1)+" seconds, "+d.toFixed(1)+" off. "+timerMsg(d)):P("Tap Start, put the phone down, and tap Stop when you think 60 seconds have passed."),B(s.ms!=null?"Try again":"Start",()=>{tr=performance.now();s.ms=null;u()},"alt")]};
function act(d){const box=h("div",{class:"act"}),s=state.act[d.day]=state.act[d.day]||{},draw=()=>box.replaceChildren(...T[d.type](d.act,s,()=>{save();draw()}),...rv(d,s));draw();return box}
window.MWC={lines,timerMsg,levelFor};
function hl(){return C.holiday.categories.filter(c=>c.url||C.allowPreview).flatMap(c=>[h("p",{style:"margin:10px 0 2px"},h("b",{},c.title)),h("p",{},c.blurb),c.url?h("a",{class:"btn berry",href:c.url,target:"_blank",rel:"sponsored noopener"},c.title):h("p",{style:"opacity:.7"},"Link coming soon (preview only)")])}
function rv(d,s){const r=d.reveal;if(!r||!s.q||!Object.keys(s.q).length)return[];return[h("div",{class:"rv"},h("b",{},r.title),h("p",{},r.text),h("a",{class:"btn berry",href:C.holiday.url,target:"_blank",rel:"sponsored noopener"},r.button),h("p",{class:"disc"},C.disclosure+" "+C.bonusNote))]}
function bonusBox(d){const f=document.createDocumentFragment(),b=d.bonus;if(b){const ext=!!b.url;f.append(h("details",{class:"bonus"},h("summary",{},h("span",{class:"bt"},C.bonusTitle),h("span",{class:"bs"},C.bonusTagline),h("span",{class:"bk"},C.bonusTag)),h("div",{class:"bb"},h("p",{},h("b",{},b.title)),h("p",{},b.blurb),...(b.holiday?hl():[h("a",{class:"btn berry",href:b.url||"#gifts",target:ext?"_blank":null,rel:ext?"sponsored noopener":null},b.label||"Peek at the finds")]),h("p",{class:"disc"},C.disclosure+" "+C.bonusNote))))}return f}
function gifts(){const G=C.gifts,ok=p=>p.name&&p.url,back=()=>{location.hash=""};app.replaceChildren();const w=h("div",{class:"wrap"});
w.append(h("button",{class:"btn ghost back",onclick:back},"\u2190 Back to calendar"),h("header",{class:"dayhead"},h("div",{class:"badge"},"\u{1F381}"),h("h1",{},G.title),h("p",{},G.intro),G.tagline?h("p",{style:"margin-top:.6rem;color:var(--cream)"},G.tagline):null),h("p",{style:"text-align:center;font-size:.9rem;color:#e9e1cc;margin:12px 0"},C.disclosure));
G.categories.forEach(c=>{const ps=(c.products||[]).filter(ok),s=h("section",{class:"panel cat"},c.url?h("a",{class:"btn berry",style:"display:block;text-align:center;text-decoration:none",href:c.url,target:"_blank",rel:"sponsored noopener"},c.title):h("h3",{},c.title),h("p",{style:"margin-top:10px"},c.blurb));
if(ps.length){const g=h("div",{class:"prods"});ps.forEach(p=>g.append(h("div",{class:"pc"},p.image?h("img",{src:p.image,alt:p.name,loading:"lazy"}):h("div",{class:"noimg"},"\u{1F381}"),h("div",{class:"body"},h("b",{},p.name),p.desc?h("p",{},p.desc):null,p.url?h("a",{class:"btn berry",href:p.url,target:"_blank",rel:"sponsored noopener"},"See it on Amazon"):null))));s.append(g)}else if(!c.url)s.append(h("p",{style:"margin-top:10px;opacity:.7"},"New finds coming soon."));

if(ps.length||c.url)w.append(s)});
const gu=G.shop&&(G.guideUrl||C.storeUrl);if(gu)w.append(h("section",{class:"panel cat"},h("a",{class:"btn gold",style:"display:block;text-align:center;text-decoration:none",href:gu,target:"_blank",rel:"sponsored noopener"},G.shop.title),h("p",{style:"margin-top:10px"},G.shop.blurb)));
w.append(h("p",{style:"text-align:center;font-size:.85rem;color:#e9e1cc"},C.disclosure),h("button",{class:"btn ghost back",style:"margin-top:16px",onclick:back},"\u2190 Back to calendar"));app.append(w);window.scrollTo(0,0)}
function blogLine(d){const f=document.createDocumentFragment();if(C.blogUrl){const b=d.blog&&d.blog.url?d.blog:{title:"Visit the blog",url:C.blogUrl};f.append(h("p",{style:"text-align:center;margin:0 0 20px"},"More running joy: ",h("a",{href:b.url,target:"_blank",rel:"noopener",style:"color:var(--gold);font-weight:700"},b.title)))}return f}
function pickCard(d){const f=document.createDocumentFragment();if(d.pick&&d.pick.url)f.append(h("section",{class:"panel"},h("h3",{},"\u{1F381} "+C.shopTitle),h("p",{},h("b",{},d.pick.name)),d.pick.blurb?h("p",{style:"margin-top:6px"},d.pick.blurb):null,h("p",{style:"margin-top:14px"},h("a",{class:"btn berry",style:"display:inline-block;text-decoration:none",href:d.pick.url,target:"_blank",rel:"sponsored noopener"},"See it on Amazon")),h("p",{class:"disc"},C.disclosure)));return f}
function celebrate(){const o=h("div",{class:"celebrate",role:"dialog","aria-label":"Celebration"});
const em=["\u{1F384}","\u2B50","\u{1F3C3}","\u2764\uFE0F","\u2728","\u{1F381}"];
for(let i=0;i<40;i++)o.append(h("span",{class:"cf",style:"left:"+Math.random()*100+"%;animation-duration:"+(3+Math.random()*4)+"s;animation-delay:"+Math.random()*3+"s"},em[i%em.length]));
o.append(h("div",{},h("h2",{},C.completionTitle),h("p",{},C.completionMessage),C.instagramUrl?h("p",{},"Share your finish and tag "+C.instagramHandle+" on Instagram! ",h("a",{href:C.instagramUrl,target:"_blank",rel:"noopener",style:"color:var(--gold)"},"Open Instagram")):null,h("button",{class:"btn gold",onclick:()=>{o.remove();location.hash="";route()}},"Back to calendar")));
document.body.append(o)}
let view="",homeY=0;function route(){tr=null;if(view==="home")homeY=window.scrollY;lastU=unlocked();const m=/^#day-(\d+)$/.exec(location.hash),g=location.hash==="#gifts";view=g||m?"sub":"home";g?gifts():m?day(+m[1]):home();if(view==="home")window.scrollTo(0,homeY)}
window.addEventListener("hashchange",route);
setInterval(()=>{const u=unlocked();if(u!==lastU)return route();const c=document.getElementById("cd");if(c)c.replaceWith(cdEl());const x=document.getElementById("nx");if(x)x.textContent=nextText()},1000);
if(test)document.body.prepend(h("div",{class:"tbar"},"TEST MODE"));document.title=C.siteTitle+" "+C.byline;route();
})();
