/* Optional site feedback widget, loaded on every Blender page. */
(function(){
  try {
    if (location.hostname !== 'openlearn-eg26.github.io') return;
    var base = '/blender/';
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = base + 'site-feedback.css?v=20270102-1';
    document.head.appendChild(css);
    var script = document.createElement('script');
    script.type = 'module';
    script.src = base + 'site-feedback.js?v=20270102-1';
    document.head.appendChild(script);
  } catch (_) {}
})();

/* Anonymous visit counter. No cookies, no personal data stored by this site. */
(function(){try{
if(navigator.doNotTrack==='1'||location.hostname!=='openlearn-eg26.github.io')return;
var B='https://abacus.jasoncameron.dev/hit/oln-bl-ed5f3abf2eb1/';
var q=Promise.resolve();function hit(k){q=q.then(function(){return fetch(B+k,{mode:'cors',keepalive:true}).catch(function(){});});}
var slug=(location.pathname.replace(/^\/blender\/(lessons\/)?/,'').replace(/\.html$/,'')||'home').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase().slice(0,40)||'home';
hit('p-'+slug);
var first=false;try{if(!sessionStorage.getItem('oln_v')){sessionStorage.setItem('oln_v','1');first=true;}}catch(e){first=true;}
if(first){var d=new Date().toISOString().slice(0,10).replace(/-/g,'');hit('visits');hit('d-'+d);}
}catch(e){}})();
