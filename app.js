const $=id=>document.getElementById(id)
const titles=['UI 交互 2.0 布局调整','卡片的圆角改为2px','在线编译报错不可用','评论中的评论预览模糊']
const initial=[[0,0,0,0],[1,0,0,1],[2,0,0,0],[0,0,1,0],[3,0,2,2],[1,1,0,1],[0,1,1,0]]
let tasks=JSON.parse(localStorage.getItem('board-v1')||'null')||initial.map(([n,row,col,status],id)=>({id,row,col,status,title:titles[n],bug:!!n}))
let order=0,editing
const folded=new Set()
const states=['新提交','进行中','已完成']
function persist(){
 localStorage.setItem('board-v1',JSON.stringify(tasks))
 render()
}
function move(task,row,col){
 if(task.col!==col)task.status=[0,1,2,2][col]
 Object.assign(task,{row,col})
 persist()
}
function render(){
 const list=tasks.filter(t=>(!$('filter').value||states[t.status]===$('filter').value)&&('wyb-805 '+t.title.toLowerCase()).includes($('query').value.toLowerCase()))
 if(order) list.sort((a,b)=>order*a.title.localeCompare(b.title,'zh'))
 $('total').textContent=list.length+' 个工作项'
 $('board').replaceChildren()
 for(let row=0;row<2;row++){
  const line=document.createElement('div')
  line.className='row'
  line.innerHTML='<div class="summary"><small>'+list.filter(t=>t.row===row).length+' 工作项</small>'+(folded.has(row)?'›':'⌄')+'　<u>⚑</u>　<span>WYB-805</span><p>Layout UI 交互 2.0　布局调整以及视觉优化</p></div>'
  $('board').append(line)
  line.firstChild.onclick=()=>{folded.has(row)?folded.delete(row):folded.add(row);render()}
  if(folded.has(row)){line.style.minHeight='0';continue}
  for(let col=0;col<4;col++){
   const cell=document.createElement('div')
   line.append(cell)
   if(col===2)cell.className='done'
   if(col===1||col===2)cell.innerHTML='<div class="sub">'+(col===1?'进行中':'已完成')+'</div>'
   cell.ondragover=e=>e.preventDefault()
   cell.ondrop=e=>{
    e.preventDefault()
    const task=tasks.find(t=>String(t.id)===e.dataTransfer.getData('text/plain'))
    if(task)move(task,row,col)
   }
   for(const t of list.filter(t=>t.row===row&&t.col===col)){
    const card=document.createElement('article')
    card.draggable=true
    card.ondragstart=e=>e.dataTransfer.setData('text/plain',t.id)
    card.onclick=()=>edit(row,t)
    card.innerHTML=`<div class="meta"><em style="background:hsl(${t.id*67+39} 70% 86%)">${'陈李张林刘吴王'[t.id%7]}</em><u class="${t.bug?'bug':''}">${t.bug?'※':'⚑'}</u> WYB-805</div><p></p><label style="background:${['#69adf6','#efc466','#91dba5'][t.status]};color:white">${states[t.status]}</label><label>☵　1</label><label>♧　2</label>`
    card.querySelector('p').textContent=t.title
    cell.append(card)
   }
   if(!col){
    const btn=document.createElement('button')
    btn.className='new'
    btn.textContent='＋ 新建工作项'
    btn.onclick=()=>edit(row)
    cell.append(btn)
   }
  }
 }
}
const modal=document.querySelector('dialog')
function edit(row,t){
 editing=t
 $('lane').selectedIndex=row
 $('stage').selectedIndex=t?.col||0
 $('titleInput').value=t?.title||''
 modal.showModal()
}
$('cancel').onclick=()=>modal.close()
document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const title=$('titleInput').value.trim()
 if(!title)return
 const task=editing||{id:Date.now()}
 if(!editing)tasks.push(task)
 task.title=title
 $('filter').value=$('query').value=''
 move(task,$('lane').selectedIndex,$('stage').selectedIndex)
 modal.close()
}
$('add').onclick=()=>edit(0)
$('query').oninput=$('filter').onchange=render
$('sort').onclick=()=>{order=order===1?-1:1;$('sort').textContent=order===1?'↑ 标题':'↓ 标题';render()}
$('wide').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
render()
const params=new URLSearchParams(location.search)
for(const key of ['accent','rail','surface','radius','size']){
 const value=params.get(key)
 if(!value)continue
 const numeric=['radius','size'].includes(key)
 if(numeric?/^\d{1,2}$/.test(value):/^#[a-f0-9]{6}$/i.test(value))
  document.documentElement.style.setProperty('--'+key,value+(numeric?'px':''))
}
