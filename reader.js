import {parts, topics, orderNames} from './guide.js?v=12'
import {digits, normalize, ranges, readText, markEnglish, arabicBoxes, addHighlights, scanPreview} from './search.js?v=2'

const get = id => document.getElementById(id)
const all = selector => document.querySelectorAll(selector)
const drawer = matchMedia('(max-width:1030px)')
const narrow = matchMedia('(max-width:760px)')
const spread = get('spread')
const rail = get('rail')
const list = get('listing')
const input = get('query')
const paper = get('print')
const scan = get('scan')
const enPane = get('enPane')
const arPane = get('arPane')
const marks = new Set(JSON.parse(localStorage.getItem('beirut-bookmarks') ?? '[]'))
const expanded = new Set()
const english = [null]
const index = [null]
const footnotes = new Map()
const exhibits = []
const orders = [null]
const chapters = parts.flatMap(part => part[3])
const labels = new Map()
for (const chapter of chapters) {
  labels.set(chapter[0], chapter)
  for (const section of chapter[3] ?? []) labels.set(section[0], section)
}

let book, margins, total
let page = 1, mode = 'both', note = '', order = 0
let arabicUI = localStorage.getItem('beirut-lang') === 'ar'
let zoom = 100, fit = false, linked = true
let view = 'contents', topic = null, gallery = false
let searchTerm = '', arabicQuery = false, hits = [], limit = 30
let arabicText, positions, arabicIndex, loadingArabic
let navBeforeSearch = 'contents'
let statusTimer, inputTimer
const lang = (en, ar) => arabicUI ? ar : en
const label = item => lang(item[1], item[2])
const fmt = n => n.toLocaleString(lang('en-US','ar-LB-u-nu-arab'))
const pageName = n => lang('Page ', 'صفحة ') + fmt(n)
const file = n => String(n).padStart(4,'0')+'.webp'
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
const partAt = n => parts.findLast(part => part[0] <= n)
const chapterAt = n => chapters.findLast(chapter => chapter[0] <= n)
const activeSection = n => chapterAt(n)[3]?.findLast(section => section[0] <= n)
const locationAt = n => activeSection(n) ?? chapterAt(n)

function element(type, className = '', text = '') {
  const node = document.createElement(type)
  node.className = className
  node.textContent = text
  return node
}

function button(text, className, action) {
  const el = element('button',className,text)
  el.onclick = action
  return el
}

function title(el, text) {
  el.title = text
  el.setAttribute('aria-label', text)
}

function notify(text) {
  get('toast').textContent = text
  get('toast').hidden = false
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => get('toast').hidden = true, 2200)
}

function localize() {
  document.documentElement.lang = lang('en','ar')
  document.documentElement.dir = lang('ltr','rtl')
  for (const el of all('[data-ar]')) {
    if (!el.dataset.en) el.dataset.en = el.innerHTML
    el.innerHTML = lang(el.dataset.en,el.dataset.ar)
  }
  for (const el of all('[data-label]')) {
    if (!el.dataset.enLabel) el.dataset.enLabel = el.getAttribute('aria-label')
    const name = lang(el.dataset.enLabel,el.dataset.label)
    el.setAttribute('aria-label', name)
    if (el.tagName === 'BUTTON') el.title = name
  }

  input.placeholder = lang('Search in English or Arabic','البحث بالعربية أو الإنكليزية')
  input.setAttribute('aria-label', input.placeholder)
  input.dir = input.value ? 'auto' : lang('ltr','rtl')
  const scope = get('scope')
  const selection = scope.selectedIndex
  scope.replaceChildren(new Option(lang('Entire document','الوثيقة كاملة'),'all'))
  for (const part of parts) scope.add(new Option(label(part),part[0]))
  scope.selectedIndex = Math.max(0,selection)
  get('coverage').textContent = lang(
    fmt(total)+' pages with English translations and '+fmt(footnotes.size)+' numbered footnotes.',
    fmt(total)+' صفحة مترجمة إلى الإنكليزية و'+fmt(footnotes.size)+' حاشية مرقّمة.')
  get('total').textContent = fmt(total)
}

function openNav(open) {
  document.body.classList.toggle('navOpen', open)
  get('browse').setAttribute('aria-expanded',String(open))
  get('shade').hidden = !(drawer.matches && open)
  rail.inert = !open
  document.querySelector('main').inert = open && drawer.matches
  document.body.classList.toggle('mobileSearch', narrow.matches && open && view === 'search')
  if (!open && rail.contains(document.activeElement)) get('browse').focus()
  get('saved').setAttribute('aria-pressed',String(view === 'saved' && open))
  if (open && view !== 'search') revealCurrent()
}

function revealCurrent() {
  const target = list.querySelector('[aria-current=location]') ?? list.querySelector('.current')
  if (target) target.scrollIntoView({block:'nearest'})
}

function entry(n, text, isCurrent, kind = '') {
  const row = element('div','entry '+kind)
  const link = button('','rowLink',() => navigate(n))
  link.append(element('span','',text), element('span','pnum',fmt(n)))
  row.append(link)
  row.dataset.page = n
  row.classList.toggle('current', isCurrent)
  if (isCurrent) link.setAttribute('aria-current','location')
  list.append(row)
  return row
}

function contents() {
  const current = chapterAt(page)
  const sub = activeSection(page)
  for (const [i,part] of parts.entries()) {
    const header = element('h3','group')
    if (i > 0 && i < 4) header.append(element('span','',lang('Part '+['','I','II','III'][i],['','القسم الأول','القسم الثاني','القسم الثالث'][i])))
    header.append(label(part))
    list.append(header)
    for (const chapter of part[3]) {
      const [n,,,sections] = chapter
      const isOpen = expanded.has(n)
      const row = entry(n, label(chapter),chapter===current && !(isOpen && sub))
      if (n === 1509) {
        const showOrders = button('','disclose direction',openOrders)
        showOrders.innerHTML = icon('list')
        title(showOrders,lang('Index of 85 orders','فهرس بنود القرار'))
        row.prepend(showOrders)
      }
      if (sections) {
        const toggle = button('','disclose direction',() => {
          if (isOpen) expanded.delete(n)
          else expanded.add(n)
          const scroll = list.scrollTop
          showList()
          list.scrollTop = scroll
          list.querySelector('[data-page="'+n+'"] .disclose').focus({preventScroll:true})
        })
        title(toggle,lang(isOpen?'Collapse ':'Expand ',isOpen?'طيّ ':'توسيع ')+label(chapter))
        toggle.innerHTML = icon(isOpen?'down':'right')
        toggle.setAttribute('aria-expanded',String(isOpen))
        row.prepend(toggle)
        if (isOpen) for (const section of sections) entry(section[0], label(section),section === sub,'subrow')
      }
    }
  }
}

function orderIndex() {
  const back = button(lang('All topics','كل المواضيع'),'back direction',() => {
    topic = null
    showList()
  })
  back.insertAdjacentHTML('afterbegin',icon('left'))
  const filter = element('input','orderFilter')
  filter.type = 'search'
  filter.placeholder = lang('Filter by name or order number','ابحث بالاسم أو رقم البند')
  filter.setAttribute('aria-label',filter.placeholder)
  filter.dir = 'auto'
  get('subnav').append(back,element('h3','',lang('Orders 1–85','بنود القرار')),filter)
  function filterOrders() {
    const phrase = normalize(filter.value)
    const numeric = /^\d+$/.test(phrase)
    list.replaceChildren()
    list.scrollTop = 0
    for (let i=1;i<orders.length;i++) {
      const names = orderNames[i]
      const text = lang(...names)
      if (numeric ? i !== +phrase : !names.some(name => normalize(name).includes(phrase))) continue
      const {n} = orders[i]
      const row = entry(n,text,i === order,'orderRow')
      row.dataset.order = i
      const link = row.querySelector('button')
      link.prepend(element('b','',fmt(i)))
      link.onclick = () => navigate(n,{order:i})
    }
    if (!list.childElementCount) list.append(element('p','hint',lang('No matching orders. Try part of a name.','لا توجد نتائج. جرّب جزءاً من الاسم.')))
  }
  filter.oninput = filterOrders
  filter.onkeydown = e => {
    if (e.key === 'Enter') list.querySelector('button')?.click()
  }
  filterOrders()
  revealCurrent()
}

function openOrders() {
  view = 'topics'
  topic = 'orders'
  showList()
  openNav(true)
}

function showTopics() {
  if (topic === 'orders') return orderIndex()
  if (topic) {
    const back = button(lang('All topics','كل المواضيع'),'back direction',() => {
      topic = null
      showList()
    })
    back.insertAdjacentHTML('afterbegin',icon('left'))
    get('subnav').append(back,element('h3','',label(topic)))
    for (const p of topic[3]) entry(p,label(labels.get(p)),p === page)
    return
  }
  list.append(element('p','hint',lang('Follow a topic across the document.','تتبّع موضوعاً في مختلف فصول الوثيقة.')))
  const ordersButton = button(lang('Index of 85 orders','فهرس بنود القرار'),'topic direction',openOrders)
  ordersButton.insertAdjacentHTML('afterbegin',icon('list'))
  ordersButton.insertAdjacentHTML('beforeend',icon('right'))
  list.append(ordersButton)
  for (const item of topics) {
    const row = button(label(item),'topic direction',() => {
      topic = item
      showList()
    })
    row.insertAdjacentHTML('afterbegin',icon(item[0]))
    row.insertAdjacentHTML('beforeend',icon('right'))
    list.append(row)
  }
}

function showPages() {
  const pivot = element('div','pivot')
  for (const isGallery of [false,true]) {
    const tab = button(isGallery ? lang('Exhibits','الصور والخرائط') : lang('All pages','كل الصفحات'),'',() => {
      gallery = isGallery
      showList()
      revealCurrent()
    })
    tab.setAttribute('aria-pressed',String(gallery===isGallery))
    pivot.append(tab)
  }
  get('subnav').append(pivot)
  if (gallery) {
    for (const {n,src,alt} of exhibits) {
      const row = button('','exhibit',() => navigate(n,{figure:src}))
      const img = new Image()
      img.loading = 'lazy'
      img.src = src
      img.alt = ''
      const name = element('span')
      const desc = element('span','',alt)
      desc.dir = 'ltr'
      desc.lang = 'en'
      name.append(element('b','',pageName(n)),desc)
      row.dataset.page = n
      row.classList.toggle('current', n === page)
      row.append(img,name)
      list.append(row)
    }
    return
  }
  list.className = 'grid'
  const fragment = document.createDocumentFragment()
  for (let n=1;n<=total;n++) {
    const row = button(fmt(n),'',() => navigate(n))
    const img = new Image()
    img.alt = ''
    img.loading = 'lazy'
    img.src = 'thumbnails/'+file(n)
    row.prepend(img)
    row.dataset.page = n
    row.classList.toggle('current', n === page)
    title(row,pageName(n))
    fragment.append(row)
  }
  list.append(fragment)
}

function result(n, description, action) {
  const row = button('','result',action)
  row.append(element('b','',pageName(n)+' · '+label(locationAt(n))),description)
  row.dataset.page = n
  row.classList.toggle('current', n === page)
  return row
}

function showSaved() {
  if (!marks.size) list.append(element('p','hint',lang(
    'Use the bookmark beside the zoom controls to save a page here. Bookmarks stay in this browser.',
    'استخدم علامة الحفظ بجوار أدوات التكبير لإضافة صفحة. تُحفظ الصفحات في هذا المتصفح فقط.')))
  for (const n of [...marks].sort((a,b) => a-b)) {
    const item = element('div','savedItem')
    const text = element('div','',english[n].slice(0,115)+(english[n].length>115?'…':''))
    text.dir = 'ltr'
    text.lang = 'en'
    const remove = button('','remove',() => bookmark(n))
    remove.innerHTML = icon('ribbon')
    title(remove,lang('Remove bookmark','إزالة العلامة')+' · '+fmt(n))
    item.append(result(n,text,() => navigate(n)),remove)
    list.append(item)
  }
}

function showList() {
  const side = view === 'saved' || view === 'search'
  get('tabs').hidden = side
  get('sideHead').hidden = !side
  get('sideTitle').textContent = view === 'saved' ? lang('Bookmarks','المحفوظات') : lang('Search','البحث')
  get('filters').hidden = view !== 'search'
  for (const tab of all('[data-tab]')) tab.setAttribute('aria-pressed',String(view === tab.dataset.tab))
  list.replaceChildren()
  list.className = ''
  list.scrollTop = 0
  get('subnav').replaceChildren()
  if (view === 'contents') contents()
  if (view === 'topics') showTopics()
  if (view === 'pages') showPages()
  if (view === 'saved') showSaved()
  if (view === 'search') search()
  get('subnav').hidden = !get('subnav').childElementCount
}

function panel(next) {
  if (next !== 'search' && view === 'search') {
    input.value = ''
    get('clear').hidden = true
    get('scope').value = 'all'
    clearTimeout(inputTimer)
    if (searchTerm) clearMarks()
  }
  view = next
  if (view === 'topics') topic = null
  showList()
  openNav(true)
  revealCurrent()
}

function syncList() {
  if (view === 'contents') {
    const top = list.scrollTop
    showList()
    list.scrollTop = top
    revealCurrent()
    return
  }
  for (const el of list.querySelectorAll('[data-page]')) {
    const current = el.dataset.order ? +el.dataset.order === order : +el.dataset.page === page
    el.classList.toggle('current',current)
    const target = el.querySelector('button') ?? el
    if (current) target.setAttribute('aria-current','location')
    else target.removeAttribute('aria-current')
  }
  if (view === 'search' && searchTerm) hitCount()
  if (view === 'pages' || view === 'search') revealCurrent()
}

function hitCount() {
  const count = hits.length
  const active = hits.indexOf(page)
  const position = active === -1 ? '' : fmt(active+1)+' / '
  get('matches').textContent = position+fmt(count)+lang(count===1?' page':' pages', ' صفحة')
  get('beforeHit').hidden = get('afterHit').hidden = count < 2
}

function clearMarks() {
  searchTerm = ''
  paper.querySelectorAll('mark').forEach(mark => mark.replaceWith(mark.textContent))
  paper.normalize()
  paper.querySelectorAll('img.cited').forEach(img => img.classList.remove('cited'))
  get('boxes').replaceChildren()
}

function highlightCurrent(scroll) {
  if (!searchTerm || !hits.includes(page)) return
  let target
  if (arabicQuery) {
    const boxes = arabicBoxes(arabicText[page],positions[page],searchTerm)
    addHighlights(get('boxes'),boxes,book.sizes[page-1])
    target = get('boxes').firstElementChild
  } else {
    target = markEnglish(paper,searchTerm)[0]
  }
  if (scroll && target && !fit) centerTarget(target)
}

function searchRow(n) {
  let preview
  if (arabicQuery) {
    const boxes = arabicBoxes(arabicText[n],positions[n],searchTerm)
    preview = scanPreview('pages/'+file(n),book.sizes[n-1],boxes)
  } else {
    const text = english[n]
    const [start,end] = ranges(text,searchTerm)[0]
    preview = element('div')
    preview.lang = 'en'
    preview.dir = 'ltr'
    preview.append((start>38?'…':'')+text.slice(Math.max(start-38,0),start),
      element('mark','',text.slice(start,end)),
      text.slice(end,end+72)+(end+72<text.length?'…':''))
  }
  const row = result(n,preview,() => navigate(n,{match:true}))
  row.setAttribute('aria-label',pageName(n)+' · '+label(locationAt(n))+' · '+preview.textContent)
  list.append(row)
}

function appendHits() {
  list.querySelector('.moreResults')?.remove()
  const shown = list.querySelectorAll('.result').length
  for (const n of hits.slice(shown,limit)) searchRow(n)
  if (hits.length > limit) {
    const more = button(lang('Show more results','عرض المزيد من النتائج'),'moreResults',() => {
      limit += 30
      appendHits()
    })
    list.append(more)
  }
}

function moveHit(step) {
  if (!hits.length) return
  const at = hits.indexOf(page)
  const next = at === -1 ? (step === 1 ? 0 : hits.length-1) : (at+step+hits.length)%hits.length
  if (next >= limit) {
    limit = Math.ceil((next+1)/30)*30
    appendHits()
  }
  navigate(hits[next],{match:true})
}

function lookup(v) {
  const match = v.match(/^(footnote|note|order|page|p\.?|حاشية|بند|صفحة|ص)\s*([0-9,٬]+)$/i)
  if (!match) return false
  const number = +match[2].replace(/[,٬]/g,'')
  const kind = match[1].toLowerCase()
  let n, text, dest = {}
  if (['note','footnote','حاشية'].includes(kind)) {
    const ref = footnotes.get(String(number))
    if (ref) {
      n = ref.n
      text = lang('Footnote ','حاشية ')+fmt(number)
      dest = {note:String(number)}
    }
  } else if (['order','بند'].includes(kind)) {
    n = orders[number]?.n
    text = lang('Order ','البند ')+fmt(number)
    dest = {order:number}
  } else if (number >= 1 && number <= total) {
    n = number
    text = lang('Go to page ','انتقل إلى صفحة ')+fmt(number)
  }
  if (n) {
    const row = result(n,text,() => navigate(n,dest))
    list.append(row)
    get('matches').textContent = lang('Direct link','رابط مباشر')
  } else {
    list.append(element('p','hint',lang('This reference is outside the document.','المرجع خارج نطاق الوثيقة.')))
  }
  return true
}

function searchHelp() {
  list.append(element('p','hint',lang(
    'Find a name, phrase, or date. To jump directly, try “page 300”, “footnote 500”, or “order 85”.',
    'ابحث عن اسم أو عبارة أو تاريخ. يمكنك الانتقال مباشرة بكتابة «صفحة ٣٠٠» أو «حاشية ٥٠٠» أو «بند ٨٥».')))
  list.append(element('h3','group',lang('Try a search','أمثلة للبحث')))
  for (const example of [lang('Rhosus','مرفأ بيروت'),lang('Warehouse 12','أمن الدولة'),lang('Ammonium nitrate','نيترات الأمونيوم')]) {
    const row = button(example,'topic suggestion',() => {
      input.value = example
      search()
    })
    row.insertAdjacentHTML('afterbegin',icon('search'))
    list.append(row)
  }
}

async function prepareArabic() {
  const [words,boxes] = await Promise.all([json('arabic.json?v=2'),json('positions.json?v=2')])
  arabicText = words
  positions = boxes
  arabicIndex = words.map(text => text && normalize(text))
}

async function search() {
  if (view !== 'search') return
  clearMarks()
  list.replaceChildren()
  list.scrollTop = 0
  hits = []
  limit = 30
  get('beforeHit').hidden = get('afterHit').hidden = true
  get('matches').textContent = ''
  const raw = input.value.trim()
  input.dir = raw ? 'auto' : lang('ltr','rtl')
  get('clear').hidden = false
  const phrase = normalize(raw)
  if (!phrase) return searchHelp()
  if (lookup(digits(raw))) return
  arabicQuery = /\p{Script=Arabic}/u.test(phrase) ||
    (!/\p{L}/u.test(phrase) && (mode === 'ar' || /[٠-٩۰-۹]/.test(raw)))
  if (arabicQuery && !arabicIndex) {
    get('matches').textContent = lang('Loading Arabic index…','جار تحميل فهرس البحث…')
    try {
      loadingArabic ??= prepareArabic()
      await loadingArabic
    } catch {
      loadingArabic = null
      if (view === 'search' && arabicQuery) get('matches').textContent = lang('Couldn’t load the index. Try again.','تعذّر تحميل الفهرس. أعد المحاولة.')
      return
    }
    if (view !== 'search' || input.value.trim() !== raw || searchTerm === phrase) return
    list.replaceChildren()
  }
  const scope = get('scope').value
  const data = arabicQuery ? arabicIndex : index
  for (let n=1;n<=total;n++) {
    if (scope !== 'all' && +scope !== partAt(n)[0]) continue
    if (data[n].includes(phrase)) hits.push(n)
  }
  searchTerm = phrase
  hitCount()
  if (arabicQuery) list.append(element('p','hint',lang(
    'Arabic matches use OCR. Check names and numbers on the scan.',
    'يعتمد البحث على قراءة آلية قد تخطئ. تحقّق من الأسماء والأرقام في الصورة.')))
  if (!hits.length) list.append(element('p','hint',lang(
    'No matching pages. Try a shorter phrase, a different spelling, or a wider search.',
    'لم يتم العثور على نتائج. جرّب عبارة أقصر أو تهجئة مختلفة أو وسّع نطاق البحث.')))
  appendHits()
  highlightCurrent(false)
}

function openSearch() {
  if (view !== 'search') {
    navBeforeSearch = view
    panel('search')
  } else openNav(true)
  input.focus()
}

function closeSide() {
  input.blur()
  panel(view === 'search' ? navBeforeSearch : 'contents')
  if (drawer.matches) openNav(false)
}

function updateMark() {
  const marked = marks.has(page)
  title(get('mark'), (marked ? lang('Remove bookmark','إزالة العلامة') : lang('Bookmark page','حفظ الصفحة'))+' (B)')
  get('mark').setAttribute('aria-pressed',String(marked))
}

function bookmark(n) {
  if (marks.has(n)) marks.delete(n)
  else marks.add(n)
  localStorage.setItem('beirut-bookmarks',JSON.stringify([...marks]))
  updateMark()
  if (view === 'saved') {
    const y = list.scrollTop
    showList()
    list.scrollTop = y
  }
  notify(marks.has(n) ? lang('Bookmarked page ','تمّ حفظ الصفحة ')+fmt(n) : lang('Bookmark removed','أزيلت العلامة'))
}

function updateTrail() {
  get('status').textContent = pageName(page)+' · '+label(locationAt(page))
  document.title = pageName(page)+' · '+document.querySelector('h1').textContent
  title(get('modes').querySelector('[data-mode=both]'),narrow.matches ? lang('Both','اللغتان') : lang('Side by side','جنباً إلى جنب'))
  const path = [partAt(page),chapterAt(page)]
  const section = activeSection(page)
  if (section) path.push(section)
  if (order) path.push([page,'Order '+fmt(order),'البند '+fmt(order)])
  const trail = get('trail')
  trail.className = 'direction'
  trail.replaceChildren()
  for (const item of path) {
    if (trail.childElementCount) trail.insertAdjacentHTML('beforeend',icon('right'))
    trail.append(element('span','',label(item)))
  }
  title(trail,lang('Show in contents','إظهار في الفهرس')+' · '+path.map(label).join(' / '))
}

// The text and the scan usually have different heights. Keep the same relative
// reading position while allowing each pane to use its full width.
const maxScroll = pane => Math.max(0,pane.scrollHeight - pane.clientHeight)
const ratio = pane => maxScroll(pane) ? pane.scrollTop / maxScroll(pane) : 0
const scrollTargets = new Map()
function scrollToPart(pane, fraction) {
  pane.scrollTop = fraction * maxScroll(pane)
  scrollTargets.set(pane, pane.scrollTop)
}
function syncScroll(from,to) {
  if (mode !== 'both' || fit || !linked || !maxScroll(from)) return
  if (scrollTargets.get(from) === from.scrollTop) return
  scrollTargets.delete(from)
  scrollToPart(to,ratio(from))
}
function centerTarget(el) {
  const pane = el.closest('.pane')
  if (!pane) return
  const p = pane.getBoundingClientRect()
  const t = el.getBoundingClientRect()
  pane.scrollTop += t.top - p.top - (pane.clientHeight - t.height)/2
  if (pane.scrollWidth > pane.clientWidth) pane.scrollLeft += t.left - p.left - (pane.clientWidth - t.width)/2
  if (linked && mode === 'both' && maxScroll(pane)) scrollToPart(pane === enPane ? arPane : enPane,ratio(pane))
}

function layout(keepPosition = true) {
  if (!book) return
  const current = !keepPosition || fit ? 0 : ratio(mode === 'ar' ? arPane : enPane)
  const arabicPosition = !linked && keepPosition && !fit ? ratio(arPane) : current
  const [w,h] = book.sizes[page-1]
  const [l,t,r,b] = fit ? [0,0,0,0] : margins[page-1]
  const cw = w-l-r, ch = h-t-b
  const style = getComputedStyle(spread)
  const full = spread.clientWidth-2*parseFloat(style.paddingLeft)
  const both = mode === 'both' && !narrow.matches
  const width = Math.min(both ? (full-parseFloat(style.gap))/2 : full,mode === 'en' ? 850 : 990)
  const pane = mode === 'ar' ? arPane : enPane
  const used = fit ? Math.min(width,Math.max(1,pane.clientHeight-18)*cw/ch) : width
  const original = get('original')
  const image = get('facsimile')
  spread.classList.toggle('fit',fit)
  spread.style.setProperty('--sheetWidth',used+'px')
  spread.style.setProperty('--sheetHeight',used*ch/cw+'px')
  spread.style.setProperty('--readingSize',(Math.min(1.235,Math.max(1.065,0.889+used/2500))*zoom/100)+'rem')
  original.style.aspectRatio = cw+'/'+ch
  original.style.width = fit ? used+'px' : zoom+'%'
  image.style.width = 100*w/cw+'%'
  image.style.left = -100*l/cw+'%'
  image.style.top = -100*t/ch+'%'
  paper.style.fontSize = ''
  if (fit && mode !== 'ar') {
    const [top,bottom] = book.margins[page-1]
    spread.style.setProperty('--first-line',(top-.6)+'%')
    spread.style.setProperty('--folio',(bottom-.4)+'%')
    let low = 0, high = used * .027
    for (let i=0;i<11;i++) {
      const px = (low+high)/2
      paper.style.fontSize = px+'px'
      if (paper.scrollHeight > paper.clientHeight || paper.scrollWidth > paper.clientWidth) high = px
      else low = px
    }
    paper.style.fontSize = low+'px'
  }
  get('percent').textContent = (fit ? Math.round(100*used/width) : zoom)+'%'
  get('less').disabled = zoom <= 75 && !fit
  get('more').disabled = zoom >= 225 && !fit
  get('fitPage').setAttribute('aria-pressed',String(fit))
  title(get('fitPage'),fit ? lang('Return to reading size','العودة إلى حجم القراءة') : lang('Fit whole page','إظهار الصفحة كاملة'))
  for (const p of [enPane,arPane]) {
    scrollToPart(p,p === arPane ? arabicPosition : current)
    p.scrollLeft = p === enPane ? 0 : (p.scrollWidth-p.clientWidth)/2
  }
}

function scale(pct,whole = false) {
  zoom = Math.min(225,Math.max(75,pct))
  fit = whole
  layout()
}

function updateMode() {
  spread.dataset.view = mode
  for (const b of all('[data-mode]')) b.setAttribute('aria-pressed',String(b.dataset.mode === mode))
  for (const a of paper.querySelectorAll('a[href^="#"]')) {
    const target = new URLSearchParams(a.hash.slice(1))
    target.set('view',mode)
    a.hash = target.toString()
    a.title = lang('Footnote ','حاشية ')+target.get('note')+' · '+pageName(+target.get('p'))
  }
}

function setMode(next) {
  const fraction = ratio(mode === 'ar' ? arPane : enPane)
  mode = next
  updateMode()
  layout(false)
  scrollToPart(enPane,fraction)
  scrollToPart(arPane,fraction)
  remember(false)
}

function showScan() {
  get('scanError').hidden = true
  get('original').hidden = false
  scan.alt = 'النسخة الأصلية، صفحة '+page
  scan.src = 'pages/'+file(page)
}

function remember(push) {
  const hash = 'p='+page+'&view='+mode+(note?'&note='+encodeURIComponent(note):'')+(order?'&order='+order:'')
  if (push && location.hash !== '#'+hash) {
    history.replaceState({en:ratio(enPane),ar:ratio(arPane)},'')
    history.pushState(null,'','#'+hash)
  } else history.replaceState(null,'','#'+hash)
  localStorage.setItem('beirut-place',hash)
}

function render(dest = {}) {
  get('number').value = page
  get('folio').textContent = page
  get('progress').firstElementChild.style.width = 100*page/total+'%'

  get('prev').disabled = page === 1
  get('next').disabled = page === total
  for (const btn of all('.continue')) btn.hidden = page === total
  updateMark()
  paper.className = page === 1 ? 'cover' : page === total ? 'closing' : ''
  paper.dataset.page = page
  paper.innerHTML = book.english[page]
  const imgs = [...paper.querySelectorAll('figure img')]
  for (const img of imgs) {
    img.tabIndex = 0
    img.setAttribute('role','button')
    img.title = lang('Enlarge exhibit','تكبير الصورة')
    img.onclick = () => enlarge(img)
    img.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        enlarge(img)
      }
    }
  }
  showScan()
  get('boxes').replaceChildren()
  updateMode()
  updateTrail()
  layout(false)
  highlightCurrent(dest.match)
  let focus
  if (note) focus = get('note-'+note)
  if (order) focus = paper.querySelectorAll('.order')[orders[order].index]?.closest('p')
  if (dest.figure) focus = imgs.find(img => img.getAttribute('src')===dest.figure)
  if (focus && mode !== 'ar') {
    focus.classList.add('cited')
    if (!fit) centerTarget(focus)
  }
  syncList()
}

function navigate(n,dest = {}) {
  if (!Number.isInteger(n) || n<1 || n>total) return
  page = n
  note = dest.note ?? ''
  order = dest.order ?? 0
  if (note || order || dest.match) fit = false
  if (mode === 'ar' && (note || (order && !arabicUI) || (dest.match && !arabicQuery))) mode = narrow.matches ? 'en':'both'
  if (mode === 'en' && dest.match && arabicQuery) mode = narrow.matches ? 'ar':'both'
  if (drawer.matches) {
    input.blur()
    openNav(false)
  }
  remember(true)
  render(dest)
}

function fromURL() {
  const previous = history.state
  const state = new URLSearchParams(location.hash.slice(1) || localStorage.getItem('beirut-place'))
  const n = Number(state.get('p'))
  page = Number.isInteger(n) && n>=1 && n<=total ? n : 1
  note = footnotes.has(state.get('note')) ? state.get('note') : ''
  order = orders[+state.get('order')]?.n === page ? +state.get('order') : 0
  mode = ['en','ar','both'].includes(state.get('view')) ? state.get('view') : (narrow.matches ? lang('en','ar'):'both')
  remember(false)
  render()
  if (state.has('q')) {
    input.value = state.get('q').slice(0,160)
    if (view === 'search') search()
    openSearch()
  }
  if (previous && !fit) {
    scrollToPart(enPane,previous.en)
    scrollToPart(arPane,previous.ar)
  }
}

function previewNote(event) {
  const anchor = event.target.closest('a')
  if (!anchor) return
  const dest = new URLSearchParams(anchor.hash.slice(1))
  const num = dest.get('note')
  if (!footnotes.has(num)) return
  event.preventDefault()
  const n = +dest.get('p')
  get('noteTitle').textContent = lang('Footnote ','حاشية ')+fmt(+num)
  const container = document.createElement('template')
  container.innerHTML = book.english[n]
  const p = container.content.getElementById('note-'+num)
  get('noteContent').innerHTML = p.innerHTML
  get('noteJump').textContent = lang('View on page ','عرض في الصفحة ')+fmt(n)
  get('noteJump').onclick = () => {
    get('noteDialog').close()
    navigate(n,{note:num})
  }
  if (!get('noteDialog').open) get('noteDialog').showModal()
}

let size = 1, imageWidth, imageHeight
function resizeImage(value) {
  const canvas = get('canvas')
  const large = get('largeFigure')
  const x = (canvas.scrollLeft+canvas.clientWidth/2)/canvas.scrollWidth
  const y = (canvas.scrollTop+canvas.clientHeight/2)/canvas.scrollHeight
  const fitWidth = Math.min(canvas.clientWidth-32,(canvas.clientHeight-32)*imageWidth/imageHeight)
  size = Math.max(1,Math.min(6,value))
  large.style.width = fitWidth*size+'px'
  large.style.aspectRatio = imageWidth+'/'+imageHeight
  canvas.scrollLeft = x*canvas.scrollWidth-canvas.clientWidth/2
  canvas.scrollTop = y*canvas.scrollHeight-canvas.clientHeight/2
  get('grow').disabled = size === 6
  get('shrink').disabled = size === 1
  get('largeImage').style.cursor = size >= 3 ? 'zoom-out':'zoom-in'
}

function enlarge(img) {
  const isScan = img === scan
  const large = get('largeImage')
  get('imageTitle').textContent = isScan ? pageName(page)+' · '+lang('Arabic original','النص الأصلي') : img.alt
  large.alt = img.alt
  large.src = img.src
  get('largeBoxes').replaceChildren()
  if (isScan) for (const box of get('boxes').children) get('largeBoxes').append(box.cloneNode())
  imageWidth = isScan ? book.sizes[page-1][0] : +img.getAttribute('width')
  imageHeight = isScan ? book.sizes[page-1][1] : +img.getAttribute('height')
  get('lightbox').showModal()
  resizeImage(1)
  const canvas = get('canvas')
  const width = Math.min(canvas.clientWidth-32,(canvas.clientHeight-32)*imageWidth/imageHeight)
  resizeImage(Math.max(1,Math.min(imageWidth,canvas.clientWidth-32)/width))
  canvas.scrollTop = 0
  get('largeBoxes').firstElementChild?.scrollIntoView({block:'center'})
}

async function copy(value) {
  try {
    await navigator.clipboard.writeText(value)
    notify(lang('Copied to clipboard','تم النسخ'))
  } catch {
    notify(lang('Clipboard access is unavailable in this browser.','النسخ غير متاح في هذا المتصفح.'))
  }
}

function bind() {
  get('language').onclick = () => {
    arabicUI = !arabicUI
    localStorage.setItem('beirut-lang',lang('en','ar'))
    localize()
    updateMark()
    updateTrail()
    showList()
    revealCurrent()
    layout()
  }
  for (const tab of all('[data-tab]')) tab.onclick = () => panel(tab.dataset.tab)
  get('browse').onclick = () => {
    openNav(!document.body.classList.contains('navOpen'))
    if (drawer.matches) {
      if (view === 'search') input.focus()
      else if (view === 'saved') get('returnNav').focus()
      else get('tabs').querySelector('[aria-pressed=true]').focus()
    }
  }
  get('closeNav').onclick = get('shade').onclick = () => openNav(false)
  get('returnNav').onclick = closeSide
  get('trail').onclick = () => {
    if (order) return openOrders()
    if (chapterAt(page)[3]) expanded.add(chapterAt(page)[0])
    panel('contents')
  }
  get('find').onclick = input.onfocus = openSearch
  input.oninput = () => {
    clearTimeout(inputTimer)
    inputTimer = setTimeout(search,120)
  }
  input.onkeydown = event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault()
      clearTimeout(inputTimer)
      search().then(() => list.querySelector('.result')?.click())
    }
  }
  get('clear').onclick = closeSide
  get('scope').onchange = search
  get('beforeHit').onclick = () => moveHit(-1)
  get('afterHit').onclick = () => moveHit(1)
  get('saved').onclick = () => {
    if (view === 'saved' && document.body.classList.contains('navOpen')) closeSide()
    else panel('saved')
  }
  get('mark').onclick = () => bookmark(page)
  get('prev').onclick = () => navigate(page-1)
  get('next').onclick = () => navigate(page+1)
  for (const btn of all('.continue')) btn.onclick = () => navigate(page+1)
  const number = get('number')
  number.onfocus = () => number.select()
  number.onclick = () => number.select()
  number.onblur = () => number.value = page
  get('jump').onsubmit = e => {
    e.preventDefault()
    const n = Number(digits(number.value).replace(/[,٬]/g,''))
    if (!Number.isInteger(n) || n < 1 || n > total) {
      notify(lang('Enter a page from 1 to 1,525','أدخل رقم صفحة بين ١ و١٥٢٥'))
      number.select()
      return
    }
    navigate(n)
    number.blur()
  }
  for (const b of all('[data-mode]')) b.onclick = () => setMode(b.dataset.mode)
  get('less').onclick = () => scale(zoom-10)
  get('more').onclick = () => scale(zoom+10)
  get('percent').onclick = () => scale(100)
  get('fitPage').onclick = () => scale(zoom,!fit)
  get('sync').onclick = () => {
    linked = !linked
    get('sync').setAttribute('aria-pressed',String(linked))
    if (linked) scrollToPart(arPane,ratio(enPane))
    notify(linked ? lang('Pages scroll together','تمرير الصفحتين معاً') : lang('Pages scroll independently','تمرير كل صفحة على حدة'))
  }
  get('copyText').onclick = () => copy(paper.innerText)
  get('copyLink').onclick = () => copy(location.href)
  enPane.onscroll = () => syncScroll(enPane,arPane)
  arPane.onscroll = () => syncScroll(arPane,enPane)
  scan.onerror = () => {
    get('original').hidden = true
    get('scanError').hidden = false
  }
  get('retry').onclick = showScan
  get('enlarge').onclick = scan.onclick = () => enlarge(scan)
  get('grow').onclick = () => resizeImage(size+.5)
  get('shrink').onclick = () => resizeImage(size-.5)
  get('sizeImage').onclick = () => resizeImage(1)
  get('largeImage').onclick = e => {
    const x = e.offsetX/e.target.clientWidth
    const y = e.offsetY/e.target.clientHeight
    resizeImage(size>=3 ? 1 : size+1)
    const canvas = get('canvas')
    canvas.scrollLeft = x*canvas.scrollWidth-canvas.clientWidth/2
    canvas.scrollTop = y*canvas.scrollHeight-canvas.clientHeight/2
  }
  get('about').onclick = get('unofficial').onclick = get('aboutSide').onclick = () => get('aboutDialog').showModal()
  for (const close of all('[data-close]')) close.onclick = () => close.closest('dialog').close()
  for (const dialog of all('dialog')) dialog.onclick = e => {
    if (e.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) dialog.close()
  }
  get('readings').onclick = e => {
    if (e.target.closest('a')) {
      get('aboutDialog').close()
      if (drawer.matches) openNav(false)
    }
  }
  paper.onclick = get('noteContent').onclick = previewNote
  drawer.onchange = () => openNav(!drawer.matches)
  narrow.onchange = () => {
    openNav(document.body.classList.contains('navOpen'))
    updateTrail()
  }
  new ResizeObserver(() => layout()).observe(spread)
  window.onresize = () => {
    if (get('lightbox').open) resizeImage(size)
  }
  window.onhashchange = fromURL
  document.onkeydown = e => {
    if (document.querySelector('dialog[open]') || e.ctrlKey || e.altKey || e.metaKey) return
    if (e.key === 'Escape') {
      if (e.target === number) number.blur()
      else if (view === 'topics' && topic) panel('topics')
      else if (view === 'search' || view === 'saved') closeSide()
      else if (drawer.matches) openNav(false)
      return
    }
    if (['INPUT','SELECT'].includes(e.target.tagName)) return
    const keys = {
      ArrowLeft:() => navigate(page+lang(-1,1)),
      ArrowRight:() => navigate(page+lang(1,-1)),
      '+':() => scale(zoom+10), '=':() => scale(zoom+10),
      '-':() => scale(zoom-10), '0':() => scale(100),
      b:() => bookmark(page), '/':openSearch
    }
    if (Object.hasOwn(keys,e.key)) {
      e.preventDefault()
      keys[e.key]()
    }
  }
}

async function json(path) {
  const request = await fetch(path,{cache:'no-cache'})
  if (!request.ok) throw new Error('Failed to load '+path)
  return request.json()
}

async function start() {
  const [documentData,insets] = await Promise.all([json('book.json?v=d6e914463d'), json('margins.json')])
  book = documentData
  margins = insets
  total = book.sizes.length
  const template = document.createElement('template')
  for (let n=1;n<=total;n++) {
    template.innerHTML = book.english[n]
    const root = template.content
    for (const entry of root.querySelectorAll('aside p[id]')) {
      const num = entry.id.slice(5)
      if (!footnotes.has(num)) footnotes.set(num,{n})
    }
    for (const img of root.querySelectorAll('figure img')) exhibits.push({n,src:img.getAttribute('src'),alt:img.alt})
    root.querySelectorAll('.order').forEach((_,index) => orders.push({n,index}))
    english[n] = readText(root).text
    index[n] = normalize(english[n])
  }
  localize()
  bind()
  openNav(!drawer.matches)
  fromURL()
  spread.setAttribute('aria-busy','false')
  get('loading').hidden = true
  document.fonts.ready.then(() => layout())
}

start().catch(error => {
  console.error(error)
  get('loading').hidden = true
  get('loadError').hidden = false
  spread.hidden = true
})
