const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
const links = [...nav.querySelectorAll('a')]
const sections = links.map(link => document.querySelector(link.hash))

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})
document.querySelector('.platform').addEventListener('click', () => {
  document.querySelector('#platform').open = true
})
function markSection() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  const current = atBottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= window.innerHeight * 0.35)
  for (const [index, link] of links.entries()) {
    if (index === current) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', markSection, { passive: true })
window.addEventListener('resize', markSection)
markSection()

const screenshots = [
  ['arena', 'First-person view on the arena court'],
  ['physics', 'The shuttle meets the strings'],
  ['net', 'Shuttle balancing on the net tape'],
  ['smash', 'Jump smash in the arena'],
  ['doubles', 'Doubles rally in the arena'],
  ['stadium', 'Overhead smash at the stadium'],
  ['beach', 'Doubles on the beach'],
  ['beach-smash', 'Jump smash on the beach'],
  ['hall', 'Doubles in the hall'],
  ['net-shot', 'Returning a net shot in the hall'],
  ['ring', 'Ring Court in the arena'],
  ['ring-beach', 'Ring Court on the beach'],
  ['ring-hall', 'Ring Court in the hall'],
  ['studio', 'Creating a player in the studio'],
  ['arena-view', 'The arena from the stands']
]
const preview = document.querySelector('#features .photo')
for (const topic of document.querySelectorAll('.topics details')) {
  topic.addEventListener('toggle', () => {
    if (!topic.open) return
    const [file, caption] = screenshots.find(([name]) => name === topic.dataset.photo)
    preview.dataset.shot = file
    preview.href = 'assets/' + file + '.webp'
    preview.querySelector('img').src = preview.href
    preview.querySelector('img').alt = caption
  })
}

const trailer = document.querySelector('#trailer')
const video = trailer.querySelector('video')
document.querySelector('#watch').addEventListener('click', event => {
  event.preventDefault()
  trailer.showModal()
  video.play().catch(() => { /* The native play control remains available. */ })
})
trailer.addEventListener('close', () => video.pause())

const gallery = document.querySelector('#gallery')
const slide = document.querySelector('#slide')
let current = 0
function showSlide(index) {
  current = (index + screenshots.length) % screenshots.length
  const [file, caption] = screenshots[current]
  slide.src = 'assets/' + file + '.webp'
  slide.alt = caption
  gallery.querySelector('p').textContent = caption + ' · ' + (current + 1) + ' / ' + screenshots.length
}
for (const link of document.querySelectorAll('[data-shot]')) {
  link.addEventListener('click', event => {
    event.preventDefault()
    showSlide(screenshots.findIndex(([file]) => file === link.dataset.shot))
    gallery.showModal()
  })
}
document.querySelector('#previous').addEventListener('click', () => showSlide(current - 1))
document.querySelector('#forward').addEventListener('click', () => showSlide(current + 1))
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(current - 1)
  if (event.key === 'ArrowRight') showSlide(current + 1)
})
let startX
slide.addEventListener('touchstart', event => { startX = event.touches[0].clientX }, { passive: true })
slide.addEventListener('touchend', event => {
  const delta = startX - event.changedTouches[0].clientX
  if (Math.abs(delta) > 45) showSlide(current + Math.sign(delta))
})
for (const dialog of [trailer, gallery]) {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
}

// The public email is supplied by publish.sh.
const contact = document.querySelector('#contact')
if (contact.getAttribute('href').includes('{{')) contact.hidden = true
