import {ar,t,layout,fmt,byId,icon,person,caseLink,cite,refs,source} from './feature.js?v=5504bb3e23'
import {groups,profiles} from './register.js?v=420c981dac'

const pick = pair=>pair[ar?1:0]
const map=new Map(profiles.map(p=>[p.id,p]))
const countEvidence=profiles.filter(p=>p.outcome==='evidence').length
const chapters={
  voyage:['The original shipment','شحنة النيترات'],
  beirut:['The Jordanian team','فريق المسح الأردني'],
  stranded:['Why the ship stayed','لماذا بقيت السفينة؟'],
  warehouse:['Choosing Warehouse 12','اختيار العنبر ١٢'],
  warnings:['Attempts at removal','محاولات إخراج النيترات'],
  security:['Security warnings','التحذيرات الأمنية'],
  repairs:['The repairs','أعمال التصليح'],
  fire:['4 August 2020','٤ آب ٢٠٢٠'],
  evidence:['The photographic evidence','الأدلّة المصوّرة']
}
const section=(en,arabic,body,pages)=>`<div><h3>${t(en,arabic)}</h3><p>${body}</p>${cite(pages)}</div>`
const law=`
  <div class="law-grid">
    ${section('Knowledge and a duty to act','العلم بالخطر وواجب التدخّل',
      t(`Bitar asks what each person knew, what they could do, and what their job required. For example, ${person(59,'Joseph al-Naddaf','جوزيف الندّاف')} warned the prosecutor that a fire could cause an explosion. Bitar used that warning as evidence of knowledge. He then examined whether Naddaf had checked that guards were in place and used his own officers to watch the building. In Bitar’s view, reporting the danger left those duties in place.`,
        `يسأل البيطار عمّا عرفه كلّ شخص، وما كان في وسعه فعله، وما تفرضه عليه وظيفته. فمثلاً، حذّر ${person(59,'Joseph al-Naddaf','جوزيف الندّاف')} النائب العام من أنّ حريقاً قد يؤدّي إلى انفجار. واستدلّ البيطار بهذا التحذير على علمه بالخطر، ثمّ بحث في ما إذا كان الندّاف قد تحقّق من وجود حرّاس وكلّف عناصره مراقبة العنبر. وبرأي البيطار، بقيت هذه الواجبات قائمة بعد إبلاغ النيابة العامّة.`),'588-591,1085,1088-1089,1444-1447')}
    ${section('Indirect intent or negligence?','القصد الاحتمالي أم الخطأ؟',
      t(`Under Article 189, an act or omission can be intentional in law if the person foresaw a possible criminal outcome and accepted the risk, even if the result went beyond what they intended. Bitar infers acceptance from leaving a known danger in place despite a duty and power to intervene. For ${person(76,'Kaaki','كعكي')} and ${person(77,'Tfaili','طفيلي')}, he instead reasons that they should have discovered the danger.`,
        `وفق المادة ١٨٩، تُعدّ الجريمة مقصودة إذا توقّع الفاعل احتمال النتيجة الجرمية لفعله أو امتناعه وقبل بالمخاطرة، ولو تجاوزت النتيجة ما أراده. ويستدلّ البيطار على القبول من ترك خطر معلوم قائماً مع وجود صلاحية وواجب للتدخّل. أمّا بالنسبة إلى ${person(76,'Kaaki','كعكي')} و${person(77,'Tfaili','طفيلي')} فبنى تعليله على أنّه كان عليهما اكتشاف الخطر.`),'1085,1088,1164-1165,1336-1337')}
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
      t(`Orders 13–75 cover 56 people and seven entity entries. Bitar applies Article 210 to acts by officers or employees on an entity’s behalf. Two Savaro registrations have separate orders even though Bitar describes one as a continuation of the other. Of the 63, 46 also face misdemeanour counts. For ${person(32,'Merhi','مرعي')}, the three-year time limit for prosecuting misdemeanours had passed. The ten-year limit for felonies still allowed a trial.`,
        `تتناول البنود ١٣ إلى ٧٥ ستة وخمسين شخصاً وسبعة قيود لكيانات. وتنسب المادة ٢١٠ إلى الهيئة المعنوية الأفعال المرتكبة لحسابها. ولتسجيلين من سافارو بندان رغم وصف أحدهما بأنه استمرار للآخر. وأضيفت جنح إلى ٤٦ من القيود الـ٦٣. وسقطت بعض الجنح بمرور الزمن كما في ${person(32,'Merhi','قضية مرعي')} حيث اعتمد البيطار ثلاث سنوات للجنح وعشراً للجنايات.`),'1273-1274,1486-1487,1510-1524')}
    ${section('What the orders decide','ما الذي قرّره المحقّق العدلي؟',
      t('A person listed as a defendant faced a formal accusation. Orders 1–12 bar trial for those defendants. Orders 13–76 send specific charges to trial. Order 77 contains conflicting language. Bitar excluded terrorism and deliberate sinking. Orders 78 and 79 concern arrest warrants for defendants already counted. Order 80 refers earlier decisions to Judicial Inspection. Order 81 directs trial before the Judicial Council.',
        'سبق الادّعاء على مَن مُنعت محاكمتهم في البنود ١ إلى ١٢. وتحيل البنود ١٣ إلى ٧٦ مدّعى عليهم إلى المحاكمة بتهم محدّدة، فيما يلتبس منطوق البند ٧٧. واستبعد البيطار الإرهاب والإغراق المتعمّد. وتتناول البنود ٧٨ و٧٩ مذكّرات توقيف لأشخاص سبق احتسابهم، والبند ٨٠ إحالة قرارات سابقة إلى التفتيش القضائي، والبند ٨١ المحاكمة أمام المجلس العدلي.'),'1084,1506-1510,1524-1525')}
    ${section('Warrants and earlier releases','مذكّرات التوقيف وإخلاء السبيل',
      t(`Bitar says only the investigating judge could authorise the releases of 25 January 2023. Order 78 calls for 12 defendants to return to custody. Order 79 reissues warrants against ${person(40,'Khalil','خليل')} and ${person(28,'Fenianos','فنيانوس')} after the prosecutor suspended enforcement of the earlier warrants. Both orders call for immediate detention.`,
        `يرى البيطار أنّ إخلاءات السبيل في ٢٥ كانون الثاني ٢٠٢٣ كانت من صلاحية المحقّق العدلي وحده. وأمر البند ٧٨ بإعادة ١٢ مدّعى عليه إلى التوقيف. وجدّد البند ٧٩ مذكّرتَي توقيف ${person(40,'Khalil','خليل')} و${person(28,'Fenianos','فنيانوس')} بعد وقف النيابة العامة تنفيذهما. وطلب تنفيذ التوقيف فوراً في البندين.`),'1506-1509,1524')}
  </div>`

function outcome(id){
  if(id<=12)return 'closed'
  if(id<=76)return 'charged'
  if([77,82,83].includes(id))return 'separate'
  return map.get(id).outcome
}
const labels={
  all:t('All entries','كلّ الأسماء'),
  charged:t('Indicted or charged','اتّهام أو ظنّ'),
  closed:t('Trial barred','منع المحاكمة'),
  explained:t('Not charged, with an explanation','عدم الملاحقة مع التعليل'),
  evidence:t('Named in the evidence','ورد الاسم في الأدلّة'),
  separate:t('Other orders','قرارات أخرى')
}
function status(id){
  if(id===83)return t('Parliamentary referral','إحالة إلى مجلس النواب')
  if(id===82)return t('Inquiry into identity','تحرٍّ عن الهوية')
  if(id===77)return t('Trial status unclear','التباس بشأن المحاكمة')
  if(id===76)return t('Charged · misdemeanours only','ظنّ بجنح فقط')
  if(id>=13&&id<=75)return map.get(id).articles.includes(554)?t('Indicted · felonies and misdemeanours','اتّهام بجنايات وظنّ بجنح'):t('Indicted · felonies only','اتّهام بجنايات فقط')
  if(id===10)return t('Trial barred · deceased','منع المحاكمة · وفاة')
  return labels[outcome(id)]
}
const order77=t(`<strong>Order 77 has conflicting wording.</strong> Bitar first charges Assaad Tfaili with six misdemeanours, then says he should face no trial for the offences attributed to him. In order 76, the word “remaining” makes clear that only the other allegations were dropped. Order 77 omits that word. Bitar’s reasoning on pages 1,336–1,337 supports a negligence charge. Because the order leaves the question of trial open, this directory lists Tfaili separately.`,
  `<strong>يلتبس منطوق البند ٧٧.</strong> يبدأ بالظنّ في أسعد طفيلي بستّ جنح، ثم يمنع محاكمته بالجرائم المسندة إليه من دون كلمة «سائر» الواردة في البند ٧٦. ويدعم التعليل في الصفحتين ١٣٣٦ و١٣٣٧ المسؤولية عن الإهمال. ولأنّ صياغة البند لا تحسم مسألة إحالته إلى المحاكمة، يرد اسمه في الدليل ضمن القرارات الأخرى.`)
const chips=Object.entries(labels).map(([key,label])=>{
  const count=profiles.filter(p=>key==='all'||outcome(p.id)===key).length
  return `<button type="button" data-filter="${key}" aria-pressed="${key==='all'}"><strong>${fmt(count)}</strong><span>${label}</span></button>`
}).join('')
const otherOrders=t(
  `Three orders are listed separately. Bitar sent Parliament documents concerning ${person(83,'Michel Aoun','ميشال عون')} and ordered further inquiries into ${person(82,'Nuno Vieira’s','نونو فييرا')} identity. ${person(77,'Assaad Tfaili’s','أسعد طفيلي')} order lists charges but leaves trial uncertain.`,
  `ترد ثلاثة قرارات على حدة. أحال البيطار مستندات تخصّ ${person(83,'Michel Aoun','ميشال عون')} إلى مجلس النواب، وأمر باستكمال التحري عن هويّة ${person(82,'Nuno Vieira','نونو فييرا')}. أمّا البند الخاصّ بـ${person(77,'Assaad Tfaili','أسعد طفيلي')} فيعدّد جنحاً من دون أن يحسم بوضوح مسألة المحاكمة.`)
const outcomeNotes={
  all:otherOrders,
  charged:t('Bitar found grounds for criminal charges and ordered trial before the Judicial Council. This includes 63 felony indictments and one case involving misdemeanours alone. Only the trial court can decide guilt.','رأى البيطار أنّ الأدلّة تبرّر الملاحقة وأمر بالمحاكمة أمام المجلس العدلي. وتشمل هذه الفئة ٦٣ بند اتّهام بجنايات وبنداً واحداً يقتصر على جنح. ويعود للمحكمة وحدها الفصل في الإدانة.'),
  closed:t('Each was formally accused during the investigation. In orders 1–12, Bitar decided that none of the allegations against these defendants should go to trial.','سبق الادّعاء على كلّ من يرد اسمه هنا. وفي البنود من ١ إلى ١٢، قرّر البيطار منع المحاكمة عن هؤلاء المدّعى عليهم في جميع الجرائم المنسوبة إليهم.'),
  explained:t('These people faced no charges. Bitar explains why their knowledge, duties, or actions did not establish criminal responsibility for the explosion.','لم يُدّعَ على هؤلاء الأشخاص. وشرح البيطار لماذا لا يترتّب على ما عرفوه أو ما فعلوه أو ما يدخل في صلاحيّاتهم أيّ مسؤوليّة جزائية عن الانفجار.'),
  evidence:t('Bitar brought no charges against these people and made no individual ruling on their criminal responsibility. The profiles identify any relevant findings about their duties or knowledge. Some appear solely as witnesses. In those cases the indictment explains what their evidence established.','لم يلاحق البيطار هؤلاء الأشخاص ولم يبتّ في المسؤولية الجزائية لأيّ منهم. ويعرض كلّ ملف ما خلص إليه بشأن مهامهم أو علمهم بالخطر حيث يتوافر ذلك. ومنهم من ورد اسمه بصفته شاهداً فحسب، فيبيّن الملف ما استُخلص من إفادته.'),
  separate:otherOrders
}
const queryLabel=t('Search names, roles, or articles','ابحث بالاسم أو الصفة أو رقم المادة')
const comparisons=[
  [61,12,t('Warnings to Diab and Machnouk','التحذيرات التي تلقّاها دياب والمشنوق')],
  [4,62,t('The judge and the prosecutor','قاضي العجلة والنائب العام')],
  [11,49,t('The Army inspector and his superior','خبير الجيش ورئيسه')],
  [41,77,t('Knowledge in the Higher Customs Council','العلم بالخطر في المجلس الأعلى للجمارك')],
  [14,76,t('Two heads of port safety','مسؤولان عن السلامة في المرفأ')],
  [6,68,t('Two workers at the same warehouse','عاملان في العنبر نفسه')],
  [7,73,t('The ship’s master and operator','ربّان السفينة ومشغّلها')],
  [8,75,t('The employee and the buyer','الموظّف والشركة المشترية')],
  [61,83,t('The prime minister and the president','رئيس الحكومة ورئيس الجمهورية')],
  [2,33,t('Keeping records and directing Customs','مسك السجلّات وإدارة الجمارك')],
  [112,12,t('Salam and Machnouk received the same warning','سلام والمشنوق تلقّيا التحذير نفسه')],
  [112,114,t('Salam, Berri, and the May 2014 letter','سلام وبري وكتاب أيار ٢٠١٤')],
  [115,101,t('Rifi, Najm, and the justice minister’s powers','ريفي ونجم وحدود صلاحية وزير العدل')]
]
const compareTitle=t('Compare profiles','مقارنة الملفّات')
layout(2,`
<section class="wrap people-intro">
  <div>
    <div class="eyebrow">${t('The indictment  ·  21 December 2026','منطوق القرار  ·  ٢١ كانون الأول ٢٠٢٦')}</div>
    <h1>${t('People &amp; charges','الأسماء والتهم')}</h1>
    <p>${t('Bitar’s 63 felony indictments cover 56 people and seven entries for organisations. He sent one further defendant to trial on misdemeanours alone and barred trial for 12 defendants. Each profile explains the grounds for the charges or for barring trial. For people who faced no charges, it distinguishes Bitar’s own reasons from rules that apply to their role and cases where he gives no individual explanation.','تشمل بنود الاتّهام بجنايات ٥٦ شخصاً وسبعة قيود لهيئات معنوية. وأحال البيطار مدّعى عليه آخر إلى المحاكمة بجنح فقط ومنع المحاكمة عن ١٢ مدّعى عليه. يشرح كلّ ملف أسباب الملاحقة أو منع المحاكمة. وفي شأن من لم يُلاحَقوا، يميّز الدليل بين التعليل الذي أورده البيطار صراحةً والقواعد التي تنطبق على مهامهم والحالات التي لم يورد فيها سبباً فردياً.')}</p>
    <p class="caveat">${t('These are Judge Bitar’s allegations and decisions at the indictment stage. Only a trial can establish guilt. Custody details reflect the record as of 21 December 2026.','هذه خلاصة ما نسبه القاضي البيطار إلى المعنيين وما قرّره في مرحلة الاتهام. ويبقى الفصل في الإدانة للمحكمة. وتقتصر معلومات التوقيف على ما ورد في القرار الصادر في ٢١ كانون الأول ٢٠٢٦.')}</p>
    <div class="ways-in">
      <a class="find-profile" href="#directory">${icon('search')}${t('Find a person or organisation','البحث عن شخص أو جهة')}</a>
      <a class="find-profile" id="compareLink" href="#compare">${icon('scale')}${compareTitle}</a>
    </div>
  </div>
  <aside class="test">
    <div class="eyebrow">${t('Bitar’s legal test','معيار البيطار للمسؤولية')}</div>
    <h2>${t('Who knew, and who could act?','من عَلِمَ بالخطر ومن استطاع التدخّل؟')}</h2>
    <p>${t('For the homicide charges, Bitar argues that people who understood the danger and failed to use their powers to avert it accepted the risk of death. He applies Article 189 on indirect intent.','في اتهامات القتل، اعتبر البيطار أن من أدرك الخطر وأحجم عن استعمال صلاحيته لدرئه قَبِل بالمخاطرة بحياة الناس. هذا هو القصد الاحتمالي وفق المادة ١٨٩.')}</p>
    <button id="lawButton" aria-controls="law" aria-expanded="false">${icon('scale')}<span>${t('How Bitar applied the law','كيف طبّق البيطار القانون؟')}</span>${icon('plus')}</button>
  </aside>
</section>
<section class="wrap" id="compare" aria-labelledby="compareHeading" hidden>
  <div class="pair-header">
    <h2 id="compareHeading">${compareTitle}</h2>
    <label class="select"><select id="pair" aria-label="${t('Choose a comparison','اختر المقارنة')}">
      ${comparisons.map((c,i)=>`<option value="${i}">${c[2]}</option>`).join('')}
    </select>${icon('down')}</label>
  </div>
  <div id="paired" aria-live="polite"></div>
  <button class="subtle" id="closePair">${icon('close')}${t('Close comparison','إغلاق المقارنة')}</button>
</section>
<section id="law" class="wrap" hidden>
  <h2>${t('The legal reasoning','التعليل القانوني')}</h2>${law}
  <button class="subtle" id="collapseLaw">${icon('close')}${t('Close legal explanation','إغلاق الشرح القانوني')}</button>
</section>
<section id="directory" aria-label="${t('Directory','دليل الأسماء')}">
<div class="wrap">
  <div class="filters" role="group" aria-label="${t('Filter by outcome','التصفية بحسب القرار')}">${chips}</div>
  <div class="footnote" id="outcomeNote" aria-live="polite"></div>
  <div class="lookup">
    <label class="field">${icon('search')}<input id="name" type="search" aria-label="${queryLabel}" placeholder="${queryLabel}" maxlength="130" autocomplete="off" dir="auto"></label>
    <label class="select"><select id="group" aria-label="${t('Institution or role','الجهة أو الصفة')}">
      <option value="">${t('All institutions and roles','كل الجهات والصفات')}</option>
      ${groups.map((pair,i)=>`<option value="${i}">${pick(pair)}</option>`).join('')}
    </select>${icon('down')}</label>
  </div>
  <div class="toolrow">
    <p id="results" aria-live="polite"></p>
    <label class="search-evidence"><input id="allText" type="checkbox">${t('Search full profiles','البحث في كامل الملفات')}</label>
    <button id="reset" hidden>${t('Clear filters','إلغاء التصفية')}</button><button id="expand">${t('Expand all','فتح الكل')}</button>
  </div>
  <div id="entries"></div>
  <div id="searchBook">
    <div><strong>${t('Looking for another name?','تبحث عن اسم آخر؟')}</strong>
    <p>${t(`This directory covers all 77 defendant entries and the orders concerning Michel Aoun and Nuno Vieira. It also includes people whose roles Bitar examined without bringing charges and ${fmt(countEvidence)} people named in the evidence. Search the full 1,525 pages for other names.`,`يشمل الدليل البنود الـ٧٧ الخاصّة بالمدّعى عليهم والقرارين المتعلّقين بميشال عون ونونو فييرا. ويضمّ أيضاً أشخاصاً شرح البيطار سبب انتفاء مسؤوليّتهم و${fmt(countEvidence)} شخصاً وردت أسماؤهم في الأدلّة من دون البتّ في مسؤوليّتهم. ويمكن البحث في صفحات القرار الـ١٬٥٢٥ عن أسماء أخرى.`)}</p>
    <a id="bookLink" href="./#q=">${icon('reader')}<span></span></a>
  </div>
</div></section>`)

const warrants=[13,33,29,30,14,16,18,67,25,26,46,31]
const offenceNames={
  373:t('Breach of official duty','الإخلال بالواجبات الوظيفية'),
  770:t('Breach of regulations','مخالفة الأنظمة'),
  594:t('Failure to equip Warehouse 12 with an automatic fire suppression system','عدم تجهيز العنبر ١٢ بنظام إطفاء تلقائي')
}
const art=(label,nums)=>`<li>${label} <bdi dir="ltr">${nums}</bdi></li>`
function charges({id,pages,articles,decision,decisionPages,history,historyPages,orderPages}){
  const has=n=>articles.includes(n)
  if(id<=12)return passage(history,historyPages+','+orderPages)
  if(outcome(id)==='explained')return passage(decision,decisionPages)
  if(id===82)return `<p>${t('Bitar sent FEM, the company Vieira represented, to trial under order 75. Order 82 concerns the steps required to bring a separate case against Vieira personally.','أحال البيطار الشركة التي كان يمثّلها فييرا إلى المحاكمة بموجب البند ٧٥. أمّا البند ٨٢ فيتعلّق بالتحرّيات اللازمة لملاحقة فييرا شخصياً.')}</p>${cite('1498,1524-1525')}`
  if(id===83)return `<p>${pick(decision)}</p>${cite(decisionPages)}`
  if(id>=76)return `<p>${t('Bitar’s reasoning rests on what the defendant should have discovered and done to prevent harm. The order lists six misdemeanours.','بنى البيطار تعليله على ما كان يجب أن يكتشفه المدّعى عليه وما كان عليه فعله لتفادي الضرر. ويعدّد البند ستّ جنح.')}</p>
    <ul>${art(t('Unintentional homicide and injury ·','القتل والإيذاء عن غير قصد ·'),'564, 565')}
      ${art(t('Breach of official duty and regulations ·','الإخلال بالواجبات ومخالفة الأنظمة ·'),'373, 770')}
      ${art(t('Negligently causing fire and damage ·','التسبّب بالحريق والأضرار عن إهمال ·'),'593, 600')}</ul>`
  const extra=[]
  if(has(554)){
    extra.push(art(t('Injuries, fire, and property damage, based on the same acceptance of risk (Article 189) ·','الإيذاء والحريق والتخريب على أساس القصد الاحتمالي نفسه (المادة ١٨٩) ·'),'554–556, 590, 595, 733'))
    for(const n of [373,770,594])if(has(n))extra.push(art(offenceNames[n]+' ·',n))
    if(has(78))extra.push(art(t('Unsafe storage of hazardous materials under the Arms and Ammunition Law ·','تخزين المواد الخطرة خلافاً لشروط قانون الأسلحة والذخائر ·'),has(67)?'78 + 67–68':'78'))
    if(has(172)){
      const sections=[119,139,147,150].filter(has).map(n=>n===119?'119(<bdi dir="rtl">ي، ل</bdi>)':n===150&&has(119)&&id!==21?'<bdi dir="ltr">150(1)</bdi>':n)
      let issue=t('Unsafe storage of hazardous materials','تخزين المواد الخطرة بطريقة غير آمنة')
      if(has(139))issue=has(147)?t('Failure to guard the warehouse and separate dangerous goods','عدم حراسة العنبر وفصل البضائع الخطرة'):t('Failure to guard the warehouse','عدم حراسة العنبر')
      else if(has(119))issue=has(147)?t('Unsafe storage and work producing sparks near dangerous goods','التخزين غير الآمن وأعمال تُحدث شرراً قرب البضائع الخطرة'):t('Work producing sparks near dangerous goods','أعمال تُحدث شرراً قرب البضائع الخطرة')
      else if(has(147))issue=t('Failure to separate dangerous goods and protect them from heat','عدم فصل البضائع الخطرة وحمايتها من الحرارة')
      extra.push(art(issue+t(' (Ports and Harbours Regulations) ·',' (نظام المرافئ والموانئ) ·'),'172'+(sections.length?' + '+sections.join(', '):'')))
    }
    if(has(166))extra.push(art(t('Code of Military Justice ·','قانون القضاء العسكري ·'),'166'))
  }
  const intent=has(210)
    ? t('Bitar says people acting for the organisation contributed to the explosion, foresaw the possibility of deaths, and accepted that risk. He treats this as indirect intent under Article 189. Under Article 210 he also charges the organisation because they acted on its behalf.','يرى البيطار أنّ من تصرّفوا لحساب الهيئة المعنوية أسهموا في وقوع الانفجار وتوقّعوا احتمال وفاة أشخاص وقبلوا بالمخاطرة. واعتبر ذلك قصداً احتمالياً وفق المادة ١٨٩. ولاحق الهيئة أيضاً بموجب المادة ٢١٠ لأنّهم تصرّفوا باسمها.')
    : t('Bitar treats this conduct as one of several causes of the explosion under Article 204. He alleges that the defendant foresaw that a fire or explosion could kill people and accepted that risk. Under Article 189, that amounts to indirect intent even without a plan to cause the blast.','اعتبر البيطار هذا التصرّف أحد أسباب الانفجار وفق المادة ٢٠٤. ورأى أنّ المدّعى عليه توقّع احتمال وقوع حريق أو انفجار يودي بحياة أشخاص وقبل بالمخاطرة. واعتبر ذلك قصداً احتمالياً بموجب المادة ١٨٩ ولو لم يخطّط للانفجار.')
  let body=`<p>${intent}</p>${cite(has(210)?'1085-1088,'+pages:'1085-1088')}
    <h5>${t('Felony charges','الجنايات')}</h5>
    <ul>${art(t('Intentional homicide ·','القتل قصداً ·'),547)}
      ${art(t('Injury causing permanent disability ·','الإيذاء المفضي إلى عاهة دائمة ·'),557)}
      ${art(t('Intentional fire offences ·','إضرام النار قصداً ·'),'587–589')}</ul>`
  if(extra.length)body+=`<h5>${t('Additional misdemeanours','الجنح الإضافية')}</h5><ul>${extra.join('')}</ul>`
  if(has(172)||has(78)||has(594))body+=cite(has(172)?'1093-1094,1471-1472':'1471-1472')
  return body
}

function jurisdiction(id) {
  if([27,28,40,61].includes(id)){
    return `<h5>${t('Why the Judicial Council can hear the case','اختصاص المجلس العدلي')}</h5>
      <p>${t('Bitar reads Articles 70 and 71 of the Constitution narrowly. He says the homicide, injury, and fire charges go beyond a breach of ministerial duties and fall within the Judicial Council’s jurisdiction.','فسّر البيطار المادتين ٧٠ و٧١ من الدستور تفسيراً ضيّقاً. واعتبر أنّ جرائم القتل والإيذاء وإضرام النار تتجاوز الإخلال بالواجبات الوزارية وتدخل في اختصاص المجلس العدلي.')}</p>${cite('1080-1081')}`
  }
  if(id===62||id===63){
    const explanation=id===62
      ? t('Article 354 of the Code of Criminal Procedure provides a special court for the public prosecutor at the Court of Cassation. Bitar says that once the case went to the Judicial Council, its exclusive jurisdiction took precedence.','تنصّ المادة ٣٥٤ من أصول المحاكمات الجزائية على هيئة خاصّة لمحاكمة النائب العام التمييزي. ورأى البيطار أنّ إحالة القضية إلى المجلس العدلي جعلت الاختصاص الحصري لهذا المجلس مقدّماً على اختصاص تلك الهيئة.')
      : t('Bitar says Article 356 of the Code of Criminal Procedure gives the Judicial Council jurisdiction over the acts referred to it regardless of who committed them. Under Article 362 he can therefore question a judge as a defendant.','رأى البيطار أنّ المادة ٣٥٦ من أصول المحاكمات الجزائية تُنيط بالمجلس العدلي النظر في الأفعال المحالة إليه مهما كانت صفة مرتكبيها، وأنّ المادة ٣٦٢ تجيز له استجواب القاضي بصفة مدّعى عليه.')
    return `<h5>${t('Jurisdiction over judges','صلاحية محاكمة القضاة')}</h5><p>${explanation}</p>${cite('1081-1083')}`
  }
  return ''
}

function procedure(p){
  const {id,barsOther,articles,history,historyPages}=p
  if(!history||id<=12)return ''
  const notes=[pick(history)]
  if(warrants.includes(id)){
    notes.push(t('Bitar says the prosecutor who ordered the January 2023 release lacked the authority to do so. Only the investigating judge could authorise it.','اعتبر البيطار أنّ النائب العام الذي أمر بإخلاء السبيل في كانون الثاني ٢٠٢٣ تجاوز صلاحيته، إذ يعود القرار للمحقّق العدلي وحده.'))
    notes.push(`<a href="${source(1524,78)}">${t('Order 78','البند ٧٨')}</a> ${t('directs that a new arrest warrant be issued in his absence and that he be returned to custody immediately.','يقضي بإصدار مذكّرة توقيف غيابيّة جديدة بحقّه وإعادته فوراً إلى مكان توقيفه السابق.')}`)
  }else if(id===28||id===40){
    notes.push(`<a href="${source(1524,79)}">${t('Order 79','البند ٧٩')}</a> ${t('calls for a new arrest warrant in his absence and his immediate detention.','يقضي بإصدار مذكّرة توقيف غيابية جديدة بحقّه وسوقه فوراً إلى مكان التوقيف.')}`)
  }else if(id<=75&&!articles.includes(210)&&![27,42,43,44,45,47,48,56,57,58,61,62,69].includes(id)){
    notes.push(t(`Bitar’s final decision also calls for an arrest warrant (order ${fmt(id)}).`,`وفي البند ${fmt(id)} من قراره، أمر البيطار أيضاً بإصدار مذكّرة توقيف.`))
  }
  if(barsOther&&id!==76)notes.push(t('Bitar limited the trial to the charges listed above.','وحصر البيطار المحاكمة بالتهم المذكورة أعلاه ومنعها عن سائر الجرائم المنسوبة في هذه القضية.'))
  return `<div class="procedure"><h4>${t('Case history','مسار القضية')}</h4>
     <p>${notes.join(' ')}</p>${cite(warrants.includes(id)?historyPages+',1508-1509':historyPages)}
  </div>`
}

const related=[
 [12,112,61],[59,125,126,107,60],[13,16,17,25],[4,62,5,63],[7,73,74],[26,4,106],[69,70,71,72],[29,30,33],[64,65,66],
 [112,12,27,113,114,58],[113,114,57,112],[115,101,118,119,7,10],[116,58,57,60],[117,28,84,85],
 [119,27,120,4],[120,108,4,25],[121,4,7,96,136],[122,4,5,33,106],
 [123,25,26,7],[124,16,17,13,111],[125,126,59,60,46],[126,59,105,107],
 [127,29,30,41,31],[128,45,43,109],[129,29,30,46],[130,131,19,13,22],[131,64,65,22],
 [132,68,67,6,64],[133,134,70,69,136],[134,136,73,75],[135,69,71,73],[136,71,96,121,111],
 [137,7,26,25,8],[138,97,29,124,96],[139,140,99,100],
 [61,83,91,90,88,12],[83,60,101,102],[27,28,25,40],[59,60,62,63],[32,33,77],[31,41,77],
 [42,84,47,43],[46,85,48],[11,49,50,51,52],[6,67,68],[75,8,82],[10,93],
 [76,14,15,23],[20,37,26,1,36],[19,22,21],[38,39,110],[58,12,57],[40,32,33],[24,13,18],
 [3,89,32],[2,31,33],[34,32,35],[43,44,45,48],[53,54,55,56,57],[58,57,56],[59,107,105,104],[104,62],
 [8,9,75,70],[90,91,61,60],[84,85,87,88],[101,102,103,88],[89,29],[92,73,74],[93,94,86,73],
 [95,8,96],[96,97,111],[98,64,22,110],[99,100,68],[108,109,5,45],[28,102,27],[23,14,21],[65,67,68],[7,10,93],
 [18,16,17],[60,88,83],[37,38,39],[26,25,13],[46,59],[42,52,50],[61,101,102],[68,21,39]
]
function passage(words, pages){
  return `<p>${pick(words)}</p>${cite(pages)}`
}

function finding(p){
  const {id,reason,pages}=p
  let label=t('Why Bitar brought charges','أسباب الاتّهام')
  if(outcome(id)==='explained') label=t('Why Bitar did not bring charges','أسباب عدم الملاحقة')
  else if(outcome(id)==='evidence') label=t('No charge · No individual ruling','لا ملاحقة ولا بتّ في المسؤولية الفردية')
  else if(id===83) label=t('Why Bitar referred the matter to Parliament','أسباب الإحالة إلى مجلس النواب')
  else if(id===82) label=t('Why Bitar ordered further inquiries','أسباب استكمال التحرّي')
  else if(id<=12) label=t('Why Bitar barred trial','أسباب منع المحاكمة')
  else if(id>=76) label=t('Why Bitar alleged negligence','أسباب الملاحقة على أساس الإهمال')
  return `<h4 class="finding">${label}</h4>${passage(reason,pages)}`
}

function row(p) {
  const {id,name,role,context,contextPages,evidence,sources,followup,followupPages,order,chapter}=p
  const listsCharges=outcome(id)==='charged'||id===77
  const heading=outcome(id)==='charged'?t('Charges sent to trial','التهم المحالة إلى المحاكمة'):
    id===77?t('Charges listed in order 77','الجنح الواردة في البند ٧٧'):
    id===83?t('What Bitar ordered sent to Parliament','ما أمر البيطار بإرساله إلى مجلس النواب'):
    id===82?t('The orders for FEM and Vieira','القراران في شأن الشركة وفييرا'):
    id<=12?t('Case history and outcome','مسار القضية ونتيجتها'):t('Bitar’s conclusion','خلاصة البيطار')
  const similar=[...new Set(related.filter(ids=>ids.includes(id)).flat())].filter(i=>i!==id).slice(0,5)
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
        <h4>${t('Role in the case','الدور في القضية')}</h4>
        ${passage(context,contextPages)}
        <h4>${id===83?t('State Security’s warning','تحذير أمن الدولة'):t('Evidence and testimony','الأدلّة والإفادات')}</h4>
        ${passage(evidence,sources)}
        ${id===83?`<h4>${t('The presidency’s account and the follow-up','رواية الرئاسة والمتابعة')}</h4>`:''}
        ${followup?passage(followup,followupPages):''}
        ${listsCharges?finding(p):''}
        ${id===77?`<p class="warning">${order77} <a href="${source(1524,77,'ar')}">${t('Read the Arabic wording','قراءة النصّ العربي')}</a></p>`:''}
      </div>
      <div class="detail">
        ${listsCharges?'':finding(p)}
        ${outcome(id)==='evidence'?'':`<h4>${heading}</h4>${charges(p)}`}
        ${listsCharges?cite(id===77||p.orderPages.includes('1524')?p.orderPages:p.orderPages+',1524'):''}
        ${jurisdiction(id)}
        ${procedure(p)}
      </div>
    </div>
    <div class="connections">
      <div class="comparison"><h5>${t('Related profiles','أسماء ذات صلة')}</h5>${similar.map(i=>person(i,...map.get(i).name)).join(' <span class="sep">·</span> ')}</div>
      <div class="chapter"><h5>${t('In the timeline','في التسلسل الزمني')}</h5>${caseLink(chapter,...chapters[chapter])}</div>
    </div>
    <div class="row-links">
      ${order?`<span>${t('Read order ','اقرأ البند ')}${fmt(id)}</span>
      <a href="${source(order,id,'en')}" lang="en">English</a>
      <a href="${source(order,id,'ar')}" lang="ar">العربية</a>`:''}
      <button class="copy">${icon('link')}<span>${t('Copy link','نسخ الرابط')}</span></button>
    </div>
  </details>`
}
const entries=byId('entries')
entries.innerHTML=groups.map((g,k)=>`<section class="group" data-group="${k}"><div class="group-title"><h2>${pick(g)} <small></small></h2><a href="#directory">${icon('search')}${t('Search','بحث')}</a></div>
  ${profiles.filter(p=>p.group===k).map(row).join('')}</section>`).join('')

const pair=byId('pair')
const comparison=byId('compare')
function compareCases(){
  const [a,b]=comparisons[Number(pair.value)]
  byId('paired').innerHTML=[a,b].map(id=>{
    const p=map.get(id)
    return `<section>
      <span class="status ${outcome(id)}">${status(id)}</span>
      <h3>${person(id,...p.name)}</h3><p class="position">${pick(p.role)}</p>
      ${passage(p.context,p.contextPages)}
      ${passage(p.evidence,p.sources)}
      ${p.followup?passage(p.followup,p.followupPages):''}
      ${finding(p)}
      ${id===77?`<p class="warning">${order77}</p>`:''}
      ${outcome(id)==='explained'?passage(p.decision,p.decisionPages):''}
      <a class="open-person" href="#entry-${id}">${t('Read the full profile','قراءة الملف الكامل')}</a>
    </section>`
  }).join('')
}
pair.onchange=()=>{
  compareCases()
  history.replaceState(null,'',location.pathname+'#compare-'+pair.value)
}
byId('closePair').onclick=()=>{
  comparison.hidden=true
  if(location.hash.startsWith('#compare'))history.replaceState(null,'',location.pathname)
  byId('compareLink').focus()
}

const clean=s=>s.toLowerCase().normalize('NFKD').replace(/[\p{Mark}ـ]/gu,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,n=>'٠١٢٣٤٥٦٧٨٩'.indexOf(n)).replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim()
const rows=profiles.map(p=>{
  const el=byId('entry-'+p.id)
  const type=outcome(p.id)
  const terms=[...p.name,...p.role,...groups[p.group],p.aliases,...p.articles,labels[type],status(p.id)]
  const orders=p.order?[p.id]:[]
  if(warrants.includes(p.id))orders.push(78)
  if([28,40].includes(p.id))orders.push(79)
  if(orders.length)terms.push('order بند',...orders)
  if(p.articles.length)terms.push('article المادة مواد')
  if(type==='explained')terms.push('not charged no charge reasons عدم الادعاء تعليل لا ملاحقة')
  if(type==='charged')terms.push('indicted or charged محاكمة')
  if(type==='closed')terms.push('trial barred no trial منع المحاكمة')
  if(type==='evidence')terms.push('named in the evidence not charged no charge ورد في الوقائع عدم الادعاء لا ملاحقة')
  if(p.articles.includes(373))terms.push('breach of official duty الإخلال بالواجبات')
  if(p.articles.includes(770))terms.push('breach of regulations مخالفة الأنظمة')
  if(p.articles.includes(78))terms.push('arms ammunition unsafe storage الأسلحة الذخائر التخزين')
  if(p.articles.includes(594))terms.push('automatic fire suppression fire extinguishing نظام إطفاء تلقائي')
  if(p.articles.includes(172))terms.push('ports harbours المرافئ الموانئ')
  if(p.articles.includes(166))terms.push('military justice القضاء العسكري')
  if(p.articles.includes(547))terms.push('felony felonies intentional homicide indirect intent fire injury جناية جنايات قتل قصد احتمالي حريق إيذاء')
  if(p.articles.includes(564))terms.push('misdemeanours misdemeanors negligence negligent homicide fire injury جنح إهمال قتل خطأ حريق إيذاء')
  if(p.articles.includes(554))terms.push('misdemeanours misdemeanor جنح')
  const haystack=clean(terms.join(' '))
  const fullText=clean([...p.context,...p.evidence,...(p.followup||[]),...p.reason,...(p.decision||[]),...(p.history||[])].join(' '))
  return {el,type,haystack,fullText,group:p.group,orders,articles:p.articles}
})
const category=byId('group')
const query=byId('name')
const allText=byId('allText')
const buttons=[...document.querySelectorAll('[data-filter]')]
const expand=byId('expand')
const reset=byId('reset')
let chosen='all'
const visible=()=>rows.filter(r=>!r.el.hidden)
function updateExpand(){
  expand.textContent=visible().every(r=>r.el.open)?t('Collapse all','إغلاق الكل'):t('Expand all','فتح الكل')
}
function show(){
  byId('outcomeNote').innerHTML=outcomeNotes[chosen]
  const search=clean(query.value)
  const order=search.match(/^(?:order|البند|بند) (?:رقم )?(\d+)$/)
  const article=search.match(/^(?:article|الماده|ماده) (?:رقم )?(\d+)$/)
  const words=search.split(' ')
  const sizes=groups.map(()=>0)
  for(const {el,type,haystack,fullText,group,orders,articles} of rows){
    const match=order?orders.includes(+order[1]):article?articles.includes(+article[1]):
      words.every(word=>haystack.includes(word)||(allText.checked&&fullText.includes(word)))
    el.hidden=(chosen!=='all'&&chosen!==type)||(category.value!==''&&group!==+category.value)||!match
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
  reset.hidden=chosen==='all'&&!query.value&&!category.value&&!allText.checked
  updateExpand()
  const value=query.value.trim()
  byId('bookLink').href='./#q='+encodeURIComponent(value)
  byId('bookLink').querySelector('span').textContent=value?t('Search the reader for “'+value+'”','البحث في القرار عن «'+value+'»'):t('Search the reader','البحث في القرار')
}
function clear(){
  allText.checked=false
  query.value=''
  category.value=''
  chosen='all'
}
function filtered(){
  if(location.hash.startsWith('#entry-'))history.replaceState(null,'',location.pathname)
  show()
}
query.oninput=filtered
allText.onchange=filtered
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
  const summary=event.target.closest('summary')
  if(summary){
    const profile=summary.closest('details')
    history.replaceState(null,'',location.pathname+(profile.open?'':'#'+profile.id))
    return
  }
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
  const match=location.hash.match(/^#compare(?:-(\d+))?$/)
  if(match&&(!match[1]||comparisons[+match[1]])){
    if(match[1])pair.value=String(+match[1])
    comparison.hidden=false
    compareCases()
    comparison.scrollIntoView({block:'start'})
    pair.focus({preventScroll:true})
    return
  }
  if(location.hash==='#law'){lawVisible(true);return}
  const target=byId(location.hash.slice(1))
  if(!target?.matches('.profile'))return
  if(target.hidden){clear();show()}
  target.open=true
  const heading=target.closest('.group').querySelector('.group-title')
  target.style.scrollMarginTop=heading.offsetHeight+'px'
  target.scrollIntoView({block:'start'})
  target.querySelector('summary').focus({preventScroll:true})
}
addEventListener('hashchange',jump)
document.addEventListener('click',event=>{
  const link=event.target.closest('a')
  if(link&&link.hash===location.hash&&(link.hash.startsWith('#entry-')||link.hash==='#compare'))jump()
})
show()
if(location.hash){
  jump()
  const originalHash=location.hash
  document.fonts.ready.then(()=>{
    if(originalHash===location.hash)jump()
  })
}
addEventListener('pageshow',()=>show())
