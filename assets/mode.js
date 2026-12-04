// 첫 방문은 밝은 모드, 버튼으로 고른 모드는 기억한다.
(()=>{const r=document.documentElement,k='benearte-mode';let m=null;try{m=localStorage.getItem(k)}catch(e){}
if(m==='light'||m==='dark')r.dataset.mode=m;
const isDark=()=>r.dataset.mode==='dark';
addEventListener('DOMContentLoaded',()=>{const b=document.querySelector('.mode'),t=document.querySelector('meta[name=theme-color]');
const show=()=>{const dk=isDark();b.textContent=dk?'밝은 모드':'다크 모드';b.setAttribute('aria-label',(dk?'밝은':'다크')+' 모드로 바꾸기');t.content=dk?'#131715':'#f3f3ef'};
b.hidden=false;show();
b.addEventListener('click',()=>{r.dataset.mode=isDark()?'light':'dark';try{localStorage.setItem(k,r.dataset.mode)}catch(e){}show()})})})();
