import {ar,t,layout,fmt,byId,icon,person,caseLink,cite,refs,source} from './feature.js'
import {groups,profiles} from './register.js?v=09f2f94af4'

const pick = pair=>pair[ar?1:0]
const code='https://www.justice.gov.lb/public/uploads/قانون%20العقوبات%20الحالي.pdf'
const intent='https://legiliban.ul.edu.lb/LawArticles.aspx?LawID=244611&amp;LawTreeSectionID=260234&amp;language=ar'
const section=(en,arabic,body,pages)=>`<div><h3>${t(en,arabic)}</h3><p>${body}</p>${cite(pages)}</div>`
const law=`
  <div class="law-grid">
    ${section('Knowledge and a duty to act','العلم بالخطر وواجب التدخّل',
      t('For each person, Bitar asks what they knew about the danger to life and property, what they could do, and what they had a duty to do. He treats the risk inherent in dangerous goods as foreseeable. Reporting a danger to a superior is insufficient if the person still had independent power to reduce it.',
        'يسأل البيطار عمّا عرفه كلّ شخص عن الخطر على الناس والممتلكات، وما كان قادراً وملزماً بفعله. ويرى أن طبيعة البضاعة الخطرة تستوجب توقّع الضرر. ولا يكفي رفع تقرير إلى الرئيس عند بقاء صلاحية وواجب مستقلّين لدرء الخطر.'),'1085,1088-1089')}
    ${section('Indirect intent or negligence?','القصد الاحتمالي أم الخطأ؟',
      t(`Under <a href="${intent}">Article 189</a>, a person who foresees a possible criminal consequence and accepts that risk can be liable for an intentional offence even without wanting the harm. Bitar infers acceptance from knowingly leaving a grave danger unaddressed despite a duty to act. A court must assess that inference. Article 191 also covers negligence where someone should have foreseen the outcome, or foresaw it but believed they could avoid it.`,
        `بموجب <a href="${intent}">المادة ١٨٩</a>، قد تُعدّ الجريمة مقصودة إذا توقّع الفاعل النتيجة الجرمية وقبل بالمخاطرة ولو لم يرغب في الضرر. ويستدلّ البيطار على القبول من ترك الخطر الجسيم قائماً عن علم رغم واجب التدخّل. ويبقى للمحكمة تقدير هذا الاستنتاج. ومن حالات الخطأ في المادة ١٩١ أن يتعيّن على الشخص توقّع النتيجة أو أن يتوقّعها ويعتقد أنه يستطيع تجنّبها.`),'1085,1088,1336-1337')}
    ${section('Which acts caused the deaths?','ما الأفعال التي أسهمت في الوفيات؟',
      t(`Article 204 allows multiple causes. A later cause breaks the chain only if independent and sufficient on its own. Bitar says the ${caseLink('fire','welding','التلحيم')} would not have produced this explosion without the storage conditions. He excludes earlier mistakes that merely brought the ship to Beirut. The carrier’s alleged continuing failure to deliver the dangerous cargo is a separate issue.`,
        `تسمح المادة ٢٠٤ بتعدّد الأسباب. ولا يقطع السبب اللاحق الصلة إلا إذا استقلّ وكفى وحده لإحداث النتيجة. وبرأي البيطار، لولا ظروف التخزين لما أدّى ${caseLink('fire','welding','التلحيم')} إلى هذا الانفجار. واستبعد أخطاء سابقة اقتصرت على جلب السفينة إلى بيروت. وبحث على حدة تخلّف الناقل المستمرّ عن تسليم البضاعة الخطرة.`),'1086-1088,1487-1489')}
    ${section('Different powers, different outcomes','تختلف النتيجة باختلاف الصلاحيات',
      t(`Judge ${person(4,'Maalouf','معلوف')} required suitable storage and could decide only the applications filed with him. Prosecutor ${person(62,'Oueidat','عويدات')} could investigate and order protective action on his own initiative, Bitar says. Another comparison is ${person(8,'Moreira','موريرا')}, who inspected and reported, and ${person(75,'FEM','FEM')}, which could decide on removal.`,
        `اشترط القاضي ${person(4,'Maalouf','معلوف')} مكاناً مناسباً وكان مقيّداً بالطلبات، فيما استطاع النائب العام ${person(62,'Oueidat','عويدات')} برأي البيطار التحقيق والأمر بتدابير من تلقائه. وكذلك عاين ${person(8,'Moreira','موريرا')} البضاعة وأبلغ شركته، فيما ملكت ${person(75,'FEM','الشركة المشترية')} سلطة تقرير إخراجها.`),'1459-1477,1497-1499')}
    ${section('Ministers, judges, and the president','الوزراء والقضاة ورئيس الجمهورية',
      t(`Bitar reads constitutional Articles 70 and 71 as allowing the Judicial Council to try ministers here because homicide and injury go beyond a purely ministerial breach. He relies on Article 356 of the Code of Criminal Procedure for jurisdiction over judges. Under Article 60 of the Constitution, accusing ${person(83,'Michel Aoun','ميشال عون')} requires a two-thirds vote of all MPs, with trial before the High Council.`,
        `يرى البيطار أنّ المادتين ٧٠ و٧١ من الدستور تتيحان محاكمة الوزراء أمام المجلس العدلي هنا لأن القتل والإيذاء يتجاوزان الإخلال بالواجب الوزاري البحت. واستند في محاكمة القضاة إلى المادة ٣٥٦ من أصول المحاكمات الجزائية. أمّا اتّهام ${person(83,'Michel Aoun','ميشال عون')} فيقتضي وفق المادة ٦٠ موافقة ثلثي مجموع النواب والمحاكمة أمام المجلس الأعلى.`),'1080-1083,1503-1506')}
    ${section('What the numbers count','كيف احتُسبت الأعداد؟',
      t(`Orders 13–75 cover 56 people and seven entity entries. Bitar applies Article 210 to acts by officers or employees on an entity’s behalf. Two Savaro registrations have separate orders even though Bitar describes one as a continuation of the other. Of the 63, 46 also face misdemeanour counts. Some lesser counts expired, as in ${person(32,'Merhi’s case','قضية مرعي')}, where Bitar applies three years to misdemeanours and ten to felonies.`,
        `تتناول البنود ١٣ إلى ٧٥ ستة وخمسين شخصاً وسبعة قيود لكيانات. وتنسب المادة ٢١٠ إلى الهيئة المعنوية الأفعال المرتكبة لحسابها. ولتسجيلين من سافارو بندان رغم وصف أحدهما بأنه استمرار للآخر. وأضيفت جنح إلى ٤٦ من القيود الـ٦٣. وسقطت بعض الجنح بمرور الزمن كما في ${person(32,'Merhi','قضية مرعي')} حيث اعتمد البيطار ثلاث سنوات للجنح وعشراً للجنايات.`),'1273-1274,1486-1487,1510-1524')}
    ${section('What the orders decide','ما الذي قرّره المحقّق العدلي؟',
      t('An indictment sends allegations to trial. A decision barring trial ends that prosecution at this stage, for reasons that vary by case. Bitar excluded terrorism and deliberate sinking. Orders 78 and 79 concern arrest warrants for defendants already counted. Order 80 refers earlier decisions to Judicial Inspection. Order 81 directs trial before the Judicial Council.',
        'الاتهام يحيل القضية إلى المحاكمة. أمّا منع المحاكمة فيضع حدّاً للملاحقة في هذه المرحلة لأسباب تختلف من حالة إلى أخرى. واستبعد البيطار الإرهاب والإغراق المتعمّد. وتتناول البنود ٧٨ و٧٩ مذكّرات توقيف لأشخاص سبق احتسابهم، والبند ٨٠ إحالة قرارات سابقة إلى التفتيش القضائي، والبند ٨١ المحاكمة أمام المجلس العدلي.'),'1084,1506-1509,1524-1525')}
    <div><h3>${t('Read the law','النصوص القانونية')}</h3>
      <p>${t('The profile of each defendant lists the specific articles cited in the order. The legislation is available in Arabic.','يعرض ملف كل مدّعى عليه أرقام المواد الواردة في البند الخاص به. ويمكن مراجعة النصوص القانونية بالعربية.')}</p>
      <div class="lawlinks"><a href="${intent}">${t('Intent and negligence · Articles 188–191','النيّة والخطأ · المواد ١٨٨ إلى ١٩١')}</a>
      <a href="${code}">${t('Penal Code · Ministry of Justice (PDF)','قانون العقوبات · وزارة العدل (PDF)')}</a></div>
    </div>
  </div>`

function outcome(i) {
  if (i<=12) return 'closed'
  if (i<=75) return 'felony'
  if (i<=77) return 'lesser'
  if (i<=83) return 'separate'
  return 'context'
}
const labels={
  all:t('All entries','كل الأسماء'),felony:t('Felony indictments','اتهام بجنايات'),
  lesser:t('Misdemeanours only','جنح فقط'),closed:t('No trial ordered','منع المحاكمة'),
  separate:t('Separate orders','قرارات مستقلّة'),context:t('Others named','أسماء أخرى')
}
function status(i){
  if(i===83)return t('Parliamentary referral','إحالة إلى مجلس النواب')
  if(i===82)return t('Identity inquiry','تحرٍّ عن الهوية')
  if(i===10)return t('No trial · deceased','منع المحاكمة · وفاة')
  if(i===77)return t('Ambiguous order*','التباس في النص*')
  if(i>83)return t('Named in evidence','ورد في الوقائع')
  if(i>=13&&i<=75)return t('Felony indictment','اتهام بجنايات')
  return labels[outcome(i)]
}
const order77=t(`<strong>Order 77 has conflicting wording.</strong> Its opening clause lists six misdemeanours against Assaad Tfaili. Its last clause bars trial for the offences attributed to him, omitting the word “remaining” used in order 76. The reasoning on pages 1,336–1,337 supports negligence. The count of two includes Tfaili on that basis. The precise legal effect remains unclear.`,
  `<strong>يلتبس منطوق البند ٧٧.</strong> يبدأ بالظنّ في أسعد طفيلي بستّ جنح، ثم يمنع محاكمته بالجرائم المسندة إليه من دون كلمة «سائر» الواردة في البند ٧٦. ويدعم التعليل في الصفحتين ١٣٣٦ و١٣٣٧ المسؤولية عن الإهمال. احتُسب هذا البند ضمن الحالتين مع بقاء أثره القانوني ملتبساً.`)
const chips=Object.entries(labels).map(([key,label])=>{
  const count=profiles.filter(p=>key==='all'||outcome(p.id)===key).length
  return `<button type="button" data-filter="${key}" aria-pressed="${key==='all'}"><strong>${fmt(count)}${key==='lesser'?'<sup>*</sup>':''}</strong><span>${label}</span></button>`
}).join('')
const queryLabel=t('Search names, roles, or charges','ابحث بالاسم أو الصفة أو التهمة')
layout(2,`
<section class="wrap people-intro">
  <div>
    <div class="eyebrow">${t('The final orders  ·  21 December 2026','منطوق القرار  ·  ٢١ كانون الأول ٢٠٢٦')}</div>
    <h1>${t('People &amp; charges','الأسماء والتهم')}</h1>
    <p>${t('Bitar’s 63 felony indictments cover 56 people and seven entries for organisations. Two orders list only misdemeanours, one with conflicting wording. Twelve defendants face no trial. Separate orders concern Michel Aoun and Nuno Vieira.','تشمل بنود الاتهام الـ٦٣ بجنايات ٥٦ شخصاً وسبعة قيود لهيئات معنوية. واقتصر بندان على جنح مع التباس في صياغة أحدهما، ومُنعت المحاكمة عن ١٢ مدّعى عليه. وخصّ ميشال عون ونونو فييرا بإجراءين مستقلّين.')}</p>
    <p class="caveat">${t('These are Judge Bitar’s allegations and decisions at the indictment stage. Only a trial can establish guilt.','هذه خلاصة ما نسبه القاضي البيطار إلى المعنيين وما قرّره في مرحلة الاتهام. ويبقى الفصل في الإدانة للمحكمة.')}</p>
    <a class="find-profile" href="#directory">${icon('search')}${t('Find a person or organisation','البحث عن شخص أو جهة')}</a>
  </div>
  <aside class="test">
    <div class="eyebrow">${t('Bitar’s legal test','معيار البيطار للمسؤولية')}</div>
    <h2>${t('Who knew, and who could act?','من عَلِمَ بالخطر ومن استطاع التدخّل؟')}</h2>
    <p>${t('For the homicide charges, Bitar argues that people who understood the danger and failed to use their powers to avert it accepted the risk of death. He applies Article 189 on indirect intent.','في اتهامات القتل، اعتبر البيطار أن من أدرك الخطر وأحجم عن استعمال صلاحيته لدرئه قَبِل بالمخاطرة بحياة الناس. هذا هو القصد الاحتمالي وفق المادة ١٨٩.')}</p>
    <button id="lawButton" aria-controls="law" aria-expanded="false">${icon('scale')}<span>${t('How Bitar applied the law','كيف طبّق البيطار القانون؟')}</span>${icon('plus')}</button>
  </aside>
</section>
<section id="law" class="wrap" hidden>
  <h2>${t('The legal reasoning','التعليل القانوني')}</h2>${law}
  <button class="subtle" id="collapseLaw">${icon('close')}${t('Close legal explanation','إغلاق الشرح القانوني')}</button>
</section>
<section id="directory" aria-label="${t('Directory','دليل الأسماء')}">
<div class="wrap">
  <div class="filters" role="group" aria-label="${t('Filter by outcome','التصفية بحسب القرار')}">${chips}</div>
  <div class="footnote">* ${t('The count includes','يشمل العدد')} ${person(77,'Assaad Tfaili','أسعد طفيلي')}. ${t('Order 77 lists six charges but ends with conflicting wording.','يعدّد البند ٧٧ ستّ جنح ثم يختتم بصياغة ملتبسة.')} <a href="${source(1524,77,'ar')}">${t('Arabic original','النص العربي')}</a></div>
  <div class="lookup">
    <label class="field">${icon('search')}<input id="name" type="search" aria-label="${queryLabel}" placeholder="${queryLabel}" maxlength="130" autocomplete="off" dir="auto"></label>
    <label class="select"><select id="group" aria-label="${t('Institution or role','الجهة أو الصفة')}">
      <option value="">${t('All institutions and roles','كل الجهات والصفات')}</option>
      ${groups.map((pair,i)=>`<option value="${i}">${pick(pair)}</option>`).join('')}
    </select>${icon('down')}</label>
  </div>
  <div class="toolrow"><p id="results" aria-live="polite"></p>
    <button id="reset" hidden>${t('Clear filters','إلغاء التصفية')}</button><button id="expand">${t('Expand all','فتح الكل')}</button>
  </div>
  <div id="entries"></div>
  <div id="searchBook">
    <div><strong>${t('Looking for another name?','تبحث عن اسم آخر؟')}</strong>
    <p>${t('This directory covers all 77 defendant entries, two separate orders, and 17 officials and witnesses. Search all 1,525 pages for other mentions, including witnesses and experts.','يشمل الدليل البنود الـ٧٧ لجميع المدّعى عليهم، وإجراءين مستقلّين، و١٧ اسماً لمسؤولين وشهود. ابحث في صفحات القرار الـ١٬٥٢٥ عن أسماء أخرى، بمن فيها الشهود والخبراء.')}</p></div>
    <a id="bookLink" href="./#q=">${icon('reader')}<span></span></a>
  </div>
</div></section>`)

const warrants=[13,33,29,30,14,16,18,67,25,26,46,31]
const offenceNames={
  373:t('breach of official duty','الإخلال بالواجبات الوظيفية'),
  770:t('breach of regulations','مخالفة الأنظمة'),
  594:t('offence involving firefighting equipment','مخالفة تتعلق بمعدّات الإطفاء')
}
const art=(label,nums)=>`<li>${label} <bdi dir="ltr">${nums}</bdi></li>`
function charges({id,articles}){
  const has=n=>articles.includes(n)
  if(id<=12)return `<p>${t('Bitar ordered that this defendant should not stand trial. This is a pretrial decision.','قرّر البيطار منع المحاكمة في مرحلة التحقيق، قبل صدور أيّ حكم في محاكمة.')}</p>`
  if(id>83)return `<p>${t('Named in the evidence. The final orders contain no individual charge or decision barring trial for this person.','ورد الاسم في الوقائع. ولا يتضمّن منطوق القرار اتّهاماً أو ظنّاً أو منع محاكمة خاصّاً بهذا الشخص.')}</p>`
  if(id>77)return `<p>${t('A separate procedural order. This person is outside the 77 defendant entries.','إجراء مستقل خارج البنود الـ٧٧ الخاصة بالمدّعى عليهم.')}</p>`
  if(id>=76)return `<p>${t('The six misdemeanours listed concern negligent homicide and injury (564, 565), negligent fire and damage to transport infrastructure (593, 600), breach of official duty (373), and regulatory violations (770). Bitar relies on a failure to recognise and address a danger that should have been discovered.',
    'الجنح الستّ المذكورة هي القتل والإيذاء عن غير قصد (٥٦٤ و٥٦٥)، والتسبّب خطأً بحريق وبتخريب طرق النقل (٥٩٣ و٦٠٠)، والإخلال بالواجبات (٣٧٣)، ومخالفة الأنظمة (٧٧٠). ويقوم التعليل على إهمال التثبّت من خطر كان يجب اكتشافه ومعالجته.')}</p>`
  const extra=[]
  if(has(554)){
    extra.push(art(t('Additional injury, fire, road, and property damage counts under Article 189 ·','جنح إيذاء وحريق وتخريب طريق وأملاك الغير مع المادة ١٨٩ ·'),'554–556, 590, 595, 733'))
    for(const n of [373,770,594])if(has(n))extra.push(art(offenceNames[n]+' ·',n))
    if(has(78))extra.push(art(t('Arms and Ammunition Law ·','قانون الأسلحة والذخائر ·'),has(67)?'78 + 67–68':'78'))
    if(has(172)){
      const sections=[119,139,147,150].filter(has).map(n=>n===119?'119(<bdi dir="rtl">ي، ل</bdi>)':n===150&&has(119)&&id!==21?'<bdi dir="ltr">150(1)</bdi>':n)
      extra.push(art(t('Ports and Harbours Regulations ·','نظام المرافئ والموانئ ·'),'172'+(sections.length?' + '+sections.join(', '):'')))
    }
    if(has(166))extra.push(art(t('Code of Military Justice ·','قانون القضاء العسكري ·'),'166'))
  }
  let body=`<p>${t('Intentional homicide (547), injury causing permanent disability (557), and intentional fire offences (587–589). Bitar applies indirect intent under Article 189. He alleges acceptance of the risk, without claiming a plan to cause the blast.',
    'القتل قصداً (٥٤٧)، والإيذاء المفضي إلى عاهة دائمة (٥٥٧)، وإضرام النار قصداً (٥٨٧ إلى ٥٨٩). يطبّق البيطار القصد الاحتمالي وفق المادة ١٨٩ على أساس القبول بالمخاطرة من دون افتراض تخطيط للتفجير.')}</p>`
  if(has(210))body+=`<p>${t('Article 210 applies to the entity through conduct on its behalf.','تُطبّق المادة ٢١٠ على الهيئة المعنوية عن الأفعال المرتكبة لحسابها.')}</p>`
  if(extra.length)body+=`<h5>${t('Additional misdemeanours','الجنح الإضافية')}</h5><ul>${extra.join('')}</ul>`
  const warrant=warrants.includes(id)?78:[28,40].includes(id)?79:0
  if(!has(210))body+=`<p class="minor">${t('The order calls for an arrest warrant.','ينصّ البند على إصدار مذكّرة توقيف.')} ${warrant?
    `<a href="${source(1524,warrant)}">${t('Order ','البند ')}${fmt(warrant)}</a> ${t('also lists this person for a warrant in absentia.','يذكر الاسم أيضاً لإصدار مذكّرة توقيف غيابية.')}`:''}</p>`
  return body
}

const compare=[
 [61,83,12],[27,28],[62,63,4,5],[59,60,62],[13,16,17,25],[32,33,77],[31,41,77],
 [42,84],[46,85],[11,49],[7,73,74],[6,67,68],[64,65,66],[75,8,82],[69,70,71,72],[10,93],
 [76,14,15],[20,1],[19,22,21],[38,39],[29,30],[58,12]
]
const map=new Map(profiles.map(p=>[p.id,p]))
function row(p) {
  const {id,name,role,reason,pages,order}=p
  const similar=compare.find(ids=>ids.includes(id))?.filter(i=>i!==id)??[]
  return `<details id="entry-${id}" class="profile" data-id="${id}">
    <summary>
      <span class="identity">
        <strong>${pick(name)}</strong>
        <span class="second" lang="${t('ar','en')}">${name[ar?0:1]}</span>
      </span>
      <span class="position">${pick(role)}</span>
      <span class="status ${outcome(id)}">${status(id)}</span>
      <span class="indicator">${icon('plus')}</span>
    </summary>
    <div class="record">
      <div class="basis">
        <h4>${id>83?t('Role in the evidence','دوره في الوقائع'):id>77?t('Why a separate order?','لماذا إجراء مستقلّ؟'):id<13?t('Why Bitar barred trial','أسباب منع المحاكمة'):t('Bitar’s reasoning','تعليل البيطار')}</h4>
        <p>${pick(reason)}</p>
        ${id===77?`<p class="warning">${order77}</p>`:''}
        <div class="citations">${icon('page')}${refs(pages)}</div>
        ${similar.length?`<div class="comparison"><h5>${t('Compare with','للمقارنة')}</h5>${similar.map(i=>person(i,...map.get(i).name)).join(' <span class="sep">·</span> ')}</div>`:''}
      </div>
      <div class="detail">
        <h4>${id>83?t('Procedural status','الوضع الإجرائي'):id<13||id>77?t('Outcome','النتيجة'):t('Charges and legal basis','التهم والأساس القانوني')}</h4>
        ${charges(p)}
      </div>
    </div>
    <div class="row-links">
      ${order?`<span>${t('Order ','البند ')}${fmt(id)}</span>
      <a href="${source(order,id,'en')}" lang="en">English</a>
      <a href="${source(order,id,'ar')}" lang="ar">العربية</a>`:''}
      <button class="copy">${icon('link')}<span>${t('Copy link','نسخ الرابط')}</span></button>
    </div>
  </details>`
}
const entries=byId('entries')
entries.innerHTML=groups.map((g,k)=>`<section class="group" data-group="${k}"><div class="group-title"><h2>${pick(g)} <small></small></h2><a href="#directory">${icon('search')}${t('Search','بحث')}</a></div>
  ${profiles.filter(p=>p.group===k).map(row).join('')}</section>`).join('')

const clean=s=>s.toLowerCase().normalize('NFKD').replace(/[\p{Mark}ـ]/gu,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,n=>'٠١٢٣٤٥٦٧٨٩'.indexOf(n)).replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim()
const rows=profiles.map(p=>{
  const el=byId('entry-'+p.id)
  const type=outcome(p.id)
  const terms=[...p.name,...p.role,...groups[p.group],p.aliases,...p.articles,labels[type],status(p.id)]
  if(p.order)terms.push('order بند '+p.id)
  if(type==='felony')terms.push('intentional homicide indirect intent fire injury قتل قصد احتمالي حريق إيذاء')
  if(type==='lesser')terms.push('negligence negligent homicide fire injury إهمال قتل خطأ حريق إيذاء')
  const haystack=clean([...terms,el.querySelector('.detail').textContent].join(' '))
  return {el,type,haystack,group:p.group}
})
const category=byId('group')
const query=byId('name')
const buttons=[...document.querySelectorAll('[data-filter]')]
const expand=byId('expand')
const reset=byId('reset')
let chosen='all'
const visible=()=>rows.filter(r=>!r.el.hidden)
function updateExpand(){
  expand.textContent=visible().every(r=>r.el.open)?t('Collapse all','إغلاق الكل'):t('Expand all','فتح الكل')
}
function show(){
  const words=clean(query.value).split(' ')
  const sizes=groups.map(()=>0)
  for(const {el,type,haystack,group} of rows){
    el.hidden=(chosen!=='all'&&chosen!==type)||(category.value!==''&&group!==+category.value)||!words.every(word=>haystack.includes(word))
    if(!el.hidden)sizes[group]++
  }
  document.querySelectorAll('.group').forEach((el,i)=>{
    el.hidden=!sizes[i]
    el.querySelector('small').textContent=fmt(sizes[i])
  })
  for(const btn of buttons)btn.setAttribute('aria-pressed',btn.dataset.filter===chosen)
  const n=visible().length
  query.dir=query.value?'auto':t('ltr','rtl')
  byId('results').textContent=n?t(`${fmt(n)} of ${fmt(rows.length)} entries`,`النتائج ${fmt(n)} من ${fmt(rows.length)}`):t('No matching profiles','لا توجد نتائج مطابقة')
  expand.hidden=n===0
  reset.hidden=chosen==='all'&&!query.value&&!category.value
  updateExpand()
  const value=query.value.trim()
  byId('bookLink').href='./#q='+encodeURIComponent(value)
  byId('bookLink').querySelector('span').textContent=value?t('Search the reader for “'+value+'”','البحث في القرار عن «'+value+'»'):t('Search the reader','البحث في القرار')
}
function clear(){
  query.value=''
  category.value=''
  chosen='all'
}
function filtered(){
  if(location.hash.startsWith('#entry-'))history.replaceState(null,'',location.pathname)
  show()
}
query.oninput=filtered
category.onchange=filtered
reset.onclick=()=>{clear();filtered();query.focus()}
buttons.forEach(b=>b.onclick=()=>{chosen=b.dataset.filter;filtered()})
expand.onclick=()=>{
  const open=visible().some(r=>!r.el.open)
  for(const {el} of visible())el.open=open
  updateExpand()
}
let queued=false
entries.addEventListener('toggle',()=>{
  if(queued)return
  queued=true
  requestAnimationFrame(()=>{updateExpand();queued=false})
},true)
entries.onclick=async event=>{
  const button=event.target.closest('.copy')
  if(!button)return
  const url=new URL(location.href)
  url.hash=button.closest('details').id
  try{
    await navigator.clipboard.writeText(url.href)
    const label=button.querySelector('span')
    label.textContent=t('Link copied','نُسخ الرابط')
    setTimeout(()=>label.textContent=t('Copy link','نسخ الرابط'),1800)
  }catch{window.prompt(t('Copy this link','انسخ هذا الرابط'),url.href)}
}
const lawButton=byId('lawButton')
function lawVisible(open){
  byId('law').hidden=!open
  lawButton.setAttribute('aria-expanded',open)
  lawButton.querySelector('span').textContent=open?t('Close legal explanation','إغلاق الشرح القانوني'):t('How Bitar applied the law','كيف طبّق البيطار القانون؟')
  const destination=open?byId('law'):lawButton
  destination.scrollIntoView({block:open?'start':'center'})
  if(!open){
    lawButton.focus({preventScroll:true})
    if(location.hash==='#law')history.replaceState(null,'',location.pathname)
  }
}
lawButton.onclick=()=>lawVisible(byId('law').hidden)
byId('collapseLaw').onclick=()=>lawVisible(false)
function jump(){
  if(location.hash==='#law'){lawVisible(true);return}
  const target=byId(location.hash.slice(1))
  if(!target?.matches('.profile'))return
  if(target.hidden){clear();show()}
  target.open=true
  target.scrollIntoView({block:'start'})
  target.querySelector('summary').focus({preventScroll:true})
}
addEventListener('hashchange',jump)
document.addEventListener('click',event=>{
  const link=event.target.closest('a')
  if(link&&link.hash===location.hash&&link.hash.startsWith('#entry-'))jump()
})
show()
if(location.hash)jump()
addEventListener('pageshow',()=>show())
