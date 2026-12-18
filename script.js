var WA="6281234567890",VIDEO="#",MAPS="https://www.google.com/maps/search/?api=1&query=Serpong+Garden+Village+Parung+Panjang";
var T=[{n:"Cattleya",s:"LT 60 · LB 30 · 6 x 10",p:"300 Jutaan",c:"2.3 jutaan",i:"assets/img-f1ef2e8c73.jpg",d:"assets/img-5cbdc1f4e4.jpg"},{n:"Alexandra",s:"LT 60 · LB 30 · 6 x 10",p:"400 Jutaan",c:"2.5 jutaan",i:"assets/img-fdd5584c6d.jpg",d:"assets/img-491484fe0f.jpg"},{n:"Laurent",s:"LT 72 · LB 36 · 6 x 12",p:"500 Jutaan",c:"2.9 jutaan",i:"assets/img-d5750f4883.jpg",d:"assets/img-fdb0882c9e.jpg"},{n:"Daisy",s:"LT 60 · LB 30 · 6 x 10",p:"300 Jutaan",c:"1.9 jutaan",i:"assets/img-3bd22e040a.jpg",d:"assets/img-673e8e8c5b.jpg"}];
function wl(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t||"Halo, saya ingin menjadwalkan visit ke Serpong Garden Village.")}
document.querySelectorAll(".wl").forEach(function(a){a.href=wl()});
document.getElementById("gm").href=MAPS;document.querySelectorAll(".gmf").forEach(function(a){a.href=MAPS});document.getElementById("vl").href=VIDEO;
(function(){
var st=document.getElementById("cards"),pcs=document.getElementById("pcs"),dt=document.getElementById("pdt");
var PIN='<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
var ARW='<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
function card(t,k){
var p=t.s.split(" · "),lt=p[0].replace("LT ",""),lb=p[1].replace("LB ",""),dm=p[2],mz=(t.n=="Alexandra"||t.n=="Laurent");
var ds=t.n=="Daisy"?"Rumah tumbuh untuk keluarga muda. Mulai dari versi compact, bisa berkembang sesuai kebutuhan keluarga.":"Rumah modern dengan 2 kamar tidur, 1 kamar mandi, dan 1 carport"+(mz?", plus opsi mezzanine":"")+" di Serpong Garden Village.";
return '<article class="pc" data-k="'+k+'"><div class="pim"><img src="'+t.i+'" alt="Tampak depan '+t.n+'" draggable="false"></div><div class="pb"><h3>'+t.n+'</h3><div class="pl">'+PIN+'<span>Serpong Garden Village, Parung Panjang</span></div><div class="pdh">Description</div><p class="pdx">'+ds+'</p><div class="pst3"><div><span>Luas Tanah</span><b>'+lt+' m²</b></div><div><span>Luas Bangunan</span><b>'+lb+' m²</b></div><div><span>Dimensi</span><b>'+dm+'</b></div></div><div class="ppr"><div><span>Plafon</span><b>'+t.p+'</b><em>Cicilan '+t.c+'/bulan</em></div><a class="pgo cek" href="#denah" data-i="'+k+'" title="Cek Detail tipe '+t.n+'">Cek Detail <i>'+ARW+'</i></a></div><a class="pwa" target="_blank" rel="noopener" href="'+wl("Halo, saya tertarik dengan tipe "+t.n)+'">Tanyakan via Whatsapp</a></div></article>'}
st.innerHTML=T.map(card).join("");
var cs=[].slice.call(st.children),N=cs.length,A=0,P=[],tm,hov=0,vis=1,mv=0,RM=matchMedia("(prefers-reduced-motion:reduce)").matches,CL={"-2":"n2","-1":"n1","0":"p0","1":"p1"};
dt.innerHTML=cs.map(function(){return"<i></i>"}).join("");
function go(i,u){A=(i%N+N)%N;
cs.forEach(function(c,k){var o=((k-A+2)%N+N)%N-2;
if(P[k]!==undefined&&Math.abs(o-P[k])>2){c.style.transition="none";c.style.opacity="0";c.className="pc "+CL[o];void c.offsetWidth;c.style.transition="";c.style.opacity=""}else c.className="pc "+CL[o];
P[k]=o;c.setAttribute("aria-hidden",o==0?"false":"true")});
[].forEach.call(dt.children,function(d,k){d.className=k==A?"a":""});if(u)rs()}
function rs(){clearInterval(tm);tm=setInterval(function(){if(!hov&&vis&&!document.hidden&&!RM)go(A+1)},3600)}
function fit(){var m=0;cs.forEach(function(c){m=Math.max(m,c.offsetHeight)});st.style.setProperty("--ph",(m+6)+"px")}
go(0);rs();fit();addEventListener("resize",fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);setTimeout(fit,600);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(pcs);

dt.onclick=function(e){var k=[].indexOf.call(dt.children,e.target);if(k>-1)go(k,1)};
st.addEventListener("click",function(e){var c=e.target.closest(".pc");if(c&&!c.classList.contains("p0")){e.preventDefault();go(+c.dataset.k,1)}});
var x0=null;
pcs.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;hov=1},{passive:true});
pcs.addEventListener("touchend",function(e){if(x0!==null){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(A+(d<0?1:-1),1)}x0=null;hov=0});
pcs.addEventListener("mouseenter",function(){hov=1});pcs.addEventListener("mouseleave",function(){hov=0;x0=null});
pcs.addEventListener("mousedown",function(e){x0=e.clientX;mv=0});
pcs.addEventListener("mouseup",function(e){if(x0!==null){var d=e.clientX-x0;if(Math.abs(d)>10)mv=1;if(Math.abs(d)>40)go(A+(d<0?1:-1),1)}x0=null});
pcs.addEventListener("click",function(e){if(mv){e.preventDefault();e.stopPropagation();mv=0}},true);
})();

document.getElementById("cards").addEventListener("click",function(e){var a=e.target.closest(".cek");if(!a)return;e.preventDefault();tb.children[+a.dataset.i].click();document.getElementById("denah").scrollIntoView({behavior:"smooth",block:"start"})});
var INT=[{"u": "assets/img-9ab8bb69f0.jpg", "a": "Kamar utama"}, {"u": "assets/img-2fb401edf9.jpg", "a": "Kamar anak"}, {"u": "assets/img-0b911f7f33.jpg", "a": "Ruang keluarga"}, {"u": "assets/img-26434ddceb.jpg", "a": "Area mezzanine"}, {"u": "assets/img-42470f08b2.jpg", "a": "Dapur"}, {"u": "assets/img-95d3c7507b.jpg", "a": "Ruang tamu"}, {"u": "assets/img-32cd6c08de.jpg", "a": "Ruang keluarga tampak atas"}];
var tb=document.getElementById("tabs"),dtr=document.getElementById("dtr"),dd=document.getElementById("ddots"),ds=document.getElementById("ds"),dI=0,dN=0,dT,dX=null;
function dgo(i){dI=(i+dN)%dN;dtr.style.transform="translateX(-"+dI*100+"%)";[].forEach.call(dd.children,function(d,k){d.className=k==dI?"a":""});[].forEach.call(dtr.children,function(m,k){m.classList.toggle("on",k==dI)})}
function dauto(){clearInterval(dT);if(dN>1)dT=setInterval(function(){dgo(dI+1)},4000)}
function dset0(t){var L=[{u:t.i,a:"Tampak depan "+t.n},{u:t.d,a:"Denah "+t.n}].concat(INT);if(t.n=="Daisy"){var q=document.querySelectorAll(".stk img");for(var k=1;k<q.length;k++)L.push({u:q[k].src,a:"Daisy "+(k+1)})}var N=L.length,B=[[2,2],[1,2],[1,1],[1,1],[2,1],[1,1],[1,1],[2,1],[2,1]];var G=document.getElementById("dgal");G.className="dgal gal bento";G.innerHTML=L.map(function(x,k){var s=B[k]||((N-k==1&&(N-9)%2==1)?[4,1]:[2,1]);return'<figure class="'+(s[0]==4?"cf":s[0]==2?"c2":"")+(s[1]==2?" r2":"")+(k==1?" dn2":"")+'"><img src="'+x.u+'" alt="'+x.a+'" loading="lazy"><figcaption>'+x.a+'</figcaption></figure>'}).join("")}
function dset(t){var L=[{u:t.i,a:"Tampak depan "+t.n},{u:t.d,a:"Denah "+t.n}];if(t.n=="Daisy"){var q=document.querySelectorAll(".stk img");for(var k=1;k<q.length;k++)L.push({u:q[k].src,a:"Daisy "+(k+1)})}var car=false,g=document.getElementById("dgal");clearInterval(dT);g.classList.remove("row");g.scrollLeft=0;if(!car){g.style.display="";ds.hidden=true;ds.style.display="none";dset0(t);return}g.style.display="none";ds.hidden=false;ds.style.display="";dN=L.length;ds.style.setProperty('--r',1.5);dtr.innerHTML=L.map(function(x,k){return'<img class="'+(k==1?'':'cv')+'" src="'+x.u+'" alt="'+x.a+'">'}).join("");dd.innerHTML=L.map(function(){return"<i></i>"}).join("");ds.classList.remove("one");dtr.style.transition="none";dgo(0);void dtr.offsetWidth;dtr.style.transition="";dauto()}
document.getElementById("dgp").onclick=function(){var g=document.getElementById("dgal");g.scrollBy({left:-g.clientWidth*.6,behavior:"smooth"})};document.getElementById("dgn").onclick=function(){var g=document.getElementById("dgal");g.scrollBy({left:g.clientWidth*.6,behavior:"smooth"})};document.getElementById("dgal").onclick=function(e){var i=e.target.closest("img");if(i){lb.firstElementChild.src=i.src;lb.classList.add("o")}};
function dsetOld(t){var s=[{u:t.i,c:"cv",a:"Tampak depan "+t.n},{u:t.d,c:"",a:"Denah "+t.n}];dN=s.length;var im=new Image();im.onload=function(){ds.style.setProperty('--r',im.naturalWidth/im.naturalHeight)};im.src=s[s.length-1].u;dtr.innerHTML=s.map(function(x){return'<img class="'+x.c+'" src="'+x.u+'" alt="'+x.a+'">'}).join("");dd.innerHTML=s.map(function(){return"<i></i>"}).join("");ds.classList.toggle("one",dN<2);dtr.style.transition="none";dgo(0);void dtr.offsetWidth;dtr.style.transition="";dauto()}
document.getElementById("dpv").onclick=function(){dgo(dI-1);dauto()};document.getElementById("dnx").onclick=function(){dgo(dI+1);dauto()};
dd.onclick=function(e){var k=[].indexOf.call(dd.children,e.target);if(k>-1){dgo(k);dauto()}};
ds.onmouseenter=function(){clearInterval(dT)};ds.onmouseleave=dauto;
ds.addEventListener("touchstart",function(e){dX=e.touches[0].clientX;clearInterval(dT)},{passive:true});
ds.addEventListener("touchend",function(e){if(dX!==null){var d=e.changedTouches[0].clientX-dX;if(Math.abs(d)>40)dgo(dI+(d<0?1:-1));dX=null}dauto()});
T.forEach(function(t,k){var b=document.createElement("button");b.textContent=t.n;b.onclick=function(){dset(t);[].forEach.call(tb.children,function(x){x.classList.remove("a")});b.classList.add("a")};tb.appendChild(b);if(!k)b.click()});
var n=0,st=document.querySelectorAll(".stk img");st=[].slice.call(st);var bz=0;function pos(){st.forEach(function(e,k){e.className="p"+((k-n+3)%3)})}pos();
function nxt(){if(bz)return;bz=1;var o=st[n%3];o.className="out";n=(n+1)%3;st.forEach(function(e,k){if(e!==o)e.className="p"+((k-n+3)%3)});setTimeout(function(){o.style.transition="none";o.className="p2";o.style.opacity=0;void o.offsetWidth;o.style.transition="";o.style.opacity="";bz=0},720)}
document.querySelector(".stk").onclick=nxt;
setInterval(nxt,3800);
var nv=document.getElementById("nv"),mn=document.getElementById("mn");
addEventListener("scroll",function(){nv.classList.toggle("s",scrollY>40)});
document.getElementById("bg").onclick=function(){mn.classList.toggle("o")};mn.onclick=function(){mn.classList.remove("o")};
var lb=document.getElementById("lb");document.querySelectorAll(".gal img,.mv img").forEach(function(i){i.onclick=function(){lb.firstElementChild.src=i.src;lb.classList.add("o")}});lb.onclick=function(){lb.classList.remove("o")};
var mI=0,mR=[].slice.call(document.querySelectorAll(".mv img")),md=[].slice.call(document.querySelectorAll(".mdots i")),mT,mX=null,mq=matchMedia("(max-width:800px)");
function mgo(i){mI=(i+mR.length)%mR.length;mR.forEach(function(e,k){e.classList.toggle("on",k==mI)});md.forEach(function(d,k){d.className=k==mI?"a":""})}
function mau(){clearInterval(mT);mT=setInterval(function(){if(mq.matches)mgo(mI+1)},5000)}
mgo(0);mau();md.forEach(function(d,k){d.onclick=function(){mgo(k);mau()}});
var mv=document.querySelector(".mv");mv.addEventListener("touchstart",function(e){mX=e.touches[0].clientX;clearInterval(mT)},{passive:true});
mv.addEventListener("touchend",function(e){if(mX!==null){var d=e.changedTouches[0].clientX-mX;if(Math.abs(d)>40)mgo(mI+(d<0?1:-1));mX=null}mau()});
document.getElementById("kgo").onclick=function(){var n=document.getElementById("kn"),v=n.value.trim();if(!v){n.classList.add("er");n.focus();return}n.classList.remove("er");var t=document.getElementById("kp").value,k=document.getElementById("kk").value;var a=document.createElement("a");a.href=wl("Halo, saya "+v+". Saya tertarik dengan tipe "+t+". Keperluan: "+k+".");a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()};
document.getElementById("kn").oninput=function(){this.classList.remove("er")};
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)x.target.classList.add("v")})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
