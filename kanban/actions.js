brand.onclick=()=>upload.click()
upload.onchange=()=>{
 let file=upload.files[0]
 if(!file)return
 let reader=new FileReader()
 reader.onload=()=>{
 let img=new Image()
 img.onerror=()=>alert('请选择有效图片')
 img.onload=()=>{
 let canvas=document.createElement('canvas'),scale=Math.min(1,512/Math.max(img.width,img.height))
 canvas.width=img.width*scale;canvas.height=img.height*scale
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)
 localStorage.brand=canvas.toDataURL()
 showLogo()
 }
 img.src=reader.result
 }
 reader.readAsDataURL(file)
}
showLogo()
const icon=n=>'<svg><use href="#thy-'+n+'"/></svg>'
const tabs=(names,index)=>names.split(' ').map((t,i)=>'<span class="'+(index===i?'active':'')+'">'+t+'</span>').join('')
rail.innerHTML='pc:house pc:app-ship pc:app-project pc:app-testhub pc:app-wiki pc:applications cube outdent2'.split(' ').map(icon).join('')
topbar.innerHTML=icon('task-square-fill')+icon('angle-right')+'项目名2 '+icon('open')+'<i></i>'+icon('star-fill')+icon('horizontal-two-lines')+'<i></i>'+tabs('概览 规划 需求 缺陷 迭代 发布 测试 报表',4)+'<div class=space></div><label>'+icon('search')+' 搜索（⌘+K）</label><button onclick="add(0)">'+icon('plus-circle-fill')+'</button>'+icon('question-circle')+icon('bell')+'<img class="avatar" src="assets/0.png" alt="个人头像">'
sub.innerHTML=icon('view-tile')+'<small>全部迭代 /</small>迭代 001'+icon('angle-down')+'<i></i>'+tabs('概览 看板 工作项',1)+'<div class=space></div><button class=primary onclick="add(0)">'+icon('plus')+'新建</button><button class="primary arrow" aria-label="选择工作项类型" popovertarget="types">'+icon('caret-down')+'</button><i></i><button title="折叠或展开全部泳道" onclick="folded.fill(!folded[0]);render()">'+icon('list')+'</button><div id="types" popover><button onclick="add(0)">'+typeIcon(false)+'需求</button><button onclick="add(0,true)">'+typeIcon(true)+'缺陷</button></div>'
document.getElementById("toolbar").innerHTML=icon('search')+'<input id=query placeholder="搜索">'+icon('angle-down')+'<i></i><button id=filterBtn>'+icon('filter-line')+'筛选</button><button id=sortBtn>'+icon('sort')+'排序</button>'+icon('view-board')+'需求板　'+icon('pc:app-access')+'设置　 <small id=count></small>'
let state=JSON.parse(localStorage.kanban||'null')||{
 titles:['UI 交互 2.0 布局调整','卡片的圆角改为2px','在线编辑报错不可用','UI 交互 2.0 布局调整','评论中的评论预览模糊','卡片的圆角改为2px','UI 交互 2.0 布局调整'],
 order:[0,1,2],rows:[[[[0,1,2]],[[3],[4]],[[],[]]],[[[5]],[[6],[]],[[],[]]]]}
let folded=[false,false],statusFilter=0
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const type=id=>typeIcon([1,2,4,5,...(state.bugs||[])].includes(id))
function typeIcon(bug){return bug?'<b style="color:#ff7575">'+icon('bug-square-fill')+'</b>':'<b>'+icon('user-story-square-fill')+'</b>'}
function card(id,done){
 const status=done?3:[1,5].includes(id)?2:1
 if((statusFilter&&statusFilter!==status)||!('WYB-805 '+state.titles[id]).toLowerCase().includes(query.value.toLowerCase()))return ''
 return `<article data-id="${id}" class="s${status}"><div>${type(id)} WYB–805<img src="assets/${id%7}.png"></div><p class="${state.titles[id].replace(/\s/g,'')==='UI交互2.0布局调整'?'layout-title':''}">${escapeText(state.titles[id])}</p><footer><em>${['','新提交','进行中','已完成'][status]}</em><small>${icon('comment')} 1</small><small>${icon('attachment')} 2</small></footer></article>`
}
function save(){localStorage.kanban=JSON.stringify(state)}
function add(r,bug=false){
 types.hidePopover()
 let title=prompt('工作项标题')?.trim()
 if(!title)return
 if(bug)(state.bugs??=[]).push(state.titles.length)
 state.rows[r][0][0].push(state.titles.push(title)-1)
 folded[r]=false;query.value='';statusFilter=0;save();render()
}
function toggle(r){folded[r]=!folded[r];render()}
function render(){
 board.innerHTML='<div class="row head"><button onclick="folded.fill(!folded[0]);render()">'+icon('stow')+'泳道</button><div id=heads>'+state.order.map(c=>`<header data-c="${c}" class="c${c}">${['要做','研发','发布'][c]} · 30${c?'':'<div class=space></div>'+icon('angle-left')+icon('more-vertical')}</header>`).join('')+'</div><button class="maximize" onclick="toggleBoard()"></button></div>'+state.rows.map((row,r)=>`<div class="row ${folded[r]?'closed':''}"><section onclick="toggle(${r})">${icon(folded[r]?'angle-right':'angle-down')}<div><div class=info>${type(0)} WYB–805 <small>7 工作项</small></div>Layout UI 交互 2.0  布局调整以及视觉优化</div></section>${folded[r]?'':state.order.map(c=>row[c].map((ids,k)=>`<div class="cell ${k?'split':''}">${!r&&c===1?'<small>'+['进行中','已完成'][k]+'</small>':''}<div class=cards data-key="${r},${c},${k}">${ids.map(id=>card(id,k)).join('')}</div>${c?'':`<button onclick="add(${r})">${icon('plus')}新建工作项</button>`}</div>`).join('')).join('')}</div>`).join('')
 updateMaximize()
 count.textContent=(query.value||statusFilter?board.querySelectorAll('article').length:13+state.titles.length-7)+' 个工作项'
 filterBtn.style.color=statusFilter?'#6698ff':''
 filterBtn.lastChild.textContent=['筛选','新提交','进行中','已完成'][statusFilter]
 const opts={animation:150,ghostClass:'ghost',delay:150,delayOnTouchOnly:true}
 Sortable.create(heads,{...opts,onEnd(){state.order=[...heads.children].map(h=>+h.dataset.c);save();render()}})
 const list=el=>{let [r,c,k]=el.dataset.key.split(',');return state.rows[r][c][k]}
 board.querySelectorAll('.cards').forEach(el=>Sortable.create(el,{...opts,group:'cards',onEnd(e){
 let a=list(e.from),b=list(e.to),id=+e.item.dataset.id,next=e.item.nextElementSibling
 a.splice(a.indexOf(id),1);b.splice(next?b.indexOf(+next.dataset.id):b.length,0,id);save();render()
 }}))
}
query.oninput=render
filterBtn.onclick=()=>{statusFilter=(statusFilter+1)%4;render()}
sortBtn.onclick=()=>{state.rows.flat(2).forEach(ids=>ids.reverse());save();render()}
document.querySelector('label').onclick=()=>query.focus()
onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();query.focus()}}
render()
function showLogo(){if(localStorage.brand)brand.firstChild.src=localStorage.brand}

function updateMaximize(){
 const expanded=document.body.classList.contains('expanded')
 const button=board.querySelector('.maximize')
 button.title=expanded?'还原':'最大化'
 button.setAttribute('aria-label',button.title)
 button.innerHTML=icon(expanded?'compress-arrows':'expand-arrows')
}
function toggleBoard(){
 document.body.classList.toggle('expanded')
 updateMaximize()
}
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && document.body.classList.contains('expanded')) toggleBoard()
})
