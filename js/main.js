const $=(s,c=document)=>[...c.querySelectorAll(s)];
$('.mb').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
let fs=100;$('[data-fs]').forEach(b=>b.onclick=()=>{fs=Math.min(130,Math.max(85,fs+ +b.dataset.fs*10));document.documentElement.style.fontSize=fs+'%'});
$('[data-hc]').forEach(b=>b.onclick=()=>{document.body.classList.toggle('hc');localStorage.hc=document.body.classList.contains('hc')?1:''});
if(localStorage.hc)document.body.classList.add('hc');
const sl=$('.sl'),dt=$('.dots i');let i=0;function go(n){i=(n+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k==i));dt.forEach((d,k)=>d.classList.toggle('on',k==i))}
if(sl.length){dt.forEach((d,k)=>d.onclick=()=>go(k));go(0);setInterval(()=>go(i+1),5000)}
$('.tabs button').forEach(b=>b.onclick=()=>{$('.tabs button').forEach(x=>x.classList.toggle('on',x==b));$('.ed').forEach(e=>e.hidden=b.dataset.f!='todos'&&e.dataset.s!=b.dataset.f)});
const q=document.getElementById('q');if(q)q.oninput=()=>$('.ic').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q.value.toLowerCase()));
$('form').forEach(f=>f.onsubmit=e=>e.preventDefault());