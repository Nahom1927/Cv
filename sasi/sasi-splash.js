(function(){if(sessionStorage.getItem("sasi-splash"))return;sessionStorage.setItem("sasi-splash","1");
var dk=window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches;
var d=document.createElement("div");d.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;transition:opacity .6s;background:"+(dk?"#0b1220":"#fff");
d.innerHTML='<img src="sasi/sasi-logo-animated.svg" alt="SASI Developers" style="width:min(92vw,640px)">';
document.body.appendChild(d);setTimeout(function(){d.style.opacity=0;setTimeout(function(){d.remove()},600)},4200);})();
