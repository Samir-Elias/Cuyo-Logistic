import { LOGO_MARK, LOGO_WORD } from '@/data/logo';

// Animación de entrada del inicio: gira el símbolo, se arma el logo y viaja hasta su lugar en el menú.
// Los tiempos están en globals.css ("entrada"). La página ya está cargada y completa debajo.
//
// Se ve cada vez que se abre o se recarga el inicio. No aparece al llegar desde otra página del sitio, al volver atrás
// (si se vio hace menos de media hora), si la persona pidió menos movimiento, ni sin JavaScript.
// Tocar la pantalla, usar la rueda o cualquier tecla la saltea.
//
// El navegador suele cargar la página antes de mostrarla: mientras se escribe la dirección, o en una pestaña de fondo.
// Ahí el telón espera quieto (intro-wait) y la animación arranca recién cuando la página queda a la vista (look).
//
// Un toque hecho con la página tapada no activa el botón que haya debajo (eat). Se compara la hora del toque (down) con
// la hora en que la página queda a la vista (T), porque un celular lento puede atender el toque un segundo después.
// T son 2,2 s desde el comienzo, cuando el telón ya casi no se ve: si cambian los tiempos en globals.css, ajustarlo.
//
// El lugar del logo en el menú se mide desde el principio (aim): en un celular lento, medirlo al despegar llega tarde.
//
// Clases en <html>:  intro-hero  el texto del hero entra cuando se corre el telón
//                    intro-on    telón puesto
//                    intro-wait  telón puesto, a la espera de que la página se vea
//                    intro-fly   el logo ya va hacia el menú
//                    intro-skip  la persona la salteó
const SCRIPT = `(function(){try{
var d=document,c=d.documentElement.classList,k='lc-intro',n=performance.getEntriesByType('navigation')[0],t=n&&n.type,r=d.referrer,seen=0;
try{seen=+sessionStorage.getItem(k)||0}catch(e){}
if(matchMedia('(prefers-reduced-motion: reduce)').matches||(t==='back_forward'&&Date.now()-seen<18e5))return;
if(t!=='reload'&&r&&(r=new URL(r)).host===location.host&&r.pathname!==location.pathname)return;
var out=0,T=1/0,down=null,q=0,ev=['pointerdown','wheel','touchmove','keydown'];
function mark(e){down=e.timeStamp}
function eat(e){if(e.detail&&down!==null&&down<T){e.preventDefault();e.stopPropagation()}}
function end(){T=Math.min(T,performance.now());c.remove('intro-on','intro-wait','intro-fly','intro-skip');off();
setTimeout(function(){removeEventListener('pointerdown',mark,true);removeEventListener('click',eat,true)},1500)}
function off(){ev.forEach(function(e){removeEventListener(e,skip,true)})}
function reveal(){if(!out){out=1;c.add('intro-fly');dispatchEvent(new Event('lc-intro'))}}
function skip(e){if(e.repeat)return;off();if(e.key===' '&&e.timeStamp<T)e.preventDefault();
if(out)return;T=Math.min(T,performance.now()+280);c.remove('intro-hero');c.add('intro-skip');reveal();setTimeout(end,280)}
function aim(){var i=d.querySelector('.intro'),l=i.querySelector('.intro-logo'),n=d.querySelector('.nav-brand .logo'),
b=i.querySelector('.intro-bg'),a=b.getAnimations&&b.getAnimations()[0];
if(a)T=d.timeline.currentTime-a.currentTime+2200;
if(n){var r=n.getBoundingClientRect(),y=l.style;
y.setProperty('--x',r.left+r.width/2-i.clientWidth/2+'px');y.setProperty('--y',r.top+r.height/2-i.clientHeight/2+'px');
y.setProperty('--s',r.width/l.offsetWidth);y.setProperty('--o',1)}}
function look(){if(out)return;if(d.prerendering||(d.hidden&&q++<40))return requestAnimationFrame(look);
c.remove('intro-wait');c.add('intro-hero');setTimeout(function(){reveal();end()},6000);
try{sessionStorage.setItem(k,Date.now())}catch(e){}}
c.add('intro-on');if(d.hidden)c.add('intro-wait');look();
ev.forEach(function(e){addEventListener(e,skip,{capture:true,passive:e!=='keydown'})});
addEventListener('pointerdown',mark,true);addEventListener('click',eat,true);
d.addEventListener('animationstart',function(e){if(out||!/^in-/.test(e.animationName))return;aim();if(e.animationName==='in-fly')reveal()});
d.addEventListener('animationend',function(e){if(e.animationName==='in-fly')end()});
}catch(e){}})()`;

export default function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <div className="intro" aria-hidden="true">
        <div className="intro-bg" />
        <div className="intro-logo" suppressHydrationWarning>
          <div className="in-open">
            <div className="in-mark">
              <svg viewBox="0 0 178 189.75"><path fill="#02a34a" d={LOGO_MARK} /></svg>
            </div>
            <div className="in-bar" />
            <div className="in-word">
              <svg viewBox="200.75 0 482.89 189.75" fill="currentColor"><path d={LOGO_WORD} /></svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
