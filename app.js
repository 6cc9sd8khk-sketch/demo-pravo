/* Право — «Белый картон» */
(()=>{
const {$,$$,reduce,fine}=Kit;
Kit.hold=!reduce;

/* ---------- шапка ---------- */
const hd=$('#hd');let y0=0;
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>40);hd.classList.toggle('off',y>y0&&y>600);y0=y},{passive:true});

/* ---------- подбор основания ---------- */
const Q=[['Чем вы планируете заниматься в Сербии?',[['Работать удалённо','r'],['Вести свой бизнес','b'],['Купить недвижимость','n'],['Переехать к супругу','f']]],
 ['Есть ли у вас сербский работодатель?',[['Да, есть оффер','y'],['Нет','n']]],
 ['С вами переезжает семья?',[['Да','y'],['Нет, один','n']]]];
const R={r:['ВНЖ через ИП','Открываете ИП с паушальным налогом и получаете ВНЖ как его владелец — самый быстрый вариант для удалёнщиков.',['ИП за 5 дней','ВНЖ на 1 год с продлением','Налог от 100 € в месяц'],'Открытие ИП / ДОО'],
 b:['ВНЖ по бизнесу (ДОО)','Регистрируете компанию и оформляете себя директором. Подходит для команды и оборота от 50 000 €.',['Регистрация ДОО','Трудовой договор директора','ВНЖ до 3 лет'],'Открытие ИП / ДОО'],
 n:['ВНЖ по недвижимости','Покупка любой жилой недвижимости даёт право на ВНЖ на 1 год с продлением.',['Проверка объекта','Сделка у нотариуса','Подача на ВНЖ'],'ВНЖ по недвижимости'],
 f:['Воссоединение семьи','ВНЖ на основании ВНЖ или гражданства супруга. Нужны свидетельство о браке и апостиль.',['Перевод документов','Подача за вас и детей','15–30 дней'],'Воссоединение семьи'],
 w:['ВНЖ по работе','У вас есть сербский работодатель — оформим ВНЖ на основании трудового договора.',['Проверка договора','Пакет документов','15–30 дней'],'ВНЖ по работе']};
let k=0,A=[],res=null;
const qo=$('#qo'),pg=$$('#pg i');
function q(){const [t,o]=Q[k];$('#qn').textContent=`Вопрос ${k+1} из ${Q.length}`;$('#qt').textContent=t;
  qo.innerHTML=o.map(([x,v])=>`<button type="button" data-v="${v}">${x}</button>`).join('');pg.forEach((i,j)=>i.classList.toggle('on',j<=k));
  if(!reduce)gsap.from(['#qn','#qt',...qo.children],{x:40,opacity:0,duration:.7,stagger:.05,ease:'expo.out'})}
qo.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;A.push(b.dataset.v);k++;
  if(k<Q.length){if(!reduce)return gsap.to(['#qt',...qo.children],{x:-40,opacity:0,duration:.25,stagger:.03,ease:'power2.in',onComplete:q});return q()}
  let key=A[0];if(key==='r'&&A[1]==='y')key='w';res=R[key];
  $('#at').textContent=res[0];$('#ad').textContent=res[1];const l=[...res[2]];if(A[2]==='y')l.push('+ ВНЖ для семьи по воссоединению');
  $('#al').innerHTML=l.map(x=>`<li>${x}</li>`).join('');$('#qbox').hidden=true;$('#ans').hidden=false;
  if(!reduce)gsap.from($('#ans').children,{y:30,opacity:0,duration:.8,stagger:.07,ease:'expo.out'})});
$('#again').addEventListener('click',()=>{k=0;A=[];$('#qbox').hidden=false;$('#ans').hidden=true;q()});
$('#ago').addEventListener('click',()=>{if(!res)return;setBasis(res[3]);$('#ctx').textContent='Подобранный вариант: '+res[0]+'. Юрист уточнит детали и сроки.'});
q();

/* ---------- форма ---------- */
const bs=$('#basis');const setBasis=t=>bs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.textContent===t));
bs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setBasis(b.textContent)});
$('#f').addEventListener('submit',e=>{e.preventDefault();let ok=true;
  e.target.querySelectorAll('[required]').forEach(i=>{const b=i.type==='checkbox'?!i.checked:!i.value.trim();(i.type==='checkbox'?i.parentElement:i).classList.toggle('err',b);if(b)ok=false});
  if(!ok)return;e.target.hidden=true;const o=$('#ok');o.hidden=false;ScrollTrigger.refresh();
  if(!reduce){gsap.from(o,{y:30,opacity:0,duration:.8,ease:'expo.out'});gsap.from('.ok-st',{scale:3,opacity:0,rotate:-30,duration:.5,delay:.4,ease:'power4.in'})}});

/* ---------- FAQ ---------- */
$$('.fq-i').forEach(it=>{const b=it.querySelector('button'),a=it.querySelector('.fq-a');
  b.addEventListener('click',()=>{const o=!it.classList.contains('open');
    $$('.fq-i.open').forEach(x=>{if(x!==it){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded',false);gsap.to(x.querySelector('.fq-a'),{height:0,duration:reduce?0:.6,ease:'expo.out'})}});
    it.classList.toggle('open',o);b.setAttribute('aria-expanded',o);
    gsap.fromTo(a,{height:a.offsetHeight},{height:o?'auto':0,duration:reduce?0:.8,ease:'expo.out',onComplete:()=>ScrollTrigger.refresh()})})});

/* ---------- услуги: панели ---------- */
const acs=$$('.ac');
acs.forEach(a=>{a.dataset.t=a.querySelector('h3').textContent;a.tabIndex=0;a.setAttribute('role','button');
  const open=()=>{acs.forEach(x=>{x.classList.toggle('on',x===a);x.setAttribute('aria-expanded',x===a)})};
  a.addEventListener(fine?'mouseenter':'click',open);a.addEventListener('click',open);a.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});

/* ---------- картон: наклон и голограмма ---------- */
const card=$('#card');
const setH=x=>card.style.setProperty('--hx',x+'%');
if(fine&&!reduce){const rx=gsap.quickTo(card,'rotationX',{duration:.6,ease:'power3'}),ry=gsap.quickTo(card,'rotationY',{duration:.6,ease:'power3'});
  $('#hero').addEventListener('mousemove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;ry(nx*30);rx(-ny*22);setH(50+nx*120)})}

if(reduce){$('#pl').remove();$$('.stp.no').forEach(s=>s.style.opacity=0);$$('.stp.yes').forEach(s=>s.style.opacity=1);$$('.fi-l li').forEach(l=>l.classList.add('ok'));$('#fstamp').style.opacity=1;$('#fst').textContent='решено';return}

/* ---------- прелоадер: печать ---------- */
const hs=new SplitText('#hh',{type:'lines,words',mask:'lines'});
gsap.set(hs.words,{yPercent:115});
gsap.set(['.hd','.hero .kick','.hu'],{opacity:0,y:26});
gsap.set(card,{rotationY:-70,rotationX:20,y:80,opacity:0});
gsap.set('.cd-st',{scale:3,opacity:0});
Kit.stop();
const circ=$$('.seal .s1');circ.forEach(c=>{const l=c.getTotalLength();gsap.set(c,{strokeDasharray:l,strokeDashoffset:l})});
gsap.set(['.seal text'],{opacity:0});
gsap.timeline()
 .to(circ,{strokeDashoffset:0,duration:1.1,stagger:.15,ease:'power2.inOut'})
 .to('.seal text',{opacity:1,duration:.5},'-=.4')
 .to('#seal',{rotate:-12,scale:.86,duration:.25,ease:'power2.in'},'+=.1')
 .to('#seal',{scale:1,duration:.5,ease:'elastic.out(1,.4)'})
 .to('#pl',{yPercent:-100,duration:1,ease:'expo.inOut'},'+=.1')
 .add(()=>{$('#pl').remove();Kit.start();Kit.release();intro()},'-=.5');
function intro(){
  gsap.timeline()
   .to(hs.words,{yPercent:0,duration:1.2,stagger:.05,ease:'expo.out'})
   .to(['.hd','.hero .kick','.hu'],{opacity:1,y:0,duration:1,stagger:.08,ease:'expo.out'},.15)
   .to(card,{rotationY:0,rotationX:0,y:0,opacity:1,duration:1.6,ease:'expo.out'},.3)
   .to('.cd-st',{scale:1,opacity:.9,duration:.35,ease:'power4.in'},1.4)
   .fromTo(card,{scale:1},{scale:.97,duration:.1,yoyo:true,repeat:1},1.75)
   .fromTo({h:-40},{h:-40},{h:140,duration:1.4,ease:'power2.inOut',onUpdate(){setH(this.targets()[0].h)}},1.2);
  if(!fine)gsap.to(card,{rotationY:12,rotationX:-6,duration:3,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2,onUpdate(){setH(50+gsap.getProperty(card,'rotationY')*4)}});
}

Kit.ready(()=>{
gsap.to('.hero-bg img',{yPercent:15,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});

/* светлая шапка над светлыми секциями */
ScrollTrigger.create({trigger:'.pains',start:'top 78px',endTrigger:'.cta',end:'bottom 78px',toggleClass:{targets:hd,className:'lt'}});

/* боли: ОТКАЗ → РЕШЕНО */
$$('.pn article').forEach((a,i)=>{const tl=gsap.timeline({scrollTrigger:{trigger:a,start:'top 70%'}});
  tl.from(a,{y:80,opacity:0,duration:1.1,delay:i*.1,ease:'expo.out'})
    .from(a.querySelector('.no'),{scale:2.6,opacity:0,duration:.35,ease:'power4.in'},'-=.6')
    .to(a.querySelector('.no'),{opacity:0,scale:.8,duration:.3},'+=.7')
    .fromTo(a.querySelector('.yes'),{scale:2.6,opacity:0},{scale:1,opacity:1,duration:.35,ease:'power4.in'},'<')
    .fromTo(a,{x:0},{x:4,duration:.05,yoyo:true,repeat:3})});

/* услуги появляются */
gsap.from('.ac',{y:80,opacity:0,duration:1.1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'#acc',start:'top 85%'}});

/* этапы: дело движется к штампу */
const lis=$$('#stl li'),fis=$$('#fil li'),fib=$('#fib'),fst=$('#fst'),stamp=$('#fstamp');
gsap.set(stamp,{scale:3});
let sk=-1;
const tl=gsap.timeline({scrollTrigger:{trigger:'.st-pin',start:'top top',end:()=>'+='+innerHeight*2.6,pin:true,scrub:.5,invalidateOnRefresh:true,
  onUpdate:s=>{const p=s.progress,step=Math.min(4,Math.floor(p*5.2)),n=Math.min(7,Math.floor(p*8.4));
    if(step!==sk){sk=step;lis.forEach((l,i)=>l.classList.toggle('on',i<=step))}
    fis.forEach((l,i)=>l.classList.toggle('ok',i<n));fst.textContent=p>.93?'решено':'в работе'}}});
tl.to(fib,{scaleX:1,ease:'none',duration:1}).to(stamp,{scale:1,opacity:1,duration:.12,ease:'power4.in'},.9).fromTo('#file',{x:0},{x:5,duration:.02,yoyo:true,repeat:3},1.02).to({},{duration:.1});
gsap.from('#file',{rotate:-6,y:100,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.steps',start:'top 70%'}});

/* цены */
gsap.from('.tr:not(.th)',{x:-40,opacity:0,duration:.9,stagger:.07,ease:'expo.out',scrollTrigger:{trigger:'#tbl',start:'top 80%'}});

/* заявка */
gsap.from('.ct',{clipPath:'inset(8% 6% 8% 6%)',ease:'none',scrollTrigger:{trigger:'.ct',start:'top bottom',end:'top 40%',scrub:true}});
gsap.from('.ft-big',{yPercent:40,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.ft',start:'top 92%'}});
});
})();
