// Common navigation and links into the bilingual edition.
export const ar = localStorage.getItem('beirut-lang') === 'ar'
export const t = (en, arabic) => ar ? arabic : en
export const fmt = n => Number(n).toLocaleString(t('en-US','ar-LB'))
export const byId = id => document.getElementById(id)
const icons = {
  faq:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.7 2.5c-1.1.7-1.7 1-1.7 2.3M12 17h.01"/>',
  reader:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M12 4v16M5.5 9h3m-3 3h3m7-3h3m-3 3h3"/>',
  ship:'<path d="M6 17 2 10l10-3 10 3-4 7M6 9V4h12v5m-6-5V1m0 7v8M2 19q2 3 5 0 2 3 5 0 2 3 5 0 3 3 5 0"/>',
  scale:'<path d="M8 21h8m-4 0V3M4 7l16-2M5 7l-4 8q4 4 8 0zm14-2-4 8q4 4 8 0z"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5Q4 12 12 21.5q8-9.5 0-19Z"/>',
  zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  close:'<path d="M6 6l12 12M6 18 18 6"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  page:'<path d="M14 2H5v20h14V7zm0 0v6h5M8.5 12h7m-7 4h5"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h.7M3 12h.7M3 19h.7"/>'
}
export const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24">${icons[name]}</svg>`
export function source(p,order=0,view=t('en','ar')){
  return `./#p=${p}&amp;view=${view}${order?'&amp;order='+order:''}`
}
export function refs(pages) {
  return String(pages).split(',').map(range=>{
    const nums = range.split('-')
    const label = t(nums.length>1?'pp.':'p.','ص')
    return `<a class="ref" href="${source(nums[0])}">${label}&nbsp;<bdi dir="ltr">${nums.map(fmt).join('–')}</bdi></a>`
  }).join('<span class="sep">·</span>')
}
export const cite = pages => `<div class="citations">${icon('page')}${refs(pages)}</div>`
export const person = (id,en,arabic) => `<a href="people.html#entry-${id}">${t(en,arabic)}</a>`
export const caseLink = (anchor,en,arabic) => `<a href="case.html#${anchor}">${t(en,arabic)}</a>`

export function layout(active,main) {
  const sectionNames = [t('Reader','القرار'),t('What happened','ماذا حدث؟'),t('People &amp; charges','الأسماء والتهم'),t('FAQ','أسئلة شائعة')]
  const brand = t('Beirut Port Explosion','انفجار مرفأ بيروت')
  const date = t('21 December 2026','٢١ كانون الأول ٢٠٢٦')
  document.documentElement.lang=t('en','ar')
  document.documentElement.dir=t('ltr','rtl')
  document.title=sectionNames[active].replace('&amp;','&')+' · '+brand
  const nav=['./','case.html','people.html','faq.html'].map((url,i)=>
    `<a href="${url}" ${active===i?'aria-current="page"':''}>${icon(['reader','ship','scale','faq'][i])}${sectionNames[i]}</a>`
  ).join('')
  document.body.innerHTML=`
    <a href="#main" class="skip">${t('Skip to content','تخطَّ إلى المحتوى')}</a>
    <header id="top">
      <div class="mast wrap">
        <a class="brand" href="./"><img src="book.svg" width="45" height="45" alt="">
          <span>${brand}<small>${t('Judge Tarek Bitar’s indictment','قرار القاضي طارق البيطار الاتهامي')} <i>·</i> ${date}</small></span>
        </a>
        <nav class="site-nav" aria-label="${t('Sections','أقسام الموقع')}">${nav}</nav>
        <button class="language" id="language" lang="${t('ar','en')}">${icon('globe')}${t('العربية','English')}</button>
      </div>
    </header>
    <main id="main">${main}</main>
    <footer><div class="wrap">
      <div><strong>${brand}</strong>
      <p>${t('An independent guide to the indictment of 21 December 2026. The English translation is unofficial. The original Arabic text controls.','دليل مستقل إلى القرار الاتهامي الصادر في ٢١ كانون الأول ٢٠٢٦. الترجمة الإنكليزية غير رسمية، والمرجع هو النص العربي الأصلي.')}</p></div>
      <nav>${nav}</nav>
    </div></footer>`
  byId('language').onclick=()=>{
    localStorage.setItem('beirut-lang',t('ar','en'))
    location.reload()
  }
}
