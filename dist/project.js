const header=document.querySelector('[data-header]');
const menu=document.querySelector('[data-menu]');
const nav=document.querySelector('nav');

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
  document.body.classList.remove('menu-open');
});

const video=document.querySelector('[data-hls-src]');
if(video){
  const source=video.dataset.hlsSrc;
  if(video.canPlayType('application/vnd.apple.mpegurl')){
    video.src=source;
  }else if(window.Hls&&Hls.isSupported()){
    const hls=new Hls({enableWorker:true,startLevel:-1});
    hls.loadSource(source);
    hls.attachMedia(video);
  }else{
    video.insertAdjacentHTML('afterend','<p class="video-fallback">当前浏览器无法播放此视频，请尝试使用最新版浏览器。</p>');
  }
}
