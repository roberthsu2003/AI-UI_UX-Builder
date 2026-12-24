const $ = selector => document.querySelector(selector)
const courses = [
  ['pen.dev 實戰：AI 設計畫布','設計','做出可重複使用的報名按鈕。','#2455bb'],
  ['響應式網頁版面','前端','把桌機三欄改成手機單欄。','#08756e'],
  ['AI 原型與易用性測試','產品','用訪談找出結帳流程的障礙。','#663ab0'],
  ['品牌色與文字階層','設計','建立一份品牌色票。','#ac4332'],
  ['手機選單實作','前端','製作可以收合的選單。','#415a84'],
  ['產品訪談入門','產品','寫出五道開放式問題。','#90611a']
]
let group = 'all'
// 每個練習資料夾分開記錄，避免範例互相干擾。
const key = 'learnhub:' + location.pathname
let saved = [], dark = false, only = false, available = true
try {
  const state = JSON.parse(localStorage.getItem(key) || '{}')
  saved = state.saved || []
  dark = !!state.dark
} catch { available = false }
function persist(){
  try { localStorage.setItem(key, JSON.stringify({saved,dark})) }
  catch { available = false }
}
function paint(){
  document.body.classList.toggle('dark',dark)
  $('#theme').setAttribute('aria-pressed',dark)
}
paint()
$('#theme').onclick = () => { dark = !dark; paint(); persist(); render() }
$('input').oninput = render
$('select').onchange = render
$('#only').onclick = () => {
  only = !only
  $('#only').setAttribute('aria-pressed',only)
  render()
}
$('#reset').onclick = () => {
  $('input').value = ''
  $('select').selectedIndex = 0
  only = false
  $('#only').setAttribute('aria-pressed',false)
  $('#all').click()
}
function render(){
  const grid = $('#grid')
  grid.replaceChildren()
  courses.forEach(([name,type,project,color],i) => {
    if(group==='hot' && i%2 || group==='fresh' && i<3) return
    if(!name.toLowerCase().includes($('input').value.trim().toLowerCase())) return
    if($('select').selectedIndex && $('select').value!==type) return
    if(only && !saved.includes(name)) return
    const card = document.createElement('article')
    card.innerHTML = `<div class="art"><div style="--color:${color}">0${i+1}</div></div>
      <p>${type}</p><h3>${name}</h3>`
    const show = document.createElement('button')
    show.textContent = '查看詳情'
    show.className = 'primary'
    show.onclick = () => {
      $('#title').textContent = name
      $('#project').textContent = '課堂作品｜' + project
      $('dialog').showModal()
    }
    card.append(show)
    const heart = document.createElement('button')
    heart.textContent = saved.includes(name) ? '♥ 已收藏' : '♡ 收藏'
    heart.setAttribute('aria-label',heart.textContent + name)
    heart.setAttribute('aria-pressed',saved.includes(name))
    heart.style.marginLeft = '8px'
    heart.onclick = () => {
      saved = saved.includes(name) ? saved.filter(x=>x!==name) : [...saved,name]
      persist()
      render()
      ;(document.getElementById('heart'+i) || $('#only')).focus({preventScroll:true})
    }
    heart.id = 'heart'+i
    card.append(heart)
    grid.append(card)
  })
  $('#status').textContent = grid.children.length ? '共 '+grid.children.length+' 堂' : '找不到課程，請重設條件。'
  if(!available) $('#status').textContent += ' 瀏覽器無法儲存，設定僅本次有效。'
}
render()
const explore = $('.hero a')
explore.onclick = () => {
  explore.textContent = '再看一次 ↓'
  $('#courses').tabIndex = -1
  $('#courses').focus()
}
$('#menu').onclick = () => {
  const menu = $('#menu')
  menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
}
$('#links').onclick = () => $('#menu').setAttribute('aria-expanded',false)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#menu').offsetWidth && $('#menu').getAttribute('aria-expanded')==='true'){
    $('#menu').click()
    $('#menu').focus()
  }
})
const tabs = [...document.querySelectorAll('[role=tab]')]
$('#panel').setAttribute('role','tabpanel')
$('#panel').setAttribute('aria-labelledby','all')
tabs.forEach((tab,i)=>{
  tab.onclick = () => {
    group = tab.id
    tabs.forEach(t=>{
      t.setAttribute('aria-selected',t===tab)
      t.tabIndex = t===tab ? 0 : -1
    })
    $('#panel').setAttribute('aria-labelledby',group)
    render()
  }
  tab.onkeydown = e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key)) return
    const other = tabs[(i+(e.key==='ArrowRight'?1:2))%3]
    other.click()
    other.focus()
  }
})
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const quiet = () => reduced.matches || document.body.classList.contains('quiet')
const slides = [
  [$('#headline').textContent,$('#intro').textContent],
  ['手機上也能輕鬆選課','從響應式版面開始，實作好操作的手機選單。'],
  ['找到產品的下一步','練習訪談與測試，讓使用者告訴你卡在哪裡。']
]
let slide = 0, timer
function move(step){
  slide = (slide + step + slides.length) % slides.length
  $('#poster').src = ['design.svg','mobile.svg','interview.svg'][slide]
  $('.hero').style.backgroundColor = ['#11285b','#115650','#502883'][slide]
  $('#headline').textContent = slides[slide][0]
  $('#intro').textContent = slides[slide][1]
  $('#page').textContent = (slide+1)+' / 3'
}
function stop(){
  clearInterval(timer)
  timer = null
  $('#play').textContent = '播放'
}
$('#prev').onclick = () => {stop();move(-1)}
$('#next').onclick = () => {stop();move(1)}
$('#play').onclick = () => {
  if(timer || quiet()) return stop()
  timer = setInterval(()=>move(1),5000)
  $('#play').textContent = '暫停'
}
function syncMotion(){
  stop()
  $('#play').disabled = quiet()
  if(quiet()) $('#total').textContent = 1280
}
reduced.onchange = syncMotion
syncMotion()
document.addEventListener('visibilitychange',stop)
const observer = new IntersectionObserver(entries=>{
  let order = 0
  for(const entry of entries){
    if(!entry.isIntersecting) continue
    const el = entry.target
    observer.unobserve(el)
    if(quiet()) continue
    el.style.setProperty('--delay',order++*90+'ms')
    el.classList.add('enter')
    if(el.id==='total'){
      const start = performance.now()
      function tick(now){
        const fraction = quiet()?1:Math.min(1,Math.max(0,(now-start)/900))
        el.textContent = Math.round(1280*fraction)
        if(fraction<1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
  }
})
document.querySelectorAll('article,#total').forEach(el=>observer.observe(el))
$('#motion').onclick = () => {
  const on = document.body.classList.toggle('quiet')
  $('#motion').setAttribute('aria-pressed',on)
  syncMotion()
}
