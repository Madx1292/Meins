{
const root=document.getElementById('awa-blended'),$=id=>document.getElementById(id);
// Icons: p = Petrol, g = Gold
const I={
 blend:{p:'<circle cx="9" cy="9" r="7"/>',g:'<circle cx="15" cy="15" r="7"/>'},
 seminar:{p:'<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/>',g:'<path d="m7 21 5-5 5 5"/>'},
 webinar:{p:'<rect x="2" y="6" width="14" height="12" rx="2"/>',g:'<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/>'},
 konferenz:{p:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>',g:'<path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>'},
 inhouse:{p:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>',g:'<path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>'},
 wbt:{p:'<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',g:'<path d="m10.6 8.3 3.6 2.2-3.6 2.2z"/>'}};
// Zeigt einen Text und hält Platz für alle Fassungen, damit beim Klicken nichts springt
const stapel=(an,alle,tag='span')=>`<${tag}>${an}</${tag}>`+alle.filter(t=>t!==an).map(t=>`<${tag} class="geist" aria-hidden="true">${t}</${tag}>`).join('');
let n=0;
const kachel=k=>{const u='i'+(++n);return `<svg class="kachel" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${u}f" x1=".2" y1="0" x2=".7" y2="1"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#d3e3e8"/></linearGradient><linearGradient id="${u}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe9a6"/><stop offset=".6" stop-color="#F5C600"/><stop offset="1" stop-color="#fbe9a6"/></linearGradient><linearGradient id="${u}p" gradientUnits="userSpaceOnUse" x1="4" y1="2" x2="18" y2="22"><stop offset="0" stop-color="#3b7184"/><stop offset="1" stop-color="#12394a"/></linearGradient></defs><rect x="2" y="2" width="116" height="116" rx="30" fill="url(#${u}f)" stroke="url(#${u}r)" stroke-width="1.2"/><g transform="translate(30 30) scale(2.5)" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><g stroke="url(#${u}p)">${I[k].p}</g><g stroke="#F5C600">${I[k].g}</g></g></svg>`};
root.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=kachel(e.dataset.icon));
const fig=([k,t])=>`<figure><div>${kachel(k)}</div><figcaption>${t}</figcaption></figure>`;
$('live').innerHTML=[['seminar','Seminar'],['webinar','Webinar'],['konferenz','Konferenz'],['inhouse','Inhouse-Training']].map(fig).join('');
$('selbst').innerHTML=fig(['wbt','WBT']);

// Weglass-Test
const K={
 a:{t:'Kurs A',vor:'Das WBT erklärt die Grundlagen. Das Seminar erklärt sie noch einmal.',u:'<b>Das Seminar läuft genauso weiter.</b> Die Teile standen nur nebeneinander. Das ist 1&nbsp;+&nbsp;1.'},
 b:{t:'Kurs B',vor:'Im WBT lernen alle die Grundlagen und bereiten einen eigenen Fall vor. Damit arbeitet das Seminar.',u:'<b>Dem Seminar fehlen die Fälle.</b> Die Teile brauchen einander. Das ist Blended Learning.'}};
const kreise={a:'<div class="kreise eins"><div class="k wbt"><b>WBT</b><span>Grundlagen</span></div><span class="plus" aria-hidden="true">+</span><div class="k sem"><b>Seminar</b><span>Grundlagen noch einmal</span></div></div>',
 b:'<div class="kreise zwei"><div class="k wbt"><b>WBT</b><span>Grundlagen</span></div><div class="k sem"><i class="linse"></i><b>Seminar</b><span>Fälle lösen</span><div class="drin stapel" id="drin"></div></div></div>'};
const weg={a:false,b:false},probiert=new Set();
$('kurse').innerHTML=Object.keys(K).map(k=>`<article class="kurs" id="kurs-${k}"><header><h3>${K[k].t}</h3><button type="button" id="knopf-${k}" data-k="${k}">WBT weglassen</button></header>${kreise[k]}<p class="urteil stapel" aria-live="polite"></p></article>`).join('');
const Z=['Nimm bei beiden Kursen das WBT weg.','Jetzt noch der andere Kurs.','Der Test klappt bei jedem Kurs: Merkt der eine Teil, dass der andere fehlt?'],fazit=i=>$('fazit').innerHTML=stapel(Z[i],Z);
const zeig=k=>{const c=$('kurs-'+k),w=weg[k];c.classList.toggle('ohne',w);c.querySelector('.urteil').innerHTML=stapel(w?K[k].u:K[k].vor,[K[k].vor,K[k].u]);$('knopf-'+k).textContent=w?'WBT zurückholen':'WBT weglassen';if(k==='b')$('drin').innerHTML=stapel(w?'fehlt':'Eure Fälle',['Eure Fälle','fehlt'])};
zeig('a');zeig('b');fazit(0);
$('kurse').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;weg[k]=!weg[k];probiert.add(k);zeig(k);fazit(probiert.size)});

// Fälle: bl = Blended Learning
const F=[
 {i:['seminar','wbt'],t:'Zum Seminar gibt es ein WBT gratis dazu. Wer Lust hat, schaut irgendwann hinein.',bl:false,u:'Das Seminar kommt ohne das WBT aus. Das ist 1&nbsp;+&nbsp;1.'},
 {i:['wbt','webinar'],t:'Im WBT schickst du deine Fragen ab. Im Webinar werden genau diese Fragen geklärt.',bl:true,u:'Das Webinar arbeitet mit dem weiter, was im WBT entstanden ist.'},
 {i:['seminar','webinar'],t:'Ein Seminar läuft vor Ort. Ein Teil der Gruppe ist gleichzeitig per Video zugeschaltet.',bl:false,u:'Das heißt meistens hybrid: ein Termin, zwei Orte. Der Teil, den du allein lernst, fehlt.'},
 {i:['wbt','inhouse'],t:'Alle bearbeiten zuerst das WBT. Im Inhouse-Training kommt derselbe Stoff noch einmal von vorn.',bl:false,u:'Die Reihenfolge allein reicht nicht. Das Training fängt trotzdem bei null an.'},
 {i:['konferenz','wbt'],t:'Auf der Konferenz werden drei Fälle diskutiert. Danach löst du im WBT einen vierten, der darauf aufbaut.',bl:true,u:'Das WBT führt weiter, was live begonnen hat. Der Live-Teil darf also auch zuerst kommen.'}];
const ringe='<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" aria-hidden="true"><circle cx="8.5" cy="12" r="6.5" stroke="#205266"/><circle cx="15.5" cy="12" r="6.5" stroke="#F5C600"/></svg>';
let f=0,treffer=0;
const urteil=(i,ok)=>{const x=F[i],ende=i===F.length-1;return `<p><b>${ok?'Stimmt':'Nicht ganz'}, das ist ${x.bl?'Blended Learning':'kein Blended Learning'}.</b> ${x.u}${ende?` Du hast ${treffer} von ${F.length} Fällen richtig.`:''}</p><button type="button" ${ende?'data-neu="1">Noch einmal':'data-weiter="1">Nächster Fall'}</button>`};
const geister=F.map((_,i)=>`<div class="geist" aria-hidden="true">${urteil(i,false).replace(/data-(neu|weiter)="1"/,'tabindex="-1"')}</div>`).join('');
const antwort=h=>$('antwort').innerHTML=`<div>${h}</div>${geister}`;
const fall=()=>{const x=F[f];$('paar').innerHTML=`<div>${kachel(x.i[0])}</div><div class="zw">?</div><div>${kachel(x.i[1])}</div>`;$('nr').textContent=`Fall ${f+1} von ${F.length}`;$('fall').innerHTML=stapel(x.t,F.map(y=>y.t));
 antwort('<button type="button" class="hell" data-a="1">Blended Learning</button><button type="button" class="hell" data-a="0">Kein Blended Learning</button>');
 $('punkte').innerHTML=F.map((_,i)=>`<i class="${i<=f?'an':''}"></i>`).join('')};
$('antwort').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.neu){f=0;treffer=0;fall();return}
 if(b.dataset.weiter){f++;fall();return}
 const x=F[f],ok=(b.dataset.a==='1')===x.bl;if(ok)treffer++;
 root.querySelector('.zw').innerHTML=x.bl?ringe:'+';
 antwort(urteil(f,ok));
 $('antwort').querySelector('button').focus({preventScroll:true})});
fall();
}
