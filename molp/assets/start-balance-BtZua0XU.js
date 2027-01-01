import{o as e}from"./view-tick-api-DRI3Vt82.js";import{n as t}from"./pixi-BUT9Dpbf.js";import"./src-DklFogWe.js";import{t as n}from"./balance-CI2rCi5j.js";import{l as r,t as i}from"./shared-B_G-Wf6c.js";var a=[{colour:15985109,weight:.1},{colour:15323058,weight:.22},{colour:14921023,weight:.5},{colour:15235162,weight:.7},{colour:3114113,weight:.85},{colour:2763589,weight:1.15}];function o({random:e,height:t}){let n=p(e,t),r=n.filter(({first:e})=>e>=0),i=n.filter(({first:e})=>e<0),o=new Float32Array(44),m=new Float32Array(66),h=new Float32Array(11),g=.4,_=0,v=0,y=e.between(6,10),b=0;x();for(let e=0;e<300;e++)C(.02);return E(),{places:o,colours:m,discs:h,get tilt(){return _},get restlessness(){return g},set restlessness(e){g=e},changeBlockAt(e,t){let n=i.find(n=>e>=n.x&&e<n.x+n.width&&t>=n.y&&t<n.y+n.height);n!==void 0&&w(n)},shake(){for(let t of r)t.push=e.between(-1.6,1.6),t.home=e.between(.3,.7);for(let t=0;t<4;t++)w(i[e.nextIndex(11)])},update(t){if(t===0)return;let n=Math.min(t,100)/1e3;v+=n,y-=n*g*2,y<=0&&(y=e.between(6,12),w(i[e.nextIndex(11)]),r[e.nextIndex(r.length)].home=e.between(.3,.7));for(let e=0;e<i.length;e++)i[e].changed=Math.min(1,i[e].changed+n/l);C(n),b=Math.abs(_)>u?b+n:0,b>d&&T(),E()}};function x(){for(let e=0;e<n.length;e++){let{first:t,isSideways:r,share:i,x:a,y:o,width:s,height:c}=n[e];if(t<0)continue;let l=n[t],u=n[t+1];l.x=a,l.y=o,l.width=r?s*i:s,l.height=r?c:c*i,u.x=r?a+l.width:a,u.y=r?o:o+l.height,u.width=r?s-l.width:s,u.height=r?c:c-l.height}}function S(){let e=0;for(let t=0;t<i.length;t++){let{x:n,width:r,height:o,hasDisc:c,paint:l,paintBefore:u,discPaint:d,changed:f}=i[t],p=f*f*(3-2*f),m=a[u].weight*(1-p)+a[l].weight*p,h=c?Math.PI*(s*Math.min(r,o))**2:0;e+=(m*(r*o-h)+a[d].weight*h)*(n+r/2-.5)}return e}function C(e){let t=S(),n=1e-6;for(let e=0;e<r.length;e++){let i=r[e],{share:a}=i;i.share=a+.01,x(),i.help=(S()-t)/.01,i.share=a,(i.help*t>0?a<=c:a>=1-c)&&(i.help=0),n+=i.help*i.help}let i=t/(n+3e-4)*(1-Math.exp(-e*1.6));for(let t=0;t<r.length;t++){let n=r[t],a=n.home+.13*g*Math.sin(v*n.pace+n.phase);n.push*=Math.exp(-e*2.2),n.share+=(a-n.share)*(1-Math.exp(-e*.16))+n.push*e*.6-n.help*i,n.home+=(n.share-a)*(1-Math.exp(-e*.4)),n.share=Math.max(c,Math.min(1-c,n.share))}x(),_=Math.max(-1,Math.min(1,S()/f))}function w(t){t.paintBefore=t.paint,t.changed=0;do t.paint=e.nextIndex(a.length);while(t.paint===t.paintBefore||t.hasDisc&&t.paint===t.discPaint)}function T(){b=0;let e=1/0,t;for(let n of i){let{paint:r,paintBefore:i,changed:o}=n;n.changed=1;for(let i=0;i<a.length;i++){if(i===r||n.hasDisc&&i===n.discPaint)continue;n.paint=i;let a=Math.abs(S());a>=e||(e=a,t={block:n,paint:i})}n.paint=r,n.paintBefore=i,n.changed=o}t!==void 0&&(t.block.paintBefore=t.block.paint,t.block.paint=t.paint,t.block.changed=0)}function E(){for(let e=0;e<i.length;e++){let{x:t,y:n,width:r,height:c,hasDisc:l,paint:u,paintBefore:d,discPaint:f,changed:p}=i[e];o[e*4]=t,o[e*4+1]=n,o[e*4+2]=r,o[e*4+3]=c,h[e]=l?s*Math.min(r,c):0;let g=p*p*(3-2*p);for(let t=0;t<3;t++){let n=16-8*t,r=a[d].colour>>n&255,i=a[u].colour>>n&255;m[e*6+t]=(r+(i-r)*g)/255,m[e*6+3+t]=(a[f].colour>>n&255)/255}}}}var s=.34,c=.17,l=.7,u=.05,d=3.5,f=.035;function p(e,t){let n=[m(e,0,0,1,t)];for(let t=1;t<11;t++){let t=-1;for(let e=0;e<n.length;e++)n[e].first<0&&(t<0||n[e].width*n[e].height>n[t].width*n[t].height)&&(t=e);let r=n[t];r.first=n.length,r.isSideways=r.width>r.height*e.between(.8,1.2),r.share=r.home=e.between(.3,.7);let[i,a]=r.isSideways?[r.width*r.share,r.height]:[r.width,r.height*r.share];n.push(m(e,r.x,r.y,i,a)),n.push(r.isSideways?m(e,r.x+i,r.y,r.width-i,r.height):m(e,r.x,r.y+a,r.width,r.height-a))}return n}function m(e,t,n,r,i){let o=e.nextIndex(a.length);return{x:t,y:n,width:r,height:i,first:-1,isSideways:!1,share:.5,home:.5,pace:e.between(.1,.28),phase:e.between(0,6.28),push:0,help:0,paint:o,paintBefore:o,changed:1,hasDisc:e.next()<.36,discPaint:(o+1+e.nextIndex(a.length-1))%a.length}}function h({model:n,width:i,height:a}){let{view:o,setNumber:s,setTripleList:c,apply:l}=r({name:`balance`,width:i,height:a,fragment:b,numbers:[`uHigh`,`uTilt`,`uWidth`],tripleLists:{uPlaces:11,uSizes:11,uPaints:22}});o.cursor=`pointer`,t({target:o,onPressed:(e,t)=>n.changeBlockAt((e/i-g)/_,(t/i-g)/_)}),s(`uHigh`,a/i),s(`uWidth`,i);let u=new Float32Array(33),d=new Float32Array(33);return e(o,()=>{for(let e=0;e<11;e++)u[e*3]=g+n.places[e*4]*_,u[e*3+1]=g+n.places[e*4+1]*_,u[e*3+2]=n.discs[e]*_,d[e*3]=n.places[e*4+2]*_,d[e*3+1]=n.places[e*4+3]*_;c(`uPlaces`,u),c(`uSizes`,d),c(`uPaints`,n.colours),s(`uTilt`,n.tilt),l()}),o}var g=.035,_=1-2*g,v=.115;function y(e,t){return(t/e-2*g-v)/_}var b=`${i}
/** Paint laid on with a broad, flat brush. */
vec3 lay(vec3 paint, vec2 place, float turn) {
    vec2 brush = turn > 0.5 ? place.yx : place;
    float streak = noise(vec2(brush.x * 5.0, brush.y * 120.0) + turn * 40.0) * 0.6 + noise(vec2(brush.x * 14.0, brush.y * 260.0)) * 0.4;
    return paint * (0.94 + 0.10 * streak);
}

vec3 paint(vec2 at) {
    vec2 place = vec2(at.x, at.y * uHigh);
    float pixel = 1.0 / uWidth;
    vec3 ground = vec3(0.90, 0.86, 0.78) * (0.97 + 0.05 * noise(place * 220.0));
    vec3 colour = ground;
    float shake = 0.0022 * (noise(place * 38.0) - 0.5);
    for (int i = 0; i < 11; i++) {
        vec2 middle = 0.5 * uSizes[i].xy;
        vec2 away = place - uPlaces[i].xy - middle;
        vec2 beyond = abs(away) - middle + 0.0085;
        float edge = length(max(beyond, 0.0)) + min(max(beyond.x, beyond.y), 0.0) - 0.004 + shake;
        if (edge > 0.02) continue;
        float turn = mod(float(i), 2.0);
        // A thin shadow, since each block is a piece of paper stuck on
        colour *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.006, edge - 0.55 * dot(normalize(away + 1e-5), vec2(0.55, 0.83)) * 0.006));
        colour = mix(colour, lay(uPaints[i * 2], place, turn), 1.0 - smoothstep(-pixel, pixel, edge));
        float disc = length(away) - uPlaces[i].z + shake;
        if (uPlaces[i].z > 0.0) colour = mix(colour, lay(uPaints[i * 2 + 1], place, 1.0 - turn), 1.0 - smoothstep(-pixel, pixel, disc));
    }
    // The beam, on its point
    vec3 ink = vec3(0.165, 0.169, 0.271);
    vec2 pivot = vec2(0.5, uHigh - 0.074);
    vec2 from = place - pivot;
    float angle = 0.22 * uTilt;
    vec2 along = vec2(cos(angle), sin(angle));
    vec2 turned = vec2(dot(from, along), dot(from, vec2(-along.y, along.x)));
    float beam = max(abs(turned.x) - 0.36, abs(turned.y) - 0.0038);
    // A weight at each end, which stay the same: what pulls them is the picture
    float ends = min(length(turned - vec2(-0.345, -0.017)), length(turned - vec2(0.345, -0.017))) - 0.0145;
    float point = max(abs(from.x) * 0.86 - (from.y - 0.005) * 0.5, from.y - 0.034);
    float mark = min(min(beam, ends), point);
    return mix(colour, ink, 1.0 - smoothstep(-pixel, pixel, mark));
}
`;function x({random:e}){let{width:t,height:r}=n,i=o({random:e,height:y(t,r)});return{view:h({model:i,width:t,height:r}),controls:[{kind:`slider`,label:`Movement`,min:0,max:1,value:()=>i.restlessness,onValueChanged:e=>{i.restlessness=e}},{kind:`button`,label:`Rearrange`,onPressed:i.shake}],update:i.update}}export{x as startBalance};