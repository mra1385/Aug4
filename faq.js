import { ar, t, fmt, layout, byId, icon, refs, cite, person, caseLink } from './feature.js?v=5504bb3e23'
import { normalize } from './search.js'
import { questions } from './questions.js?v=bfb8ecee44'

const local = pair => pair[ar ? 1 : 0]
const title = t('Frequently asked questions', 'أسئلة شائعة')
const topics = [
  { id: 'voyage', from: 1, to: 4, title: t('The voyage to Beirut', 'الرحلة إلى بيروت') },
  { id: 'cargo', from: 5, to: 8, title: t('Hezbollah, Syria, and the nitrate', 'حزب الله وسوريا ومصير النيترات') },
  { id: 'storage', from: 9, to: 11, title: t('Six years in Hangar 12', 'ستّ سنوات في العنبر ١٢') },
  { id: 'fire', from: 12, to: 16, title: t('The fire and the explosions', 'الحريق والانفجاران') },
  { id: 'responsibility', from: 17, to: 20, title: t('Who faced charges and why', 'من اتُّهم ولماذا؟') }
]
const related = {
  destination: [person(70,'Savaro BVI','سافارو'), person(75,'FEM','الشركة الموزمبيقية')],
  beirut: [person(94,'Tarek Shaath','طارق شعث'), person(86,'Mohammad Hantass','محمد حنتس')],
  'planned-arrival': [person(73,'Igor Grechushkin','إيغور غريتشوشكين'), caseLink('beirut','The Jordanian team','الفريق الأردني'), person(135,'Marina Psyllou','مارينا بسيلّو')],
  stranded: [person(73,'Igor Grechushkin','إيغور غريتشوشكين'), person(7,'Borys Prokoshev','بوريس بروكوشيف'), caseLink('stranded','The ship is stranded','تعذّر الإبحار')],
  hezbollah: [questionLink(7,'Access to the warehouse','دخول العنبر'), questionLink(8,'Blast estimates','تقديرات الكمية')],
  syria: [person(69,'Volodymyr Verbonol','فولوديمير فيربونول'), questionLink(1,'The original sale','البيع الأصلي'), person(136,'Joseph al-Qareh','جوزيف القارح')],
  'missing-bags': [questionLink(8,'How much exploded?','كم طنّاً انفجر؟'), caseLink('security','State Security’s investigation','تحقيق أمن الدولة'), person(97,'Houssam Haidar Ahmad','حسام حيدر أحمد'), person(138,'Joseph Eid','جوزيف عيد')],
  quantity: [questionLink(7,'The photographic evidence','الأدلّة المصوّرة'), questionLink(14,'The two explosions','الانفجاران')],
  warehouse: [person(4,'Jad Maalouf','جاد معلوف'), person(13,'Hassan Koraytem','حسن قريطم'), person(16,'Mustafa Farshoukh','مصطفى فرشوخ'), person(17,'Sami Hussein','سامي حسين')],
  removal: [person(32,'Shafic Merhi','شفيق مرعي'), person(33,'Badri Daher','بدري ضاهر'), caseLink('warnings','Attempts at removal','محاولات الإخراج'), person(5,'Carla Chouah','كارلا شواح')],
  army: [person(11,'Dory Fajloun','دوري فجلون'), person(48,'Marwan Eid','مروان عيد'), questionLink(18,'Army commanders','قائدا الجيش'), person(109,'Ziad Chammas','زياد الشمّاس')],
  repairs: [person(66,'Chibli Contracting','شركة شبلي'), person(64,'Nayla al-Hajj','نايلة الحاج'), person(65,'Salim Chibli','سليم شبلي'), person(6,'Raed al-Ahmad','رائد الأحمد')],
  welding: [person(67,'Khodr al-Ahmad','خضر الأحمد'), person(68,'Ahmad al-Rajab','أحمد الرجب'), caseLink('fire','4 August timeline','تسلسل أحداث ٤ آب'), person(132,'Imad al-Turkmani','عماد التركماني')],
  explosions: [questionLink(8,'Blast estimates','تقديرات الكمية'), questionLink(16,'The emergency response','الاستجابة للحريق'), person(99,'Miguel Eid','ميغيل عيد')],
  attack: [questionLink(13,'The welding evidence','أدلّة التلحيم'), caseLink('evidence','The forensic evidence','الأدلّة الفنّية')],
  firefighters: [caseLink('fire','4 August timeline','تسلسل أحداث ٤ آب'), questionLink(14,'The two explosions','الانفجاران'), person(140,'Rabah Abu Ghaida','رباح أبو غيدا'), person(139,'Ibrahim Chibli','إبراهيم شبلي')],
  intent: [person(76,'Marwan Kaaki','مروان كعكي'),`<a href="people.html#law">${t('How the charges work','الأساس القانوني للتهم')}</a>`,questionLink(20,'The duty to act','واجب التدخّل'), person(20,'Adel Nassar','عادل نصار')],
  'army-command': [person(42,'Jean Kahwaji','جان قهوجي'), person(84,'Joseph Aoun','جوزاف عون'), person(46,'Antoine Salloum','أنطوان سلّوم'), person(85,'Antoine Mansour','أنطوان منصور')],
  presidents: [person(61,'Hassan Diab','حسّان دياب'), person(112,'Tammam Salam','تمّام سلام'), person(83,'Michel Aoun','ميشال عون')],
  warnings: [person(59,'Joseph al-Naddaf','جوزيف الندّاف'), person(29,'Nehme Brax','نعمة البركس'), person(60,'Tony Saliba','طوني صليبا'), questionLink(10,'Customs and the courts','الجمارك والقضاء')]
}

function questionLink(number,en,arabic) {
  return `<a href="#${questions[number-1].slug}">${t(en,arabic)}</a>`
}

function photo(file,page,w,h,en,arabic) {
  const caption = t(en,arabic)
  return `<figure>
    <button class="photo" aria-label="${t('Enlarge','تكبير الصورة')} · ${caption}" aria-haspopup="dialog">
      <img src="exhibits/${file}.webp" width="${w}" height="${h}" alt="${caption}" ${page===935?'fetchpriority="high"':'loading="lazy"'}>
      <span>${icon('zoom')}</span>
    </button>
    <figcaption><span>${caption}</span>${refs(page)}</figcaption>
  </figure>`
}

// The numbers identify the question and the paragraph the exhibit illustrates.
const exhibits = {
  '1.2': photo('opening_0075',75,734,471,'The Rhosus, which carried the nitrate from Batumi.','سفينة «روسوس» التي نقلت النيترات من باتومي.'),
  '2.3': photo('shipping_0110',110,919,675,'The actual route to Beirut at left and the intended voyage to Beira at right.','الرحلة الفعلية إلى بيروت يساراً والمسار المقرّر إلى بيرا يميناً.'),
  '7.2': `<div class="pair breaches">
    ${photo('company_0607',607,836,462,'The hole facing the grain silos.','الفجوة في الحائط المواجه للإهراءات.')}
    ${photo('company_0611',611,834,507,'The gap beside door 9.','الفجوة بجانب الباب ٩.')}
  </div>`,
  '7.4': `<div class="pair bags">
    ${photo('shipping_0945',945,752,558,'Late 2014. The stacks near the entrance.','أواخر ٢٠١٤. الأكياس قرب المدخل.')}
    ${photo('shipping_0945b',945,764,532,'2020. The same area, according to Bitar.','٢٠٢٠. الموقع نفسه بحسب البيطار.')}
  </div>`,
  '9.3': photo('opening_0290',290,855,526,'Warehouse 12, circled in the indictment, beside Quay 9.','العنبر ١٢ داخل الدائرة كما يظهر في القرار بمحاذاة الرصيف ٩.'),
  '12.2': `<div class="pair repairs">
    ${photo('company_0628',628,791,1008,'The crew at open door 9 on 30 July.','العمّال أمام الباب ٩ المفتوح في ٣٠ تموز.')}
    ${photo('shipping_1006',1006,915,1256,'Door 3 before the repairs.','الباب ٣ قبل التصليح.')}
  </div>`,
  '14.3': photo('shipping_1054',1054,980,457,'The crater filled with seawater after the main explosion.','الحفرة التي غمرتها مياه البحر عقب الانفجار الكبير.')
}

const copyLabel = t('Copy link to answer','نسخ رابط الجواب')
function renderQuestion(q,index) {
  const blocks = q.sections.map((section,i)=>{
    const type=section.callout?'aside':'div'
    return `<${type} class="${section.callout?'finding':'passage'}">
      <h4>${local(section.heading)}</h4>
      ${local(section.body).split('\n\n').map(paragraph=>`<p>${paragraph}</p>`).join('')}
      ${cite(section.pages)}
      ${exhibits[index+'.'+(i+1)] || ''}
    </${type}>`
  }).join('')
  return `<details id="${q.slug}" class="question">
    <summary><span class="ordinal">${ar?fmt(index):String(index).padStart(2,'0')}</span>
      <h3>${local(q.question)}</h3><span class="expand-icon">${icon('plus')}</span>
    </summary>
    <div class="answer">
      <div class="answer-head">
        <strong>${t('In brief','الجواب المختصر')}</strong>
        <button class="copy-link">${icon('link')}<span aria-live="polite">${copyLabel}</span></button>
      </div>
      <p class="short">${local(q.summary)}</p>
      ${blocks}
      <div class="related"><strong>${t('See also','للمزيد')}</strong> ${related[q.slug].join('<span class="sep">·</span>')}</div>
      <button class="close-answer">${icon('close')}${t('Close answer','طيّ الجواب')}</button>
    </div>
  </details>`
}
const sectionList=topics.map(topic=>`<section class="topic" id="${topic.id}" aria-labelledby="heading-${topic.id}">
  <h2 id="heading-${topic.id}">${topic.title}</h2>
  ${questions.slice(topic.from-1,topic.to).map((q,i)=>renderQuestion(q,topic.from+i)).join('')}
</section>`).join('')
const topicTitle=t('Browse by topic','تصفّح حسب الموضوع')
const searchLabel=t('Search questions and answers','ابحث في الأسئلة والأجوبة')
const clearLabel=t('Clear search','مسح البحث')
const expandLabel=t('Expand all answers','عرض كلّ الأجوبة')
layout(3,`
  <div class="wrap hero faq-hero">
    <div class="lead">
      <div class="eyebrow">${t('Facts &amp; misconceptions','وقائع ومفاهيم شائعة')}</div>
      <h1>${title}</h1>
      <p>${t('Twenty questions about the Beirut port explosion, answered from Judge Tarek Bitar’s indictment. Follow the page links to read the evidence and his reasoning.','عشرون سؤالاً عن انفجار مرفأ بيروت، نستمدّ أجوبتها من القرار الاتهامي للقاضي طارق البيطار. تنقلك روابط الصفحات إلى الأدلّة وتعليل القاضي.')}</p>
      <form role="search" id="faq-search">
        <label for="find-answer">${icon('search')}</label>
        <input type="search" id="find-answer" aria-label="${searchLabel}" placeholder="${searchLabel}" dir="auto" autocomplete="off" spellcheck="false" maxlength="140">
        <button type="button" id="clear-query" aria-label="${clearLabel}" hidden>${icon('close')}</button>
      </form>
      <div id="match-count" role="status"></div>
    </div>
    ${photo('shipping_0935',935,833,463,'Fire at Warehouse 12, 4 August 2020. Photograph by Elie Abu Haidar.','حريق العنبر ١٢ في ٤ آب ٢٠٢٠. صورة لإيلي أبو حيدر.')}
  </div>
  <div class="faq-body" id="answers">
    <div class="wrap faq-grid">
      <aside id="topics">
        <div class="eyebrow">${topicTitle}</div>
        <button id="topic-menu" aria-expanded="false" aria-controls="topic-links">${icon('list')}<span>${topicTitle}</span>${icon('down')}</button>
        <nav id="topic-links" aria-label="${topicTitle}">
        ${topics.map(topic=>`<a href="#${topic.id}"><span>${topic.title}</span><small>${fmt(topic.to-topic.from+1)}</small></a>`).join('')}
        </nav>
        <button id="open-all">${icon('plus')}<span>${expandLabel}</span></button>
        <button id="find-again" aria-label="${searchLabel}">${icon('search')}</button>
        <div class="case-note">${icon('scale')}<p>${t('An indictment explains why a case should go to trial. The judges at trial decide guilt.','يبيّن القرار الاتهامي أسباب الإحالة إلى المحاكمة. والفصل في الإدانة يعود إلى محكمة الأساس.')}</p>${refs('1524-1525')}</div>
      </aside>
      <div id="question-list">
        <div id="no-results" hidden>
          <h2>${t('No matching questions','لا توجد أسئلة مطابقة')}</h2>
          <p>${t('Try a name, a place, or a shorter phrase.','جرّب اسماً أو مكاناً أو عبارة أقصر.')}</p>
          <button id="reset-search">${clearLabel}</button>
        </div>
        ${sectionList}
        <a class="return-top" href="#top">${t('Back to top','العودة إلى الأعلى')}</a>
      </div>
    </div>
  </div>
  <dialog id="viewer" aria-labelledby="caption">
    <button aria-label="${t('Close','إغلاق')}" autofocus>${icon('close')}</button>
    <img alt=""><div id="caption"></div>
  </dialog>`)
document.title = title + ' · ' + t('Beirut Port Explosion','انفجار مرفأ بيروت')
const viewer=byId('viewer')
for(const button of document.querySelectorAll('.photo')){
  button.onclick=()=>{
    const photo=button.querySelector('img')
    viewer.querySelector('img').src=photo.src
    viewer.querySelector('img').alt=photo.alt
    byId('caption').innerHTML=button.nextElementSibling.innerHTML
    viewer.showModal()
  }
}
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}

const cards = questions.map(q=>byId(q.slug))
const groups = topics.map(topic=>byId(topic.id))
const links = Array.from(byId('topic-links').children)
const menu = byId('topic-menu')
const search = byId('find-answer')
const expand = byId('open-all')
const compact = matchMedia('(max-width: 915px)')
const searchHints = {
  hezbollah: 'hizbullah hizballah hizbollah hizb حزبالله',
  syria: 'syria assad bashar بشار الاسد براميل',
  'missing-bags': 'satellites cameras surveillance صور اقمار الكاميرات theft stolen stealing smuggling تهريب',
  quantity: 'tonnes tons missing الكمية fbi tnt',
  repairs: 'chebli chebly chibli shibli lahim تلحيم لحام',
  'army-command': 'kahwagy qahwaji joseph جوزيف عون جوزف عون',
  presidents: 'tammam salam diab michel aoun',
  warnings: 'naddaf naddef جوزف نداف',
  intent: 'manslaughter negligent murder intent قصد احتمالي قتل غير قصدي'
}
function searchText(value) {
  return normalize(value.replace(/([0-9٠-٩])[,٬](?=[0-9٠-٩]{3}(?![0-9٠-٩]))/g,'$1'))
}
const texts = questions.map(q=>searchText([
  ...q.question,...q.summary,...q.sections.flatMap(s=>[...s.heading,...s.body]),searchHints[q.slug]
].join(' ')))
const visibleCards=()=>cards.filter(card=>!card.hidden)
function updateExpand(){
  const all=visibleCards().every(card=>card.open)
  expand.querySelector('span').textContent=all?t('Collapse all answers','طيّ كلّ الأجوبة'):expandLabel
  expand.classList.toggle('collapse',all)
}
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open))
}
function currentTopic(){
  const available=groups.filter(group=>!group.hidden)
  if(!available.length)return
  const marker=compact.matches?105:80
  let current=available[0]
  for(const group of available)if(group.getBoundingClientRect().top<=marker)current=group
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)current=available.at(-1)
  const link=links[groups.indexOf(current)]
  if(link.hasAttribute('aria-current'))return
  for(const other of links)other.removeAttribute('aria-current')
  link.setAttribute('aria-current','location')
}
function filter(){
  const query=searchText(search.value)
  const terms=query.split(' ')
  cards.forEach((card,i)=>card.hidden=!terms.every(term=>texts[i].includes(term)))
  groups.forEach((group,i)=>{
    const count=group.querySelectorAll('.question:not([hidden])').length
    group.hidden=links[i].hidden=count===0
    links[i].querySelector('small').textContent=fmt(count)
  })
  const count=visibleCards().length
  byId('match-count').textContent=query?t(`${count} of 20 questions`,`${fmt(count)} من ٢٠ سؤالاً`):''
  byId('no-results').hidden=count>0
  byId('topics').hidden=!count
  byId('clear-query').hidden=!search.value
  setMenu(false)
  updateExpand()
  currentTopic()
}
function clearQuery(){
  search.value=''
  filter()
  search.focus()
}
search.oninput=filter
byId('clear-query').onclick=byId('reset-search').onclick=clearQuery
byId('find-again').onclick=()=>{
  setMenu(false)
  search.focus()
  search.scrollIntoView({block:'center'})
}
byId('faq-search').onsubmit=e=>{
  e.preventDefault()
  const visible=visibleCards()
  if(!visible.length)return
  if(visible.length===1){
    visible[0].open=true
    history.replaceState(null,'','#'+visible[0].id)
  }
  visible[0].querySelector('summary').focus({preventScroll:true})
  visible[0].scrollIntoView()
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')==='false')
byId('topic-links').onclick=()=>setMenu(false)
document.addEventListener('click',event=>{
  if(!menu.contains(event.target))setMenu(false)
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){
    setMenu(false)
    menu.focus()
  }
})
compact.onchange=()=>setMenu(false)
expand.onclick=()=>{
  const target=visibleCards()
  const open=target.some(card=>!card.open)
  const visible=target.find(card=>card.getBoundingClientRect().bottom>(compact.matches?75:15))
  for(const card of target)card.open=open
  if(visible && byId('answers').getBoundingClientRect().top<0)visible.scrollIntoView()
  if(!open&&cards.includes(byId(location.hash.slice(1))))history.replaceState(null,'',location.pathname)
  updateExpand()
}
for(const card of cards){
  const summary=card.querySelector('summary')
  summary.onclick=()=>{
    if(!card.open)history.replaceState(null,'','#'+card.id)
    else if(location.hash==='#'+card.id)history.replaceState(null,'',location.pathname)
  }
  card.ontoggle=updateExpand
  card.querySelector('.close-answer').onclick=()=>{
    card.open=false
    if(location.hash==='#'+card.id)history.replaceState(null,'',location.pathname)
    summary.focus({preventScroll:true})
    card.scrollIntoView()
  }
  const copy=card.querySelector('.copy-link')
  copy.onclick=async()=>{
    const url=new URL(location.href)
    url.hash=card.id
    const label=copy.querySelector('span')
    try{
      await navigator.clipboard.writeText(url.href)
      label.textContent=t('Link copied','نُسخ الرابط')
    }catch{
      label.textContent=t('Copy this page address','انسخ عنوان الصفحة')
      window.prompt(copyLabel,url.href)
    }
    setTimeout(()=>label.textContent=copyLabel,2300)
  }
}

function jump(){
  const target=byId(location.hash.slice(1))
  if(!target)return
  if(target.hidden && (cards.includes(target)||groups.includes(target))){
    search.value=''
    filter()
  }
  if(cards.includes(target))target.open=true
  setMenu(false)
  target.scrollIntoView()
  currentTopic()
}
window.addEventListener('hashchange',jump)
window.addEventListener('scroll',currentTopic,{passive:true})
window.addEventListener('resize',currentTopic)
byId('answers').addEventListener('click',e=>{
  const same=e.target.closest('a[href^="#"]')
  if(same&&same.hash===location.hash)jump()
})
filter()
if(location.hash){
  const original=location.hash
  jump()
  document.fonts.ready.then(()=>{if(original===location.hash)jump()})
}
