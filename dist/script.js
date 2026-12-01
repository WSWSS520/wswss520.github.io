const header=document.querySelector('[data-header]');
const menu=document.querySelector('[data-menu]');
const nav=document.querySelector('nav');
const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('[data-category]')];
const dialog=document.querySelector('[data-dialog]');
const dialogTitle=document.querySelector('[data-dialog-title]');

const hlsVideo=document.querySelector('[data-hls-src]');
if(hlsVideo){
  const source=hlsVideo.dataset.hlsSrc;
  if(hlsVideo.canPlayType('application/vnd.apple.mpegurl')){
    hlsVideo.src=source;
  }else if(window.Hls&&Hls.isSupported()){
    const hls=new Hls({enableWorker:true,startLevel:-1});
    hls.loadSource(source);
    hls.attachMedia(hlsVideo);
  }else{
    hlsVideo.insertAdjacentHTML('afterend','<p class="video-fallback">当前浏览器无法播放此视频，请尝试使用最新版浏览器。</p>');
  }
}

const onScroll=()=>header.classList.toggle('scrolled',window.scrollY>36);
onScroll();
window.addEventListener('scroll',onScroll,{passive:true});

menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'关闭导航':'打开导航');
  document.body.classList.toggle('menu-open',open);
});
nav.addEventListener('click',()=>{
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','打开导航');
  document.body.classList.remove('menu-open');
});

window.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','打开导航');
    document.body.classList.remove('menu-open');
    menu.focus();
  }
});

window.addEventListener('resize',()=>{
  if(window.innerWidth>900&&nav.classList.contains('open')){
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','打开导航');
    document.body.classList.remove('menu-open');
  }
});

filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  const selected=button.dataset.filter;
  cards.forEach(card=>{card.hidden=selected!=='all'&&!card.dataset.category.split(' ').includes(selected)});
}));

document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
  dialogTitle.textContent=button.dataset.project;
  dialog.showModal();
}));
document.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
