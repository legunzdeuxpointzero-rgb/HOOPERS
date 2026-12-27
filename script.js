
const WA="2250504728238";/* numéro WhatsApp HOOPERS */
const D={"docs": [["Carte Founder ID", "assets/image-02.jpg"], ["Visa", "assets/image-03.jpg"], ["Reçu", "assets/image-04.jpg"], ["Ticket", "assets/image-05.jpg"], ["Formulaire", "assets/image-06.jpg"], ["Bulletin", "assets/image-07.jpg"]], "tee": {"k": {"f": "assets/tee-black-face.jpg", "b": "assets/tee-black-back.jpg"}, "w": {"f": "assets/tee-white-face.jpg", "b": "assets/tee-white-back.jpg"}}, "top": {"k": {"f": "assets/top-bf.jpg", "b": "assets/top-bb.jpg"}, "w": {"f": "assets/top-wf.jpg", "b": "assets/top-wb.jpg"}}, "polo": {"k": {"f": "assets/polo-bf.jpg", "b": "assets/polo-bb.jpg"}, "w": {"f": "assets/polo-wf.jpg", "b": "assets/polo-wb.jpg"}}, "heads": [["Jamel", "assets/image-20.jpg"], ["Darryl", "assets/image-21.jpg"], ["Russel", "assets/image-22.jpg"], ["Jordan", "assets/image-23.jpg"], ["Junior", "assets/image-24.jpg"], ["Othiniel", "assets/image-25.jpg"], ["Willy", "assets/image-26.jpg"], ["Laëticia", "assets/image-27.jpg"], ["Olivia", "assets/image-28.jpg"], ["Mahira", "assets/image-29.jpg"], ["Oulia", "assets/image-30.jpg"], ["José", "assets/image-31.jpg"], ["Kalte", "assets/image-32.jpg"]]};
const P=[["tee","T-shirt unisexe","8 000"],["top","Top femme","8 000"],["polo","Polo manches longues à col","12 000"]];
P.forEach(([k,n,pr])=>{const e=document.createElement('article');e.innerHTML=`<div class="fl ${k}" tabindex="0" role="button" aria-label="Afficher l’arrière : ${n}"><div class="in"><img alt="${n}, face" src="${D[k].k.f}"><img alt="${n}, dos" src="${D[k].k.b}"></div></div><h3>${n}</h3><div class="price">${pr} FCFA</div><div class="row"><button class="alt" aria-pressed="true" data-c="k">Noir</button><button class="alt" aria-pressed="false" data-c="w">Blanc</button></div><div class="view-options row" aria-label="Vue de la pièce"><button class="alt" aria-pressed="false" data-v="face">Face</button><button class="alt" aria-pressed="false" data-v="back">Dos</button></div><p class="sm">Coton envisagé, composition et entretien à confirmer.</p><div class="row"><button class="j">Rejoindre la liste</button></div>`;pcs.append(e);
const f=e.querySelector('.fl'),im=e.querySelectorAll('img');
const setView=v=>{const back=v==='back';f.classList.toggle('b',back);e.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));f.setAttribute('aria-label',(back?'Afficher la face':'Afficher l’arrière')+` : ${n}`)};
setView('face');
f.onclick=()=>setView(f.classList.contains('b')?'face':'back');f.onkeydown=v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();f.click()}};
e.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>setView(b.dataset.v));
e.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{e.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x==b));im[0].src=D[k][b.dataset.c].f;im[1].src=D[k][b.dataset.c].b});
e.querySelector('.j').onclick=()=>join(n,e.querySelector('[aria-pressed=true]').textContent);sp.add(new Option(n))});
function updateIdPreview(){
  const f=fm.elements;
  const name=f.n.value.trim();
  pvName.textContent=name||'—';
  pvPlace.textContent=f.place.value.trim()||'Abidjan';
  pvPiece.textContent=f.p.value||'—';
  pvColor.textContent=f.k.value||'Noir';
  idAvatar.textContent=name?name.charAt(0).toUpperCase():'H';
  let hash=0;
  for(const char of name.toUpperCase()) hash=(hash*31+char.charCodeAt(0))>>>0;
  pvCode.textContent=name?'HPR-2026-'+String(hash%1000).padStart(3,'0'):'HPR-2026-001';
}
function join(n,c){if(n)sp.value=n;if(c)fm.k.value=c;msg.textContent='';dg.showModal();updateIdPreview()}
fm.querySelectorAll('input,select').forEach(field=>field.addEventListener('input',updateIdPreview));
fm.onsubmit=e=>{e.preventDefault();const f=fm.elements,t=`Liste d’attente HOOPERS\nNom : ${f.n.value}\nLieu : ${f.place.value}\nContact : ${f.c.value}\nPièce : ${f.p.value}\nColoris : ${f.k.value}\nTaille : ${f.t.value}\nJ’accepte d’être contacté(e).`;
if(!WA){msg.textContent='Le numéro WhatsApp n’est pas encore configuré : rien n’a été envoyé.';return}open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank');msg.textContent='Appuie sur envoyer dans WhatsApp. Si rien ne s’ouvre, ouvre ce site dans Safari ou Chrome.'};
D.docs.forEach(([n,src],i)=>{const [x,y,r]=[[6,5,-7],[38,3,5],[70,8,-4],[14,30,6],[68,36,-8],[42,27,3]][i];const d=new Image();d.src=src;d.alt=n;d.className='doc';d.style.cssText=`left:${x}%;top:${y}%;rotate:${r}deg;animation-delay:-${i}s`;hero.prepend(d)});
D.heads.forEach(([n,src],i)=>hs.insertAdjacentHTML('beforeend',`<article class="member"><div class="portrait"><span class="member-no">${String(i+1).padStart(2,'0')}</span><img loading="lazy" alt="Portrait de ${n}" src="${src}"></div><div class="member-meta"><h3>${n}</h3><span>Génération 01</span></div></article>`));
let v=0;const t=setInterval(()=>{v+=10;pc.textContent=v+' %';if(v>=100){clearInterval(t);ld.style.opacity=0;setTimeout(()=>ld.remove(),400)}},60);
