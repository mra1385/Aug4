import {t, layout, byId, icon, person, refs, cite} from './feature.js?v=5504bb3e23'

const sections = [
  ['voyage',t('The nitrate shipment','شحنة النيترات'),t('February to October 2013','شباط إلى تشرين الأول ٢٠١٣'),t('The order from Mozambique','طلبية من موزمبيق')],
  ['beirut',t('The Jordanian team','فريق المسح الأردني'),t('March 2012 to November 2013','آذار ٢٠١٢ إلى تشرين الثاني ٢٠١٣'),t('How a survey for oil and gas brought the <em>Rhosus</em> to Beirut','كيف قاد المسح بحثاً عن النفط والغاز «روسوس» إلى بيروت؟')],
  ['stranded',t('The ship is stranded','تعذّر الإبحار'),t('November 2013 to April 2014','تشرين الثاني ٢٠١٣ إلى نيسان ٢٠١٤'),t('Why the equipment left and the nitrate stayed','لماذا غادرت المعدّات وبقيت النيترات؟')],
  ['warehouse',t('Warehouse 12','العنبر رقم ١٢'),t('June to November 2014','حزيران إلى تشرين الثاني ٢٠١٤'),t('Who chose Warehouse 12?','من اختار العنبر رقم ١٢؟')],
  ['warnings',t('Attempts at removal','محاولات الإخراج'),t('2014 to 2019','٢٠١٤ إلى ٢٠١٩'),t('Why the nitrate stayed in the port','لماذا بقيت النيترات في المرفأ؟')],
  ['security',t('Security warnings','التحذيرات الأمنية'),t('July 2019 to July 2020','تموز ٢٠١٩ إلى تموز ٢٠٢٠'),t('A warning about theft and an explosion','تحذير من السرقة والانفجار')],
  ['repairs',t('The repair order','قرار التصليح'),t('28 July to 3 August 2020','٢٨ تموز حتى ٣ آب ٢٠٢٠'),t('What the workers were asked to fix','ماذا طُلب من العمّال تصليحه؟')],
  ['fire',t('4 August 2020','٤ آب ٢٠٢٠'),t('4 August 2020  ·  Beirut time','٤ آب ٢٠٢٠  ·  توقيت بيروت'),t('From the last repair to the two explosions','من آخر عملية تلحيم إلى الانفجارين')],
  ['evidence',t('The evidence','حدود الأدلة'),t('The investigation','نتائج التحقيق'),t('What the evidence can tell us','ما الذي تثبته الأدلة؟')]
]
const heading = n => `<div class="eyebrow">${sections[n][2]}</div><h2>${sections[n][3]}</h2>`
const para = (en,arabic) => `<p>${t(en,arabic)}</p>`
function entry(date,title,body,pages){
  return `<div><span class="time">${date}</span><h3>${title}</h3>${body}${cite(pages)}</div>`
}
function exhibit(file,page,width,height,en,arabic){
  const caption=t(en,arabic)
  return `<figure>
    <button class="photo" aria-label="${t('Enlarge','تكبير الصورة')} · ${caption}" aria-haspopup="dialog">
      <img src="exhibits/${file}.webp" alt="${caption}" width="${width}" height="${height}" ${page===75?'fetchpriority="high"':'loading="lazy"'}>
      <span>${icon('zoom')}</span>
    </button>
    <figcaption><span>${caption}</span>${refs(page)}</figcaption>
  </figure>`
}
const sourceNote=t('This account draws only on Judge Tarek Bitar’s indictment. Page links open the passages behind each entry.',
                   'يستند هذا العرض حصراً إلى قرار القاضي طارق البيطار الاتهامي. تفتح الروابط الصفحات التي يستند إليها كلّ بند.')
const chapterList = sections.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')
layout(1,`
<div class="hero wrap">
  <div class="lead">
    <div class="eyebrow">${t('Beirut  ·  4 August 2020','بيروت  ·  ٤ آب ٢٠٢٠')}</div>
    <h1>${t('From the <em>Rhosus</em><br>to Warehouse 12','من «روسوس»<br>إلى العنبر رقم ١٢')}</h1>
    ${para('In November 2013, a ship carrying 2,750 tonnes of ammonium nitrate came to Beirut to pick up survey vehicles. The vehicles left on another ship. The nitrate stayed. Nearly seven years later, much of it exploded.',
           'في تشرين الثاني ٢٠١٣ وصلت إلى بيروت سفينة تحمل ٢٬٧٥٠ طنّاً من نيترات الأمونيوم لتحميل آليات للمسح الزلزالي. غادرت الآليات على متن سفينة أخرى وبقيت النيترات. وبعد نحو سبع سنوات، في ٤ آب ٢٠٢٠، انفجر قسم كبير منها.')}
    <div class="hero-links"><a href="#voyage">${icon('list')}${t('Read the timeline','تسلسل الأحداث')}</a><a href="#fire">${t('Go to 4 August','أحداث ٤ آب')}</a></div>
  </div>
  ${exhibit('opening_0075',75,734,471,'The Rhosus, the vessel that carried the nitrate.','سفينة «روسوس» التي نقلت النيترات.')}
</div>
<div class="abstract"><div class="wrap">
  <div><h2>${t('Why Beirut?','لماذا بيروت؟')}</h2>${para('The nitrate was bound for an explosives manufacturer in Mozambique. Short of cash for the voyage, ship operator Igor Grechushkin agreed to carry a Jordanian company’s equipment from Beirut to Aqaba.','كانت النيترات في طريقها إلى مصنع متفجّرات في موزمبيق. ولتمويل ما تبقّى من الرحلة، وافق مشغّل السفينة إيغور غريتشوشكين على نقل معدّات شركة أردنية من بيروت إلى العقبة.')}</div>
  <div><h2>${t('Why did it stay?','لماذا بقيت النيترات؟')}</h2>${para('Bitar found no plan to leave the cargo in Lebanon. After the ship was detained, the state sought permission to unload it. Port officials chose Warehouse 12. Warnings and attempts at removal went on for years.','لم يجد البيطار خطّة لإبقاء النيترات في لبنان. وبعد احتجاز السفينة طلبت الدولة الإذن بتفريغها واختارت إدارة المرفأ العنبر ١٢. وتوالت التحذيرات ومحاولات الإخراج لسنوات.')}</div>
  <div><h2>${t('What set it off?','كيف وقع الانفجار؟')}</h2>${para('Bitar traces the fire to welding at door 3. The flames reached a stock of firecrackers. Their explosion tore open the warehouse and let in air that fed the fire. About half a minute later, much of the nitrate detonated.','يعزو البيطار الحريق إلى التلحيم عند الباب رقم ٣. وصلت النار إلى المفرقعات فانفجرت وصدّعت العنبر، فدخل هواء غذّى الحريق. وبعد نحو نصف دقيقة انفجر قسم كبير من النيترات.')}</div>
</div></div>
<div class="wrap mobile-source">${sourceNote}</div>
<div class="wrap reading">
  <aside class="chapters">
    <div class="eyebrow">${t('In this account','في هذه الصفحة')}</div>
    <button id="chaptersButton" aria-expanded="false" aria-controls="chapterLinks">${icon('list')}<span></span>${icon('down')}</button>
    <nav id="chapterLinks" aria-label="${t('In this account','أقسام الصفحة')}">${chapterList}</nav>
    <div class="note">${sourceNote}${cite('1084-1088,1524-1525')}</div>
  </aside>
  <article>
    <section id="voyage">
      ${heading(0)}
      ${para(`On 7 February 2013, ${person(75,'Fábrica de Explosivos de Moçambique (FEM)','شركة المتفجّرات الموزمبيقية (FEM)')} agreed to buy four shipments of ammonium nitrate from ${person(70,'Savaro Ltd of the British Virgin Islands (Savaro BVI)','«سافارو» في جزر العذراء البريطانية')}. FEM made commercial explosives for mines, dams, roads, and railways. The cargo that reached Beirut was the high-density portion of the second shipment. Another ship had already delivered the low-density portion to the Mozambican port of Beira.`,
             `في ٧ شباط ٢٠١٣، تعاقدت ${person(75,'FEM','شركة المتفجّرات الموزمبيقية (FEM)')} مع ${person(70,'Savaro BVI','«سافارو» المسجّلة في جزر العذراء البريطانية')} على شراء أربع شحنات من نيترات الأمونيوم. كانت الشركة تصنّع متفجّرات لأعمال المناجم والسدود والطرق والسكك الحديدية. والحمولة التي وصلت إلى بيروت هي الجزء العالي الكثافة من الشحنة الثانية. أمّا الجزء المنخفض الكثافة فوصل إلى مرفأ بيرا في موزمبيق على متن سفينة أخرى.`)}
      <dl class="chain">
        <div><dt>${t('Production','التصنيع')}</dt><dd>${t('Rustavi Azot in Georgia made the nitrate. Its agent, Singapore’s Dreymoor Fertilizers Overseas, sold it to Savaro.','صنع معمل «روستافي أزوت» في جورجيا النيترات، وباعتها وكيلته «دريمور» السنغافورية إلى «سافارو».')}</dd></div>
        <div><dt>${t('Charter','استئجار السفينة')}</dt><dd>${t('On 4 September, Agroblend Exports, a company linked to Savaro, hired the <em>Rhosus</em> to carry the nitrate from Batumi, Georgia, to Beira.','في ٤ أيلول استأجرت شركة «أغروبلند إكسبورتس» المرتبطة بـ«سافارو» سفينة «روسوس» لنقل النيترات من باتومي في جورجيا إلى بيرا.')}</dd></div>
        <div><dt>${t('Ship operator','تشغيل السفينة')}</dt><dd>${person(73,'Igor Grechushkin','إيغور غريتشوشكين')} ${t('ran the ship through his company','شغّل السفينة عبر شركته')} ${person(74,'Teto Shipping','«تيتو شيبينغ»')}${t(' under a finance lease. The registered owner was Briarwood Corporation, owned by',' بموجب عقد إيجار تمويلي. وكانت مسجّلة باسم «برياروود» التي يملكها')} ${person(92,'Charalambos Manoli','خارالامبوس مانولي')}.</dd></div>
      </dl>
      ${cite('23-27,65-78,884-885,1495-1497')}
      <div class="timeline">
        ${entry(t('23 to 27 September 2013','٢٣ إلى ٢٧ أيلول ٢٠١٣'),t('The ship leaves Georgia','المغادرة من جورجيا'),
          para(`The bill of lading named Beira as the destination. Savaro had the captain sign it on 23 September, four days before loading ended. Bitar points to deadlines in the charter and the buyer’s letter of credit. On 27 September the <em>Rhosus</em> sailed from Batumi with <strong>2,750 one-tonne bags</strong>, bound for the Suez Canal and the east coast of Africa.`,
               `حدّدت بوليصة الشحن بيرا مرفأً للتفريغ. وبطلب من «سافارو» وقّعها الربّان في ٢٣ أيلول، قبل انتهاء التحميل بأربعة أيام. ويشير البيطار إلى مهلتَين فرضهما عقد استئجار السفينة والاعتماد المصرفي. وفي ٢٧ أيلول أبحرت «روسوس» من باتومي وعلى متنها <strong>٢٬٧٥٠ كيساً، زنة كلّ منها طنّ واحد</strong>، في طريقها إلى قناة السويس ثم الساحل الشرقي لأفريقيا.`),
          '37-39,72,98,885,895')}
        ${entry(t('3 to 21 October','٣ إلى ٢١ تشرين الأول'),t('Why the ship ran short of cash','كيف نفد المال بعد تسديد أجرة النقل؟'),
          para('Savaro paid the full <strong>$343,750</strong> freight charge. Bitar traced payments to existing debts, including a loan and overdue crew wages. At Tuzla in Turkey, the crew changed after a pay dispute. The new crew sailed to Piraeus, Greece, where the ship took on fuel on credit.',
               'سدّدت «سافارو» أجرة النقل بالكامل، أي <strong>٣٤٣٬٧٥٠ دولاراً</strong>. وتتبّع البيطار مبالغ صُرفت على ديون سابقة، منها أقساط قرض وأجور متأخرة للبحّارة. تبدّل الطاقم في توزلا بتركيا بعد خلاف على الأجور، ثم أبحر الطاقم الجديد إلى بيرايوس في اليونان حيث تزوّدت السفينة بالوقود بالدَّين.') +
          para('There was enough fuel to reach the Red Sea. Grechushkin still lacked the cash for the Suez Canal toll and the new crew’s wages. He looked for another paying cargo that could ride on deck above the nitrate in the holds.',
               'كان الوقود يكفي للوصول إلى البحر الأحمر. لكنّ غريتشوشكين لم يملك ما يكفي لدفع رسوم عبور قناة السويس وأجور الطاقم الجديد. فبحث عن حمولة إضافية ينقلها لقاء أجر على سطح السفينة، فوق العنبرين اللذين يحويان النيترات.'),
          '70-72,104-109,885-886')}
      </div>
      ${exhibit('shipping_0110',110,919,675,'The route the Rhosus took to Beirut (left) and its intended voyage to Beira (right), as shown in the indictment.','مسار «روسوس» الفعلي إلى بيروت (يساراً) والرحلة المقرّرة إلى بيرا (يميناً) كما وردا في القرار.')}
    </section>
    <section id="beirut">
      ${heading(1)}
      ${para('While the <em>Rhosus</em> waited off Greece, a Jordanian engineering team in Lebanon needed a ship to take its equipment home.',
             'بينما كانت «روسوس» تنتظر قبالة اليونان، كان فريق هندسي أردني في لبنان يبحث عن سفينة تعيد معدّاته إلى الأردن.')}
      <div class="timeline">
        ${entry(t('March 2012 to September 2013','آذار ٢٠١٢ إلى أيلول ٢٠١٣'),t('Lebanon commissions an onshore survey','لبنان يطلب مسحاً زلزالياً على البرّ'),
          para(`On 30 March 2012, Lebanon’s Ministry of Energy and Water hired the British company <strong>Spectrum Geo</strong> to look for signs of oil and gas on land using a two-dimensional seismic survey. In September 2013, Spectrum subcontracted the fieldwork to Jordan’s <strong>Geophysical Services Center (GSC)</strong>. Engineer ${person(94,'Tarek Shaath','طارق شعث')} led its 23-person team. The vehicles shook the ground. Sensors recorded the vibrations to map the layers of rock below.`,
               `في ٣٠ آذار ٢٠١٢ تعاقدت وزارة الطاقة والمياه اللبنانية مع شركة <strong>«سبكتروم جيو»</strong> البريطانية لإجراء مسح زلزالي برّي ثنائي الأبعاد بحثاً عن مؤشرات لوجود النفط والغاز. وفي أيلول ٢٠١٣ لزّمت «سبكتروم» العمل الميداني إلى شركة <strong>مركز الخدمات الجيوفيزيائية الأردنية (GSC)</strong>. ترأّس المهندس ${person(94,'Tarek Shaath','طارق شعث')} فريقاً من ٢٣ شخصاً. وكانت آليات الفريق تُحدث ارتجاجات في الأرض ترصدها أجهزة استشعار لرسم خريطة للطبقات الصخرية في باطنها.`),
          '111-113,124')}
        ${entry(t('11 to 12 September 2013','١١ و١٢ أيلول ٢٠١٣'),t('Nearly 199 tonnes of equipment arrive from Aqaba','وصول نحو ١٩٩ طنّاً من المعدّات من العقبة'),
          para('The <em>Lady Sarah</em> brought <strong>eight vehicles and five containers</strong> from Jordan. The load included five survey vehicles, two trucks for depth surveys, and a mobile crane. Lebanese Customs admitted the equipment temporarily, on condition that it leave the country when the permit expired.',
               'نقلت سفينة «ليدي سارة» من الأردن <strong>ثماني آليات وخمس حاويات</strong>. وشملت الحمولة خمس مركبات للمسح الجيولوجي وشاحنتين لمسح الأعماق ورافعة متحرّكة. سمحت الجمارك اللبنانية بإدخال المعدّات مؤقتاً على أن يُعاد تصديرها عند انتهاء المهلة.'),
          '113,121-124')}
        ${entry(t('Late October to 5 November','أواخر تشرين الأول حتى ٥ تشرين الثاني'),t('The work ends after 85 of the planned 500 km','توقّف العمل بعد مسح ٨٥ كلم من أصل ٥٠٠'),
          para('The contract called for eight survey lines across Lebanon. GSC completed two, from Batroun to Deir al-Ahmar and from Araya to Kfar Zabad. Bitar says Spectrum ran into financial difficulties and asked GSC to stop. As the work wound down, GSC began arranging the return voyage. Fieldwork ended on 5 November.',
               'نصّ العقد على مسح ثمانية خطوط عبر لبنان. أنجز الفريق خطّين، من البترون إلى دير الأحمر ومن عاريا إلى كفرزبد. وبحسب القرار، طلبت «سبكتروم» من الشركة الأردنية وقف المشروع بسبب صعوبات مالية واجهتها. ومع اقتراب العمل من نهايته بدأت الشركة تنظيم رحلة العودة. وأنهى الفريق عمله في ٥ تشرين الثاني.'),
          '107-108,124-126')}
        ${entry(t('By mid-November','بحلول منتصف تشرين الثاني'),t('Why GSC chose a general cargo ship','لماذا اختارت الشركة سفينة بضائع عادية؟'),
          para(`Shaath sent the specifications to shipping broker ${person(86,'Mohammad Hantass','محمد حنتس')}. Hantass said he sent the request to 1,600 to 1,700 email addresses. An intermediary for the <em>Rhosus</em> replied. Shaath chose the ship for its timing and price. At <strong>$90,000 to $100,000</strong>, carrying the vehicles on deck cost less than hiring a specialised vehicle carrier.`,
               `أعطى شعث المواصفات للوسيط البحري ${person(86,'Mohammad Hantass','محمد حنتس')} الذي أفاد بأنّه عمّم الطلب على نحو ١٬٦٠٠ إلى ١٬٧٠٠ عنوان إلكتروني. وردّ وسيط عن «روسوس». اختار شعث «روسوس» لملاءمة موعدها، وكانت أجرة النقل على سطح السفينة، بين <strong>٩٠ ألفاً و١٠٠ ألف دولار</strong>، أقلّ من كلفة سفينة متخصّصة بنقل الآليات.`) +
          para(`Grechushkin planned to take the equipment through Suez to Aqaba, then continue to Mozambique with the nitrate. Hantass estimated the canal toll at about $60,000 and extra fuel and port costs at up to $20,000. The new freight could cover both. Bitar found that Grechushkin ordered the diversion without informing Savaro’s owner, ${person(69,'Volodymyr Verbonol','فولوديمير فيربونول')}. On 15 November, the <em>Rhosus</em> sailed for Beirut.`,
               `خطّط غريتشوشكين لنقل المعدّات عبر قناة السويس إلى العقبة، ثم متابعة الرحلة بالنيترات إلى موزمبيق. وقدّر حنتس رسوم القناة بنحو ٦٠ ألف دولار وكلفة الوقود الإضافي ورسوم المرفأين بما لا يتجاوز ٢٠ ألفاً. كانت أجرة النقل تكفي لتغطية الكلفتين. وخلص البيطار إلى أن غريتشوشكين أمر بتغيير المسار من دون إبلاغ مالك «سافارو» ${person(69,'Volodymyr Verbonol','فولوديمير فيربونول')}. وفي ١٥ تشرين الثاني أبحرت «روسوس» إلى بيروت.`),
          '125-130,763,768,886')}
      </div>
    </section>
    <section id="stranded">
      ${heading(2)}
      <div class="timeline">
        ${entry(t('16 to 21 November 2013','١٦ إلى ٢١ تشرين الثاني ٢٠١٣'),t('The nitrate is declared in transit','التصريح عن النيترات كبضاعة عابرة'),
          para(`On 16 November the local shipping agency, managed by ${person(93,'Bassam al-Baghdadi','بسّام البغدادي')}, told port officials, Customs, and General Security that the ship carried nitrate in transit. The Beirut discharge manifest read “Nil” because the ship was scheduled to <strong>load equipment in Beirut and unload nothing</strong>. The crew disclosed the cargo when UN peacekeepers hailed the ship. On 20 November the Lebanese Navy inspected it at anchor and reported finding nothing unlawful. The ship berthed at Quay 14 the next day, near the vehicles.`,
               `في ١٦ تشرين الثاني أبلغت الوكالة البحرية المحلية التي كان يديرها ${person(93,'Bassam al-Baghdadi','بسّام البغدادي')} مسؤولي المرفأ والجمارك والأمن العام بوجود النيترات برسم المرور. ووردت كلمة «Nil» في بيان التفريغ لأنّ «روسوس» كانت ستدخل بيروت <strong>لتحميل المعدّات من دون تفريغ أيّ بضاعة</strong>. وأفصح الطاقم عن الحمولة عندما نادته «اليونيفيل». وفي ٢٠ تشرين الثاني فتّشتها القوات البحرية اللبنانية في منطقة الانتظار وأفادت بأنها لم تجد مخالفة. وفي اليوم التالي رست عند الرصيف ١٤ قرب الآليات.`),
          '130-134,1501-1502')}
        ${entry(t('23 November','٢٣ تشرين الثاني'),t('The first vehicle buckles a hatch cover','انبعاج غطاء العنبر تحت الآلية الأولى'),
          para(`The harbour master had issued a sailing permit. But as the first <strong>27-tonne vehicle</strong> was lowered onto the steel cover over a cargo hold, the cover buckled. Grechushkin blamed the wheel measurements supplied to him. The Jordanian agent said the same measurements had worked on the voyage to Beirut. The crew tried to spread the weight with timber. After a second attempt, Captain ${person(7,'Borys Prokoshev','بوريس بروكوشيف')} ordered the truck back onto the quay. Shaath also refused to proceed.`,
               `كان رئيس المرفأ قد أصدر إذن السفر. لكن عندما أنزل العمّال الآلية الأولى، وزنتها <strong>٢٧ طنّاً</strong>، على الغطاء الحديدي لأحد عنبرَي السفينة، انبعج الغطاء. عزا غريتشوشكين ذلك إلى خطأ في قياسات المسافة بين العجلات، وقال الوكيل الأردني إنّ القياسات نفسها استُخدمت في رحلة الذهاب إلى بيروت. حاول الطاقم توزيع الوزن بألواح خشبية. وبعد محاولة ثانية طلب الربّان ${person(7,'Borys Prokoshev','بوريس بروكوشيف')} إعادة الشاحنة إلى الرصيف. ورفض شعث أيضاً متابعة التحميل.`),
          '140-144,776-778')}
        ${entry(t('25 November to 4 December','٢٥ تشرين الثاني إلى ٤ كانون الأول'),t('Inspectors stop the ship from sailing','احتجاز السفينة بعد الكشف عليها'),
          para('The damaged hatch was still watertight. Inspectors found other defects serious enough to detain the ship, including faulty distress communications and damaged engine fuel lines. On 26 November the authorities barred it from sailing. The unpaid crew also refused Grechushkin’s order to sail to Cyprus.',
               'بقي غطاء العنبر مانعاً لتسرّب المياه. لكنّ المفتّشين وجدوا عيوباً أخرى تستوجب الاحتجاز، منها تعطّل جهاز اتصالات الاستغاثة وتضرّر أنابيب تغذية المحرّك بالوقود. وفي ٢٦ تشرين الثاني منعت السلطات السفينة من الإبحار. كما رفض البحّارة الذين لم يقبضوا أجورهم طلب غريتشوشكين التوجّه إلى قبرص.') +
          para('On 4 December the <em>Asian Legend Val Two</em>, a ship designed to carry vehicles, left Beirut for Aqaba with GSC’s equipment. The <em>Rhosus</em> lost the freight that was to pay for its onward voyage.',
               'في ٤ كانون الأول غادرت سفينة «إيشن ليجند فال تو» المتخصّصة في نقل الآليات بيروت إلى العقبة وعلى متنها معدّات الشركة الأردنية. وخسرت «روسوس» أجرة النقل التي كان يُفترض أن تموّل بقية رحلتها.'),
          '145-147,779-781,887')}
        ${entry(t('December 2013','كانون الأول ٢٠١٣'),t('Debts and court orders add a second barrier','الديون والحجوزات القضائية تعقّد المغادرة'),
          para('In a 9 December message cited by Bitar, Grechushkin asked the agent to pay a bribe for a certificate stating that the repairs had been made.',
               'يورد البيطار رسالة في ٩ كانون الأول طلب فيها غريتشوشكين من الوكيل دفع رشوة مقابل شهادة تفيد بإجراء التصليحات.') +
          para('Agroblend declined to lend Grechushkin more money. Two unpaid fuel suppliers, Bunkernet and Dan-Bunkering, obtained court orders holding the ship as security for their debts. Even if the safety defects were fixed, those orders would still have to be lifted.',
               'رفضت «أغروبلند» إقراض غريتشوشكين المزيد من المال. وحصل مورّدا الوقود «بانكرنت» و«دان بانكرينغ» على حجزين احتياطيين على السفينة ضماناً لديونهما. حتى لو صُلّحت العيوب، كان لا بدّ من رفع الحجزين ليُسمح للسفينة بالمغادرة.'),
          '203-206,219,781-782,887-888')}
        ${entry(t('After the failed loading','بعد فشل التحميل'),t('Why another ship could not simply take the cargo','ما الذي أعاق شحن النيترات على سفينة أخرى؟'),
          para('Agroblend approached CMA CGM and Maersk. Neither had a direct service to Mozambique. The cargo would have to change ships, and authorities at intermediate ports would not allow the nitrate to be unloaded there. A Lebanese explosives company also declined to buy it. The quantity exceeded its needs for years.',
               'تواصلت «أغروبلند» مع شركتَي «سي إم إيه سي جي إم» و«ميرسك». لم يكن لأيّ منهما خطّ مباشر إلى موزمبيق. وكان نقل الشحنة يستلزم تفريغها في مرافئ وسيطة وتحميلها على سفن أخرى، فيما رفضت سلطات تلك المرافئ إنزال النيترات فيها. ورفضت شركة المتفجّرات اللبنانية شراءها لأنّ الكمية تفوق حاجتها لسنوات.'),
          '888-889,1469')}
        ${entry(t('February to April 2014','شباط إلى نيسان ٢٠١٤'),t('The ship moves to the breakwater','نقل السفينة إلى كاسر الأمواج'),
          para(`On 21 February, Customs Colonel ${person(89,'Joseph Skaff','جوزف سكاف')} warned that the cargo endangered the public and urged moving the vessel away from the working quay. The port moved it to the breakwater on 26 March. In April, Grechushkin abandoned the vessel. The captain and three other seafarers remained aboard, unpaid and struggling to obtain food.`,
               `في ٢١ شباط حذّر العقيد في الجمارك ${person(89,'Joseph Skaff','جوزف سكاف')} من خطر الحمولة على السلامة العامة وطلب إبعاد السفينة عن الرصيف. نُقلت إلى كاسر الأمواج في ٢٦ آذار. وفي نيسان تخلّى غريتشوشكين عن السفينة. بقي الربّان وثلاثة بحّارة على متنها من دون أجور، وكانوا يواجهون صعوبة في تأمين طعامهم.`),
          '261-262,889-890,1494')}
      </div>
    </section>
    <section id="warehouse">
      ${heading(3)}
      ${para(`Water was entering the deteriorating ship. The Ministry of Public Works and Transport feared it would sink and sought an urgent court order. On <strong>27 June 2014</strong>, Judge ${person(4,'Jad Maalouf','جاد معلوف')} authorised the state to refloat the ship after taking precautions and transferring the cargo to a suitable place under state guard. <strong>The order left the choice of site to the state.</strong> Bitar says Public Works Minister ${person(27,'Ghazi Zeaiter','غازي زعيتر')} saw that condition when the Ukrainian embassy sent him the order in August.`,
             `كانت المياه تتسرّب إلى السفينة المتداعية. خشيت وزارة الأشغال العامة والنقل غرقها، فلجأت إلى قضاء الأمور المستعجلة. وفي <strong>٢٧ حزيران ٢٠١٤</strong> أذن القاضي ${person(4,'Jad Maalouf','جاد معلوف')} للدولة بتعويم السفينة بعد اتّخاذ الاحتياطات اللازمة ونقل الحمولة إلى مكان مناسب تحت حراستها. <strong>وترك القرار للإدارة اختيار مكان آمن.</strong> وبحسب البيطار اطّلع وزير الأشغال ${person(27,'Ghazi Zeaiter','غازي زعيتر')} على هذا الشرط بعدما أرسلت إليه السفارة الأوكرانية نسخة من القرار في آب.`)}
      ${cite('278-281,890,1199,1202-1203,1466-1467')}
      <div class="timeline">
        ${entry(t('August to 21 October','آب حتى ٢١ تشرين الأول'),t('A recommendation for expert advice goes unheeded','اقتراح بالاستعانة بخبير لم يُنفّذ'),
          para(`Transport director ${person(25,'Abdel Hafiz al-Qaisi','عبد الحفيظ القيسي')} asked the port for temporary space pending a proposed auction. The port had no warehouse specifically for nitrate. Cargo chief ${person(16,'Mustafa Farshoukh','مصطفى فرشوخ')} suggested Warehouse 12, used for fuels and flammable goods, subject to a specialist’s assessment. He warned that it lacked alarms and firefighting equipment.`,
               `طلب المدير العام للنقل ${person(25,'Abdel Hafiz al-Qaisi','عبد الحفيظ القيسي')} من إدارة المرفأ مكاناً مؤقتاً ريثما تكتمل إجراءات طلب البيع بالمزاد. لم يكن في المرفأ عنبر مخصّص للنيترات. اقترح رئيس مصلحة البضائع العامة ${person(16,'Mustafa Farshoukh','مصطفى فرشوخ')} العنبر ١٢، المخصّص للمحروقات والمواد القابلة للاشتعال، بعد كشف خبير. وحذّر من افتقاره إلى أجهزة الإنذار والإطفاء.`) +
          para(`The last four seafarers went home in September after a court authorised their departure. Operations director ${person(17,'Sami Hussein','سامي حسين')} told port director ${person(13,'Hassan Koraytem','حسن قريطم')} the warehouse could take the shipment. Hussein dropped the recommendation for an inspection. Koraytem approved storage on 21 October.`,
               `في أيلول عاد البحّارة الأربعة الباقون إلى بلادهم بعدما أجاز القضاء سفرهم. وأبلغ مدير العمليات ${person(17,'Sami Hussein','سامي حسين')} مدير المرفأ ${person(13,'Hassan Koraytem','حسن قريطم')} بإمكان استقبال الشحنة في العنبر. ولم ينقل حسين اقتراح الاستعانة بخبير، فوافق قريطم في ٢١ تشرين الأول من دون كشف.`),
          '261,283-285,890,1494')}
        ${entry(t('23 to 24 October','٢٣ و٢٤ تشرين الأول'),t('The nitrate is stored beside seized firecrackers','آلاف الأكياس في عنبر يشغله أصلاً مخزون خطر'),
          para(`Cranes lifted the bags onto Quay 9, opposite the grain silos. Forklifts took them through door 2 of Warehouse 12. Workers moved some goods to the far end to make room. Tyres, oil drums, and four consignments of firecrackers remained inside. The oldest dated to 2009.`,
               `رفعت الرافعات الأكياس إلى الرصيف ٩ مقابل إهراءات الحبوب، وأدخلتها الرافعات الشوكية إلى العنبر ١٢ عبر الباب ٢. نُقلت بعض البضائع إلى آخر العنبر لإفساح المجال. وبقيت في داخله إطارات وبراميل زيوت وأربع دفعات من المفرقعات تعود أقدمها إلى عام ٢٠٠٩.`) +
          para(`Forklift operators lifted bags directly on the forks, tearing many of them. The port’s 29 October damage report listed <strong>1,950 bags torn and leaking</strong>. The stacks blocked door 2. The nitrate could feed a fire in the surrounding goods by supplying oxygen.`,
               `رفع السائقون أكياساً مباشرة على شوك الرافعات فتمزّق كثير منها. وسجّل تقرير الأضرار المؤرّخ في ٢٩ تشرين الأول <strong>١٬٩٥٠ كيساً ممزّقاً يتسرّب منه جزء من محتواه</strong>. سدّت الأكوام الباب ٢. وكان من شأن النيترات أن تغذّي حريق البضائع المجاورة بالأكسجين.`),
          '14,329-330,365-369,410,453-455,907,1035,1071,1497')}
      </div>
      ${exhibit('company_0404',404,911,434,'Where the goods were stored, reconstructed from Customs officer Ghassan Ghassani’s account. The original plan labels door 6 as door 7 by mistake.','توزيع البضائع استناداً إلى إفادة الجمركي غسّان غسّاني. يحمل الباب ٦ الرقم ٧ خطأً في الرسم الأصلي.')}
      <div class="timeline">
        ${entry(t('24 October to 13 November','٢٤ تشرين الأول إلى ١٣ تشرين الثاني'),t('The court clerk cannot count the bags','تعذّر إحصاء الأكياس عند محاولة الجرد'),
          para(`On 24 October, Customs inspector ${person(29,'Nehme Brax','نعمة البركس')} warned that a fire could cause a catastrophe and proposed handing the nitrate to the Army or sending it abroad. On 28 October, ${person(8,'Jorge Moreira','جورج موريرا')} inspected it for FEM. His report on the damage led FEM to abandon reshipment. In November, trader ${person(95,'Karim Farsoun','كريم فرسون')} shipped a separate order to Mozambique.`,
               `في ٢٤ تشرين الأول حذّر رئيس دائرة المانيفست في الجمارك ${person(29,'Nehme Brax','نعمة البركس')} من كارثة إذا اشتعلت البضائع، واقترح تسليم النيترات إلى الجيش أو إعادة تصديرها. وفي ٢٨ تشرين الأول عاين ${person(8,'Jorge Moreira','جورج موريرا')} الشحنة لحساب المشتري الموزمبيقي. وعلى ضوء ما نقله عن تلف البضاعة عدلت الشركة عن إعادة شحنها. وفي تشرين الثاني شحن التاجر ${person(95,'Karim Farsoun','كريم فرسون')} طلبية أخرى إلى موزمبيق.`) +
          para(`The court clerk assigned to supervise unloading had stayed away for fear of inhaling hazardous substances. When he visited on 13 November, the piles made a full count impossible. He photographed the visible bags and appointed harbour master ${person(26,'Mohammad al-Mawla','محمد المولى')} judicial custodian. Al-Mawla said Customs and port management controlled the warehouses. Al-Qaisi considered the ministry’s role over. Bitar says the duty of safekeeping remained with both men until the court replaced the custodian.`,
               `تغيّب كاتب المحكمة المكلّف بالإشراف على التفريغ خشية استنشاق مواد خطرة. وعندما حضر في ١٣ تشرين الثاني، تعذّر عليه إحصاء الأكياس بسبب تكدّسها. صوّر ما استطاع رؤيته وعيّن رئيس المرفأ ${person(26,'Mohammad al-Mawla','محمد المولى')} حارساً قضائياً. واعترض المولى بأنّ الإشراف على العنابر يعود إلى الجمارك وإدارة المرفأ. واعتبر القيسي أنّ دور الوزارة انتهى. ويرى البيطار أنّ واجب الحماية بقي على عاتقهما ما دام القضاء لم يعيّن حارساً بديلاً.`),
          '365,378-381,471-472,516-517,891,1195,1464,1497')}
      </div>
      <aside class="precedent"><h3>${t('The port had refused a much smaller load','سابقة رفض فيها المرفأ شحنة أصغر بكثير')}</h3>
        ${para('In 1998, after consulting an expert, port management refused to store 18 tonnes of ammonium nitrate in a fuel warehouse. It gave the importer a week to remove the container. Bitar contrasts that response with the decision to accept 2,750 tonnes in 2014.',
               'عام ١٩٩٨، رفضت إدارة المرفأ بعد استشارة خبيرة تخزين ١٨ طنّاً من نيترات الأمونيوم في عنبر للمحروقات، وأمهلت المستورد أسبوعاً لإخراج الحاوية. وقارن البيطار هذا الموقف بقبول تخزين ٢٬٧٥٠ طنّاً عام ٢٠١٤.')}
        ${cite('285,1139-1140')}
      </aside>
    </section>
    <section id="warnings">
      ${heading(4)}
      ${para(`The commercial dispute concerned who would pay for a shipment that never arrived. At the port, officials had to decide who could move the bags, where they could go, and who would bear the cost.`,
             `دار الخلاف التجاري حول من يتحمّل ثمن شحنة لم تصل. وفي المرفأ، طُرح سؤال آخر حول مَن يملك نقل الأكياس وإلى أين، ومَن يتحمّل الكلفة.`)}
      <div class="timeline">
        ${entry(t('October to December 2014','تشرين الأول إلى كانون الأول ٢٠١٤'),t('Warnings reach three agencies','التحذيرات تصل إلى ثلاث إدارات'),
          para(`General Security reported the discharge to headquarters on 23 October and 14 November. Bitar found no evidence of follow-up. On 14 November the Army’s port security chief alerted Army Intelligence. On 5 December, Customs director ${person(32,'Shafic Merhi','شفيق مرعي')} wrote to Judge Maalouf asking him to compel the shipping agency to re-export the nitrate. Maalouf rejected the letter because Customs had mailed it directly instead of filing through a lawyer. Bitar adds that the importer alone could be made to pay for re-export.`,
               `أبلغ مركز الأمن العام مديريته بالتفريغ في ٢٣ تشرين الأول ثم في ١٤ تشرين الثاني. ولم يجد البيطار ما يثبت متابعة التقريرين. وفي ١٤ تشرين الثاني رفع رئيس جهاز أمن المرفأ في الجيش تقريراً إلى المخابرات. وفي ٥ كانون الأول طلب مدير الجمارك ${person(32,'Shafic Merhi','شفيق مرعي')} بكتاب إلى القاضي معلوف إلزام الوكالة البحرية بإعادة التصدير. وردّ القاضي الكتاب شكلاً لأنّ الجمارك أرسلته بالبريد مباشرة من دون تقديم طلب أصولي بواسطة محامٍ. ويضيف البيطار أنّ المستورد وحده كان يمكن إلزامه بتحمّل كلفة إعادة التصدير.`),
          '496-499,516-518,1272-1273')}
        ${entry(t('4 February 2015','٤ شباط ٢٠١٥'),t('An expert documents the damage','خبيرة توثّق حالة البضاعة'),
          para(`At Savaro’s request, court-appointed expert ${person(96,'Mireille Moukarzel','ميراي مكرزل')} inspected and photographed the bags. She described torn sacks, poor ventilation, and the danger of keeping nitrate so close to flammable goods.`,
               `بناءً على طلب «سافارو»، عاينت الخبيرة التي عيّنها القضاء ${person(96,'Mireille Moukarzel','ميراي مكرزل')} الأكياس وصوّرتها. ووصفت تمزّقها وسوء التهوية وخطر تخزين النيترات على مقربة من مواد قابلة للاشتعال.`),
          '410-411,458,909-911')}
        ${entry(t('10 April 2015','١٠ نيسان ٢٠١٥'),t('The buyer and seller reach a settlement','تسوية بين البائع والمشتري'),
          para(`FEM had gone to court in Mozambique to stop its bank paying for the undelivered cargo. Under the settlement, it transferred the bills of lading, and with them ownership of the Beirut cargo, to Savaro BVI. Savaro agreed to supply 2,750 replacement tonnes for a token dollar as part of a larger order. Neither company made removal from Beirut a condition of the deal.`,
               `لجأت الشركة الموزمبيقية إلى القضاء لوقف دفع مصرفها ثمن البضاعة التي لم تتسلّمها. وبموجب التسوية أعادت إلى «سافارو» بوالص الشحن وانتقلت معها ملكية البضاعة في بيروت. والتزمت «سافارو» توريد ٢٬٧٥٠ طنّاً بديلاً بدولار واحد رمزي ضمن طلبية أكبر. ولم تلحظ التسوية أيّ شرط لإخراج البضاعة من بيروت.`),
          '473-476,891-892,1497-1499')}
        ${entry(t('July to September 2015','تموز إلى أيلول ٢٠١٥'),t('Storage fees exceed the value of the cargo','رسوم التخزين تتجاوز قيمة البضاعة'),
          para('A British salvage buyer, Cargo Recovery Consultants (CRC), sent two experts to the warehouse. CRC was willing to buy the damaged cargo and pay for shipping if the accrued charges were cleared. By September the port put storage at <strong>about $560,000</strong>. Savaro’s lawyer estimated the goods were worth <strong>about $100,000</strong>. The port did not grant the requested waiver, and CRC withdrew.',
               'أرسلت شركة «كارغو ريكفري كونسلتنتس» البريطانية (CRC) المتخصّصة بشراء البضائع المتضرّرة خبيرين إلى العنبر. وأبدت استعدادها للشراء وتحمّل كلفة الشحن شرط تسلّم البضاعة خالية من الرسوم المتراكمة. وفي أيلول قدّرت إدارة المرفأ كلفة التخزين <strong>بنحو ٥٦٠ ألف دولار</strong>، فيما قدّر محامي «سافارو» قيمة البضاعة <strong>بنحو ١٠٠ ألف دولار</strong>. ولم تحصل الشركة على الإعفاء المطلوب، فسحبت عرضها.'),
          '489-495,892')}
        ${entry(t('October 2015','تشرين الأول ٢٠١٥'),t('A military inspection leaves a question unanswered','كشف عسكري يترك سؤالاً بلا جواب'),
          para(`Army Command wanted to know how dangerous the stock was given its type, quantity, and storage. Army expert ${person(11,'Dory Fajloun','دوري فجلون')} described climbing over piles of torn bags in a poorly ventilated building. The written response focused on identifying the nitrogen content. It omitted the storage conditions.`,
               `طلبت قيادة الجيش تقدير الخطر في ضوء نوع النيترات وكمّيتها وطريقة تخزينها. ووصف الخبير العسكري ${person(11,'Dory Fajloun','دوري فجلون')} كيف تسلّق أكواماً من الأكياس الممزّقة في عنبر سيّئ التهوية. وركّز الردّ الخطّي على ضرورة تحديد نسبة الآزوت وأغفل ظروف التخزين.`),
          '501-505,507-508')}
        ${entry(t('January to April 2016','كانون الثاني إلى نيسان ٢٠١٦'),t('The laboratory result and the Army’s decision','نتيجة التحليل وقرار الجيش'),
          para(`The Industrial Research Institute tested a sample for Customs. It found <strong>34.7% nitrogen</strong>, above the 33.5% threshold for an Interior Ministry transit permit. Bitar says the harbour master should have checked this before the ship entered Lebanese waters.`,
               `فحص معهد البحوث الصناعية عيّنة لحساب الجمارك ووجد أنّ <strong>نسبة الآزوت ٣٤٫٧٪</strong>، أي فوق عتبة ٣٣٫٥٪ التي تستوجب ترخيص مرور من وزارة الداخلية. ويرى البيطار أنّه كان على رئيس المرفأ التحقّق من ذلك قبل دخول السفينة المياه اللبنانية.`) +
          para(`On 7 April the Army told Customs it had no use for the nitrate. Its Directorate of Materiel had also reported that it lacked storage space and the capacity to destroy it. The Army suggested re-export or sale to the Lebanese Explosives Company, which had already declined Savaro’s offer.`,
               `في ٧ نيسان أبلغ الجيش الجمارك عدم حاجته إلى النيترات. وكانت مديرية العتاد قد أفادت أيضاً بعدم توافر مكان لتخزينها أو إمكانات لإتلافها. واقترح الجيش إعادة التصدير أو مراجعة شركة المتفجّرات اللبنانية التي سبق أن رفضت عرض «سافارو».`),
          '505-514,1360-1365,1502')}
        ${entry(t('April to November 2016','نيسان إلى تشرين الثاني ٢٠١٦'),t('Warnings reach Army Command and the finance minister','التحذير يصل إلى قيادة الجيش ووزير المالية'),
          para(`On 18 April the Army’s port security chief, ${person(48,'Marwan Eid','مروان عيد')}, warned that the nitrate was still there. Intelligence director ${person(43,'Camille Daher','كميل ضاهر')} sent a summary to Army commander ${person(42,'Jean Kahwaji','جان قهوجي')} and ordered follow-up. Bitar says the National Security Branch took no action on that warning or Eid’s second report in November.`,
               `في ١٨ نيسان حذّر رئيس جهاز أمن المرفأ في الجيش ${person(48,'Marwan Eid','مروان عيد')} من بقاء النيترات. أرسل مدير المخابرات ${person(43,'Camille Daher','كميل ضاهر')} خلاصة إلى قائد الجيش ${person(42,'Jean Kahwaji','جان قهوجي')} وأمر بالمتابعة. وبحسب البيطار لم يتحرّك فرع الأمن القومي بعد التحذير ولا بعد تقرير عيد الثاني في تشرين الثاني.`) +
          para(`The state had formally asked the court in July 2015 to make the shipping agent pay for re-export. In June 2016 Maalouf again called a hearing to clarify his powers. Public Works failed to pursue the case. In September, Finance Minister ${person(40,'Ali Hassan Khalil','علي حسن خليل')} directed another Customs letter straight to the judge. On 17 October, Maalouf again asked for a formal filing.`,
               `كانت الدولة قد طلبت من القضاء أصولاً في تموز ٢٠١٥ إلزام الوكيل البحري بدفع كلفة إعادة التصدير. وفي حزيران ٢٠١٦ دعا معلوف مجدّداً إلى جلسة لاستيضاح مدى صلاحيته. ولم تتابع وزارة الأشغال الدعوى. وفي أيلول طلب وزير المالية ${person(40,'Ali Hassan Khalil','علي حسن خليل')} إحالة كتاب آخر للجمارك مباشرة إلى القاضي الذي جدّد في ١٧ تشرين الأول طلب تقديم المراجعة أصولاً.`),
          '458,512-515,519-523,1379-1380,1464-1466')}
        ${entry(t('6 December 2016','٦ كانون الأول ٢٠١٦'),t('The replacement shipment sails','إبحار الشحنة البديلة'),
          para('Savaro shipped 13,125 tonnes from Georgia under the amended settlement, including the replacement for the Beirut cargo. FEM received the new shipment in Beira. The original bags remained in Warehouse 12.',
               'شحنت «سافارو» من جورجيا ١٣٬١٢٥ طنّاً بموجب التسوية المعدّلة، من ضمنها الكمية البديلة عن شحنة بيروت. تسلّمت الشركة الموزمبيقية الشحنة الجديدة في بيرا، وبقيت الأكياس الأصلية في العنبر ١٢.'),
          '891-892')}
        ${entry(t('July 2017 to February 2018','تموز ٢٠١٧ إلى شباط ٢٠١٨'),t('A proposed sale with no buyer','طلب بيع من دون مشترٍ'),
          para(`In July 2017 the new Customs director, ${person(33,'Badri Daher','بدري ضاهر')}, again sought re-export or sale. On 15 February 2018, the state told the court that it had a buyer. Its lawyer later explained that he meant the company the Army had suggested. It had never agreed to buy. Three days later, after a storm, the <em>Rhosus</em> sank at the breakwater. Its nitrate had been ashore for over three years.`,
               `في تموز ٢٠١٧، جدّد مدير الجمارك الجديد ${person(33,'Badri Daher','بدري ضاهر')} طلب إعادة التصدير أو البيع. وفي ١٥ شباط ٢٠١٨ أبلغت الدولة المحكمة بوجود مشترٍ. وأوضح محاميها لاحقاً أنه قصد الشركة التي اقترحها الجيش، وهي لم توافق يوماً على الشراء. وبعد ثلاثة أيام غرقت «روسوس» عند كاسر الأمواج إثر عاصفة، وكانت النيترات على البرّ منذ أكثر من ثلاث سنوات.`),
          '525-531,583,1084,1469')}
        ${entry(t('2018 to February 2019','٢٠١٨ إلى شباط ٢٠١٩'),t('The nitrate is left off a disposal list','النيترات تغيب عن لائحة المواد المطلوب معالجتها'),
          para(`In June 2018 Khalil approved funding to send old medicines and chemicals abroad for treatment. In August he learned that piles of nitrate were blocking an inventory in Warehouse 12. Yet the proposal by the disposal company, Treveria, omitted the nitrate. Bitar says neither Customs nor the minister asked to include it. The Higher Customs Council called for a public tender. Bitar found no further action.`,
               `في حزيران ٢٠١٨ وافق خليل على تأمين تمويل لمعالجة أدوية ومواد كيميائية قديمة في الخارج. وفي آب تبلّغ أنّ أكوام النيترات تعيق الجرد في العنبر ١٢. وخلا عرض شركة «تريفيريا» من النيترات. ويقول البيطار إنّ الجمارك والوزير لم يطلبوا إدراجها. وطلب المجلس الأعلى للجمارك إجراء مناقصة عمومية ولم يجد البيطار ما يثبت حصول متابعة.`),
          '577-579,1293,1328-1329')}
      </div>
      <aside class="precedent">
        <h3>${t('Did officials need a judge’s permission to make the warehouse safe?','هل كانت حماية العنبر تتطلّب إذناً قضائياً؟')}</h3>
        ${para(`<strong>Bitar says the state could move the bags to safety immediately and notify the judge afterwards.</strong> The custody order covered the nitrate alone. Customs could remove the firecrackers separately. After six months and a day, the goods qualified as abandoned under Customs law. Customs could decide to sell, re-export, or destroy it and then apply to lift judicial custody to carry out that decision.`,
               `<strong>كان للدولة أن تنقل الأكياس فوراً إلى مكان آمن وأن تُبلغ القاضي لاحقاً،</strong> بحسب البيطار. واقتصرت الحراسة القضائية على النيترات، فكان للجمارك إخراج المفرقعات على حدة. وبعد ستة أشهر ويوم أصبحت النيترات في حكم البضاعة المتروكة وفق قانون الجمارك. وكان للجمارك أن تقرّر بيعها أو إعادة تصديرها أو إتلافها ثم تطلب رفع الحراسة لتنفيذ قرارها.`)}
        ${cite('287-289,1270-1273,1292-1294,1466-1468')}
      </aside>
    </section>
    <section id="security">
      ${heading(5)}
      <div class="timeline">
        ${entry(t('July to December 2019','تموز إلى كانون الأول ٢٠١٩'),t('A hole in the wall and a damaged door','فجوة في الجدار وباب متضرّر'),
          para(`Port security reported a hole in the wall in July. After Brax alerted ${person(59,'Captain Joseph al-Naddaf','النقيب جوزيف الندّاف')}, head of State Security at the port, his team inspected the building. They found an opening by door 9 large enough for someone to squeeze through and a hole between doors 9 and 10.`,
               `أبلغ أمن المرفأ في تموز عن فجوة في الجدار. وبعدما نبّه البركس رئيس مكتب أمن الدولة في المرفأ ${person(59,'Captain Joseph al-Naddaf','النقيب جوزيف الندّاف')} إلى وجود النيترات، تفقّد فريقه المبنى. فوجد فتحة عند الباب ٩ تسمح لشخص بالنفاذ بصعوبة، وفجوة في الجدار بين البابين ٩ و١٠.`) +
          para('Al-Naddaf’s report of 6 December raised two distinct dangers. Someone could steal nitrate to make explosives. A fire could also trigger an explosion large enough to destroy much of the port.',
               'حذّر الندّاف في تقريره في ٦ كانون الأول من خطرين. فقد تُسرق النيترات لصنع المتفجّرات، وقد يؤدّي حريق إلى انفجار يكاد يدمّر المرفأ.'),
          '581-585,605-607')}
      </div>
      <div class="pair breaches">
        ${exhibit('company_0607',607,836,462,'Bags visible through the hole in the wall facing the silos.','أكياس تظهر عبر الفجوة في الجدار المواجه للإهراءات.')}
        ${exhibit('company_0611',611,834,507,'The gap beside door 9 and the dent in the metal.','الفتحة إلى جانب الباب ٩ والانبعاج في وسطه.')}
      </div>
      <div class="timeline">
        ${entry(t('December 2019 to January 2020','كانون الأول ٢٠١٩ إلى كانون الثاني ٢٠٢٠'),t('Army Intelligence refers the officer back to Customs','المخابرات تعيد الضابط إلى الجمارك'),
          para(`Al-Naddaf said he briefed the Army’s port security chief, ${person(46,'Antoine Salloum','أنطوان سلوم')}, who said he knew nothing of the cargo and referred him back to Brax. Brax repeated his warning. On 28 January State Security directed al-Naddaf to seek judicial instructions.`,
               `أفاد الندّاف بأنّه أطلع رئيس جهاز أمن المرفأ في الجيش ${person(46,'Antoine Salloum','أنطوان سلوم')} على الملف، فأبدى سلوم عدم علمه بالشحنة وأعاده إلى البركس. وأكّد البركس تحذيره. وفي ٢٨ كانون الثاني كلّفت قيادة أمن الدولة الندّاف مراجعة القضاء لأخذ توجيهاته.`),
          '585-587')}
        ${entry(t('7 February 2020','٧ شباط ٢٠٢٠'),t('An order to value only the wreck','خبير يصوّر الأكياس ومهمّته تقتصر على الحطام'),
          para(`The state was trying to sell the ship and cargo, but a court had ordered a valuation of the wreck alone. At the state lawyer’s request, expert ${person(97,'Houssam Haidar Ahmad','حسام حيدر أحمد')} photographed the bags. He never received the amended order he needed to value them. He filed no report.`,
               `سعت الدولة إلى بيع السفينة وحمولتها، لكنّ قرار دائرة التنفيذ اقتصر على تخمين الحطام. وبطلب من محامي الدولة صوّر الخبير ${person(97,'Houssam Haidar Ahmad','حسام حيدر أحمد')} الأكياس. ولم يتلقَّ قراراً معدّلاً يجيز تخمين قيمتها، فلم يضع تقريراً.`),
          '550-553')}
        ${entry(t('28 May to 1 June','٢٨ أيار إلى ١ حزيران'),t('The prosecutor orders the building secured','النيابة العامة تطلب تأمين العنبر'),
          para(`Al-Naddaf waited for advice on which prosecutor to approach. Pandemic restrictions also limited court work. On 28 May, after the military prosecutor declined jurisdiction, al-Naddaf reported both dangers to public prosecutor ${person(62,'Ghassan Oueidat','غسّان عويدات')}. On 1 June, Oueidat directed that the port post guards, appoint a storekeeper, repair the walls and doors, and secure the locks. Bitar says these instructions addressed the risk of theft but left the fire and explosion hazard in place.`,
               `انتظر الندّاف جواباً عن المرجع المختصّ، وتقلّص العمل في المحاكم بسبب الجائحة. وفي ٢٨ أيار، بعدما اعتبر مفوّض الحكومة لدى المحكمة العسكرية أن القضية تخرج عن صلاحيته، أبلغ الندّاف النائب العام التمييزي ${person(62,'Ghassan Oueidat','غسّان عويدات')} بالخطرين. وفي ١ حزيران أوعز عويدات بتأمين حراسة للعنبر وتعيين أمين مستودع وتصليح الجدران والأبواب وإحكام إقفالها. ويرى البيطار أن هذه التدابير عالجت خطر السرقة وأبقت خطر الحريق والانفجار قائماً.`),
          '585-591,1470-1476')}
        ${entry(t('3 to 4 June','٣ و٤ حزيران'),t('A planned visit is cancelled and the file is closed','إلغاء زيارة مقرّرة وحفظ المحضر'),
          para(`Prime Minister ${person(61,'Hassan Diab','حسّان دياب')} learned of the cargo on 3 June and planned to visit the port the next morning. His security officer showed him the cargo entry slip and played a message giving the nitrogen content. Diab said an online search showed it was a fertiliser also used to make explosives. He called off the visit after learning that the cargo had been there for years.`,
               `تبلّغ رئيس الحكومة ${person(61,'Hassan Diab','حسّان دياب')} بوجود الشحنة في ٣ حزيران وقرّر زيارة المرفأ في صباح اليوم التالي. عرض عليه ضابط أمنه صورة إيصال إدخال البضاعة وأسمعه رسالة تذكر نسبة الآزوت. وأفاد دياب بأنّه بحث عبر الإنترنت وعرف أنّها سماد يُستخدم أيضاً لصنع متفجّرات، وعدل عن الزيارة بعدما تبيّن له أنّ الشحنة موجودة منذ سنوات.`) +
          para(`On 4 June, Advocate General ${person(63,'Ghassan al-Khoury','غسّان الخوري')} closed the investigation file. State Security sent the repair instructions to the port. The port stepped up patrols, temporarily blocked the hole, and placed a steel container in front of door 9. It put the head of Warehouse 13 in charge of both buildings.`,
               `في ٤ حزيران حفظ المحامي العام التمييزي ${person(63,'Ghassan al-Khoury','غسّان الخوري')} محضر التحقيق. وأرسل أمن الدولة تعليمات التصليح إلى إدارة المرفأ. زادت الإدارة عدد الدوريات وسدّت الفجوة مؤقتاً ووضعت حاوية حديدية أمام الباب ٩. وأوكلت إلى رئيس العنبر ١٣ إدارة العنبرين معاً.`),
          '590,594-598,1450-1457')}
        ${entry(t('9 June','٩ حزيران'),t('A separate warning reaches General Security','تحذير آخر يصل إلى مديرية الأمن العام'),
          para(`General Security officers at the port reported the unguarded stock and State Security’s investigation. The report reached General Security chief ${person(58,'Abbas Ibrahim','عباس إبراهيم')}. Bitar says Ibrahim gave no further instructions and did not alert the interior minister.`,
               `رفع ضبّاط الأمن العام في المرفأ تقريراً عن المواد المخزّنة من دون حراسة وتحقيق أمن الدولة. وصل التقرير إلى المدير العام للأمن العام ${person(58,'Abbas Ibrahim','عباس إبراهيم')}. وبحسب البيطار لم يُعطِ إبراهيم توجيهات للمتابعة ولم يُبلِغ وزير الداخلية.`),
          '600-602')}
        ${entry(t('11 June','١١ حزيران'),t('Another chance to remove the firecrackers','فرصة أخرى لإخراج المفرقعات'),
          para('Customs had seized one batch of 300 cartons of firecrackers weighing 5.1 tonnes. The Army declined to take them because of their age. Badri Daher endorsed a proposal to re-export or destroy them at the owner’s expense. The cartons were still in the warehouse on 4 August.',
               'من بين المفرقعات المحجوزة دفعة من ٣٠٠ كرتونة تزن ٥٫١ أطنان. رفض الجيش تسلّمها لقِدمها. ووافق بدري ضاهر على اقتراح إعادة تصديرها أو إتلافها على نفقة صاحبها. بقيت في العنبر حتى ٤ آب.'),
          '329-330,540-542')}
        ${entry(t('26 June to 8 July','٢٦ حزيران إلى ٨ تموز'),t('Port management revisits its own warnings','إدارة المرفأ تراجع تحذيراتها السابقة'),
          para(`Acting operations director ${person(18,'Samer Raad','سامر رعد')} sent Koraytem a file that included Farshoukh’s 2015 warning. The warehouse lacked alarms, bags were torn, and delay would make disposal harder. Koraytem asked for a review of responsibility. On 8 July the port’s security chief, ${person(14,'Ziad al-Ouf','زياد العوف')}, sent him a summary and records of the earlier attempts to move the cargo.`,
               `رفع مدير العمليات بالوكالة ${person(18,'Samer Raad','سامر رعد')} إلى قريطم ملفّاً تضمّن تحذير فرشوخ عام ٢٠١٥ من غياب أجهزة الإنذار وتمزّق الأكياس وصعوبة التخلّص من البضاعة مع مرور الوقت. طلب قريطم مراجعة المسؤوليات. وفي ٨ تموز أرسل إليه رئيس جهاز الأمن والسلامة ${person(14,'Ziad al-Ouf','زياد العوف')} خلاصة أرفق بها مستندات عن المحاولات السابقة لإخراج الشحنة.`),
          '591-593,597-598')}
        ${entry(t('20 to 28 July','٢٠ إلى ٢٨ تموز'),t('The warning reaches the President and Prime Minister','وصول التحذير إلى رئاستَي الجمهورية والحكومة'),
          para(`Al-Naddaf reported that the port still had no dedicated guard or storekeeper for Warehouse 12. On 20 July State Security chief ${person(60,'Tony Saliba','طوني صليبا')} warned the President and Prime Minister of a possible catastrophe if the nitrate caught fire. He called for <strong>immediate handover to the security services or re-export</strong>.`,
               `أفاد الندّاف بأنّ الإدارة لم تخصّص للعنبر ١٢ حارساً ولا أمين مستودع. وفي ٢٠ تموز حذّر المدير العام لأمن الدولة ${person(60,'Tony Saliba','طوني صليبا')} رئيسَي الجمهورية والحكومة من كارثة إذا اشتعلت النيترات، ودعا إلى <strong>تسليمها فوراً إلى الأجهزة الأمنية المختصّة أو إعادة تصديرها</strong>.`) +
          para(`According to the Presidency, ${person(83,'Michel Aoun','ميشال عون')} read the report on 21 July and asked his adviser to follow up. On 22 July ${person(88,'Mahmoud al-Asmar','محمود الأسمر')}, secretary general of the Higher Defence Council, presented it to Diab. Diab referred it to Justice and Public Works. The Council met on 28 July without discussing the nitrate.`,
               `بحسب رئاسة الجمهورية، قرأ الرئيس ${person(83,'Michel Aoun','ميشال عون')} التقرير في ٢١ تموز وكلّف مستشاره بالمتابعة. وفي ٢٢ تموز عرضه الأمين العام للمجلس الأعلى للدفاع ${person(88,'Mahmoud al-Asmar','محمود الأسمر')} على دياب فأحاله إلى وزارتَي العدل والأشغال. واجتمع المجلس في ٢٨ تموز من دون بحث موضوع النيترات.`),
          '602-604,1456-1457,1503-1505')}
      </div>
    </section>
    <section id="repairs">
      ${heading(6)}
      ${para(`The port’s maintenance staff lacked the resources to do the work. ${person(66,'Chibli Contracting','شركة شبلي للتعهدات')} won the job to close gaps in the walls and repair the steel doors. <strong>Door 9 faced the silos. Door 3 faced the water.</strong>`,
             `لم تتوافر لدى مديرية الصيانة في المرفأ الإمكانات اللازمة لتنفيذ العمل. فرست على ${person(66,'Chibli Contracting','شركة شبلي للتعهدات')} مهمّة سدّ الفجوات في الجدران وتصليح الأبواب الحديدية. <strong>الباب ٩ من جهة الإهراءات والباب ٣ من جهة البحر.</strong>`)}
      ${cite('291,407-409,598-599,619-620')}
      <div class="timeline">
        ${entry(t('28 July','٢٨ تموز'),t('The contractor agrees to take the doors off','الاتّفاق على فكّ الأبواب قبل تصليحها'),
          para(`During the inspection the crew heard warnings about the goods inside. Supervising engineer ${person(64,'Nayla al-Hajj','نايلة الحاج')} specifically warned contractor ${person(65,'Salim Chibli','سليم شبلي')} about sparks. He undertook to have the doors removed and repaired on the ground, well away from the warehouse. Al-Hajj covered several sites. The projects director assigned no full-time monitor, and no fire engine stood by.`,
               `خلال الكشف سمع العمّال تحذيرات من خطورة البضائع. ونبّهت المهندسة المشرفة ${person(64,'Nayla al-Hajj','نايلة الحاج')} المتعهّد ${person(65,'Salim Chibli','سليم شبلي')} تحديداً إلى خطر تطاير الشرر. وتعهّد بفكّ الأبواب وتصليحها على الأرض بعيداً عن العنبر. كانت الحاج تشرف على عدّة ورش، ولم يعيّن مدير المشاريع مراقباً متفرّغاً أو يضع سيارة إطفاء في جهوزية قرب العنبر.`),
          '619-622,1477-1479,1481-1482')}
        ${entry(t('30 July to 3 August','٣٠ تموز حتى ٣ آب'),t('The crew works on the doors in place','العمّال يصلحون الأبواب في مكانها'),
          para('On 30 July a worker walked over the bags to reach the inside locks of door 9. Chibli saw the crew welding on the door while it was still in place. On 3 August, after the Eid holiday, the workers turned to door 3. They tried to put it back on its rail with a forklift while it was shut. A gap remained at the bottom.',
               'في ٣٠ تموز سار أحد العمّال فوق الأكياس للوصول إلى قفلَي الباب ٩ من الداخل. وشاهد شبلي العمّال يلحّمون على الباب مباشرة من دون فكّه. وفي ٣ آب، بعد عطلة عيد الأضحى، حاولوا برافعة شوكية إعادة الباب ٣ إلى سكّته وهو مقفل. وبقي فراغ في أسفله.'),
          '624-628,633-635,907-908,1001-1006,1481')}
      </div>
      <div class="pair repairs">
        ${exhibit('company_0628',628,791,1008,'30 July. The crew at open door 9, five days before the fire.','٣٠ تموز. العمّال أمام الباب ٩ المفتوح قبل الحريق بخمسة أيام.')}
        ${exhibit('shipping_1006',1006,915,1256,'Door 3 before the repairs. A gap is visible at the foot of the door.','الباب ٣ قبل التصليح. يظهر الفراغ في أسفل الباب.')}
      </div>
    </section>
    <section id="fire">
      ${heading(7)}
      ${para(`The Prime Minister’s referral reached Justice on 27 July. The justice minister said she considered her role over because the public prosecutor had already acted. Public Works received its copy on 4 August. A draft letter to the port was still at the ministry when the blast struck.`,
             `وصلت إحالة دياب إلى وزارة العدل في ٢٧ تموز. وقالت الوزيرة إنّها اعتبرت دورها منتهياً لأنّ النيابة العامة كانت قد تولّت الملف. ووصلت نسخة الأشغال في ٤ آب. وعند الانفجار كان مشروع كتاب إلى إدارة المرفأ لا يزال في الوزارة.`)}
      ${cite('603-604,1504')}
      <div class="timeline">
        ${entry(t('10:00 to 13:35','١٠:٠٠ إلى ١٣:٣٥'),t('The crew works on the side facing the silos','العمل على الجهة المقابلة للإهراءات'),
          para('The crew returned around 10:00 to seal holes in the walls and finish the doors. At about 13:35 al-Hajj saw the welder fitting a loop for an extra lock on <strong>door 11</strong>. This was the only door that could be unlocked from outside. Customs held one key and port security the other.',
               'عاد العمّال نحو العاشرة لسدّ الفجوات في الجدران وإنهاء تصليح الأبواب. ونحو ١٣:٣٥ رأت الحاج عامل التلحيم يثبّت حلقة لقفل إضافي على <strong>الباب ١١</strong>. وكان الباب الوحيد الذي يمكن فتح قفلَيه من الخارج. مفتاح أحدهما مع الجمارك والآخر مع أمن المرفأ.'),
          '298,639-642,907')}
        ${entry(t('Early afternoon','بعد الظهر'),t('The engineer asks the crew to wait until the next day','المهندسة تطلب تأجيل العمل إلى الغد'),
          para(`The crew wanted to open <strong>door 3</strong> to straighten the bent strip covering the gap between its two halves. Al-Hajj told them to wait until the next day. Warehouse supervisor ${person(21,'Wajdi al-Qarqafi','وجدي القرقفي')} also refused. He had been told to stay with the crew until they finished. The job required permission from Customs and the port to enter through door 11 and cut the locks from inside. Door 3 could fall. He told the men to leave and returned to Warehouse 13 without checking that they had gone.`,
               `طلب العمّال فتح <strong>الباب ٣</strong> لتقويم الشريط المعدني المعوجّ الذي يغطّي الفاصل بين درفتَيه. طلبت الحاج تأجيل العمل إلى الغد. ورفض مسؤول العنبر ${person(21,'Wajdi al-Qarqafi','وجدي القرقفي')} أيضاً فتحه. وكان قد كُلّف بملازمة العمّال حتى انتهاء العمل. فالأمر يتطلّب إذن الجمارك والإدارة للدخول عبر الباب ١١ وقصّ القفلين من الداخل، مع احتمال سقوط الباب ٣. وطلب منهم المغادرة وعاد إلى العنبر ١٣ من دون أن يتأكّد من انصرافهم.`) +
          para(`Bitar says foreman ${person(67,'Khodr al-Ahmad','خضر الأحمد')} and welder ${person(68,'Ahmad al-Rajab','أحمد الرجب')} decided to finish from outside without telling the port or Customs. Their employer wanted the work completed quickly, in part to limit forklift rental costs. Al-Ahmad had said he could not return the next day.`,
               `بحسب البيطار، قرّر رئيس الفريق ${person(67,'Khodr al-Ahmad','خضر الأحمد')} واللحّام ${person(68,'Ahmad al-Rajab','أحمد الرجب')} إنهاء العمل من الخارج من دون إبلاغ إدارة المرفأ أو الجمارك. وكان المتعهّد يحثّهما على الإسراع، ومن أسبابه الحدّ من كلفة استئجار الرافعة. وكان الأحمد قد أبلغ المهندسة أنه لن يستطيع الحضور في اليوم التالي.`),
          '620,640-646,1482-1483')}
        ${entry(t('16:10 – 16:19','من ١٦:١٠ إلى ١٦:١٩'),t('Welding at closed door 3','التلحيم على الباب ٣ وهو مقفل'),
          para('Bitar places the last welding between 16:10 and 16:15. Al-Rajab welded a metal strip back onto the door. Bitar concludes that sparks passed between the two halves of the door and most likely ignited the torn plastic bags or nearby goods. With the door shut, the men could neither see nor reach a fire inside. At 16:19 a camera recorded their van leaving the warehouse.',
               'حدّد البيطار وقت التلحيم الأخير بين ١٦:١٠ و١٦:١٥. أعاد الرجب تلحيم شريط حديدي على الباب. وخلص البيطار إلى أنّ الشرر نفذ من الفاصل بين الدرفتين، ورجّح أن يكون قد أشعل الأكياس البلاستيكية المهترئة أو بضائع أخرى خلفهما. وبسبب إقفال الباب تعذّرت على العاملين رؤية أيّ حريق في الداخل أو الوصول إليه. وعند ١٦:١٩ سجّلت كاميرا ابتعاد سيارتهما عن العنبر.'),
          '646-651,1018,1023,1068,1483')}
        ${entry(t('Around 17:00','نحو الساعة ١٧:٠٠'),t('The first signs of smoke','أولى علامات الدخان'),
          para(`Witnesses described faint white smoke at the southern end of the building. General Security inspector ${person(99,'Miguel Eid','ميغيل عيد')} saw it rising through two skylights near doors 2 and 3. Bitar estimates that a small fire could have grown for about 45 minutes beneath the high roof before anyone outside saw it.`,
               `وصف شهود دخاناً أبيض خفيفاً عند الطرف الجنوبي للعنبر. وحدّد المفتّش في الأمن العام ${person(99,'Miguel Eid','ميغيل عيد')} مصدره قرب الفتحتين الزجاجيتين في السقف بين البابين ٢ و٣. ورأى البيطار أنّ ارتفاع السقف قد يفسّر كيف نما حريق صغير نحو ٤٥ دقيقة قبل أن تظهر علاماته في الخارج.`),
          '721-725,1027-1028')}
        ${entry(t('17:18 – 17:25','من ١٧:١٨ إلى ١٧:٢٥'),t('The port has a fire engine but too few staff to operate it','سيارة إطفاء في المرفأ من دون طاقم كافٍ'),
          para(`An internal General Security call at 17:18 reported the fire. Around 17:25 two men woke their colleagues at the port fire station. They loaded portable extinguishers into two vehicles. Three men headed towards the warehouse.`,
               `أُبلغ عن الحريق في اتصال داخلي في الأمن العام عند ١٧:١٨. ونحو ١٧:٢٥ أيقظ عنصران زميلَين في إطفائية المرفأ، وحمّلوا مطافئ يدوية في سيارتين وتوجّه ثلاثة منهم نحو العنبر.`),
          '722-723,997')}
        ${entry(t('17:44 to 17:57','١٧:٤٤ إلى ١٧:٥٧'),t('The first recorded alert to the Beirut Fire Brigade','أوّل بلاغ موثّق لفوج إطفاء بيروت'),
          para(`At about 17:44 a camera captured smoke above the silos. At <strong>17:50</strong> Beirut Police reported a fire involving firecrackers to the city brigade, some 50 minutes after the first reported smoke. By 17:53 a video showed flames at the north end. The brigade’s engine and ambulance left at 17:57. Civil Defence also dispatched crews. Bitar says the delay in seeking outside help cost a chance to contain the fire.`,
               `نحو ١٧:٤٤ رصدت كاميرا دخاناً فوق الإهراءات. وعند <strong>١٧:٥٠</strong> أبلغت شرطة بيروت فوج الإطفاء عن حريق في مفرقعات، بعد نحو ٥٠ دقيقة من أول مشاهدة للدخان. وأظهر تسجيل عند ١٧:٥٣ ألسنة النار في الطرف الشمالي. غادرت سيارتا الإطفاء والإسعاف مركز الفوج عند ١٧:٥٧، وأرسل الدفاع المدني فرقاً أيضاً. ويرى البيطار أنّ التأخّر في طلب المساعدة من الخارج فوّت فرصة لاحتواء الحريق.`),
          '683-686,728-730,997')}
        ${entry(t('By 18:05','بحلول ١٨:٠٥'),t('Firefighters try to get inside','محاولات لفتح الباب الرئيسي'),
          para('The fire engine stopped between doors 10 and 11. Responders laid out hoses and tried to open door 11 with bolt cutters and a hammer. They called for reinforcements at 18:05. Bitar found no evidence that they managed to open the door. The Civil Defence engines had yet to arrive when the warehouse exploded.',
               'توقّفت سيارة الإطفاء بين البابين ١٠ و١١. مدّ العناصر الخراطيم وحاولوا فتح الباب ١١ بمقصّ حديدي ومطرقة. وطلبوا المؤازرة عند ١٨:٠٥. ولم يجد البيطار ما يثبت أنهم تمكّنوا من فتح الباب. ووقع الانفجار قبل وصول سيارات الدفاع المدني.'),
          '733-735,1042')}
        ${entry(t('About 18:07:45','نحو ١٨:٠٧:٤٥'),t('The first explosion tears open the warehouse','الانفجار الأول يصدّع العنبر'),
          para('The fire had spread north through the stacked goods. Fireworks went off midway along the building. At the far end, the flames reached tyres, oil drums, and the largest stock of firecrackers near the silos. Bitar says the firecrackers exploded between doors 7 and 8. The blast broke through the roof and brought down the upper part of the south wall, letting in more air.',
               'امتدّت النار شمالاً بين البضائع المتكدّسة، وانطلقت الأسهم النارية في وسط العنبر. وفي الطرف البعيد بلغت النار الإطارات وبراميل الزيوت وأكبر تجمّع للمفرقعات قرب الإهراءات. وبحسب البيطار انفجرت المفرقعات بين البابين ٧ و٨. حطّم الانفجار أجزاء من السقف وأسقط القسم العلوي من الجدار الجنوبي، فدخل مزيد من الهواء.'),
          '737-740,1035-1037,1071-1072')}
        ${entry(t('About 18:08:20','نحو ١٨:٠٨:٢٠'),t('The nitrate detonates','انفجار النيترات'),
          para(`In Bitar’s reconstruction, the first blast exposed the nitrate to a shock wave. The influx of air fed the flames, and the temperature rose sharply. About half a minute later, much of the nitrate detonated. The blast destroyed Warehouse 12 and much of Quay 9. Seawater filled the crater.`,
               `بحسب ما خلص إليه البيطار، تعرّضت النيترات لموجة ضغط من الانفجار الأول. وغذّى الهواء المتدفّق النار فارتفعت الحرارة بشدّة. وبعد نحو نصف دقيقة انفجر قسم كبير من النيترات. دمّر الانفجار العنبر ١٢ وقسماً كبيراً من الرصيف ٩، وغمرت مياه البحر الحفرة.`) +
          para('The indictment records <strong>more than 235 deaths and more than 7,000 injuries</strong>. All ten members of the Beirut Fire Brigade team sent to the warehouse died. Hospitals filled to capacity. Thousands lost their homes.',
               'بحسب القرار الاتهامي، <strong>تجاوز عدد الضحايا ٢٣٥ قتيلاً و٧٬٠٠٠ مصاب</strong>. واستشهد أفراد فريق فوج إطفاء بيروت العشرة الذين توجّهوا إلى العنبر. وامتلأت المستشفيات وفقد الآلاف منازلهم.'),
          '14-15,729,740,1035,1072-1074')}
      </div>
      <div class="pair blast">
        ${exhibit('shipping_0935',935,833,463,'Fire at Warehouse 12, photographed by Elie Abu Haidar.','الحريق في العنبر ١٢ بعدسة إيلي أبو حيدر.')}
        ${exhibit('shipping_1054',1054,980,457,'The water-filled crater after the main explosion.','الحفرة التي غمرتها مياه البحر بعد الانفجار الكبير.')}
      </div>
      <div class="timeline">
        ${entry(t('4 to 13 August 2020','٤ إلى ١٣ آب ٢٠٢٠'),t('Rescue teams and investigators search the port','فرق الإنقاذ والتحقيق تمسح المرفأ'),
          para('As crews fought fires and searched the rubble, Army Intelligence began its first inspection at 19:00. The next morning, forensic teams measured the crater and collected samples. Lebanese and French teams surveyed the site and the seabed. Investigators compared the physical evidence with videos, call records, and witness accounts.',
               'فيما كانت الفرق تُخمد الحرائق وتبحث بين الأنقاض، بدأت مخابرات الجيش كشفها الأول عند السابعة مساءً. وفي صباح اليوم التالي قاست فرق الأدلّة الجنائية الحفرة وجمعت عيّنات. ومسحت فرق لبنانية وفرنسية الموقع وقاع البحر. وقارن المحقّقون الأدلّة المادية بالتسجيلات وسجلّات الاتصالات وإفادات الشهود.'),
          '18-21,683-686,975-981')}
      </div>
    </section>
    <section id="evidence">
      ${heading(8)}
      <h3>${t('Did anyone arrange to leave the nitrate in Lebanon?','هل دبّر أحد إبقاء النيترات في لبنان؟')}</h3>
      ${para('Bitar found no such arrangement. The purchase contract, payments, and other deliveries supported the Mozambican destination. He found no prior acquaintance between the Jordanian company or the local intermediaries and the ship operator or cargo owners. The argument over the failed loading, GSC’s use of a different ship, and Grechushkin’s efforts to sail all weighed against a coordinated plan.',
             'لم يجد البيطار اتفاقاً من هذا النوع. أيّدت عقود الشراء والمدفوعات والشحنات الأخرى أنّ الوجهة كانت موزمبيق. ولم يجد معرفة مسبقة بين الشركة الأردنية أو الوسطاء المحلّيين من جهة ومشغّل السفينة أو مالكي الحمولة من جهة أخرى. واستند أيضاً إلى الخلاف على فشل التحميل، ونقل المعدّات بسفينة أخرى، ومحاولات غريتشوشكين الإبحار.')}
      ${para(`Savaro BVI made the sale. A London company under the same owner, ${person(71,'Savaro UK','«سافارو» البريطانية')}, was dormant. It appeared in the case when it instructed a lawyer in 2015 to pursue the Beirut shipment. Bitar also rejected deliberate sinking. He attributed the loss of the ship to neglect and a storm.`,
             `تمّ البيع عبر «سافارو» المسجّلة في جزر العذراء البريطانية. وكانت ${person(71,'Savaro UK','«سافارو» البريطانية')} التي تحمل الاسم نفسه شركة غير ناشطة. وظهر اسمها في الملف عندما وكّلت محامياً عام ٢٠١٥ لمتابعة أمر الشحنة في بيروت. واستبعد البيطار إغراق السفينة عمداً وعزا غرقها إلى الإهمال والعاصفة.`)}
      ${cite('776-782,884-894,1084,1086-1088,1487-1489')}
      <h3>${t('Why did Bitar rule out a strike or a bomb?','لماذا استبعد البيطار القصف أو التفجير بعبوة؟')}</h3>
      ${para('Footage showed a fire developing inside the building before either explosion. Some witnesses described a roar like an aircraft. Analysts compared two recordings and traced the sound to the intensifying flames. Laboratories found no traces of military explosives in the samples tested. Examiners found no link between the metal fragments they checked and military munitions.',
             'أظهرت التسجيلات تطوّر الحريق داخل العنبر قبل الانفجارين. وربط تحليل صوتي لتسجيلين الدويّ الذي شبّهه بعض الشهود بصوت طائرة باشتداد النيران. ولم تجد المختبرات في العيّنات المفحوصة آثار متفجّرات عسكرية، ولم يربط الخبراء القطع المعدنية التي فحصوها بذخائر حربية.')}
      ${cite('955-956,975-984,990-991')}
      <h3>${t('How could sparks have got through a closed door?','كيف نفذ الشرر عبر باب مقفل؟')}</h3>
      ${para('On 23 August 2021, investigators repeated the work on a replica of door 3. Sparks crossed the gaps in all eight trials. Investigators could not identify with certainty what caught fire first. Bitar also relied on the timing of the van’s departure and where witnesses first saw smoke.',
             'في ٢٣ آب ٢٠٢١ أعاد المحقّقون تنفيذ العمل على نموذج يحاكي الباب ٣. عبر الشرر الفتحات في التجارب الثماني كلّها. ولم يحسم الاختبار ماهيّة أول مادّة اشتعلت. واستند البيطار أيضاً إلى توقيت مغادرة سيارة العمّال وموقع أول دخان رآه الشهود.')}
      ${para(`In their final report of 13 October 2026, the French experts favoured an accidental welding fire. They ruled out an electrical fault and an external attack. The technical evidence alone could not entirely exclude arson or a discarded cigarette. Bitar concluded that welding started the fire.`,
             `رجّح الخبراء الفرنسيون في تقريرهم النهائي المؤرّخ في ١٣ تشرين الأول ٢٠٢٦ أن يكون الحريق عرضياً وناجماً عن التلحيم. واستبعدوا العطل الكهربائي والهجوم الخارجي. ولم تكفِ الأدلّة التقنية وحدها لاستبعاد الحريق المفتعل أو عقب سيجارة بصورة قاطعة. وخلص البيطار إلى أنّ التلحيم سبّب الحريق.`)}
      ${cite('982-991,992-998,1016-1019,1022-1028,1068')}
      <h3>${t('Were bags taken out before the blast?','هل أُخرجت أكياس قبل الانفجار؟')}</h3>
      ${para('Bitar concluded that the full shipment went ashore and that no bags were removed after storage. He compared the loading records in Georgia, the intact sealing foam on the hatch covers, the two unloading contractors’ records for 1,375 tonnes each, accounts of access to the warehouse, and photographs from 2014, 2015, and 2020. The court clerk had been unable to count every bag.',
             'خلص البيطار إلى تفريغ الشحنة كاملة وعدم إخراج أكياس بعد التخزين. وقارن بين سجلات التحميل في جورجيا وحال المادة العازلة على غطاءَي عنبرَي السفينة وسجلّات متعهّدَي التفريغ اللذين تولّى كلّ منهما ١٬٣٧٥ طنّاً وإفادات عن الدخول إلى العنبر وصور من ٢٠١٤ و٢٠١٥ و٢٠٢٠. تعذّر على كاتب المحكمة إحصاء كلّ كيس.')}
      <div class="pair bags">
        ${exhibit('shipping_0945',945,752,558,'Late 2014. Bags inside the warehouse.','أواخر ٢٠١٤. الأكياس داخل العنبر.')}
        ${exhibit('shipping_0945b',945,764,532,'2020. The same area, as identified in the decision.','٢٠٢٠. الموضع نفسه بحسب القرار.')}
      </div>
      ${cite('378-379,895-909,935,943-955')}
      <h3>${t('How much of the stock detonated?','كم طنّاً من المخزون انفجر؟')}</h3>
      ${para('The FBI estimated that about 552 tonnes detonated and questioned whether the entire shipment had been present. Bitar adopted an estimate of <strong>1,333 to 1,666 tonnes</strong>. The French experts cautioned that the force of the blast alone could establish neither the exact mass that detonated nor the amount stored beforehand.',
             'قدّر مكتب التحقيقات الفدرالي الأميركي الكمية المنفجرة بنحو ٥٥٢ طنّاً وشكّك في وجود الشحنة بكاملها. واعتمد البيطار تقديراً يتراوح بين <strong>١٬٣٣٣ و١٬٦٦٦ طنّاً</strong>. ونبّه الخبراء الفرنسيون إلى أنّ قوّة الانفجار وحدها لا تكفي لتحديد الكمية التي انفجرت بدقّة أو حجم المخزون قبل الحادثة.')}
      ${para('Some nitrate burned or scattered without detonating. Investigators recovered blocks of it near the silos. Bitar also considers that some dissolved in seawater. The difference between the original cargo and a blast estimate cannot by itself establish how much, if any, went missing.',
             'احترق قسم من النيترات أو تناثر من دون أن ينفجر. وعثر المحقّقون على كتل منها قرب الإهراءات. ويرى البيطار أيضاً أنّ جزءاً منها ذاب في مياه البحر. لذلك لا يكفي طرح تقدير الكمية المنفجرة من وزن الشحنة الأصلية لإثبات فقدان أيّ كمية أو تحديدها.')}
      ${cite('904-906,1057-1061,1065-1068,1073-1074')}
    </section>
    <aside class="next">
      <div class="eyebrow">${t('Responsibility','المسؤولية')}</div>
      <h2>${t('Who had the power to act?','من كان قادراً على التدخّل؟')}</h2>
      ${para(`Bitar found that the Beirut stop did not make unloading inevitable. He traced responsibility for the explosion to the decisions to unload and store the nitrate, the failure to remove the hazards, and the unsafe repairs. For each person he considered knowledge of the danger, authority to act, and the duties that went with it.`,
             `رأى البيطار أنّ دخول بيروت لم يكن يفرض تفريغ الشحنة. وربط المسؤولية عن الانفجار بقرارات التفريغ والتخزين، والتقصير في إزالة مصادر الخطر، وأعمال التصليح غير الآمنة. وبحث لكلّ شخص في علمه بالخطر وصلاحيته للتدخّل وما تفرضه عليه من واجبات.`)}
      ${cite('1084-1089')}
      <a href="people.html">${icon('scale')}${t('People &amp; charges','الأسماء والتهم')}</a>
    </aside>
  </article>
</div>
<dialog id="viewer" aria-labelledby="caption">
  <button aria-label="${t('Close','إغلاق')}" autofocus>${icon('close')}</button>
  <img alt=""><div id="caption"></div>
</dialog>`)

const viewer=byId('viewer')
for(const photo of document.querySelectorAll('.photo')){
  photo.onclick=()=>{
    const image=photo.querySelector('img')
    viewer.querySelector('img').src=image.src
    viewer.querySelector('img').alt=image.alt
    byId('caption').innerHTML=photo.nextElementSibling.innerHTML
    viewer.showModal()
  }
}
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}

const toggle=byId('chaptersButton')
function setMenu(value){toggle.setAttribute('aria-expanded',value)}
toggle.onclick=()=>setMenu(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!toggle.contains(e.target)) setMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})
const links=[...byId('chapterLinks').children]
function updateChapter(){
  let index=0
  for(const [i,[id]] of sections.entries()){
    if(byId(id).getBoundingClientRect().top<innerHeight*.35)index=i
  }
  if(links[index].hasAttribute('aria-current'))return
  links.forEach(link=>link.removeAttribute('aria-current'))
  links[index].setAttribute('aria-current','location')
  toggle.querySelector('span').textContent=sections[index][1]
}
addEventListener('scroll',updateChapter,{passive:true})
updateChapter()
// A reload can restore the position of the language button after the section renders.
addEventListener('pageshow',async e=>{
  const target=byId(location.hash.slice(1))
  if(!target || e.persisted || performance.getEntriesByType('navigation')[0].type==='back_forward') return
  await document.fonts.ready
  requestAnimationFrame(()=>target.scrollIntoView())
})
