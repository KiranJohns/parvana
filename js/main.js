
document.addEventListener('DOMContentLoaded',function(){
 var burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
 if(burger){burger.addEventListener('click',function(){menu.classList.toggle('open')});}
 var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});},{threshold:.12});
 document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
 var year=document.getElementById('year'); if(year){year.textContent=new Date().getFullYear();}
 var form=document.getElementById('enquiryForm');
 function message(){
   var v=function(id){return document.getElementById(id).value.trim();};
   return 'Hello Parvana Exports,%0A%0AName: '+encodeURIComponent(v('name'))+'%0ABusiness: '+encodeURIComponent(v('business'))+'%0AContact: '+encodeURIComponent(v('contact'))+'%0ACountry: '+encodeURIComponent(document.getElementById('country')?v('country'):'')+'%0AEstimated quantity: '+encodeURIComponent(document.getElementById('quantity')?v('quantity'):'')+'%0AEnquiry type: '+encodeURIComponent(v('type'))+'%0A%0A'+encodeURIComponent(v('message'));
 }
 if(form){
   document.getElementById('sendWhatsApp').addEventListener('click',function(){if(!form.reportValidity())return;window.open('https://wa.me/918281926900?text='+message(),'_blank');});
   document.getElementById('sendEmail').addEventListener('click',function(){if(!form.reportValidity())return;window.location.href='mailto:exportsparvana@gmail.com?subject=Website%20enquiry%20for%20Parvana%20Exports&body='+message();});
 }
});

(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,h=document.querySelector('header'),bar=document.getElementById('prog'),tk=0,pars=[].slice.call(document.querySelectorAll('.par'));
function onS(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;var m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?Math.min(scrollY/m,1):0)+')';h.classList.toggle('stuck',scrollY>8);if(!rm&&scrollY<900)pars.forEach(function(f){f.style.translate='0 '+(-scrollY*f.dataset.s)+'px'})})}
addEventListener('scroll',onS,{passive:true});onS();
var burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
if(burger){burger.addEventListener('click',function(){burger.setAttribute('aria-expanded',menu.classList.contains('open'))});menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}})}
var sl=[].slice.call(document.querySelectorAll('.sl'));if(!sl.length)return;
var dots=[].slice.call(document.querySelectorAll('.dots button')),cap=document.querySelector('.cap'),T=document.getElementById('capT'),S=document.getElementById('capS'),i=0,t;
var C=[['Girls\u2019 Frocks & Occasion Wear','ChibiChic \u00b7 Ezylen'],['Everyday Apparel & Innerwear','Mimi']];
function go(n){i=n;sl.forEach(function(s,k){s.classList.toggle('on',k===n)});dots.forEach(function(d,k){d.classList.remove('on');if(k===n){void d.offsetWidth;d.classList.add('on');d.setAttribute('aria-current','true')}else d.removeAttribute('aria-current')});cap.classList.add('sw');setTimeout(function(){T.textContent=C[n][0];S.textContent=C[n][1];cap.classList.remove('sw')},180)}
function play(){clearInterval(t);if(!rm)t=setInterval(function(){go((i+1)%sl.length)},8500)}
dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);play()})});
document.addEventListener('visibilitychange',function(){document.hidden?clearInterval(t):play()});
go(0);play();
})();

/* Tap a style photo to enlarge it */
(function(){
 var links=document.querySelectorAll('.style a');if(!links.length||!window.HTMLDialogElement)return;
 var d=document.createElement('dialog');d.className='viewer';
 d.innerHTML='<form method="dialog"><button>Close</button></form><img alt="">';
 document.body.appendChild(d);
 var big=d.querySelector('img');
 links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();big.src=a.href;big.alt=a.querySelector('img').alt;d.showModal();});});
 d.addEventListener('click',function(e){if(e.target===d)d.close();});
})();
