'use strict';
const {questions:Q,sections:S,chapters:C,cross:X}=BOOK;
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const app=$('#app'),modal=$('#modal'),key='zhixue.gp6.786.r1', loginKey=key+'.open', A='ABCDE';
const qid=id=>Q[id-1], pad=id=>String(id).padStart(3,'0'), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const types=['A1','A2','A3','A4','B1','名词解释','简答题','论述题','案例分析题','绘图题'];
const modes={fast:'极速刷题',normal:'普通练习',exam:'模拟考试',study:'背题模式'};
const modeHints={fast:'选择即判。答错停留看解析，答对可自动跳题。',normal:'选好后确认答案，逐题查看解析。',exam:'计时作答，交卷后统一看答案并自评主观题。',study:'题干下直接显示答案，可标记已掌握或待复习。'};
const sources={wrong:'错题',fav:'收藏',fresh:'未做过',due:'到期复习',doubt:'存疑',note:'有笔记'};
const names={home:'学习首页',setup:'开始刷题',directory:'章节目录',search:'题库检索',wrong:'错题本',fav:'我的收藏',doubt:'存疑题',note:'学习笔记',cut:'已斩题',stats:'学习统计',settings:'设置与备份',quiz:'答题',result:'练习报告',review:'回顾试卷',due:'到期复习'};
const paths={
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',setup:'M13 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M10 10l9-9 4 4-9 9-5 1Z',
 directory:'M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2Zm0 0v15',search:'M10 3a7 7 0 1 0 .01 0ZM15 15l6 6',
 wrong:'M7 3h12v18H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM4 18q0-3 3-3h12M10 7l4 4m0-4-4 4',
 fav:'M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z',doubt:'M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
 note:'M4 3h16v12l-6 6H4ZM14 21v-6h6M8 8h8m-8 4h3',cut:'M3 21l7-7M5 11l8 8M8 14 18 4l4-1-1 4-10 10',
 stats:'M4 20V9m8 11V3m8 17v-7',settings:'M3 6h5m4 0h9M3 18h9m4 0h5M8 4h4v4H8ZM12 16h4v4h-4Z',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6 6-6-6 6-6',chev:'m9 6 6 6-6 6',close:'M6 6l12 12m0-12L6 18',menu:'M3 5h18M3 12h18M3 19h18',
 play:'M6 3v18l15-9Z',due:'M12 2a10 10 0 1 0 .01 0ZM12 6v6l4 2',reset:'M4 5v6h6M4 11a8 8 0 1 1 2 7',
 check:'m4 12 5 5L20 6',bolt:'M14 2 4 14h7l-1 8L20 9h-7Z',board:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 bell:'M4 16h16l-2-4V9a6 6 0 1 0-12 0v3ZM10 20q2 3 4 0',focus:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M12 8a4 4 0 1 0 .01 0Z',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',eye:'M2 12Q12-2 22 12 12 26 2 12ZM12 9a3 3 0 1 0 .01 0Z',logout:'M10 3H4v18h6m-1-9h12m-5-5 5 5-5 5',
 download:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',plus:'M4 12h16M12 4v16',sync:'M3 4v6h6M21 20v-6h-6M3 10a9 9 0 0 1 16-4M21 14a9 9 0 0 1-16 4'
};
function ic(n){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'}
function brand(){return '<div class="brand"><b>'+ic('directory')+'</b>知学题库</div>'}
function btn(a,txt,cl='',v='',more=''){return '<button type="button" data-a="'+a+'" data-v="'+esc(v)+'" class="'+cl+'" '+more+'>'+txt+'</button>'}
const iconBtn=(a,i,t,v='')=>btn(a,ic(i),'iconBtn',v,'aria-label="'+t+'" title="'+t+'"');
const ck=b=>b?' checked':'', sel=b=>b?' selected':'', dis=b=>b?' disabled':'',on=b=>b?' on':'';
const cb=(name,label,b,v='1',cls='pill')=>'<label class="'+cls+'"><input type="checkbox" data-f="'+name+'" value="'+esc(v)+'"'+ck(b)+'>'+label+'</label>';
const select=(id,items,v)=>'<select id="'+id+'" aria-label="'+({mode:'重练模式',listType:'题型',listCh:'章节',retry:'重练范围',order:'抽题顺序',pool:'题库来源',special:'辨析题设置',sort:'排序',view:'筛选',font:'字号'}[id]||'筛选条件')+'">'+Object.entries(items).map(([k,l])=>'<option value="'+k+'"'+sel(k==v)+'>'+l+'</option>').join('')+'</select>';
function meter(n,d){return '<div class="meter"><i style="width:'+Math.min(100,n/(d||1)*100)+'%"></i></div>'}
const pc=(n,d)=>d?(n/d*100).toFixed(1).replace(/\.0$/,'')+'%':'—', ids=arr=>arr.map(q=>q.id), all=ids(Q);
const chName=i=>C.find(c=>c.id===i).name,short=i=>chName(i).replace('的全科医学处理',''), chIds=i=>ids(Q.filter(q=>q.ch===i)), secIds=i=>ids(Q.filter(q=>q.s===i));
const day=(n=0)=>{let t=new Date();t.setDate(t.getDate()+n);return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')};
function uniq(arr){return [...new Set(arr)].sort((a,b)=>a-b)}
function defaults(){return {ids:all,from:[],mode:'fast',order:'random',n:20,qty:'20',mins:30,pool:'all',special:'all',mix:true,auto:true}}
function blank(){return {v:key,rev:0,stat:{},mark:{},days:{},run:null,hist:[],plan:defaults(),saved:[],pref:{goal:20,theme:0,h:219,s:68,l:94,power:60,speed:42,flow:true,font:17}}}
let D=blank(),db,local=true,stale=false,logged=false,page='home',toastTimer,autoTimer,runGuard=0,focusMode=false,past=null,filter='all',listPage=0,keyword='',listCh='',listType='',sorting='id',drawerSet=null,selectedCat='all',dialogKind='',showCheck=false;
const mark=i=>D.mark[i]||{}, stat=i=>D.stat[i]||{}, seen=i=>!!stat(i).last, match=(id,k)=>({wrong:stat(id).bad>0,fresh:!seen(id),due:!!stat(id).due&&stat(id).due<=day(),debate:!!qid(id).debate}[k]??!!mark(id)[k]);
const groupIds=k=>all.filter(i=>match(i,k)), countDone=arr=>arr.filter(seen).length;
let announcement='章节练习提示\n第 1、2、4、6、7、8、9 章为理论篇。四个临床专题可单独练习，也可加入原书索引中的跨章题。标注“辨析”的题仅供研读，单独统计。';
function toast(s){let t=$('#toast');t.textContent=s;t.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('visible'),2500)}
const clone=x=>JSON.parse(JSON.stringify(x));
function valid(d){
 const id=x=>Number.isInteger(x)&&x>=1&&x<=Q.length, isIds=a=>Array.isArray(a)&&a.every(id)&&new Set(a).size===a.length;
 const plan=p=>p&&isIds(p.ids)&&Array.isArray(p.from)&&p.from.every(k=>Object.hasOwn(sources,k))&&Object.hasOwn(modes,p.mode)&&Number.isInteger(p.n)&&p.n>0&&p.n<=786&&Number.isInteger(p.mins)&&p.mins>0&&p.mins<=600;
 const run=r=>r&&Object.hasOwn(modes,r.mode)&&isIds(r.ids)&&r.ids.length&&Number.isInteger(r.pos)&&id(r.ids[r.pos])&&Number.isFinite(r.start)&&Number.isInteger(r.seed)&&Number.isInteger(r.round)&&Object.entries(r.r).every(([k,v])=>id(+k)&&v&&(!v.old||stats({x:v.old}))&&(!v.day||/^\d{4}-\d{2}-\d{2}$/.test(v.day))&&(v.p==null||Number.isInteger(v.p)&&v.p>=0&&v.p<5)&&(!v.k||['ok','bad','read','deb'].includes(v.k)));
 const map=o=>o&&typeof o==='object'&&Object.entries(o).every(([k,v])=>id(+k)&&v&&typeof v==='object');
 const stats=o=>Object.values(o).every(v=>['ok','bad','streak'].every(k=>v[k]==null||Number.isSafeInteger(v[k])&&v[k]>=0)&&['due','last'].every(k=>!v[k]||typeof v[k]==='string'));
 const safePreferences=p=>p&&[0,1,2,3,4,5].includes(p.theme)&&[17,19,22].includes(p.font)&&Number.isInteger(p.goal)&&p.goal>=1&&p.goal<=786&&['h','s','l','power','speed'].every(k=>Number.isFinite(p[k]));
 try{return d.v===key&&Number.isFinite(d.rev)&&map(d.mark)&&map(d.stat)&&stats(d.stat)&&safePreferences(d.pref)&&d.days&&typeof d.days==='object'&&Object.values(d.days).every(Number.isFinite)&&d.pref&&Object.values(d.pref).every(x=>typeof x==='boolean'||Number.isFinite(x))&&plan(d.plan)&&d.saved.every(p=>plan(p.plan))&&(!d.run||run(d.run))&&d.hist.every(run)}catch{return false}
}
function writeDB(s){
 if(!db)return;
 try{let tx=db.transaction('snap','readwrite');tx.objectStore('snap').put(s,'current');tx.onabort=()=>{if(!local)toast('自动保存失败，请导出学习备份')}}catch{if(!local)toast('请导出备份以保留本次记录')}
}
function save(){
 if(stale)return;
 D.rev=Math.max(Date.now(),D.rev+1);
 const s=JSON.stringify(D);
 try{localStorage.setItem(key,s);local=true}catch{local=false;if(!db)toast('浏览器无法保存，请导出学习备份')}
 writeDB(s);
}
async function loadProgress(){
 let snaps=[];
 try{snaps.push(JSON.parse(localStorage.getItem(key)))}catch{local=false}
 await new Promise(resolve=>{
  const timer=setTimeout(resolve,1800);
  try{let req=indexedDB.open(key,1);req.onupgradeneeded=()=>req.result.createObjectStore('snap');
   req.onerror=req.onblocked=()=>resolve();req.onsuccess=()=>{db=req.result;let r=db.transaction('snap').objectStore('snap').get('current');r.onerror=()=>resolve();r.onsuccess=()=>{clearTimeout(timer);try{snaps.push(JSON.parse(r.result))}catch{}resolve()}};
  }catch{resolve()}
 });
 D=snaps.filter(d=>d&&valid(d)).sort((a,b)=>b.rev-a.rev)[0]||blank();
}
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue&&JSON.parse(e.newValue).rev>D.rev){stale=true;clearTimeout(autoTimer);closeDlg();openDlg('进度已更新','<p>另一个标签页刚保存了记录，请重新载入最新进度。</p>'+btn('refresh','重新载入','primary'),'stale')}});
function closeDlg(){if(modal.open)modal.close();dialogKind='';document.body.classList.remove('over')}
function openDlg(title,content,kind='',cls=''){
 closeDlg();dialogKind=kind;modal.className=cls;
 modal.innerHTML='<div class="dhead"><h2 id="dlgTitle">'+title+'</h2>'+(kind==='stale'?'':iconBtn('close','close','关闭'))+'</div><div class="dbody">'+content+'</div>';
 document.body.classList.add('over');modal.showModal();
}
modal.addEventListener('cancel',e=>{e.preventDefault();if(!stale)closeDlg()});
modal.addEventListener('click',e=>{if(e.target!==modal||stale)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDlg()});
const palettes=[[224,70,96],[28,78,95],[263,61,96],[345,70,96],[222,43,12]],pnames=['雾蓝','奶油杏','薰衣草','珊瑚粉','深夜蓝','自定义'];
function theme(){
 const p=D.pref,[h,s,l]=palettes[p.theme]||[p.h,p.s,p.l],root=document.documentElement;
 root.classList.toggle('dark',l<53);root.classList.toggle('flow',p.flow);
 for(const [k,v] of Object.entries({h,s:s+'%',l:l+'%',inkS:Math.max(35,Math.min(77,s))+'%',power:p.power/100,duration:(54-p.speed*.43)+'s',fs:p.font+'px'}))root.style.setProperty('--'+k,v);
 $('meta[name="theme-color"]').content=l<53?'#152039':'#eff3fc';
}
function login(){
 logged=false;closeDlg();clearTimeout(autoTimer);document.body.classList.remove('focused');
 app.innerHTML='<div class="login"><div class="loginBox"><div class="cover">'+brand()+'<div class="coverTitle"><div class="edition">第 6 版　 /　分章题库</div><h1>全科医学概论</h1><p>7 个理论章节　·　4 个临床专题</p></div>'+art()+'</div><form id="loginForm"><div class="lockIcon">'+ic('lock')+'</div><h2>进入题库</h2><p class="muted">输入访问密码，开始本次学习</p><label for="pass">访问密码</label><div class="pw"><input type="password" inputmode="numeric" required autocomplete="off" id="pass" placeholder="请输入密码">'+iconBtn('eye','eye','显示或隐藏密码')+'</div><span id="error" role="alert"></span><button type="submit" class="primary wide">进入题库 '+ic('arrow')+'</button><div class="author">作者 2023341011 于颜铭</div></form></div></div>';
 $('#loginForm').onsubmit=e=>{e.preventDefault();if($('#pass').value.trim()==='77'){try{sessionStorage.setItem(loginKey,'yes')}catch{}logged=true;go('home');getNotice()}else{$('#error').textContent='密码有误，请重新输入';$('#pass').select()}};
}
async function getNotice(){
 if(!logged||!/^https?:$/.test(location.protocol)||document.hidden)return;
 try{let r=await fetch('announcement.txt',{cache:'no-store'});if(!r.ok)return;let s=await r.text();if(s.length<8000&&!/^\s*</.test(s)){announcement=s;let box=$('#notice');if(box)box.innerHTML=notice()}}catch{}
}
function notice(){let [title,...body]=announcement.trim().split(/\r?\n/);return title?'<div class="notice">'+ic('bell')+'<div><strong>'+esc(title)+'</strong> '+esc(body.join('\n'))+'</div></div>':''}
function nav(){
 return [['home','setup','directory','search'],['wrong','fav','doubt','note','cut'],['stats','settings']].map(g=>'<div class="navGroup">'+g.map(n=>btn('go',ic(n)+names[n]+(['wrong','fav','cut','doubt','note'].includes(n)?'<small>'+groupIds(n).length+'</small>':''),'navitem'+on(page===n),n)).join('')+'</div>').join('')+btn('logout',ic('logout')+'退出题库','navitem');
}
function go(n,keep=false){
 clearTimeout(autoTimer);closeDlg();if(!logged){login();return}
 page=n;if(!keep){keyword='';listCh='';listType='';sorting=n==='wrong'?'mistakes':'id';listPage=0;filter='all';showCheck=false}
 render();window.scrollTo(0,0)
}
function render(){
 if(!logged)return;
 const r=D.run,quiz=page==='quiz'||page==='review';document.body.classList.toggle('focused',focusMode&&quiz);
 app.innerHTML='<aside>'+brand()+'<nav>'+nav()+'</nav><div class="by">作者 2023341011 于颜铭</div></aside><div class="frame"><header><div class="line">'+iconBtn('menu','menu','打开菜单')+'<h2>'+names[page]+'</h2></div><div class="line">'+(quiz?btn('focus',ic('focus')+(focusMode?'退出专注':'专注'),'soft compact')+btn('fontsize','Aa','soft compact'):(r&&!r.end?btn('resume',ic('play')+'续练','soft compact'):'')+iconBtn('go','search','搜索题库','search'))+iconBtn('go','settings','设置','settings')+'</div></header><main id="content"></main></div>'+
 (quiz?'':'<div class="dock">'+['home','setup','directory','wrong','menu'].map(n=>btn(n==='menu'?'menu':'go',ic(n)+({home:'首页',setup:'刷题',directory:'章节',wrong:'错题',menu:'更多'}[n]),on(page===n),n)).join('')+'</div>');
 $('#content').innerHTML=({home,setup,directory,quiz:question,review:question,result:report,settings,stats:statistics}[page]||listView)();
 if(page==='setup')updateTotal();
 if(quiz){tick();let cur=$('.side .current');if(cur){let g=$('.side .numbers');g.scrollTop=cur.offsetTop-g.clientHeight/2}}
}
function week(){
 const vals=Array.from({length:7},(_,j)=>D.days[day(j-6)]||0);
 return '<div class="week">'+vals.map((n,j)=>'<div class="'+(j===6?'today':'')+'"><small>'+n+'</small><div><i style="height:'+Math.max(4,100*n/Math.max(1,...vals,D.pref.goal))+'%"></i></div><span>'+(j===6?'今':'日一二三四五六'[(new Date().getDay()+j+1)%7])+'</span></div>').join('')+'</div>';
}
function summary(){
 let ok=0,bad=0;Object.values(D.stat).forEach(s=>{ok+=s.ok||0;bad+=s.bad||0});return {ok,bad,done:countDone(all)}
}
function tiles(items){return '<div class="tiles">'+items.map(([name,value])=>'<div><span>'+name+'</span><b>'+value+'</b></div>').join('')+'</div>'}
function home(){
 const r=D.run,active=r&&!r.end,now=D.days[day()]||0,{ok,bad,done}=summary();
 return '<div class="homeGrid"><div class="hero"><div class="edition">第 6 版　 /　章节与专题</div><h1>全科医学概论</h1><p>786 道题　·　11 章　·　36 小节</p><div class="line">'+(active?btn('resume',ic('play')+'继续第 '+(r.pos+1)+' / '+r.ids.length+' 题','white'):btn('quick',ic('bolt')+'随机练 10 题','white'))+btn('go','自主组卷 '+ic('arrow'),'glass','setup')+'</div>'+art()+'</div><section class="goal"><div class="spread"><h3>每日目标</h3>'+btn('goal','调整','link')+'</div><div class="todayCount"><b>'+now+'</b> / '+D.pref.goal+' 题</div>'+week()+'</section></div><div id="notice">'+notice()+'</div>'+
 '<div class="gridHome"><section><div class="spread"><h2>分章练习</h2>'+btn('go','全部目录 '+ic('chev'),'link','directory')+'</div><div class="chapterList">'+C.slice(0,7).map(chRow).join('')+'</div></section><div class="stack"><section><div class="spread"><h3>学习进度</h3>'+btn('go','统计 '+ic('chev'),'link','stats')+'</div><div class="big">'+done+' <small>/ 786 题</small></div>'+meter(done,786)+tiles([['正确率',pc(ok,ok+bad)],['错题',groupIds('wrong').length],['待复习',groupIds('due').length]])+'<div class="line">'+btn('pool','复习错题','soft grow','wrong')+btn('pool','未做新题','soft grow','fresh')+'</div></section>'+
 '<section><div class="spread"><h3>临床专题</h3>'+btn('crossAll','跨章联练 '+ic('chev'),'link')+'</div><div class="topics">'+C.slice(7).map((c,i)=>btn('chapter','<span>第 '+c.id+' 章</span><b>'+short(c.id)+'</b><small>'+c.count+' 题 '+ic('arrow')+'</small>','topic co'+i,c.id)).join('')+'</div></section>'+(r&&r.end?btn('report','查看上次报告 '+ic('arrow'),'soft'):'')+'</div></div>'
}
function chRow(c){let arr=chIds(c.id),done=countDone(arr);return btn('chapter','<b class="no">'+String(c.id).padStart(2,'0')+'</b><div class="chTxt"><strong>'+c.name+'</strong><div>教材 '+c.pages+' 页　·　'+S.filter(s=>s.ch===c.id).length+' 小节</div></div><div class="done">'+done+' / '+arr.length+meter(done,arr.length)+'</div>'+ic('chev'),'chapterRow',c.id)}
function typesFor(arr){return types.filter(t=>arr.some(i=>qid(i).t===t))}
function directory(){
 return '<section><div class="spread"><h2>教材目录</h2>'+btn('combine','组合选题 '+ic('plus'),'primary compact')+'</div><p class="muted">按原稿章号排列，点开章节可选小节或题型。</p>'+['理论篇','临床专题'].map((l,k)=>'<h3 class="blockhead">'+l+'</h3>'+C.slice(k?7:0,k?11:7).map(c=>'<details class="chapterD"><summary>'+chRow(c).replace(/<button.*?class="chapterRow"[^>]*>/,'<div class="chapterRow">').replace('</button>','</div>')+'</summary><div class="pad"><div class="line wrap">'+btn('chapter','整章练习','primary compact',c.id)+typesFor(chIds(c.id)).map(t=>btn('chapterType',t+' · '+chIds(c.id).filter(i=>qid(i).t===t).length,'soft compact',c.id+'|'+t)).join('')+'</div>'+S.filter(s=>s.ch===c.id).map(s=>'<div class="subline"><div><strong>'+s.name+'</strong><p>'+s.pages+' · '+secIds(s.id).length+' 题</p><p>'+s.intro+'</p></div>'+btn('part','选本节','soft compact',s.id)+'</div><div class="line wrap sectionTypes">'+typesFor(secIds(s.id)).map(t=>btn('sectionType',t+' · '+secIds(s.id).filter(i=>qid(i).t===t).length,'link compact',s.id+'|'+t)).join('')+'</div>').join('')+'</div></details>').join('')).join('')+'</section>'+crossBlock()+'<section class="space"><h3>按题型练习</h3><div class="line wrap top">'+types.map(t=>btn('type',t+' · '+Q.filter(q=>q.t===t).length,'soft',''+t)).join('')+'</div></section>';
}
function crossBlock(){
 return '<section class="space"><div class="spread"><h2>专题交叉练习</h2>'+btn('crossAll','全部联练','soft compact')+'</div><p class="muted">沿用 Word 的交叉索引。可单练关联题，或把它们加到专题章内。</p>'+X.map((x,j)=>'<div class="subline wrap"><div><b>'+x.name+'</b><p>'+x.items.map(([i,t])=>pad(i)+' '+t).join('　')+'</p></div><div class="line wrap">'+btn('cross','仅关联 '+x.items.length+' 题','soft compact',j)+btn('crossMix','本章＋关联题','soft compact',j)+'</div></div>').join('')+'</section>'
}
function useScope(arr,src=[]){D.plan={...D.plan,ids:uniq(arr),from:src,pool:'all',special:'all'};save();go('setup')}
function pool(p=D.plan){
 return p.ids.filter(id=>{let q=qid(id);return !mark(id).cut&&(p.pool==='all'||q.ref[0]===p.pool)&&(p.special==='all'||(p.special==='only'?q.debate:!q.debate))&&(!p.from.length||p.from.some(k=>match(id,k)))})
}
function desc(arr){
 if(!arr.length)return '未选择范围';if(arr.length===Q.length)return '全部章节与题型';
 let cs=uniq(arr.map(i=>qid(i).ch)),ss=uniq(arr.map(i=>qid(i).s)),ts=typesFor(arr);
 return (cs.length===1?'第 '+cs[0]+' 章 · '+short(cs[0]):cs.length+' 个章节')+'　/　'+(ss.length===1?S[ss[0]].name:ss.length+' 个小节')+'　/　'+(ts.length<4?ts.join('、'):ts.length+' 种题型')
}
function setup(){
 let p=D.plan;
 return '<div class="layout"><div class="stack"><section><div class="spread"><h2>练习范围</h2>'+btn('resetPlan','恢复默认','link')+'</div>'+btn('picker','<span>'+ic('directory')+' 章节、小节与题型</span>'+ic('chev'),'scope')+'<p class="scopeDesc">'+desc(p.ids)+'</p><div class="line wrap">'+btn('presetScope','全部题目','soft compact','all')+btn('presetScope','选择题','soft compact','obj')+btn('presetScope','主观题','soft compact','sub')+btn('presetScope','临床四专题','soft compact','clinic')+btn('crossAll','跨章关联题','soft compact')+'</div>'+
 '<div class="split top"><label>原题来源'+select('pool',{all:'基础理论＋实践',基:'基础理论',实:'实践'},p.pool)+'</label><label>辨析题'+select('special',{all:'保留，单独统计',skip:'跳过辨析题',only:'只练辨析题'},p.special)+'</label></div><h3 class="blockhead">学习记录筛选</h3><div class="line wrap">'+Object.entries(sources).map(([k,v])=>cb('from',v,p.from.includes(k),k)).join('')+'</div><p class="help">可多选，满足任一条件即纳入。留空表示不限，已斩题自动排除。</p></section>'+
 '<section><h2>练习方式</h2><div class="modes">'+Object.entries(modes).map(([k,l])=>btn('mode',ic(({fast:'bolt',normal:'setup',exam:'due',study:'directory'})[k])+l,'mode'+on(p.mode===k),k)).join('')+'</div><p class="help">'+modeHints[p.mode]+'</p>'+ (p.mode==='exam'?minutes(p.mins):'')+'<h3 class="blockhead">抽题数量</h3><div class="line wrap">'+['10','20','30','50','100','all','custom'].map(k=>btn('qty',({all:'全部',custom:'自定义'}[k]||k),'soft'+on(p.qty===k),k)).join('')+'</div>'+(p.qty==='custom'?'<label class="field">自定义题量<input id="qty" type="number" inputmode="numeric" value="'+p.n+'" min="1" max="786"> 题</label>':'')+'<label class="field">抽题顺序'+select('order',{random:'均匀随机',weighted:'高频错题优先',book:'教材顺序'},p.order)+'</label><div class="line wrap top">'+cb('mix','随机选项',p.mix)+ (p.mode==='fast'?cb('auto','答对自动下一题',p.auto):'')+'</div><p class="help">同组 B1 共用选项顺序。依赖选项位置或字母的题保留原顺序。</p></section></div>'+
 '<div class="stack setupSide"><section><h3>本次组卷</h3><div id="total"></div>'+btn('start',ic('play')+'开始练习','primary wide')+btn('savePlan',ic('plus')+'保存为常用方案','link wide top')+'</section><section><h3>常用方案</h3>'+(D.saved.length?D.saved.map((s,i)=>'<div class="subline">'+btn('applyPlan',esc(s.name)+' · '+pool(s.plan).length+' 题可选','link',i)+iconBtn('deletePlan','close','删除方案',i)+'</div>').join(''):'<p class="muted">保存后可一键套用，每次按最新学习记录选题。</p>')+'</section></div></div>'
}
const minutes=n=>'<label class="field">考试时长<input id="mins" required type="number" inputmode="numeric" value="'+n+'" min="1" max="600"> 分钟</label>';
const numberOK=id=>!$(id)||($(id).value&&$(id).checkValidity());
function updateTotal(){
 let p=D.plan,arr=pool(),n=p.qty==='all'?arr.length:Math.min(arr.length,p.n),validN=numberOK('#qty')&&numberOK('#mins');
 $('#total').innerHTML='<div class="big">'+(validN?n:'—')+' <small>题 / 可选 '+arr.length+' 题</small></div>'+meter(n,arr.length)+'<p class="help">'+(!validN?'请输入整数，题量 1–786，时长 1–600 分钟。':!arr.length?'没有匹配的题目，请调整筛选条件。':p.qty!=='all'&&p.n>arr.length?'可选题不足，将抽取全部匹配题。':'按小问计数，同组入选题会连续排列。')+'</p><div class="breakdown">'+typesFor(arr).map(t=>'<div class="spread"><span>'+t+'</span><b>'+arr.filter(i=>qid(i).t===t).length+'</b></div>').join('')+'</div>';
 $('[data-a="start"]').disabled=!n||!validN;
}
let scopeMap=[];
function picker(){
 drawerSet=new Set(D.plan.ids);selectedCat='all';
 openDlg('章节、小节与题型','<div class="pickhead"><input type="search" id="chSearch" placeholder="搜索章节、小节、题型" aria-label="搜索章节"><div class="line wrap">'+[['all','全部'],['base','理论篇'],['clinic','临床专题']].map(([k,l])=>btn('category',l,'soft compact'+on(k==='all'),k)).join('')+btn('expand','展开全部','link compact')+'</div></div><div id="tree"></div><div class="pickfoot"><div class="line">'+btn('visibleAll','选中所示','link compact')+btn('clearAll','全部清空','link compact')+'</div>'+btn('pickOK','确定','primary compact')+'</div>','picker','picker');tree()
}
function scopeBox(arr,txt,cl='typeCheck'){
 const i=scopeMap.push(arr)-1;
 return '<label class="'+cl+'"><input type="checkbox" data-scope="'+i+'"><span>'+txt+'</span><small>'+arr.length+'</small></label>'
}
function tree(){
 scopeMap=[];let term=$('#chSearch').value.trim().toLowerCase(),el=$('#tree');
 $('[data-a=expand]').textContent=term?'收起全部':'展开全部';
 let cats=C.filter(c=>selectedCat==='all'||(selectedCat==='base'?c.id<14:c.id>=14));
 const filterIds=(arr)=>arr.filter(i=>{
 let q=qid(i);return !term||('第'+q.ch+'章 '+chName(q.ch)+' '+S[q.s].name+' '+q.t+' '+S[q.s].intro).toLowerCase().includes(term)});
 let shown=filterIds(ids(Q.filter(q=>cats.some(c=>c.id===q.ch))));
 const chips=arr=>'<div class="chips">'+typesFor(arr).map(t=>scopeBox(arr.filter(i=>qid(i).t===t),t)).join('')+'</div>';
 scopeMap.push(shown);
 el.innerHTML=shown.length?'<div class="treeTop"><strong>按题型批量勾选</strong><div class="help">只练部分小节时，先点“全部清空”，再勾选需要的范围。</div>'+chips(shown)+'</div>'+cats.map(c=>{
  let arr=filterIds(chIds(c.id));if(!arr.length)return '';
  return '<div class="branch"><div class="spread">'+scopeBox(arr,'第 '+c.id+' 章　'+c.name,'branchTitle')+'</div>'+chips(arr)+'<details '+(term?'open':'')+'><summary>小节与题型　·　'+uniq(arr.map(i=>qid(i).s)).length+' 节</summary>'+S.filter(s=>s.ch===c.id).map(s=>{let a=arr.filter(i=>qid(i).s===s.id);return !a.length?'':'<div class="twig">'+scopeBox(a,s.name,'branchTitle')+chips(a)+'</div>'}).join('')+'</details></div>'
 }).join(''):'<p class="empty">未找到相符的章节或题型</p>';el.scrollTop=0;syncTree()
}
function syncTree(){
 $$('[data-scope]').forEach(b=>{let a=scopeMap[+b.dataset.scope],k=a.filter(i=>drawerSet.has(i)).length;b.checked=k===a.length;b.indeterminate=!!k&&k<a.length});
 $('[data-a="pickOK"]').textContent='确定 · '+drawerSet.size+' 题'
}
function shuffle(items,rand=Math.random){let a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function sample(arr,p){
 let a=uniq(arr),n=p.qty==='all'?a.length:p.n;
 if(p.order==='weighted')a=a.map(i=>[i,-Math.log(1-Math.random())/(1+3*(stat(i).bad||0))]).sort((a,b)=>a[1]-b[1]).map(v=>v[0]);
 if(p.order==='random')a=shuffle(a);
 let groups=new Map();
 for(let i of a.slice(0,n)){let k=qid(i).group||i;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)}
 return [...groups.values()].flatMap(g=>g.sort((a,b)=>a-b))
}
function optOrder(q,r){
 let a=q.opts.map((_,i)=>i);if(!r.mix||q.lock||!q.opts.length)return a;
 let n=r.seed^Math.imul(q.t==='B1'?q.group:q.id,0x9e3779b1);
 return shuffle(a,()=>{n^=n<<13;n^=n>>>17;n^=n<<5;return (n>>>0)/4294967296})
}
function remap(q,o){let s=q.ex;if(!q.lock)s=s.replace(/(^|　)([A-E]) /g,(_,space,l)=>space+A[o.indexOf(A.indexOf(l))]+' ');return esc(s).replace(/　(?=[A-E] )/g,'<br>')}
let pending=null;
function begin(arr,p,round=1){
 if(!arr.length){toast('没有可抽取的题目');return}
 if(D.run&&!D.run.end){pending={arr,p,round};openDlg('有尚未完成的练习','<p>开始新卷会结束上一套练习，已评分记录会保留。</p><div class="line wrap">'+btn('resume','继续上一套','soft')+btn('replace','结束并开始新卷','primary')+'</div>');return}
 launch(arr,p,round)
}
function launch(arr,p,round){
 let now=Math.max(Date.now(),(D.hist[0]?.start||0)+1);past=null;runGuard=0;
 D.run={ids:arr,r:{},pos:0,mode:p.mode,round,start:now,deadline:p.mode==='exam'?now+p.mins*60000:0,mins:p.mins,mix:p.mix,auto:p.auto,seed:Math.floor(Math.random()*0xffffffff)};
 save();go('quiz')
}
function tally(r){
 let done=[],ok=[],bad=[],read=[],deb=[],open=[],doubt=[],draft=[];
 for(let i of r.ids){let v=r.r[i]||{};if(mark(i).doubt)doubt.push(i);
  if(v.k){done.push(i);({ok,bad,read,deb})[v.k].push(i)}else{open.push(i);if(v.p!=null||v.x?.trim())draft.push(i)}
 }
 return {done,ok,bad,read,deb,open,doubt,draft,total:ok.length+bad.length}
}
function record(r,i,k){
 let v=r.r[i]??={};if(v.k)return;
 let t=stat(i);v.old=clone(t);v.k=k;v.day=day();
 let s=D.stat[i]={...t,last:v.day};D.days[v.day]=(D.days[v.day]||0)+1;
 if(k==='ok'||k==='bad'){s[k]=(s[k]||0)+1;s.streak=k==='bad'?0:(t.streak||0)+1;s.due=day([1,3,7,14,30][Math.min(4,s.streak)])}
}
function rollback(r,i){
 let v=r.r[i];if(!v)return;
 if(v.k){D.stat[i]=v.old||{};D.days[v.day]=Math.max(0,(D.days[v.day]||0)-1)}
 delete r.r[i];
}
function archive(r){
 if(!r.end)r.end=Date.now();let h=clone(r);for(let v of Object.values(h.r))delete v.old;
 D.hist=[h,...D.hist.filter(x=>x.start!==r.start)].slice(0,30);
}
function complete(silent=false){
 let r=D.run;if(!r||r.end)return;clearTimeout(autoTimer);
 if(r.mode==='exam')for(let i of r.ids){
  let q=qid(i),v=r.r[i];if(v?.p!=null&&!v.k)record(r,i,q.debate?'deb':q.a===v.p?'ok':'bad')
 }
 archive(r);save();if(!silent&&logged)go('result')
}
function current(){return page==='review'?past:D.run}
function tick(){
 let r=D.run;if(!r||r.end||!r.deadline||stale)return;
 let s=Math.ceil((r.deadline-Date.now())/1000);
 if(s<=0){r.expired=true;past=null;complete(!logged);if(logged)toast('时间到，试卷已提交');return}
 let timer=$('#timer');if(timer)timer.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')
}
function board(r,mini=false){
 let t=tally(r),exam=r.mode==='exam'&&!r.end,progress=t.done.length+(exam?t.draft.length:0);
 return '<div class="spread"><h3>答题卡</h3><span class="muted">'+progress+' / '+r.ids.length+'</span></div>'+meter(progress,r.ids.length)+
 (exam?'<p class="help">已作答 '+progress+' 题，交卷后统一评分。</p>':tiles([['正确率',pc(t.ok.length,t.total)],['答对',t.ok.length],['答错',t.bad.length]])+'<div class="help">已评 '+t.total+'　辨析 '+t.deb.length+'　已读 '+t.read.length+'</div>')+
 '<div class="legend"><span>未答</span><span class="draft">'+(exam?'已填':'待确认')+'</span><span class="flag">存疑</span></div><div class="numbers">'+r.ids.map((id,j)=>{let v=r.r[id]||{};return btn('jump',j+1,'num '+(v.k||((v.x?.trim()||v.p!=null)?'draft':''))+(j===r.pos?' current':'')+(mark(id).doubt?' flag':''),j,'aria-label="第 '+(j+1)+' 题"')}).join('')+'</div>'+
 (r.end?btn('report','返回报告','soft wide top'):btn('finish','交卷检查','primary wide top'))
}
function solution(q,o,v,head=false){
 let a=q.opts.length,la=A[o.indexOf(q.a)],your=v.p!=null?A[o.indexOf(v.p)]:'';
 return '<div class="solution'+(q.debate?' warn':v.k==='bad'?' missed':'')+'">'+(head?'':'<div class="solTitle">'+(q.debate?'原库辨析 · 不计分':v.k==='ok'?ic('check')+' 回答正确':v.k==='bad'?'本题答错':a?'参考答案':'对照参考答案')+(your?'　<span>你的选择 '+your+'</span>':'')+'</div>')+
 (a?'<strong>'+(q.debate?'原库选项':'正确答案')+'　'+la+'. '+esc(q.opts[q.a])+'</strong>':'<div class="pre">'+esc(q.ans)+'</div>'+(q.cap?btn('diagram','<img src="'+BOOK.pic+'" alt="原文家系图参考图">点击放大','diagram')+'<p class="help">'+q.cap+'</p>':''))+
 (head?'':'<div class="ex"><b>'+(q.debate?'辨析说明':'解析')+'</b><div class="pre">'+remap(q,o)+'</div></div>')+'</div>'
}
function question(){
 let r=current(),id=r.ids[r.pos],q=qid(id),v=r.r[id]||{},m=mark(id),s=S[q.s],o=optOrder(q,r),study=r.mode==='study',exam=r.mode==='exam'&&!r.end,
 reveal=!!(r.end||study||v.k||v.reveal),obj=!!q.opts.length,first=r.pos===0,last=r.pos===r.ids.length-1,canSelf=!obj&&reveal&&!v.k&&!exam&&r===D.run;
 let opts=obj?'<div class="opts">'+o.map((orig,j)=>{
  let picked=v.p===orig,ref=reveal&&q.a===orig;
  return btn('opt','<b>'+A[j]+'</b><span>'+esc(q.opts[orig])+'</span>'+(ref?'<em>'+(q.debate?'原库':'正确')+'</em>':picked?'<em>已选</em>':''),'option'+(ref?(q.debate?' disputed':' right'):picked?(reveal&&!q.debate?' incorrect':' picked'):''),orig,dis(reveal)+' aria-pressed="'+picked+'"')
 }).join('')+'</div>':(!reveal?'<textarea id="response" maxlength="8000" aria-label="作答区" placeholder="'+(q.cap?'可在纸上绘图，在这里记录要点。':'输入作答要点，或先在心中作答。')+'">'+esc(v.x)+'</textarea>':v.x?'<div class="pre writing">我的作答　'+esc(v.x)+'</div>':'');
 let tools='<div class="tools">'+(!r.end?btn('reset',ic('reset')+'重置本题','tool','',dis(!r.r[id])):'')+[['fav','收藏'],['doubt','存疑'],['note','笔记'],['cut','斩题']].map(([k,l])=>btn('mark',ic(k)+(m[k]?k==='cut'?'恢复':k==='note'?'看笔记':'已'+l:l),'tool'+on(!!m[k]),k)).join('')+'</div>';
 let actions='';
 if(!reveal&&!exam)actions=obj?(r.mode==='normal'?btn('confirmPick','确认答案','primary wide','',dis(v.p==null)):''):btn('reveal','查看参考答案并自评','primary wide');
 if(study&&!v.k&&!r.end)actions=q.debate?btn('read','已读辨析','soft wide'):btn('self','待复习','soft grow','bad')+btn('self','已掌握','primary grow','ok');
 let navline='<div class="stepper">'+btn('prev',ic('back')+'上一题','soft','',dis(first))+btn('card',ic('board')+' '+(r.pos+1)+' / '+r.ids.length,'link')+(last?btn(r.end?'report':'finish',r.end?'返回报告':'交卷检查','primary'):btn('next','下一题'+ic('arrow'),'primary'))+'</div>';
 let sol=study?'<div class="studyEx"><h3>'+(q.debate?'辨析说明':'解析')+'</h3><div class="pre">'+remap(q,o)+'</div></div>':reveal?solution(q,o,v):'';
 return '<div class="quizlayout"><section class="paper"><div class="spread"><div class="line wrap"><b class="modeName">'+modes[r.mode]+'</b><span>第 '+(r.pos+1)+' / '+r.ids.length+' 题</span></div>'+(exam?'<strong id="timer"></strong>':r.end?btn('report','返回报告','link'):btn('finish','交卷检查','link'))+'</div>'+meter(r.pos+1,r.ids.length)+
 '<div class="where">第 '+q.ch+' 章 · '+short(q.ch)+'　/　'+s.name+'<br>'+s.pages+'　·　本册 '+pad(id)+'　·　'+q.ref+'　·　累计答错 '+(stat(id).bad||0)+' 次</div>'+
 (q.ctx?'<div class="context"><b>'+esc(q.gl)+'</b><div>'+esc(q.ctx)+'</div></div>':q.gl?'<p class="help">'+q.gl+'</p>':'')+
 '<div class="prompt"><span class="tag">'+q.t+'</span>'+(q.debate?'<span class="tag amber">辨析 · 不计分</span>':'')+esc(q.stem)+'</div>'+
 (study?solution(q,o,v,true):'')+opts+(actions?'<div class="line top">'+actions+'</div>':'')+tools+navline+
 (canSelf&&!study?'<div class="self line wrap"><b>自评</b>'+btn('self','待复习','soft grow','bad')+btn('self','已掌握','primary grow','ok')+'</div>':'')+
 (v.k&&(!obj||study)?'<div class="help">本题已记录 · '+({ok:'已掌握',bad:'待复习',deb:'已读辨析',read:'已读'}[v.k])+'</div>':'')+sol+
 (canSelf&&!study?'<div class="line top">'+btn('self','待复习','soft grow','bad')+btn('self','已掌握','primary grow','ok')+'</div>':'')+
 (q.lock&&r.mix?'<p class="help">本题含字母或位置相关表述，已保留原选项顺序。</p>':'')+
 (r.mode==='fast'&&!r.end?cb('runAuto','答对自动下一题',r.auto,'1','field'):'')+
 '</section><section class="side">'+board(r)+'</section></div>'
}
function move(j,guard=false){
 let r=current();if(j<0||j>=r.ids.length)return;clearTimeout(autoTimer);closeDlg();r.pos=j;
 if(r===D.run)save();render();window.scrollTo(0,0);runGuard=guard?performance.now()+285:0
}
function grade(){
 let r=D.run,id=r.ids[r.pos],v=r.r[id],q=qid(id);if(!v||v.p==null||v.k||r.end)return;
 record(r,id,q.debate?'deb':v.p===q.a?'ok':'bad');save();render();
 if(v.k==='ok'&&r.auto&&r.mode==='fast'&&r.pos<r.ids.length-1){
  autoTimer=setTimeout(()=>{if(!modal.open&&page==='quiz'&&D.run===r&&r.ids[r.pos]===id)move(r.pos+1,true)},330)
 }
}
function checklist(){
 let r=D.run,t=tally(r),un=t.open.filter(i=>!t.draft.includes(i)),exam=r.mode==='exam';
 let row=(label,a)=>'<div class="subline"><b>'+label+'　'+a.length+' 题</b>'+(a.length?btn('jump','查看首题','link',r.ids.indexOf(a[0])):'')+'</div>';
 openDlg('交卷前检查',row('未作答',un)+row(exam?'已填写':r.mode==='study'?'待自评':'已填写，未确认',t.draft)+row('存疑',t.doubt)+'<p class="muted">'+(exam?'选择题交卷后判分，主观题可在报告中对照答案自评。':'未确认的题暂不计分，可在交卷后重练。')+'辨析题不计入正确率。</p><div class="line">'+btn('close','继续答题','soft grow')+btn('submit','确认交卷','primary grow')+'</div>')
}
function retrySets(r){
 let t=tally(r);return {wrong:t.bad,open:t.open,both:uniq([...t.bad,...t.open]),doubt:t.doubt,deb:t.deb,all:r.ids}
}
function report(){
 let r=past||D.run,t=tally(r),sets=retrySets(r),labels={wrong:'本次错题',open:'未评分题',both:'错题＋未评分',doubt:'存疑题',deb:'已读辨析',all:'整卷重练'},opts={},sub=t.open.filter(i=>!qid(i).opts.length);
 for(let k in sets){let n=sets[k].filter(i=>!mark(i).cut).length;if(n)opts[k]=labels[k]+' · '+n+' 题'}
 let by=C.map(c=>[c,t.bad.filter(i=>qid(i).ch===c.id)]).filter(x=>x[1].length);
 return '<div class="layout"><div class="stack"><section><div class="spread"><h2>'+modes[r.mode]+' · 第 '+r.round+' 轮</h2><span class="muted">'+(r.expired?'计时结束':'共 '+r.ids.length+' 题')+'</span></div><div class="big">'+pc(t.ok.length,t.total)+' <small>正确率</small></div>'+meter(t.ok.length,t.total)+tiles([['答对',t.ok.length],['答错',t.bad.length],['未评分',t.open.length],['已读辨析',t.deb.length]])+
 '<p class="help">错误率 '+pc(t.bad.length,t.total)+'　·　正确率仅统计判分和自评的 '+t.total+' 题。</p><div class="line wrap">'+(sub.length&&r===D.run?btn('review','主观题自评 · '+sub.length,'primary',r.ids.indexOf(sub[0])):'')+btn('review','回顾全卷','soft',0)+(t.bad.length?btn('review','查看错题','soft',r.ids.indexOf(t.bad[0])):'')+'</div></section>'+
 (by.length?'<section><h3>本轮错题分布</h3>'+by.map(([c,a])=>'<div class="subline">'+short(c.id)+btn('review',a.length+' 题 '+ic('chev'),'link',r.ids.indexOf(a[0]))+'</div>').join('')+'</section>':'')+
 '<section>'+boardSummary(r)+'</section></div><section class="setupSide"><h2>第 '+(r.round+1)+' 轮重练</h2>'+(Object.keys(opts).length?'<label class="vertical">重练范围'+select('retry',opts,Object.keys(opts)[0])+'</label><label class="vertical">答题模式'+select('mode',modes,'normal')+'</label><div id="retryExtra"></div><p class="help">排除已斩题。上一轮成绩保留，下一轮可继续重做错题。</p>'+btn('retry','生成重练卷 '+ic('arrow'),'primary wide'):'<p class="muted">全部已斩，可在已斩题中恢复。</p>')+btn('go','重新组卷','soft wide top','setup')+'</section></div>'
}
function boardSummary(r){return '<h3>逐题回顾</h3><div class="numbers top">'+r.ids.map((id,j)=>btn('review',j+1,'num '+(r.r[id]?.k||'')+(mark(id).doubt?' flag':''),j)).join('')+'</div>'}
function listView(){
 let label=page==='search'?'全部题目':names[page],a=page==='search'?all:groupIds(page);
 return '<section><div class="spread wrap"><h2>'+label+' · '+a.length+'</h2><div class="line wrap">'+(page==='cut'?btn('restoreAll','恢复全部','soft compact','',dis(!a.length)):btn('listUse','用筛选结果组卷','primary compact'))+(page==='wrong'?btn('csv','导出错题','soft compact'):'')+'</div><input id="find" class="top" type="search" placeholder="搜索题干、选项、笔记、题号或原号" aria-label="搜索题目" value="'+esc(keyword)+'"><div class="filters">'+select('listCh',{'':'全部章节',...Object.fromEntries(C.map(c=>['c'+c.id,'第'+c.id+'章 '+short(c.id)]))},listCh)+select('listType',{'':'全部题型',...Object.fromEntries(types.map(t=>[t,t])),debate:'辨析题'},listType)+select('sort',{id:'按题号',mistakes:'按错误次数',recent:'最近学习'},sorting)+'</div><div id="listResults">'+listResults()+'</div></section>'
}
function getResults(){
 let word=keyword.toLowerCase().trim();let arr=Q.filter(q=>(page==='search'||match(q.id,page))&&(!listCh||listCh==='c'+q.ch)&&(!listType||q.t===listType||listType==='debate'&&q.debate)&&(!word||[pad(q.id),q.ref,q.stem,q.ctx,...q.opts,mark(q.id).note].join(' ').toLowerCase().includes(word)));
 if(sorting==='mistakes')arr.sort((a,b)=>(stat(b.id).bad||0)-(stat(a.id).bad||0));
 if(sorting==='recent')arr.sort((a,b)=>(stat(b.id).last||'').localeCompare(stat(a.id).last||''));return arr
}
function listResults(){
 let a=getResults(),pages=Math.ceil(a.length/16);listPage=Math.max(0,Math.min(listPage,pages-1));
 if(!a.length)return '<p class="empty">暂无匹配题目</p>';
 return '<p class="muted">匹配 '+a.length+' 题</p>'+a.slice(listPage*16,(listPage+1)*16).map(q=>{
  let id=q.id,m=mark(id);
  return '<article class="entry"><p class="where">'+pad(id)+' · '+q.ref+'　'+q.t+'　/　第 '+q.ch+' 章　·　错 '+(stat(id).bad||0)+' 次'+(q.debate?'　辨析':'')+(m.cut?'　已斩':'')+'</p><b>'+esc(q.stem)+'</b>'+(m.note?'<div class="pre writing">'+esc(m.note)+'</div>':'')+'<div class="line wrap">'+btn('peek','查看原题','link compact',id)+btn('note','笔记','link compact',id)+btn('flip',m.fav?'取消收藏':'收藏','link compact',id+'|fav')+(m.doubt?btn('flip','解除存疑','link compact',id+'|doubt'):'')+(m.cut?btn('flip','恢复','link compact',id+'|cut'):btn('single','单题练习','soft compact',id))+'</div></article>'
 }).join('')+'<div class="line center top">'+btn('listPage','上一页','soft',-1,dis(!listPage))+' '+(listPage+1)+' / '+pages+' '+btn('listPage','下一页','soft',1,dis(listPage+1>=pages))+'</div>'
}
function peek(i){
 let q=qid(i);
 openDlg('本册 '+pad(i)+' · '+q.t,'<p class="muted">第 '+q.ch+' 章　'+S[q.s].name+' · '+q.ref+'</p>'+(q.ctx?'<div class="context">'+esc(q.ctx)+'</div>':'')+'<h3>'+esc(q.stem)+'</h3>'+q.opts.map((v,j)=>'<p>'+A[j]+'. '+esc(v)+'</p>').join('')+'<details class="space"><summary>查看原文答案与解析</summary>'+solution(q,q.opts.map((_,j)=>j),{})+'</details>','peek','wideDlg')
}
function statistics(){
 let {ok,bad,done}=summary(),top=groupIds('wrong').sort((a,b)=>stat(b).bad-stat(a).bad).slice(0,8);
 return '<div class="layout"><div class="stack"><section><h2>累计学习</h2>'+tiles([['已学题数',done],['正确率',pc(ok,ok+bad)],['错误率',pc(bad,ok+bad)],['已斩题',groupIds('cut').length]])+meter(done,786)+'<p class="help">累计答对 '+ok+' 次，答错 '+bad+' 次。自评计入成绩，辨析题单独记录。</p></section><section><h3>最近 30 份试卷</h3>'+(D.hist.map((r,j)=>{let t=tally(r);return '<div class="subline"><div><b>'+modes[r.mode]+' · 第 '+r.round+' 轮</b><p>'+new Date(r.end).toLocaleString('zh-CN')+' · '+r.ids.length+' 题</p></div>'+btn('past',pc(t.ok.length,t.total)+' '+ic('chev'),'link',j)+'</div>'}).join('')||'<p class="empty">交卷后可在这里回顾成绩</p>')+'</section></div><div class="stack"><section><h3>最近七天</h3>'+week()+'</section><section><h3>高频错题</h3>'+(top.map(i=>'<div class="subline">'+btn('peek',pad(i)+' · '+short(qid(i).ch),'link',i)+'<small>'+stat(i).bad+' 次</small></div>').join('')||'<p class="muted">目前没有错题</p>')+'</section><section><h3>间隔复习</h3><p class="muted">答错后次日复习，连续答对后间隔延长至 3、7、14、30 天。</p>'+btn('pool','到期复习 · '+groupIds('due').filter(i=>!mark(i).cut).length+' 题','soft wide','due')+'</section></div></div>'
}
function colorHex(p){
 const L=p.l/100, a=p.s/100*Math.min(L,1-L);
 return '#'+[0,8,4].map(n=>{let k=(n+p.h/30)%12;return Math.round(255*(L-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}).join('')
}
function setColor(hex){
 let [a,b,c]=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255);
 let mx=Math.max(a,b,c),mn=Math.min(a,b,c),d=mx-mn,l=(mx+mn)/2;
 let hue=d?60*(mx===a?(b-c)/d:mx===b?(c-a)/d+2:(a-b)/d+4):D.pref.h;
 Object.assign(D.pref,{h:Math.round((hue+360)%360),s:Math.round(d?d/(1-Math.abs(2*l-1))*100:0),l:Math.round(l*100)});
 for(let k of ['h','s','l']){let el=$('#'+k);el.value=D.pref[k];el.nextElementSibling.textContent=el.value}
 theme();save()
}
function settings(){
 let p=D.pref;
 let range=(k,n,a,b)=>'<label class="slider"><span>'+n+'</span><input type="range" id="'+k+'" data-slider="'+k+'" min="'+a+'" max="'+b+'" value="'+p[k]+'"><output>'+p[k]+'</output></label>';
 return '<div class="layout"><div class="stack"><section><h2>主题与阅读</h2><div class="themeList">'+pnames.map((t,i)=>btn('theme','<i style="background:'+(i===5?'conic-gradient(#6ccac4,#9696ff,#ff9fba,#ffda8e,#6ccac4)':'hsl('+palettes[i][0]+' 56% '+(i===4?22:62)+'%)')+'"></i>'+t,'themeBtn'+on(p.theme===i),i)).join('')+'</div>'+(p.theme===5?'<div class="custom"><label class="field">背景取色<input type="color" id="customColor" value="'+colorHex(p)+'"></label>'+range('h','色相',0,360)+range('s','饱和度',0,100)+range('l','背景明度',0,100)+'</div>':'')+
 cb('flow','流光背景',p.flow,'1','field')+range('power','强度',0,100)+range('speed','速度',1,100)+'<p class="help">开启专注模式或系统减少动态效果时停止流动。</p><label class="field">题目字号'+select('font',{17:'标准',19:'大号',22:'特大'},p.font)+'</label></section><section><div class="spread"><h3>每日目标 · '+p.goal+' 题</h3>'+btn('goal','修改','soft compact')+'</div></section></div><div class="stack"><section><h3>学习备份</h3><p class="muted">进度保存在当前浏览器。迁移设备、更换网址或清除缓存前，请导出备份。</p>'+btn('export',ic('download')+'导出完整备份','primary wide')+btn('import','导入本版备份','soft wide top')+'<p class="help">'+(local?'本地存储已启用':'本地存储不可用')+(db?' · 数据库备份已启用':' · 数据库不可用')+'</p></section><section><h3>关于这套题</h3><p class="muted">《全科医学概论》第 6 版指定章节与四专题，共 786 题。基、实分别对应基础理论与实践原题号。51 道辨析题保留原库选择及订正，供复习参考。</p><p class="help">仅供课程学习。题目和解析沿用所提供的资料，不能据此作出个人诊疗决定。</p>'+btn('logout',ic('logout')+'退出题库','soft')+'</section></div></div>'
}
function note(i){
 openDlg('笔记 · '+pad(i),'<textarea id="noteText" aria-label="学习笔记" placeholder="记下容易混淆的地方…" maxlength="6000">'+esc(mark(i).note)+'</textarea>'+btn('saveNote','保存笔记','primary wide top',i))
}
function flip(i,k){
 let m=D.mark[i]??={};m[k]=!m[k];save();render();
 if(k==='cut')toast(m.cut?'已斩题，后续组卷将排除本题':'已恢复，可重新抽取')
}
function download(name,data,type='application/json'){
 let u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)
}
function csv(){
 const cell=x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';
 let rows=[['本册','原号','章节','小节','题型','共用材料','题干','选项','答案','解析','累计答错','笔记'],...getResults().map(q=>[pad(q.id),q.ref,chName(q.ch),S[q.s].name,q.t,q.ctx||'',q.stem,q.opts.map((v,i)=>A[i]+'. '+v).join('　'),q.ans||A[q.a],q.ex,stat(q.id).bad||0,mark(q.id).note||''])];
 download('全科医学错题_'+day()+'.csv','\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
let incoming=null;
$('#importer').onchange=async e=>{
 let f=e.target.files[0];e.target.value='';if(!f)return;
 try{if(f.size>50e6)throw Error();let v=JSON.parse(await f.text());if(!valid(v))throw Error();incoming=v;openDlg('导入本版备份','<p>备份包含 '+Object.keys(v.stat).filter(i=>v.stat[i].last).length+' 道已学题。导入将覆盖当前浏览器的本版进度。</p><div class="line">'+btn('close','取消','soft grow')+btn('confirmImport','确认导入','primary grow')+'</div>')}
 catch{toast('无法导入，请选择本版导出的 JSON 备份')}
};
function numInput(e){let el=e.target;if(el.value&&el.checkValidity()){D.plan[el.id==='qty'?'n':'mins']=+el.value;save()}updateTotal()}
function refreshList(){listPage=0;$('#listResults').innerHTML=listResults()}
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.slider;
 if(el.id==='customColor'){setColor(el.value);return}
 if(k){D.pref[k]=+el.value;el.nextElementSibling.textContent=el.value;if($('#customColor'))$('#customColor').value=colorHex(D.pref);theme();save();return}
 if(el.id==='chSearch')tree();
 if(el.id==='find'){keyword=el.value;refreshList()}
 if(el.id==='response'&&page==='quiz'&&!D.run.end){let r=D.run;(r.r[r.ids[r.pos]]??={}).x=el.value;save();$('.side').innerHTML=board(r)}
 if(['qty','mins'].includes(el.id)&&page==='setup')numInput(e)
});
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.f,v=el.value;
 if(el.hasAttribute('data-scope')){scopeMap[+el.dataset.scope].forEach(i=>el.checked?drawerSet.add(i):drawerSet.delete(i));syncTree();return}
 if(k==='from'){D.plan.from=$$('[data-f=from]:checked').map(b=>b.value);save();updateTotal()}
 if(k==='mix'||k==='auto'){D.plan[k]=el.checked;save()}
 if(k==='runAuto'){clearTimeout(autoTimer);D.run.auto=D.plan.auto=el.checked;save()}
 if(k==='flow'){D.pref.flow=el.checked;theme();save()}
 if(['pool','special','order'].includes(el.id)){D.plan[el.id]=v;save();updateTotal()}
 if(el.id==='font'){D.pref.font=+v;theme();save()}
 if(el.id==='listCh'){listCh=v;refreshList()}
 if(el.id==='listType'){listType=v;refreshList()}
 if(el.id==='sort'){sorting=v;refreshList()}
 if(el.id==='mode')$('#retryExtra').innerHTML=v==='exam'?minutes(D.plan.mins):'<p class="help">'+modeHints[v]+'</p>';
});
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
 let a=b.dataset.a,v=b.dataset.v,n=+v,p=D.plan,r=current(),i=r?.ids[r.pos],q=qid(i);
 if(a==='refresh'){location.reload();return}
 if(a==='eye'){let field=$('#pass');field.type=field.type==='password'?'text':'password';return}
 if(!logged||stale)return;
 if(a!=='opt')clearTimeout(autoTimer);
 if(r?.deadline&&!r.end&&Date.now()>=r.deadline){tick();return}
 switch(a){
  case 'go':past=null;go(v);break;
  case 'close':closeDlg();break;
  case 'menu':openDlg('知学题库',nav(),'menu','drawer');break;
  case 'logout':try{sessionStorage.removeItem(loginKey)}catch{}login();break;
  case 'resume':past=null;go(D.run?.end?'result':D.run?'quiz':'setup');break;
  case 'quick':{let config={...defaults(),n:10,qty:'10',mix:p.mix,auto:p.auto};begin(sample(pool(config),config),config);break}
  case 'combine':go('setup');picker();break;
  case 'chapter':useScope(chIds(n));break;
  case 'part':useScope(secIds(n));break;
  case 'sectionType':{let [s,t]=v.split('|');useScope(secIds(+s).filter(i=>qid(i).t===t));break}
  case 'chapterType':{let [c,t]=v.split('|');useScope(chIds(+c).filter(i=>qid(i).t===t));break}
  case 'type':useScope(ids(Q.filter(q=>q.t===v)));break;
  case 'crossAll':useScope(X.flatMap(x=>x.items.map(y=>y[0])));break;
  case 'cross':case 'crossMix':useScope([...X[n].items.map(x=>x[0]),...(a==='crossMix'?chIds(C[n+7].id):[])]);break;
  case 'pool':useScope(all,[v]);break;
  case 'presetScope':p.ids=ids(Q.filter(q=>({all:true,obj:!!q.opts.length,sub:!q.opts.length,clinic:q.ch>=14})[v]));save();render();break;
  case 'picker':picker();break;
  case 'category':selectedCat=v;$$('[data-a=category]').forEach(z=>z.classList.toggle('on',z===b));tree();break;
  case 'expand':{let open=$$('#tree details').some(d=>!d.open);$$('#tree details').forEach(d=>d.open=open);b.textContent=open?'收起全部':'展开全部';break}
  case 'visibleAll':scopeMap[0].forEach(i=>drawerSet.add(i));syncTree();break;
  case 'clearAll':drawerSet.clear();syncTree();break;
  case 'pickOK':p.ids=uniq([...drawerSet]);save();closeDlg();render();break;
  case 'resetPlan':D.plan=defaults();save();render();break;
  case 'mode':p.mode=v;save();render();break;
  case 'qty':p.qty=v;if(+v)p.n=+v;save();render();if(v==='custom')$('#qty').select();break;
  case 'savePlan':if(!numberOK('#qty')||!numberOK('#mins')||!p.ids.length){toast('请检查范围、题量与时间');break}
   openDlg('保存常用方案','<input id="planName" maxlength="36" placeholder="方案名称" value="组合练习 '+(D.saved.length+1)+'">'+btn('saveNamed','保存方案','primary wide top'));break;
  case 'saveNamed':{let name=$('#planName').value.trim();if(!name){toast('请输入名称');break}D.saved.unshift({name,plan:clone(p)});save();closeDlg();render();break}
  case 'applyPlan':D.plan=clone(D.saved[n].plan);save();render();toast('已套用方案');break;
  case 'deletePlan':D.saved.splice(n,1);save();render();break;
  case 'start':if(numberOK('#qty')&&numberOK('#mins'))begin(sample(pool(),p),p);break;
  case 'replace':{let temp=pending;complete(true);pending=null;past=null;launch(temp.arr,temp.p,temp.round);break}
  case 'prev':move(r.pos-1);break;
  case 'next':move(r.pos+1);break;
  case 'card':openDlg('本次作答',board(r),'card','cardDlg');{let g=$('.numbers',modal),cur=$('.current',g);g.scrollTop=cur.offsetTop-g.clientHeight/2}break;
  case 'jump':move(n);break;
  case 'focus':focusMode=!focusMode;render();break;
  case 'fontsize':D.pref.font=({17:19,19:22,22:17})[D.pref.font]||17;save();theme();break;
  case 'opt':{
   if(performance.now()<runGuard||r.end||r.r[i]?.k||r.mode==='study')break;
   let ans=r.r[i]??={};ans.p=n;
   if(r.mode==='fast')grade();else{save();render()}break}
  case 'confirmPick':grade();break;
  case 'reveal':(r.r[i]??={}).reveal=true;save();render();break;
  case 'self':case 'read':if(!r.r[i]?.k&&r===D.run){record(r,i,a==='read'?'deb':v);if(r.end)archive(r);save();render();if(r.end){let j=r.ids.findIndex(id=>!qid(id).opts.length&&!r.r[id]?.k);if(j>=0)move(j);else toast('主观题自评完成')}}break;
  case 'reset':if(!r.end){rollback(r,i);save();render();toast('已撤回本次作答')}break;
  case 'mark':if(v==='note')note(i);else flip(i,v);break;
  case 'note':note(n);break;
  case 'saveNote':(D.mark[n]??={}).note=$('#noteText').value.trim();save();closeDlg();render();toast('笔记已保存');break;
  case 'flip':{let [i,k]=v.split('|');flip(+i,k);break}
  case 'finish':checklist();break;
  case 'submit':past=null;complete();break;
  case 'report':if(page==='home')past=null;go('result');break;
  case 'review':past=past||D.run;past.pos=n;go('review');break;
  case 'past':past=D.run?.start===D.hist[n].start?D.run:D.hist[n];go('result');break;
  case 'retry':{let from=past||D.run,arr=retrySets(from)[$('#retry').value].filter(i=>!mark(i).cut);if(!numberOK('#mins')){$('#mins').reportValidity();break}
   let plan={...p,mode:$('#mode').value,mins:+($('#mins')?.value||p.mins),qty:'all',mix:from.mix,auto:p.auto};let round=from.round+1;begin(sample(arr,plan),plan,round);break}
  case 'restoreAll':openDlg('恢复全部已斩题','<p>恢复后，这些题将可以再次抽到。</p>'+btn('restoreOK','确认恢复','primary wide'));break;
  case 'restoreOK':groupIds('cut').forEach(i=>D.mark[i].cut=false);save();closeDlg();render();break;
  case 'listUse':{let arr=ids(getResults());if(arr.length)useScope(arr);else toast('没有符合条件的题目');break}
  case 'listPage':listPage+=n;$('#listResults').innerHTML=listResults();window.scrollTo(0,0);break;
  case 'peek':peek(n);break;
  case 'single':begin([n],{...p,mode:'normal'});break;
  case 'diagram':openDlg('第 389 题 · 家系图','<div class="picScroll"><img src="'+BOOK.pic+'" alt="家系图"></div><p>'+qid(389).cap+'</p>','picture','wideDlg');break;
  case 'csv':csv();break;
  case 'goal':openDlg('每日目标','<label>每天计划学习多少题？<input id="goal" type="number" inputmode="numeric" min="1" max="786" required value="'+D.pref.goal+'"></label>'+btn('goalOK','保存','primary wide top'));break;
  case 'goalOK':if($('#goal').reportValidity()){D.pref.goal=+$('#goal').value;save();closeDlg();render()}break;
  case 'theme':D.pref.theme=n;theme();save();render();break;
  case 'export':download('全科医学第6版_学习备份_'+day()+'.json',JSON.stringify(D));break;
  case 'import':$('#importer').click();break;
  case 'confirmImport':if(incoming){D=incoming;incoming=null;past=null;theme();save();go('home');toast('已恢复学习记录')}break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.repeat||modal.open||!logged||!['quiz','review'].includes(page)||e.altKey||e.metaKey||e.ctrlKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 let k=e.key.toUpperCase();
 if(k==='ARROWLEFT'||k==='ARROWRIGHT'){e.preventDefault();move(current().pos+(k==='ARROWLEFT'?-1:1))}
 else if(/^[ABCDE]$/.test(k))$$('.option')[A.indexOf(k)]?.click()
});
window.addEventListener('resize',()=>{if(dialogKind==='menu'&&window.innerWidth>900)closeDlg()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();getNotice()}});
async function init(){
 await loadProgress();theme();
 try{logged=sessionStorage.getItem(loginKey)==='yes'}catch{}
 if(logged){go('home');getNotice()}else login();
 tick();setInterval(tick,1000);setInterval(getNotice,30000)
}
// The course emblem pairs a tilted clinical notebook with a stethoscope laid over its cover.
function art(){
return `<svg class="emblem" viewBox="0 0 380 295" fill="none" aria-hidden="true">
<defs>
 <linearGradient id="paper" x1="0" x2="1" y2="1"><stop stop-color="#fcfffe"/><stop offset="1" stop-color="#b5dbff"/></linearGradient>
 <linearGradient id="tube" x1=".2" y1=".1" x2=".8" y2=".9"><stop stop-color="#312c83"/><stop offset=".6" stop-color="#484bbc"/><stop offset="1" stop-color="#202876"/></linearGradient>
 <linearGradient id="aqua" x1="0" x2="1" y2="1"><stop stop-color="#a5f5e7"/><stop offset="1" stop-color="#5bb8d4"/></linearGradient>
 <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="white" opacity=".4"/></pattern>
</defs>
<circle cx="193" cy="159" r="134" fill="white" opacity=".09"/><circle cx="193" cy="159" r="144" stroke="white" opacity=".26" stroke-dasharray="2 6"/>
<path d="M13 83h98v87H13zm253 65h111v77H266z" fill="url(#dots)"/>
<path d="M4 197h53l9-11 12 28 13-65 13 55 10-7h38m108-82h32l7-10 12 23 12-45 9 32h43" stroke="#c2fff3" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round"/>
<g transform="rotate(-14,183,155)">
<rect x="101" y="53" width="154" height="205" rx="14" fill="#232977" opacity=".3"/>
<rect x="100" y="48" width="154" height="205" rx="14" fill="#213784"/>
<rect x="107" y="51" width="143" height="197" rx="10" fill="#e1f0fb"/>
<path d="M116 241h129m-127 4h121" stroke="#81acdf" stroke-width="1.4"/>
<path d="M131 225v40l8-6 8 6v-40" fill="#f99b83"/>
<rect x="101" y="39" width="154" height="198" rx="13" fill="url(#paper)"/>
<path d="M114 39h8v198h-8q-13 0-13-13V52q0-13 13-13Z" fill="url(#aqua)"/>
<path d="M122 40v196" stroke="#fff" stroke-width="2"/>
<g stroke="#6987cc" stroke-linecap="round" stroke-width="3" opacity=".45"><path d="M141 185h76m-76 11h87m-87 11h52"/></g>
<rect x="140" y="62" width="41" height="41" rx="10" fill="#526ed1"/><path d="M160.5 71v23M149 82.5h23" stroke="white" stroke-width="7"/>
</g>
<g stroke-linejoin="round" stroke-linecap="round">
<path d="M207 133c-15 38-2 94 55 96 59 2 75-78 17-81-34-2-36 32-31 43" stroke="#273c9b" stroke-opacity=".18" stroke-width="15" transform="translate(1 6)"/>
<path d="M207 133c-15 38-2 94 55 96 59 2 75-78 17-81-34-2-36 32-31 43" stroke="url(#tube)" stroke-width="13"/>
<path d="M204 136c-14 37-1 88 56 90 59 2 72-74 19-81-31-3-37 32-34 46" stroke="#829aff" stroke-opacity=".65" stroke-width="2.6"/>
<g transform="rotate(19 207 133)">
<path d="M188 39c-24-12-32 4-27 29l6 32q4 28 40 34 36-6 40-34l6-32c5-25-3-41-27-29" stroke="#35438d" stroke-width="9"/>
<path d="M188 39c-24-12-32 4-27 29l6 32q4 28 40 34 36-6 40-34l6-32c5-25-3-41-27-29" stroke="#e6f5ff" stroke-width="5"/>
<path d="M165 88q2 39 42 46 40-7 42-46" stroke="url(#tube)" stroke-width="12"/>
<path d="M180 36l10 4m44-4-10 4" stroke="#292e7a" stroke-width="13"/><path d="M182 34l7 3m43-3-7 3" stroke="#687edd" stroke-width="3"/>
<path d="M207 130v14" stroke="#343389" stroke-width="16"/>
</g>
<circle cx="249" cy="193" r="26" fill="#243575"/><circle cx="249" cy="190" r="24" fill="url(#paper)" stroke="#fff" stroke-width="2"/><circle cx="249" cy="190" r="17.8" fill="#76c8d9" stroke="#537fb3" stroke-width="2"/><circle cx="249" cy="190" r="10" fill="url(#aqua)"/>
<path d="M336 172v25m-12.5-12.5h25M57 70v18m-9-9h18" stroke="#a8f7e6" stroke-width="6"/>
<path d="M66 234v10m-5-5h10M307 42v14m-7-7h14" stroke="#fff" stroke-width="3"/>
</g></svg>`
}
init();
