export function digits(value) {
  return value.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
}

// Keep the source offsets when displaying a result. Searches use a plain string.
export function normalize(text) {
  return digits(text).toLowerCase().normalize('NFKD')
    .replace(/[\p{M}ـ]/gu, '').replace(/[ىی]/g, 'ي').replace(/ک/g, 'ك').replace(/نيترات/g, 'نترات')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
    .replace(/\b(warehouse|quay|door|basin|hangar) no (?=\d)/g, '$1 ')
}

export function ranges(text, phrase) {
  if (!phrase) return []
  const words = []
  for (const token of text.matchAll(/[\p{L}\p{M}\p{N}]+/gu)) {
    const value = normalize(token[0])
    if (!value) continue
    const prev = words.at(-1)
    if (prev?.value === 'no' && /^\d/.test(value) &&
        /^(warehouse|quay|door|basin|hangar)$/.test(words.at(-2)?.value)) words.pop()
    words.push({value, start:token.index, end:token.index + token[0].length})
  }
  let body = ''
  for (const word of words) {
    if (body) body += ' '
    word.offset = body.length
    body += word.value
  }
  const matches = []
  let index = 0
  for (let i = body.indexOf(phrase); i !== -1; i = body.indexOf(phrase, i + phrase.length)) {
    while (words[index].offset + words[index].value.length <= i) index++
    const first = words[index]
    const end = i + phrase.length
    while (words[index].offset + words[index].value.length < end) index++
    const last = words[index]
    const from = first.start + (first.end - first.start === first.value.length ? i - first.offset : 0)
    const to = last.end - (last.end - last.start === last.value.length ? last.offset + last.value.length - end : 0)
    matches.push([from, to])
  }
  return matches
}

// Index the same visible text nodes used for highlighting, including notes and tables.
export function readText(root) {
  let text = ''
  const nodes = []
  for (const element of root.querySelectorAll('h3,h4,p,th,td,figcaption,img')) {
    if (text) text += ' '
    if (element.tagName === 'IMG') {
      nodes.push({node:element, start:text.length, end:text.length + element.alt.length})
      text += element.alt
      continue
    }
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (node.parentElement.tagName === 'SUP') continue
      nodes.push({node, start:text.length, end:text.length + node.length})
      text += node.data
    }
  }
  return {text, nodes}
}

export function markEnglish(root, phrase) {
  const {text, nodes} = readText(root)
  const hits = ranges(text, phrase)
  const targets = []
  for (const {node, start, end} of nodes) {
    const overlap = hits.filter(([from,to]) => from < end && to > start)
    if (!overlap.length) continue
    if (node.nodeType === Node.ELEMENT_NODE) {
      node.classList.add('cited')
      targets.push(node)
      continue
    }
    let pos = 0
    for (const [from,to] of overlap) {
      const mark = document.createElement('mark')
      mark.textContent = node.data.slice(Math.max(from-start, 0), to-start)
      node.before(node.data.slice(pos, Math.max(0, from-start)), mark)
      targets.push(mark)
      pos = to - start
    }
    node.data = node.data.slice(pos)
  }
  return targets
}

// Each OCR word corresponds to four values in the coordinate file, in original pixels.
export function arabicBoxes(text, positions, phrase) {
  const words = [...text.matchAll(/\S+/g)]
  const boxes = []
  let index = 0
  for (const [from,to] of ranges(text, phrase)) {
    while (index < words.length && words[index].index + words[index][0].length <= from) index++
    for (let k = index; k < words.length && words[k].index < to; k++) {
      const [x,y,w,h] = positions.slice(k*4,k*4+4)
      if (w && h) boxes.push({x,y,w,h})
    }
  }
  return boxes
}

export function addHighlights(container, boxes, [w,h]) {
  container.replaceChildren()
  for (const box of boxes) {
    const el = document.createElement('em')
    el.style.left = 100 * (box.x - 2) / w + '%'
    el.style.top = 100 * (box.y - 2) / h + '%'
    el.style.width = 100 * (box.w + 4) / w + '%'
    el.style.height = 100 * (box.h + 4) / h + '%'
    container.append(el)
  }
}

// Show the actual lines of Arabic instead of displaying OCR errors as quotations.
export function scanPreview(src, size, boxes) {
  const el = document.createElement('span')
  el.className = 'excerpt'
  el.dir = 'ltr'
  const crop = document.createElement('span')
  const image = new Image()
  image.loading = 'lazy'
  image.alt = ''
  image.src = src
  const {x,y,w,h} = boxes[0]
  const scale = 0.6
  crop.style.cssText = 'display:block;position:absolute;width:' + size[0]*scale +
    'px;height:' + size[1]*scale + 'px;left:calc(50% - ' + (x+w/2)*scale +
    'px);top:calc(50% - ' + (y+h/2)*scale + 'px)'
  image.style.width = '100%'
  addHighlights(crop, boxes, size)
  crop.prepend(image)
  el.append(crop)
  return el
}
