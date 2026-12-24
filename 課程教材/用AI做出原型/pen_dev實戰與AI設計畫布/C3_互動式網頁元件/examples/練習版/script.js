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
function render(){
  const grid = $('#grid')
  grid.replaceChildren()
  courses.forEach(([name,type,project,color],i) => {
    if(group==='hot' && i%2 || group==='fresh' && i<3) return
    const card = document.createElement('article')
    card.innerHTML = `<div class="art"><div style="--color:${color}">0${i+1}</div></div>
      <p>${type}</p><h3>${name}</h3>`
    grid.append(card)
  })
  $('#status').textContent = grid.children.length ? '共 '+grid.children.length+' 堂' : '找不到課程，請重設條件。'
}
render()
const explore = $('.hero a')
explore.onclick = () => {
  explore.textContent = '再看一次 ↓'
  $('#courses').tabIndex = -1
  $('#courses').focus()
}
