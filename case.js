import {t, layout, byId, icon, person, refs, cite, source} from './feature.js'

const sections = [
  ['voyage',t('The voyage','الرحلة'),t('September 2013','أيلول ٢٠١٣'),t('The cargo was bound for Mozambique','وجهة الشحنة كانت موزمبيق')],
  ['beirut',t('The Beirut stop','التوقف في بيروت'),t('November 2013','تشرين الثاني ٢٠١٣'),t('Why the ship called at Beirut','لماذا دخلت السفينة مرفأ بيروت؟')],
  ['warehouse',t('Warehouse 12','العنبر رقم ١٢'),t('June to October 2014','حزيران إلى تشرين الأول ٢٠١٤'),t('Who chose Warehouse 12?','من اختار العنبر رقم ١٢؟')],
  ['warnings',t('The warnings','التحذيرات'),t('2014 to 2020','٢٠١٤ إلى ٢٠٢٠'),t('Why the nitrate stayed for six years','كيف بقيت النيترات نحو ست سنوات؟')],
  ['fire',t('The fire & blasts','الحريق والانفجاران'),t('4 August 2020  ·  Beirut time','٤ آب ٢٠٢٠  ·  توقيت بيروت'),t('From a repair job to two explosions','من تصليح الأبواب إلى انفجارين')],
  ['evidence',t('Questions of evidence','حدود الأدلة'),t('The investigation','نتائج التحقيق'),t('What the evidence can tell us','ما الذي تثبته الأدلة؟')]
]
const heading = n => `<div class="eyebrow">${sections[n][2]}</div><h2>${sections[n][3]}</h2>`
const para = (en,arabic) => `<p>${t(en,arabic)}</p>`
function exhibit(file,page,en,arabic){
  const caption=t(en,arabic)
  return `<figure>
    <button class="photo" aria-label="${t('Enlarge','تكبير الصورة')} · ${caption}" aria-haspopup="dialog">
      <img src="exhibits/${file}.webp" alt="${caption}" ${page===404?'width="911" height="434"':''} ${page===75?'fetchpriority="high"':'loading="lazy"'}>
      <span>${icon('zoom')}</span>
    </button>
    <figcaption><span>${caption}</span>${refs(page)}</figcaption>
  </figure>`
}
const chapterList = sections.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')
layout(1,`
<div class="hero wrap">
  <div class="lead">
    <div class="eyebrow">${t('Beirut  ·  4 August 2020','بيروت  ·  ٤ آب ٢٠٢٠')}</div>
    <h1>${t('From the <em>Rhosus</em><br>to Warehouse 12','من «روسوس»<br>إلى العنبر رقم ١٢')}</h1>
    ${para('In 2013, a ship carrying 2,750 tonnes of ammonium nitrate stopped in Beirut to pay for its onward voyage. Nearly seven years later, part of its cargo exploded. Judge Tarek Bitar traces the disaster to unsafe storage and welding on a closed warehouse door.',
           'عام ٢٠١٣ توقّفت سفينة تحمل ٢٬٧٥٠ طنّاً من نيترات الأمونيوم في بيروت لتمويل رحلتها. وبعد نحو سبع سنوات، انفجر جزء من حمولتها. يردّ القاضي طارق البيطار الكارثة إلى سوء التخزين وأعمال تلحيم على باب مغلق للعنبر.')}
    <div class="hero-links"><a href="#voyage">${icon('list')}${t('Read the account','تسلسل الأحداث')}</a><a href="#fire">${t('Go to 4 August','أحداث ٤ آب')}</a></div>
  </div>
  ${exhibit('opening_0075',75,'The Rhosus, the vessel that carried the nitrate.','سفينة «روسوس» التي نقلت النيترات.')}
</div>
<div class="abstract"><div class="wrap">
  <div><h2>${t('Who brought it?','من أتى بالشحنة؟')}</h2>${para('Igor Grechushkin, owner of the ship’s operator, Teto Shipping, ordered the detour. The nitrate was in transit to a Mozambican explosives manufacturer.','قرّر إيغور غريتشوشكين، مالك «تيتو شيبينغ» التي تشغّل السفينة، تعديل مسارها. وكانت النيترات في طريقها إلى مصنع متفجرات في موزمبيق.')}</div>
  <div><h2>${t('Was it planned?','هل كان الأمر مدبّراً؟')}</h2>${para('Bitar found no plot to leave the cargo in Beirut and no hostile act. The ship could not sail, and the Lebanese state sought permission to unload it.','لم يجد البيطار مخططاً لإبقاء الشحنة في بيروت أو عملاً عدائياً. تعذّر على السفينة الإبحار، فطلبت الدولة اللبنانية الإذن بتفريغ حمولتها.')}</div>
  <div><h2>${t('What set it off?','كيف وقع الانفجار؟')}</h2>${para('Bitar concludes that sparks started a fire at door&nbsp;3. The fire reached fireworks and other goods. A first blast damaged the warehouse before the nitrate detonated.','خلص البيطار إلى أن شرارات أشعلت حريقاً عند الباب رقم ٣. امتدّت النار إلى المفرقعات وبضائع أخرى. وألحق انفجار أول أضراراً بالعنبر قبل انفجار النيترات.')}</div>
</div></div>
<div class="wrap reading">
  <aside class="chapters">
    <div class="eyebrow">${t('In this account','في هذه الصفحة')}</div>
    <button id="chaptersButton" aria-expanded="false" aria-controls="chapterLinks">${icon('list')}<span></span>${icon('down')}</button>
    <nav id="chapterLinks" aria-label="${t('In this account','أقسام الصفحة')}">${chapterList}</nav>
    <div class="note">${t('This account follows Bitar’s indictment. It sets out his conclusions, which remain subject to trial. Page links open the original reader.','يتتبّع هذا العرض ما خلص إليه البيطار في قراره الاتهامي. يبقى البتّ في التهم للمحكمة. تفتح روابط الصفحات نص القرار.')}${cite('1084-1088')}</div>
  </aside>
  <article>
    <section id="voyage">
      ${heading(0)}
      ${para(`In September 2013 the <em>Rhosus</em> loaded <strong>2,750 tonnes of ammonium nitrate</strong> at Batumi, Georgia. The buyer, ${person(75,'Fábrica de Explosivos de Moçambique (FEM)','شركة FEM')}, supplied explosives for mining, road building, and other civil works. The bills of lading named Beira, Mozambique, as the port of discharge.`,
             `في أيلول ٢٠١٣، حُمّلت سفينة «روسوس» في باتومي بجورجيا <strong>٢٬٧٥٠ طنّاً من نيترات الأمونيوم</strong>. وكان المشتري ${person(75,'FEM','شركة المتفجرات الموزمبيقية (FEM)')} التي تؤمّن متفجرات للمناجم وشقّ الطرق وغيرها من الأشغال. وحدّدت وثائق الشحن مرفأ بيرا في موزمبيق للتفريغ.`)}
      <dl class="chain">
        <div><dt>${t('Manufacturer','التصنيع')}</dt><dd>${t('Rustavi Azot in Georgia produced the nitrate. Singapore’s Dreymoor Fertilizers Overseas sold it to Savaro.','صنع معمل «روستافي أزوت» في جورجيا النيترات، وباعتها شركة «دريمور» السنغافورية إلى «سافارو».')}</dd></div>
        <div><dt>${t('Seller','البيع')}</dt><dd>${person(70,'Savaro BVI','«سافارو» في جزر العذراء البريطانية')} ${t('supplied FEM. A related company, Agroblend Exports, chartered the ship for this voyage.','هي البائع لشركة FEM. واستأجرت شركة «أغروبلند» المرتبطة بها السفينة لهذه الرحلة.')}</dd></div>
        <div><dt>${t('Carrier','النقل')}</dt><dd>${person(74,'Teto Shipping','«تيتو شيبينغ»')} ${t('operated the vessel under a finance lease. Briarwood Corporation, owned by Charalambos Manoli, was the registered owner.','شغّلت السفينة بموجب عقد إيجار تمويلي. وكانت السفينة مسجّلة باسم «برياروود» التي يملكها خارالامبوس مانولي.')}</dd></div>
      </dl>
      ${cite('65-72,73-78,1497')}
      <h3>${t('How Bitar verified the destination','كيف تحقّق البيطار من الوجهة؟')}</h3>
      ${para('Investigators matched the contracts and bank transfers to a pattern of deliveries to Mozambique. When this cargo failed to arrive, FEM went to court to block payment under the letter of credit. The parties settled in April 2015. Savaro shipped a larger consignment in December 2016 under the revised deal. FEM received it in Beira. The original bags stayed in Beirut.',
             'طابق المحققون العقود والتحويلات المصرفية مع شحنات أخرى إلى موزمبيق. وعندما لم تصل البضاعة، لجأت FEM إلى القضاء لوقف الدفع بموجب الاعتماد المستندي. وتمّت التسوية في نيسان ٢٠١٥. وفي كانون الأول ٢٠١٦ أرسلت «سافارو» شحنة أكبر بموجب الاتفاق المعدّل تسلّمتها الشركة في بيرا، فيما بقيت الأكياس الأصلية في بيروت.')}
      ${cite('749-756,1484-1487,1499')}
    </section>
    <section id="beirut">
      ${heading(1)}
      ${para(`The charter set freight at $343,750. Bitar says Savaro paid in full. Bitar says ${person(73,'Igor Grechushkin','إيغور غريتشوشكين')} used the money to pay debts, leaving too little for fuel, crew wages, and the Suez Canal passage. While waiting off Greece, he looked for a second load that would pay for the rest of the voyage.`,
             `حدّد العقد أجرة النقل بمبلغ ٣٤٣٬٧٥٠ دولاراً. وبحسب القرار، سدّدتها «سافارو» كاملة. وبحسب البيطار، استخدم ${person(73,'Igor Grechushkin','إيغور غريتشوشكين')} المال لسداد ديونه، فلم يبقَ ما يكفي للوقود وأجور الطاقم ورسوم عبور قناة السويس. وأثناء انتظار السفينة قبالة اليونان، بحث عن حمولة ثانية تموّل بقية الرحلة.`)}
      ${para(`A Jordanian team needed to take seismic survey equipment back from Beirut to Aqaba. Broker ${person(86,'Mohammad Hantass','محمد حنتس')} testified that he circulated the request to 1,600 to 1,700 email addresses. The team chose the <em>Rhosus</em> for its timing and a freight rate of $90,000 to $100,000. Bitar says Grechushkin decided to divert without telling Savaro’s owner, ${person(69,'Volodymyr Verbonol','فولوديمير فيربونول')}. Captain ${person(7,'Borys Prokoshev','بوريس بروكوشيف')} followed his instructions. The local shipping agency declared the nitrate in transit. Its Beirut discharge manifest read “Nil”.`,
             `كان فريق أردني يريد إعادة معدات المسح الزلزالي من بيروت إلى العقبة. وأفاد الوسيط ${person(86,'Mohammad Hantass','محمد حنتس')} بأنه عمّم الطلب على ما بين ١٬٦٠٠ و١٬٧٠٠ عنوان إلكتروني. واختار الفريق «روسوس» لملاءمة الموعد وأجرة تراوحت بين ٩٠ و١٠٠ ألف دولار. وخلص البيطار إلى أن غريتشوشكين قرّر تحويل المسار من دون علم مالك «سافارو» ${person(69,'Volodymyr Verbonol','فولوديمير فيربونول')}. ونفّذ الربّان ${person(7,'Borys Prokoshev','بوريس بروكوشيف')} تعليماته. وصرّح الوكيل عن النيترات كبضاعة ترانزيت بلا أيّ حمولة للتفريغ في بيروت.`)}
      ${cite('70-72,107-109,125-130,763,768,893-894,1501-1503')}
      <h3>${t('The loading failed','فشل التحميل')}</h3>
      ${para('A hatch cover buckled during loading. The expected revenue disappeared. Inspectors detained the ship over defects, and creditors secured court orders preventing her departure. Grechushkin abandoned the ship in April 2014. The captain warned officials repeatedly and later obtained permission to leave before the cargo came ashore.',
             'انبعج غطاء أحد عنابر السفينة أثناء تحميل المعدات، فضاع الإيراد المنتظر. احتُجزت السفينة بسبب عيوب كشفها المفتشون، ثم ألقى الدائنون حجوزات قضائية عليها. وتخلّى غريتشوشكين عنها في نيسان ٢٠١٤. وحذّر الربّان المسؤولين مراراً وحصل لاحقاً على إذن بالمغادرة قبل تفريغ الشحنة.')}
      ${cite('1487-1489,1490-1495')}
    </section>
    <section id="warehouse">
      ${heading(2)}
      ${para(`The Lebanese state feared the ship would sink. On 27 June 2014, urgent matters judge ${person(4,'Jad Maalouf','جاد معلوف')} authorised the state to refloat the ship after moving its cargo to a suitable place under state guard. <strong>The administration chose the building.</strong> Transport director ${person(25,'Abdel Hafiz al-Qaisi','عبد الحفيظ القيسي')} asked the port for space.`,
             `خشيت الدولة اللبنانية غرق السفينة. وفي ٢٧ حزيران ٢٠١٤ أذن قاضي الأمور المستعجلة ${person(4,'Jad Maalouf','جاد معلوف')} للدولة بتعويم السفينة بعد نقل حمولتها إلى مكان مناسب بإشرافها وحراستها. <strong>الإدارة هي التي اختارت العنبر.</strong> وطلب مدير عام النقل ${person(25,'Abdel Hafiz al-Qaisi','عبد الحفيظ القيسي')} من إدارة المرفأ تأمين مكان للتخزين.`)}
      ${para(`Cargo chief ${person(16,'Mustafa Farshoukh','مصطفى فرشوخ')} warned that Warehouse 12 lacked alarms and firefighting equipment and advised consulting an expert. Operations director ${person(17,'Sami Hussein','سامي حسين')} nevertheless endorsed the site. Port director ${person(13,'Hassan Koraytem','حسن قريطم')} approved it on 21 October.`,
             `حذّر رئيس مصلحة البضائع العامة ${person(16,'Mustafa Farshoukh','مصطفى فرشوخ')} من افتقار العنبر ١٢ إلى وسائل الإنذار والإطفاء واقترح الاستعانة بخبير. ومع ذلك أيّد مدير العمليات ${person(17,'Sami Hussein','سامي حسين')} اختيار العنبر، ووافق مدير المرفأ ${person(13,'Hassan Koraytem','حسن قريطم')} على التخزين فيه في ٢١ تشرين الأول.`)}
      ${cite('281-285,1134-1146,1175-1191,1459-1468')}
      ${exhibit('company_0404',404,'Layout of the goods reconstructed from Customs officer Ghassan Ghassani’s account.','رسم لتوزيع البضائع في العنبر استناداً إلى إفادة الجمركي غسان غساني.')}
      ${para('Unloading began on 23 October and took about two days. Port records assigned two contractors, Katraco and Bedros, 1,375 tonnes each. The warehouse already held firecrackers, tyres, oils, and other combustible goods. Stacking the nitrate among them placed a powerful oxidiser beside materials that could burn.',
             'بدأ التفريغ في ٢٣ تشرين الأول واستغرق نحو يومين. وبحسب سجلات المرفأ تولّت شركتا «كاتراكو» و«بدروس» تفريغ ١٬٣٧٥ طنّاً لكلّ منهما. كان العنبر يضمّ أصلاً مفرقعات وإطارات وزيوتاً وبضائع قابلة للاشتعال. وهكذا وُضعت مادة مؤكسدة قوية بجوار مواد تغذّي الحريق.')}
      ${cite('895-898,1086-1087')}
      <aside class="precedent"><h3>${t('The port had refused a smaller shipment','سابقة رفض فيها المرفأ شحنة أصغر')}</h3>
        ${para('In 1998, port management sought expert advice and refused to store 18 tonnes of ammonium nitrate in a fuel warehouse. Bitar asks why the port accepted 2,750 tonnes in 2014 without obtaining the expert assessment its own cargo chief had recommended.',
          'في عام ١٩٩٨، طلبت إدارة المرفأ رأي خبيرة ورفضت تخزين ١٨ طنّاً من نيترات الأمونيوم في عنبر للوقود. وتساءل البيطار كيف وافقت الإدارة عام ٢٠١٤ على تخزين ٢٬٧٥٠ طنّاً من دون الاستعانة بخبير كما اقترح رئيس مصلحة البضائع العامة.')}
        ${cite('1139-1140')}
      </aside>
    </section>
    <section id="warnings">
      ${heading(3)}
      <h3>${t('A settlement left the cargo behind','تسوية تركت البضاعة في المرفأ')}</h3>
      ${para(`On 28 October 2014, ${person(8,'Jorge Moreira','جورج موريرا')} inspected the bags for FEM. Their condition led the buyer to seek a replacement. The settlement transferred the shipping documents back to Savaro without requiring removal. A later offer from CRC to buy the damaged cargo collapsed when storage charges were not waived.`,
             `في ٢٨ تشرين الأول ٢٠١٤ عاين ${person(8,'Jorge Moreira','جورج موريرا')} الأكياس لحساب FEM. دفعت حالتها المشتري إلى طلب بديل. وأعادت التسوية وثائق الشحن إلى «سافارو» من دون إلزامها بنقل البضاعة. ثم سحبت شركة CRC عرضها لشراء الشحنة المتضرّرة بعدما تعذّر إعفاؤها من رسوم التخزين.`)}
      ${cite('894,1484-1487,1497-1499')}
      <h3>${t('Customs kept writing to judges','مراسلات بين الجمارك والقضاء')}</h3>
      ${para(`Customs officials wrote repeatedly to the urgent matters court. In Bitar’s reading, Customs could decide first to sell, re-export, or destroy the cargo, then obtain release from judicial custody to implement that decision. Bitar also says the state could move the nitrate to safety immediately, without asking a judge. The fireworks could be removed independently because they were outside the judicial custody order.`,
             `كرّرت الجمارك مراسلة قضاء الأمور المستعجلة. ويرى البيطار أنّ في وسعها اتخاذ قرار بالبيع أو إعادة التصدير أو الإتلاف، ثم طلب رفع الحراسة القضائية لتنفيذه. وبرأيه، كان للدولة نقل النيترات فوراً إلى مكان آمن من دون إذن قضائي. وكان من الممكن أيضاً إخراج المفرقعات على حدة لأنها لم تكن مشمولة بالحراسة القضائية.`)}
      ${cite('1272-1274,1288-1294,1466-1468')}
      <h3>${t('The Army tested the contents','الجيش يفحص المادة')}</h3>
      ${para('A sample tested at 34.7% nitrogen. The Army recognised the danger but never completed the requested assessment of storage conditions. On 7 April 2016, Army Command left sale or re-export to Customs. By November, reports showed that neither had happened.',
             'بيّن التحليل أنّ نسبة الآزوت بلغت ٣٤٫٧٪. أدرك الجيش خطورة المادة، لكنّ تقييم ظروف التخزين المطلوب لم يكتمل. وفي ٧ نيسان ٢٠١٦ تُركت متابعة البيع أو إعادة التصدير للجمارك. وبحلول تشرين الثاني أظهرت التقارير تعثّر الخيارين.')}
      ${cite('1356-1366,1373-1387')}
      <h3>${t('The 2020 warnings reached senior officials','التحذير يصل إلى كبار المسؤولين في ٢٠٢٠')}</h3>
      ${para(`After State Security investigated, prosecutor ${person(62,'Ghassan Oueidat','غسان عويدات')} ordered measures against theft, including guards and repairs. Bitar says the instructions left the risk of explosion unaddressed. ${person(63,'Ghassan Khoury','غسان الخوري')} closed the file on 4 June.`,
             `بعد تحقيق أمن الدولة، أوعز النائب العام التمييزي ${person(62,'Ghassan Oueidat','غسان عويدات')} باتخاذ تدابير لمنع السرقة، منها الحراسة والتصليح. ويرى البيطار أنها أبقت خطر الانفجار قائماً. وفي ٤ حزيران حفظ ${person(63,'Ghassan Khoury','غسان الخوري')} الملف.`)}
      ${para(`Prime Minister ${person(61,'Hassan Diab','حسان دياب')} learned of the danger on 3 June. State Security’s report of 20 July reached the offices of Diab and President ${person(83,'Michel Aoun','ميشال عون')}. Diab referred it to two ministries. The Higher Defence Council met on 28 July without discussing the nitrate. A week later, the crew was repairing door 3.`,
             `تبلّغ رئيس الحكومة ${person(61,'Hassan Diab','حسان دياب')} بالخطر في ٣ حزيران. ووصل تقرير أمن الدولة المؤرّخ في ٢٠ تموز إلى رئاستَي الحكومة والجمهورية. أحاله دياب إلى وزارتين. وفي ٢٨ تموز اجتمع المجلس الأعلى للدفاع برئاسة ${person(83,'Michel Aoun','ميشال عون')} من دون طرح الموضوع. وبعد أسبوع كان العمّال يصلحون الباب رقم ٣.`)}
      ${cite('1444-1458,1470-1477,1503-1506')}
    </section>
    <section id="fire">
      ${heading(4)}
      ${para('The contractor agreed to remove the doors for repairs away from the warehouse. These photographs show the crew working on door 9 in place on 30 July. Bitar traces the fire five days later to work at a different door, number 3.',
             'قضى الاتفاق بفكّ الأبواب وتصليحها بعيداً عن العنبر. وتُظهر الصور العمّال يصلحون الباب ٩ في مكانه يوم ٣٠ تموز. ويعزو البيطار الحريق بعد خمسة أيام إلى العمل عند باب آخر هو الباب ٣.')}
      <div class="pair repairs">
        ${exhibit('company_0628',628,'30 July. The crew at open door 9.','٣٠ تموز. العمّال أمام الباب ٩ المفتوح.')}
        ${exhibit('company_0631',631,'30 July. Work on door 9, five days before the fire.','٣٠ تموز. العمل على الباب ٩ قبل الحريق بخمسة أيام.')}
      </div>
      <div class="timeline">
        <div><span class="time">16:10 – 16:15</span><h3>${t('Welding at closed door 3','تلحيم الباب رقم ٣ وهو مغلق')}</h3>
          ${para(`Bitar says foreman ${person(67,'Khodr al-Ahmad','خضر الأحمد')} and welder ${person(68,'Ahmad al-Rajab','أحمد الرجب')} decided to work from outside. He identifies Rajab as the welder. They could neither see the goods behind the door nor put out a fire inside. He concludes that sparks passed through the gap, probably reaching damaged plastic sacks or other goods behind the door.`,
                 `يقول البيطار إن رئيس فريق العمل ${person(67,'Khodr al-Ahmad','خضر الأحمد')} والعامل ${person(68,'Ahmad al-Rajab','أحمد الرجب')} قرّرا العمل من الخارج وإن الرجب هو من قام بالتلحيم. تعذّرت عليهما رؤية البضائع أو إطفاء أيّ حريق في الداخل. وخلص إلى أنّ شرارات عبرت الفاصل بين درفتَي الباب. ويرجّح أنها طالت الأكياس البلاستيكية التالفة أو بضائع أخرى خلف الباب.`)}
          ${cite('1068,1477-1483')}
        </div>
        <div><span class="time">17:05 – 17:10</span><h3>${t('Witnesses report pale smoke','شهود يلاحظون دخاناً أبيض خفيفاً')}</h3>
          ${para('An officer saw faint white smoke at the front of the warehouse. Silo workers described how the smoke and the sound of firecrackers spread along the building. The nitrate supplied oxygen as the fire spread through the goods.',
                 'شاهد مفتّش في الأمن العام دخاناً أبيض خفيفاً عند مقدمة العنبر. ووصف عمّال الإهراءات انتقال الدخان وأصوات المفرقعات على امتداد المبنى. ومع انتشار الحريق بين البضائع أمدّته النيترات بالأكسجين.')}
          ${cite('1027-1031,1071-1072')}
        </div>
        <div><span class="time">${t('Before 18:08','قبل الساعة ١٨:٠٨')}</span><h3>${t('A first explosion opens the building','الانفجار الأول يصدّع المبنى')}</h3>
          ${para('The fire reached a large stock of firecrackers and flammable liquids near the silos. Bitar places the first explosion between doors 7 and 8. Damage to the roof and wall let more air in. The fire intensified.',
                 'وصلت النيران إلى كمية كبيرة من المفرقعات والسوائل القابلة للاشتعال قرب الإهراءات. وحدّد البيطار موقع الانفجار الأول بين البابين ٧ و٨. وأتاح تضرّر السقف والجدار دخول كميات أكبر من الهواء، فاشتدّ الحريق.')}
          ${cite('1043,1072')}
        </div>
        <div><span class="time">18:08</span><h3>${t('The main detonation','الانفجار الكبير')}</h3>
          ${para('Bitar concludes that intense heat brought a large portion of the nitrate to detonation. The second explosion destroyed Warehouse 12 and much of Quay 9. Seawater filled the crater.',
                 'بحسب البيطار، أدّت الحرارة الشديدة إلى تفجّر قسم كبير من النيترات. دمّر الانفجار الثاني العنبر رقم ١٢ وجزءاً كبيراً من الرصيف رقم ٩. وغمرت مياه البحر الحفرة.')}
          ${cite('1054,1072-1074')}
        </div>
      </div>
      <div class="pair blast">
        ${exhibit('shipping_0935',935,'Fire at Warehouse 12, photographed by Elie Abu Haidar.','الحريق في العنبر رقم ١٢ بعدسة إيلي أبو حيدر.')}
        ${exhibit('shipping_1054',1054,'The water-filled crater after the main explosion.','الحفرة التي غمرتها مياه البحر بعد الانفجار الكبير.')}
      </div>
    </section>
    <section id="evidence">
      ${heading(5)}
      <h3>${t('Was there a plot to bring the nitrate to Lebanon?','هل كانت هناك خطة لإدخال النيترات إلى لبنان؟')}</h3>
      ${para('Bitar found no prearranged plan to bring the cargo to Beirut and keep it there. He relied on the commercial records, the search for return freight, and correspondence between the parties. He also rejected deliberate sinking. The ship sank years after unloading, following a storm and prolonged neglect.',
             'لم يجد البيطار تدبيراً مسبقاً لإحضار الشحنة إلى بيروت وإبقائها فيها. واستند إلى المستندات التجارية والبحث عن حمولة عائدة إلى الأردن ومراسلات الأطراف. واستبعد إغراق السفينة عمداً، إذ غرقت بعد سنوات من التفريغ بفعل عاصفة وإهمال طويل.')}
      ${cite('749-756,893-894,1084')}
      <h3>${t('How certain is the cause of the fire?','ما درجة اليقين بشأن سبب الحريق؟')}</h3>
      ${para('Bitar ruled out a missile or a planted explosive device. French experts favoured accidental ignition from welding. They could not entirely exclude deliberate ignition or a discarded cigarette on technical evidence alone. Bitar also weighed testimony, the workers’ movements, and the path of the smoke. He concluded that welding started the fire and rejected a deliberate attack.',
             'استبعد التحقيق صاروخاً أو عبوة ناسفة. ورجّح الخبراء الفرنسيون اشتعالاً عرضياً بسبب التلحيم، مع تعذّر الجزم فنياً وحده باستبعاد فعل متعمّد أو عقب سيجارة. ووازن البيطار أيضاً بين الإفادات وتحرّكات العمّال ومسار الدخان. فخلص إلى أن التلحيم أشعل الحريق واستبعد عملاً عدائياً.')}
      ${cite('982-991,992-998,1022,1027-1031,1084')}
      <h3>${t('Were bags taken out before the blast?','هل أُخرجت أكياس من العنبر قبل الانفجار؟')}</h3>
      ${para('Bitar concluded that no bags were removed after storage. He compared unloading records, testimony about access, and photographs from 2014, 2015, and 2020. Those comparisons support an inference about the stock. The evidence does not provide a continuous count of every bag.',
             'خلص البيطار إلى أن أحداً لم يُخرج أكياساً من العنبر بعد التخزين. وقارن بين سجلات التفريغ وإفادات عن إمكان الدخول وصور من الأعوام ٢٠١٤ و٢٠١٥ و٢٠٢٠. تسمح المقارنة بالاستدلال على حال المخزون، من دون وجود جرد متواصل لكلّ كيس.')}
      <div class="pair bags">
        ${exhibit('shipping_0945',945,'Late 2014. Bags inside the warehouse.','أواخر ٢٠١٤. الأكياس داخل العنبر.')}
        ${exhibit('shipping_0945b',945,'2020. The same area, as identified in the decision.','٢٠٢٠. الموضع نفسه بحسب القرار.')}
      </div>
      ${cite('895-906,943-955')}
      <h3>${t('How much actually detonated?','كم طنّاً انفجر فعلاً؟')}</h3>
      ${para('The estimates differ. The FBI estimated about 552 tonnes and questioned whether the full shipment was present. Bitar adopted a higher estimate of <strong>1,333 to 1,666 tonnes</strong> detonated. He concluded that other material burned, scattered, or dissolved in seawater. Investigators found nitrate around the silos. The precise balance is unknown.',
             'تباينت التقديرات. قدّر مكتب التحقيقات الفدرالي الأميركي الكمية المنفجرة بنحو ٥٥٢ طنّاً وشكّك في وجود كامل الشحنة. واعتمد البيطار تقديراً أعلى يراوح بين <strong>١٬٣٣٣ و١٬٦٦٦ طنّاً</strong> انفجرت. وخلص إلى أن كميات أخرى احترقت أو تناثرت أو ذابت في مياه البحر. وعُثر على نيترات قرب الإهراءات. وتبقى الكميات الدقيقة مجهولة.')}
      ${cite('1057-1059,1066-1068,1073-1074')}
    </section>
    <aside class="next">
      <div class="eyebrow">${t('Responsibility','المسؤولية')}</div>
      <h2>${t('Who had the power to act?','من كان قادراً على التدخّل؟')}</h2>
      ${para('Bitar distinguishes people who knew and could intervene from those with limited powers or insufficient knowledge. Explore the evidence and outcome for each person and organisation.',
             'ميّز البيطار بين من علم بالخطر وملك صلاحية التدخّل ومن كانت صلاحيته محدودة أو لم يثبت علمه. اقرأ الأدلة والقرار المتعلّق بكل شخص وجهة.')}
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
if (byId(location.hash.slice(1))) byId(location.hash.slice(1)).scrollIntoView()
