import{D as e,Y as t}from"./CanvasPool-7KKmLlPm.js";import{o as n}from"./view-tick-api-DRI3Vt82.js";import{n as r}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import{n as i}from"./CanvasRenderer-L9bthFL5.js";import"./src-DklFogWe.js";import{a,i as o,n as s,r as c,t as l}from"./valley-artworks-XAa19sag.js";import{l as u,n as d,o as f,t as p}from"./shared-B_G-Wf6c.js";import{t as m}from"./daylight-shader-C-z0xPvN.js";var h=[`low`,`medium`,`high`];function g(e=`medium`){return{level:e}}function _({random:e}){let t=y.map(({reach:t,count:n})=>({reach:t*e.between(.8,1.2),count:n,phase:e.between(0,2*Math.PI)})),n=S(e),r=new Float32Array(131072);return s(),{heights:r,heightAt:i,riverAt:o};function i(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,o=t-r,s=a(n,r)*(1-i)+a(n+1,r)*i,c=a(n,r+1)*(1-i)+a(n+1,r+1)*i;return s*(1-o)+c*o}function a(e,t){return r[(t&511)*256+(e&255)]}function o(e){let n=128;for(let r=0;r<t.length;r++)n+=t[r].reach*Math.sin(e/512*2*Math.PI*t[r].count+t[r].phase);return n}function s(){for(let e=0;e<512;e++){let t=o(e);for(let i=0;i<256;i++){let a=C(n,i,e),o=Math.abs(i-t);o=Math.min(o,256-o),o+=9*(Math.min(1,a)-.6);let s=E(9,78,o),c=.9+.055*o+3*a,l=s*(6+84*a),u=E(4,10,o);r[e*256+i]=v+(T(c+l)-v)*u}}}}var v=-2.5,y=[{reach:20,count:1},{reach:9,count:3},{reach:3.5,count:5}],b=5,x=64;function S(e){return Array.from({length:b},(t,n)=>{let r=x/2**n,i=256/r,a=512/r,o=new Float32Array(i*a*2);for(let t=0;t<o.length;t+=2){let n=e.between(0,2*Math.PI);o[t]=Math.cos(n),o[t+1]=Math.sin(n)}return{cellSize:r,columns:i,rows:a,slopes:o}})}function C(e,t,n){let r=16*w(e[1],t+11,n+5),i=16*w(e[1],t+7,n+19),a=0,o=.66,s=1;for(let c=0;c<e.length;c++){let l=1-Math.min(1,2.1*Math.abs(w(e[c],t+r,n+i))),u=l*l*s;a+=u*o,s=Math.min(1,.12+1.5*u),o*=.46}return a}function w({cellSize:e,columns:t,rows:n,slopes:r},i,a){let o=i/e,s=a/e,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=c&t-1,p=c+1&t-1,m=(l&n-1)*t,h=(l+1&n-1)*t,g=r[(m+f)*2]*u+r[(m+f)*2+1]*d,_=r[(m+p)*2]*(u-1)+r[(m+p)*2+1]*d,v=r[(h+f)*2]*u+r[(h+f)*2+1]*(d-1),y=r[(h+p)*2]*(u-1)+r[(h+p)*2+1]*(d-1),b=u*u*u*(u*(u*6-15)+10),x=d*d*d*(d*(d*6-15)+10);return(g+(_-g)*b)*(1-x)+(v+(y-v)*b)*x}function T(e){return 56*(1-Math.exp(-e/56))}function E(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function D({random:e}){let t=_({random:e}),n=e.between(0,512),r=t.riverAt(n),i=C(r,n,0),a=S(),o=0,s=0,c=0,l=0,u=.5,d=.45,f=.4,p=e.between(0,500),m,h=e.between(.12,.3),g=!0,v=[0,0,0];return b(),{land:t,sun:v,get x(){return r},get y(){return i},get z(){return n},get heading(){return a},get pitch(){return o},get bank(){return s},get dayTime(){return h},set dayTime(e){h=e,b()},get speed(){return u},set speed(e){u=e},get cloud(){return d},set cloud(e){d=e},get haze(){return f},set haze(e){f=e},get windSeconds(){return p},get steering(){return m},set steering(e){m=e},update(e){let t=e/1e3;p+=t,y(t),x(t)}};function y(e){h+=(g?e:-e)/ee,h>=1&&(g=!1),h<=0&&(g=!0),h=Math.max(0,Math.min(1,h)),b()}function b(){let e=k+h*(Math.PI-2*k),t=Math.hypot(Math.cos(e),.8*Math.sin(e),te);v[0]=-Math.cos(e)/t,v[1]=.8*Math.sin(e)/t,v[2]=te/t}function x(e){let d=e*ne*u,f=m===void 0?oe(1.1*M(S()-a),1):m;c+=(f*re*Math.min(1,2*u)-c)*j(e,.7),a=M(a+c*e),s+=(c*.85-s)*j(e,.5),r+=Math.sin(a)*d,n+=Math.cos(a)*d;let p=(C(r,n,a)-i)*.8;l+=(p-l)*j(e,.6),i=Math.max(t.heightAt(r,n)+ae,ae,i+l*e),o+=(oe(.028*l,.3)-.07-o)*j(e,.6)}function S(){let e=t.riverAt(n+A)-r;return Math.atan2(e-Math.round(e/256)*256,A)}function C(e,n,r){let i=0;for(let a=0;a<=32;a+=4)i=Math.max(i,t.heightAt(e+Math.sin(r)*a,n+Math.cos(r)*a));return i+ie}}var O={id:`valley-flight`,create:D},ee=150,k=-.06,te=.95,ne=18,re=.5,A=34,ie=9,ae=4;function j(e,t){return 1-Math.exp(-e/t)}function oe(e,t){return Math.max(-t,Math.min(t,e))}function M(e){return e-Math.round(e/(2*Math.PI))*2*Math.PI}var N=.46;function P(e){let t=[0,0,1],n=[1,0,0],r=[0,1,0];return{forward:t,right:n,up:r,aim(){let{heading:i,pitch:a,bank:o}=e,s=Math.sin(i),c=Math.cos(i),l=Math.sin(a),u=Math.cos(a),d=Math.sin(o),f=Math.cos(o);F(t,s*u,l,c*u),F(n,c*f+s*l*d,-u*d,-s*f+c*l*d),F(r,c*d-s*l*f,u*f,-s*d-c*l*f)}}}function F(e,t,n,r){e[0]=t,e[1]=n,e[2]=r}function I(e,t,n){e.cursor=`pointer`;let i=e=>{n.steering=Math.max(-1,Math.min(1,(e/t-.5)*2.4))};r({target:e,onPressed:i,onMoved:i,onReleased:()=>{n.steering=void 0}})}function se({flight:e,detail:t,width:r,height:i}){let a=new Uint8Array(L*R*4).fill(255),o=new Uint32Array(a.buffer),s=u({name:`valley-columns`,width:r,height:i,pairs:[`uPixels`],grid:{columns:L,rows:R,cells:a},fragment:_e});I(s.view,r,e);let c=me(),l=[0,0,0],d=[0,0,0],f=[0,0,0],p=[0,0,0],m=0,h=0,g=0,_=0,v=0;return n(s.view,()=>{let e=ce[t()];m=L/e,h=R/e,y();for(let e=0;e<m;e++)b(e);s.setPair(`uPixels`,m,h),s.apply(),s.resendGrid()}),s.view;function y(){let t=e.sun[1],n=he(t,.05,.42),r=he(t,-.1,.1);for(let e=0;e<3;e++)l[e]=H(H(z.zenith[e],B.zenith[e],r),V.zenith[e],n),d[e]=H(H(z.horizon[e],B.horizon[e],r),V.horizon[e],n),f[e]=H(H(z.sunlight[e],B.sunlight[e],r),V.sunlight[e],n),p[e]=H(H(z.shadow[e],B.shadow[e],r),V.shadow[e],n)}function b(t){let{land:n,x:r,y:i,z:a,heading:s,pitch:c,bank:u,sun:f,windSeconds:p}=e,y=h/2/N,b=(t+.5-m/2)/y,C=Math.sin(s)+Math.cos(s)*b,w=Math.cos(s)-Math.sin(s)*b,T=h/2+(Math.tan(c)+Math.tan(u)*-b)*y,E=210-130*e.haze,D=h;for(let e=2;e<le&&D>0;e+=.25+e*.014){let s=r+C*e,c=a+w*e,l=n.heightAt(s,c),u=Math.max(0,Math.ceil(T+(i-Math.max(0,l))/e*y));if(u>=D)continue;l<=0?x(s,c,p):S(s,c,l);let f=Math.round(8*(1-Math.exp(-((e/E)**2))))/8,m=ge(H(g,d[0],f),H(_,d[1],f),H(v,d[2],f));for(let e=u;e<D;e++)o[e*L+t]=m;D=u}let O=f[0]*Math.sin(s)+f[2]*Math.cos(s),ee=m/2+(f[0]*Math.cos(s)-f[2]*Math.sin(s))/O*y,k=T-f[1]/O*y;for(let e=0;e<D;e++){let n=Math.max(0,Math.min(1,(T-e)/(h*.62))),r=Math.min(1,Math.floor(n*ue+de[(e&3)*4+(t&3)])/ue),i=O>.1?Math.hypot(t+.5-ee,e+.5-k)/h:9,a=i<.052?1:.4*Math.floor(4*Math.max(0,1-i/.32)+de[(e&3)*4+(t&3)]-.5)/4;o[e*L+t]=ge(H(H(d[0],l[0],r),255,a),H(H(d[1],l[1],r),236,a),H(H(d[2],l[2],r),176,a))}}function x(e,t,n){let r=c[(Math.floor(t*2+n*3)&63)*64+(Math.floor(e*2+n)&63)],i=.62+(r>.8?.3:.12*r);g=.25*l[0]+.55*i*d[0],_=.35*l[1]+.55*i*d[1],v=.5*l[2]+.55*i*d[2]}function S(t,n,r){let{heights:i}=e.land,a=Math.floor(t),o=Math.floor(n),s=(o&511)*256,l=(o+1&511)*256,u=i[s+(a&255)],d=i[s+(a+1&255)]-u,m=i[l+(a&255)]-u,{sun:h}=e,y=Math.sqrt(1+d*d+m*m),b=(h[1]-h[0]*d-h[2]*m)/y,x=Math.floor(16*Math.max(0,Math.min(1,b)))/16,S=c[(o&63)*64+(a&63)],C=pe(r+5*(S-.5)+(y-1.4)*6),w=.82+.36*S;g=Math.min(255,w*C[0]*(p[0]+f[0]*x)/255),_=Math.min(255,w*C[1]*(p[1]+f[1]*x)/255),v=Math.min(255,w*C[2]*(p[2]+f[2]*x)/255)}}var L=320,R=200,ce={low:4,medium:2,high:1},le=170,ue=9,de=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>(e+.5)/16),z={zenith:[10,10,36],horizon:[44,32,70],sunlight:[30,30,60],shadow:[40,42,78]},B={zenith:[58,72,128],horizon:[236,158,104],sunlight:[250,160,96],shadow:[86,76,104]},V={zenith:[44,104,196],horizon:[176,212,236],sunlight:[226,214,178],shadow:[66,78,104]},fe=[{top:.7,colour:[214,190,138]},{top:7,colour:[112,158,62]},{top:17,colour:[58,104,48]},{top:25,colour:[128,118,70]},{top:35,colour:[138,122,108]},{top:1/0,colour:[244,246,255]}];function pe(e){let t=0;for(;e>fe[t].top;)t++;return fe[t].colour}function me(){return Float32Array.from({length:4096},(e,t)=>{let n=Math.sin(t*127.1+11.7)*43758.5453;return n-Math.floor(n)})}function H(e,t,n){return e+(t-e)*n}function he(e,t,n){return Math.max(0,Math.min(1,(e-t)/(n-t)))}function ge(e,t,n){return(4278190080|n<<16|t<<8|e)>>>0}var _e=`
vec3 paint(vec2 at) {
    return texelFetch(uGrid, ivec2(min(at, 0.99999) * uPixels), 0).rgb;
}
`;function ve({flight:t,detail:r,width:i,height:a}){let o=P(t),s=d({triangleCount:2*G*G+32}),c=new e({children:[s.view]});c.hitArea={contains:(e,t)=>e>=0&&t>=0&&e<i&&t<a},I(c,i,t);let l=new Float32Array(G*G),u=new Float32Array(G*G),f=new Float32Array(G*G),p=new Float32Array(G*G),m=a/2/N,h=0,g=0,_=be[0];return n(c,()=>{o.aim(),_=be[xe(t.sun[1])],s.clear(),v(),y(),b(),s.apply()}),c;function v(){let{forward:e,right:n,up:r}=o;C(0,0,i,a,_.sky);let c=-n[1]/r[1],l=a/2+e[1]/r[1]*m,u=a*.13,d=l-c*i/2,f=l+c*i/2;s.addTriangle(0,d-u,i,f-u,i,a*2,_.skyLow),s.addTriangle(0,d-u,i,a*2,0,a*2,_.skyLow);let[p,h,g]=t.sun,v=p*e[0]+h*e[1]+g*e[2];if(v<.1)return;let y=i/2+(p*n[0]+h*n[1]+g*n[2])/v*m,b=a/2-(p*r[0]+h*r[1]+g*r[2])/v*m,x=a*.06;for(let e=0;e<q;e++){let t=e/q*2*Math.PI,n=(e+1)/q*2*Math.PI;s.addTriangle(y,b,y+Math.cos(t)*x,b+Math.sin(t)*x,y+Math.cos(n)*x,b+Math.sin(n)*x,_.sun)}}function y(){let{forward:e,right:n,up:s}=o;g=W[r()],h=2*Math.floor(U/g)+1;let c=(Math.round(t.x/g)-(h-1)/2)*g,d=(Math.round(t.z/g)-(h-1)/2)*g;for(let r=0;r<h;r++)for(let o=0;o<h;o++){let _=r*h+o,v=c+o*g,y=d+r*g,b=Math.max(0,t.land.heightAt(v,y));l[_]=b;let x=v-t.x,S=b-t.y,C=y-t.z,w=x*e[0]+S*e[1]+C*e[2];p[_]=w,!(w<K)&&(u[_]=i/2+(x*n[0]+S*n[1]+C*n[2])/w*m,f[_]=a/2-(x*s[0]+S*s[1]+C*s[2])/w*m)}}function b(){let e=(h-1)/2;for(let t=e;t>0;t--)for(let n=e;n>0;n--)x(e+t-1,e-n),x(e+t-1,e+n-1),x(e-t,e-n),x(e-t,e+n-1)}function x(e,t){let n=e*h+t,r=n+1,i=n+h,a=i+1;S(n,r,i,l[r]-l[n],l[i]-l[n]),S(r,a,i,l[a]-l[i],l[a]-l[r])}function S(e,n,r,i,a){if(p[e]<K||p[n]<K||p[r]<K)return;let o=Math.max(l[e],l[n],l[r]),c=Math.sqrt(i*i+a*a)/g,d=+(l[e]===0)+ +(l[n]===0)+ +(l[r]===0)>=2,m=d?_.water:o>ye&&c<1.5?_.snow:c>.95?_.rock:_.grass,{sun:h}=t,v=(h[1]*g-h[0]*i-h[2]*a)/Math.sqrt(g*g+i*i+a*a),y=d?1:v>.55?2:+(v>.2);s.addTriangle(u[e],f[e],u[n],f[n],u[r],f[r],m[y])}function C(e,t,n,r,i){s.addTriangle(e,t,n,t,n,r,i),s.addTriangle(e,t,n,r,e,r,i)}}var U=128,W={low:14,medium:7,high:4},G=2*Math.floor(U/W.high)+1,K=.5,ye=31,q=10,be=[{sky:1052728,skyLow:4204640,sun:15757376,water:[1579088,2107496,3162272],grass:[1058864,1587264,2641992],rock:[2629696,4206672,6309992],snow:[4739216,6844592,10002640]},{sky:4219048,skyLow:15769712,sun:16769152,water:[3164304,5793968,14721152],grass:[2115640,4747328,10522688],rock:[4733008,8937560,13666392],snow:[7370928,13672624,16310448]},{sky:4231392,skyLow:9488632,sun:16775360,water:[2119856,3174608,6332656],grass:[2121776,3706936,6862912],rock:[6312008,9468e3,12626056],snow:[9480400,13162736,16777215]}];function xe(e){return e<.03?0:e<.24?1:2}function Se({heights:e}){let n=new Uint16Array(e.length*4);for(let t=0;t<e.length;t++){let r=Math.floor(e[t]);n[t*4]=Te(r),n[t*4+1]=Te(e[t]-r)}return new t({resource:n,width:256,height:512,format:`rgba16float`,alphaMode:`no-premultiply-alpha`,addressMode:`repeat`,scaleMode:`linear`,autoGenerateMipmaps:!0})}var Ce=new Float32Array(1),we=new Uint32Array(Ce.buffer);function Te(e){Ce[0]=e;let t=we[0],n=t>>>16&32768,r=(t>>>23&255)-112;return r<=0?n:n|r<<10|t>>>13&1023}var Ee={numbers:[`uShape`,`uWind`,`uHaze`,`uCloud`],triples:[`uEye`,`uForward`,`uRight`,`uUp`,`uSun`]},De=`
const float HIGHEST = 56.0;

${p}
float landAt(vec2 at) {
    vec2 parts = textureLod(uLand, (at + 0.5) / vec2(256.0, 512.0), 0.0).xy;
    return parts.x + parts.y;
}

// The height of the land round about, blurred. A place that's lower than that gets less light from the sky
float landRound(vec2 at) {
    vec2 parts = textureLod(uLand, (at + 0.5) / vec2(256.0, 512.0), 4.0).xy;
    return parts.x + parts.y;
}

vec3 landNormal(vec2 at, float reach) {
    float x = landAt(at - vec2(reach, 0.0)) - landAt(at + vec2(reach, 0.0));
    float z = landAt(at - vec2(0.0, reach)) - landAt(at + vec2(0.0, reach));
    return normalize(vec3(x, 2.0 * reach, z));
}

float march(vec3 from, vec3 way, float start, float most, int steps) {
    float t = start;
    float last = start;
    float lastGap = 1.0;
    for (int i = 0; i < steps; i++) {
        vec3 at = from + way * t;
        float gap = at.y - landAt(at.xz);
        if (gap < 0.0) {
            // It has just gone under. The ground is between this step and the last
            return mix(last, t, lastGap / (lastGap - gap));
        }
        if (t > most || (way.y > 0.0 && at.y > HIGHEST)) return most + 1.0;
        last = t;
        lastGap = gap;
        t += max(gap * 0.62, 0.05 + 0.006 * t);
    }
    return way.y > 0.0 ? most + 1.0 : t;
}

// How much of the sun reaches a place past the hills, with a soft edge that's wider the farther the hill is
float findShade(vec3 from, float softness, int steps) {
    float light = 1.0;
    float t = 0.5;
    for (int i = 0; i < steps; i++) {
        vec3 at = from + uSun * t;
        if (at.y > HIGHEST) break;
        float gap = at.y - landAt(at.xz);
        light = min(light, softness * gap / t);
        if (light < 0.0) return 0.0;
        t += clamp(gap * 0.8, 0.6 + 0.04 * t, 14.0);
    }
    return light * light * (3.0 - 2.0 * light);
}

vec3 findWay(vec2 at) {
    vec2 place = vec2((at.x - 0.5) * uShape, 0.5 - at.y) * ${(2*N).toFixed(3)};
    return normalize(uForward + uRight * place.x + uUp * place.y);
}
`;function Oe({setNumber:e,setTriple:t},n,r,i){r.aim(),i[0]=n.x,i[1]=n.y,i[2]=n.z,t(`uEye`,i),t(`uForward`,r.forward),t(`uRight`,r.right),t(`uUp`,r.up),t(`uSun`,n.sun),e(`uWind`,n.windSeconds),e(`uHaze`,n.haze),e(`uCloud`,n.cloud)}function ke({flight:e,width:t,height:r}){let i=Se(e.land),a=u({name:`valley-light`,width:t,height:r,...Ee,textures:{uLand:i},fragment:De+m+Ae}),o=P(e),s=[0,0,0];return a.setNumber(`uShape`,t/r),a.view.on(`destroyed`,()=>i.destroy()),I(a.view,t,e),n(a.view,()=>{Oe(a,e,o,s),a.apply()}),a.view}var Ae=`
const float FAR = 230.0;
const float TALLEST_TREE = 1.15;
const float TREE_GAP = 0.52;
const float CLOUD_FOOT = 74.0;
const float CLOUD_TOP = 104.0;

// ---- The sky ----

float noise3(vec3 at) {
    float cell = floor(at.y);
    float part = at.y - cell;
    part = part * part * (3.0 - 2.0 * part);
    vec2 turn = vec2(37.0, 17.0);
    return mix(noise(at.xz + turn * cell), noise(at.xz + turn * (cell + 1.0)), part);
}

float findCloud(vec3 at, bool isFine) {
    float up = (at.y - CLOUD_FOOT) / (CLOUD_TOP - CLOUD_FOOT);
    vec3 place = vec3(at.x + 1.6 * uWind, at.y, at.z + 0.9 * uWind) * 0.028;
    float shape = 0.62 * noise3(place) + 0.26 * noise3(place * 2.6 + 7.0);
    if (isFine) shape += 0.12 * noise3(place * 6.3 + 3.0) + 0.06 * noise3(place * 13.0);
    else shape += 0.09;
    // Flat underneath, and rounded on top
    float room = smoothstep(0.0, 0.16, up) * (1.0 - smoothstep(0.35, 1.0, up));
    return clamp((shape - 1.02 + 0.68 * uCloud + 0.16 * room) * 5.0, 0.0, 1.0) * room;
}

// How much sun gets past the clouds to a place on the ground
float findCloudShade(vec3 at) {
    if (uSun.y < 0.03) return 1.0;
    vec3 over = at + uSun * ((CLOUD_FOOT + 8.0 - at.y) / max(uSun.y, 0.16));
    return 1.0 - 0.82 * smoothstep(0.05, 0.7, findCloud(over, false));
}

vec4 addClouds(vec3 way, float seed) {
    if (way.y < 0.03) return vec4(0.0);
    float from = (CLOUD_FOOT - uEye.y) / way.y;
    float reach = min((CLOUD_TOP - CLOUD_FOOT) / way.y, 150.0);
    float size = reach / 14.0;
    float clear = 1.0;
    vec3 light = vec3(0.0);
    float toSun = dot(way, uSun);
    // Light bends only a little as it passes through a cloud, so the edges near the sun shine
    float shine = 0.42 + 1.9 * pow(max(toSun, 0.0), 10.0) + 0.35 * pow(max(toSun, 0.0), 2.0);
    for (int i = 0; i < 14; i++) {
        vec3 at = uEye + way * (from + size * (float(i) + seed));
        float thick = findCloud(at, true);
        if (thick < 0.01) continue;
        float above = findCloud(at + uSun * 5.0, false) + 0.7 * findCloud(at + uSun * 13.0, false);
        vec3 lit = sunlight * shine * exp(-1.9 * above) * (1.0 - 0.6 * exp(-5.0 * thick)) + skylight * 0.75;
        float kept = exp(-thick * size * 0.16);
        light += clear * (1.0 - kept) * lit;
        clear *= kept;
        if (clear < 0.02) break;
    }
    // Far clouds sink into the haze
    float near = smoothstep(0.03, 0.16, way.y);
    return vec4(mix(findAir(way) * (1.0 - clear), light, near), (1.0 - clear) * near);
}

vec3 findSky(vec3 way, float seed) {
    vec3 colour = findAir(way);
    colour += sunlight * 9.0 * smoothstep(0.99955, 0.99975, dot(way, uSun));
    // Stars come out once the sun has gone
    vec2 spot = way.xz / (way.y + 0.4) * 90.0;
    float star = hash(ivec2(floor(spot)));
    if (star > 0.985) colour += vec3(0.6, 0.7, 0.9) * (1.0 - smoothstep(0.06, 0.30, length(fract(spot) - 0.5))) * (1.0 - smoothstep(-0.05, 0.10, uSun.y)) * (star - 0.985) * 60.0;
    vec4 cloud = addClouds(way, seed);
    return colour * (1.0 - cloud.a) + cloud.rgb;
}

// ---- The land ----

float findForest(vec2 at, float height) {
    float patches = noise(at * 0.075) + 0.45 * noise(at * 0.31);
    return smoothstep(0.52, 0.72, patches) * smoothstep(0.7, 1.8, height) * (1.0 - smoothstep(17.0, 25.0, height + 7.0 * noise(at * 0.19)));
}

// How high the closest tree reaches above the ground here. Each stands at a place of its own in a square, and is a cone
float findTree(vec2 at, float height, out float kind) {
    vec2 square = floor(at / TREE_GAP);
    float best = 0.0;
    kind = 0.0;
    // Nothing much grows on a cliff
    vec2 rise = (vec2(landAt(at + vec2(0.9, 0.0)), landAt(at + vec2(0.0, 0.9))) - height) / 0.9;
    float room = 1.0 - smoothstep(0.7, 1.5, dot(rise, rise));
    if (room <= 0.0) return 0.0;
    for (int i = 0; i < 4; i++) {
        vec2 other = square + vec2(i & 1, i >> 1) - step(fract(at / TREE_GAP), vec2(0.5));
        ivec2 id = ivec2(other);
        float pick = hash(id);
        vec2 foot = (other + 0.25 + 0.5 * vec2(hash(id + 71), hash(id + 133))) * TREE_GAP;
        float grows = findForest(foot, height);
        if (pick > grows * room) continue;
        float tall = TALLEST_TREE * (0.48 + 0.52 * hash(id + 17));
        float off = length(at - foot) / (0.30 * tall);
        float top = tall * (1.0 - off);
        if (top > best) {
            best = top;
            kind = 0.2 + 0.8 * hash(id + 29);
        }
    }
    return best;
}

// Follows a line to the ground, or to the first tree in its way
float findGroundOrTree(vec3 way, float most, out float kind) {
    float t = 1.0;
    float last = 1.0;
    float lastGap = 1.0;
    kind = 0.0;
    for (int i = 0; i < 170; i++) {
        vec3 at = uEye + way * t;
        float ground = landAt(at.xz);
        float gap = at.y - ground;
        bool isAmongTrees = gap < TALLEST_TREE && t < 120.0;
        if (isAmongTrees) gap -= findTree(at.xz, ground, kind);
        if (gap < 0.0) return mix(last, t, lastGap / (lastGap - gap));
        if (t > most || (way.y > 0.0 && at.y > HIGHEST)) return most + 1.0;
        last = t;
        lastGap = gap;
        t += isAmongTrees ? max(gap * 0.30, 0.03 + 0.0022 * t) : max(min(gap * 0.6, max(gap - TALLEST_TREE, 0.12)), 0.04 + 0.004 * t);
    }
    return way.y > 0.0 ? most + 1.0 : t;
}

vec3 addAir(vec3 colour, vec3 way, float far, float shafts) {
    // The air is thicker low in the valley, and more so early and late, when mist lies there
    float mist = mix(0.020, 0.0030, smoothstep(0.0, 0.30, uSun.y)) * (0.2 + 1.6 * uHaze);
    float fall = 0.085;
    float rise = way.y * fall;
    float low = mist * exp(-uEye.y * fall) * (abs(rise) < 1e-4 ? far : (1.0 - exp(-far * rise)) / rise);
    float thick = low + far * (0.0006 + 0.0032 * uHaze);
    vec3 passed = exp(-thick * vec3(0.85, 1.0, 1.22));
    vec3 flat_ = normalize(vec3(way.x, 0.03, way.z));
    vec3 glow = findAir(flat_) * (0.55 + 0.45 * shafts) + sunlight * 0.11 * shafts * pow(max(dot(way, uSun), 0.0), 5.0);
    return colour * passed + glow * (1.0 - passed);
}

vec3 lightLand(vec3 at, vec3 way, float far, float kind, bool isReflected) {
    float ground = landAt(at.xz);
    vec3 normal = landNormal(at.xz, max(0.6, 0.003 * far));
    float open = clamp(0.62 + 0.035 * (ground - landRound(at.xz)), 0.28, 1.0);
    float steep = normal.y;
    float wide = noise(at.xz * 0.13);
    float fine = isReflected ? 0.45 : layers(at.xz * 3.1);
    vec3 own;
    float tree = isReflected ? 0.6 * findForest(at.xz, ground) : kind;
    if (tree > 0.0 && at.y > ground + 0.02 || isReflected && tree > 0.3) {
        own = mix(vec3(0.012, 0.030, 0.012), vec3(0.046, 0.066, 0.018), tree) * (0.75 + 0.5 * wide);
        // Lower branches are in the shade of those above. A tree leans its light a little from the slope that it stands on
        open *= 0.35 + 0.65 * clamp((at.y - ground) / 0.75, 0.0, 1.0);
        normal = normalize(normal + 0.9 * vec3(noise(at.xz * 9.0) - 0.5, 0.25, noise(at.zx * 9.0 + 5.0) - 0.5));
    }
    else {
        // Close by, the ground is rougher than the map of heights can say
        if (!isReflected) {
            float close = 1.0 - smoothstep(20.0, 130.0, far);
            vec2 step_ = vec2(0.09, 0.0);
            float here = layers(at.xz * 2.2);
            normal = normalize(normal + (0.35 + 1.1 * (1.0 - steep)) * (0.35 + 0.65 * close) * vec3(here - layers((at.xz + step_.xy) * 2.2), 0.0, here - layers((at.xz + step_.yx) * 2.2)) / 0.2);
        }
        vec3 grass = mix(vec3(0.075, 0.098, 0.026), vec3(0.165, 0.158, 0.056), 0.6 * wide + 0.5 * fine);
        float bed = noise(vec2(at.y * 1.1 + 3.0 * wide, 0.05 * (at.x + at.z)));
        vec3 rock = mix(vec3(0.105, 0.095, 0.088), vec3(0.245, 0.222, 0.196), 0.55 * fine + 0.45 * bed);
        own = mix(vec3(0.23, 0.20, 0.15), grass, smoothstep(0.15, 0.7, ground + 0.6 * fine));
        own = mix(own, vec3(0.17, 0.145, 0.095), smoothstep(16.0, 27.0, ground + 6.0 * wide));
        own = mix(own, rock, 1.0 - smoothstep(0.56, 0.78, steep + 0.22 * (fine - 0.45)));
        float snow = smoothstep(27.0, 33.0, ground + 9.0 * (wide - 0.5) + 5.0 * (fine - 0.45)) * smoothstep(0.42, 0.60, steep + 0.18 * (fine - 0.45));
        own = mix(own, vec3(0.78, 0.82, 0.88), snow);
    }
    float cloudShade = findCloudShade(at);
    float shade = isReflected ? 0.8 : findShade(at + normal * 0.12 + vec3(0.0, 0.05, 0.0), 14.0, 30);
    vec3 light = sunlight * max(dot(normal, uSun), 0.0) * shade * cloudShade;
    light += skylight * open * (0.55 + 0.45 * normal.y);
    // A little light comes back off the sunny side of the valley
    light += sunlight * vec3(0.035, 0.034, 0.026) * open * max(0.0, uSun.y + 0.2);
    return addAir(own * light * 1.15, way, far, mix(1.0, cloudShade, 0.6));
}

vec3 lightWater(vec3 at, vec3 way, float far, float seed) {
    // Wind ruffles the water in patches, and leaves the rest like glass
    float ruffle = 0.010 + 0.040 * smoothstep(0.45, 0.75, noise(at.xz * 0.16 + 0.12 * uWind));
    vec2 ripple = vec2(noise(at.xz * vec2(2.4, 3.6) + 1.1 * uWind), noise(at.xz * vec2(2.6, 3.3) - 0.9 * uWind + 31.0))
        + 0.6 * vec2(noise(at.zx * 7.3 + 1.7 * uWind), noise(at.zx * 7.9 - 1.5 * uWind + 11.0)) - 0.8;
    vec3 normal = normalize(vec3(ruffle * ripple.x, 1.0, ruffle * ripple.y));
    vec3 back = reflect(way, normal);
    back.y = max(abs(back.y), 0.004);
    float reach = march(at, back, 0.3, 140.0, 56);
    vec3 seen = reach <= 140.0 ? lightLand(at + back * reach, back, reach, 0.0, true) : findSky(back, seed);
    float glance = 0.02 + 0.98 * pow(1.0 - max(-way.y, 0.0), 5.0);
    float depth = max(0.0, -landAt(at.xz));
    vec3 bed = vec3(0.13, 0.115, 0.075) * exp(-depth * vec3(2.3, 1.2, 1.5)) + vec3(0.006, 0.026, 0.028) * (1.0 - exp(-1.4 * depth));
    vec3 light = sunlight * max(uSun.y, 0.0) * findCloudShade(at) + skylight;
    vec3 colour = mix(bed * light, min(seen, vec3(6.0)), glance);
    return addAir(colour, way, far, 1.0);
}

vec3 paint(vec2 screen) {
    readDaylight();
    vec3 way = findWay(screen);
    float seed = hash(ivec2(gl_FragCoord.xy));
    float toWater = way.y < 0.0 ? -uEye.y / way.y : 1e5;
    float most = min(FAR, toWater);
    float kind;
    float far = findGroundOrTree(way, most, kind);
    vec3 colour;
    if (far <= most) colour = lightLand(uEye + way * far, way, far, kind, false);
    else if (toWater < FAR) colour = lightWater(uEye + way * toWater, way, toWater, seed);
    else colour = findSky(way, seed);

    vec2 corner = screen - 0.5;
    return showLight(colour) * (1.0 - 0.35 * dot(corner, corner)) + (seed - 0.5) / 255.0;
}
`;function je({flight:t,detail:r,width:a,height:o}){let s=P(t),c=new Float32Array(X*2),l=new Float32Array(X*2),u=new Float32Array(X),d=[{thickness:o/40,bright:.2},{thickness:o/105,bright:1}].map(({thickness:e,bright:t})=>{let n=f({name:`valley-lines`,lineCount:X,spots:{aFrom:c,aTo:l},facts:{aLight:u},isLight:!0,isSoft:!0,hasRoundEnds:!0,numbers:[`uThickness`,`uBright`],place:Fe});return n.setNumber(`uThickness`,e),n.setNumber(`uBright`,t),n.apply(),n}),p=new i().rect(0,0,a,o).fill(133637),m=new e({children:[p,...d.map(e=>e.view)]});I(m,a,t);let h=new Float32Array(Y*Y),g=new Float32Array(Y*Y),_=new Float32Array(Y*Y),v=o/2/N,y=0;return n(m,()=>{s.aim(),y=0,b(),C(),w();for(let e=0;e<d.length;e++)d[e].showLines(y),d[e].resend(`aFrom`),d[e].resend(`aTo`),d[e].resend(`aLight`)}),m;function b(){let e=Me[r()],n=2*Math.floor(J/e)+1,i=(Math.round(t.x/e)-(n-1)/2)*e,a=(Math.round(t.z/e)-(n-1)/2)*e;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let s=i+o*e,c=a+r*e;x(r*n+o,s-t.x,Math.max(0,t.land.heightAt(s,c))-t.y,c-t.z)}for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=e*n+t;t<n-1&&S(r,r+1),e<n-1&&S(r,r+n)}}function x(e,t,n,r){let{forward:i,right:c,up:l}=s,u=t*i[0]+n*i[1]+r*i[2];_[e]=u,!(u<Ne)&&(h[e]=a/2+(t*c[0]+n*c[1]+r*c[2])/u*v,g[e]=o/2-(t*l[0]+n*l[1]+r*l[2])/u*v)}function S(e,t){if(Math.min(_[e],_[t])<Ne)return;let n=1-Math.max(_[e],_[t])/(J*.95);n>0&&T(h[e],g[e],h[t],g[t],.22+.78*n*n)}function C(){let{forward:e,right:n,up:r}=s,[i,c,l]=t.sun,u=i*e[0]+c*e[1]+l*e[2];if(u<.1)return;let d=a/2+(i*n[0]+c*n[1]+l*n[2])/u*v,f=o/2-(i*r[0]+c*r[1]+l*r[2])/u*v,p=o*.05;for(let e=0;e<12;e++){let t=e/12*2*Math.PI,n=(e+1)/12*2*Math.PI;T(d+Math.cos(t)*p,f+Math.sin(t)*p,d+Math.cos(n)*p,f+Math.sin(n)*p,.8)}}function w(){let e=a/2,n=o/2,r=o*.035;for(let i=-1;i<=1;i+=2){T(e+i*r,n,e+i*r*2.4,n,.9),T(e+i*r,n,e,n+r,.9);let a=Math.cos(t.bank)*i,o=-Math.sin(t.bank)*i;T(e+a*r*4,n+o*r*4,e+a*r*7,n+o*r*7,.6)}let i=a*.94,[s,c]=[o*.2,o*.8];for(let e=0;e<=10;e++){let t=c+(s-c)*e/10;T(i,t,i+a*(e%5==0?.024:.012),t,.5)}let l=c+(s-c)*Math.min(1,t.y/Pe);T(i-a*.008,l,i-a*.03,l-o*.014,.9),T(i-a*.008,l,i-a*.03,l+o*.014,.9)}function T(e,t,n,r,i){y===X||Math.max(e,n)<0||Math.min(e,n)>a||Math.max(t,r)<0||Math.min(t,r)>o||(c[y*2]=e,c[y*2+1]=t,l[y*2]=n,l[y*2+1]=r,u[y]=i,y++)}}var J=120,Me={low:13,medium:7,high:4},Y=2*Math.floor(J/Me.high)+1,X=2*Y*Y+64,Ne=1,Pe=60,Fe=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = aFrom;
    to = aTo;
    width = uThickness;
    colour = vec4(mix(vec3(0.10, 1.0, 0.36), vec3(0.62, 1.0, 0.70), aLight * uBright * 0.6), aLight * uBright);
}
`;function Ie({flight:e,width:t,height:r}){let i=Se(e.land),a=u({name:`valley-weather`,width:t,height:r,...Ee,textures:{uLand:i},fragment:De+Le}),o=P(e),s=[0,0,0];return a.setNumber(`uShape`,t/r),a.view.on(`destroyed`,()=>i.destroy()),I(a.view,t,e),n(a.view,()=>{Oe(a,e,o,s),a.apply()}),a.view}var Le=`
const float FAR = 190.0;

float day;

vec3 findSunlight() {
    return mix(vec3(1.0, 0.50, 0.24), vec3(1.0, 0.95, 0.80), day) * smoothstep(-0.05, 0.10, uSun.y);
}

vec3 findHorizon(vec3 way) {
    vec3 low = mix(vec3(0.24, 0.20, 0.36), vec3(0.92, 0.62, 0.42), smoothstep(-0.05, 0.12, uSun.y));
    float toSun = 0.5 + 0.5 * dot(normalize(way.xz), normalize(uSun.xz));
    low = mix(low * vec3(0.72, 0.76, 1.0), low, toSun);
    return mix(low, vec3(0.74, 0.86, 0.96), day);
}

vec3 findSky(vec3 way) {
    float up = max(way.y, 0.0);
    vec3 zenith = mix(vec3(0.10, 0.13, 0.32), vec3(0.16, 0.42, 0.82), day);
    vec3 colour = mix(findHorizon(way), zenith, pow(min(1.0, up * 1.9), 0.55));
    // A flat sheet of cloud, which slides past overhead
    if (way.y > 0.015) {
        vec2 at = way.xz / (way.y + 0.10) * 1.5 + uEye.xz * 0.012 + vec2(0.02, 0.05) * uWind;
        float cloud = smoothstep(0.86 - 0.62 * uCloud, 1.05 - 0.45 * uCloud, 1.07 * layers(at)) * smoothstep(0.015, 0.14, way.y);
        colour = mix(colour, mix(findHorizon(way), vec3(1.0), 0.65 * day), 0.85 * cloud);
    }
    float toSun = max(dot(way, uSun), 0.0);
    colour += findSunlight() * (0.30 * pow(toSun, 18.0) + 0.45 * pow(toSun, 220.0) + smoothstep(0.9988, 0.9992, toSun));
    return colour;
}

// The ground's own colour, from three textures blended by height and slope
vec3 findGround(vec3 at, vec3 normal) {
    float fine = layers(at.xz * 1.7);
    float wide = noise(at.xz * 0.11);
    vec3 grass = mix(vec3(0.20, 0.36, 0.09), vec3(0.42, 0.52, 0.17), fine) * (0.8 + 0.4 * wide);
    vec3 rock = mix(vec3(0.30, 0.26, 0.23), vec3(0.58, 0.52, 0.45), layers(vec2(at.x + at.z, at.y * 3.0) * 0.6));
    vec3 snow = vec3(0.93, 0.96, 1.0) * (0.9 + 0.15 * fine);
    vec3 sand = vec3(0.72, 0.63, 0.45);
    vec3 colour = mix(sand, grass, smoothstep(0.3, 1.4, at.y + fine));
    colour = mix(colour, rock, 1.0 - smoothstep(0.62, 0.80, normal.y + 0.10 * fine));
    return mix(colour, snow, smoothstep(26.0, 34.0, at.y + 8.0 * wide) * smoothstep(0.45, 0.68, normal.y));
}

vec3 addHaze(vec3 colour, vec3 way, float far) {
    float haze = 1.0 - exp(-pow(far * (0.0035 + 0.014 * uHaze), 1.6));
    return mix(colour, findHorizon(way) + 0.25 * findSunlight() * pow(max(dot(way, uSun), 0.0), 8.0), haze);
}

vec3 lightLand(vec3 at, vec3 way, float far, bool isReflected) {
    vec3 normal = landNormal(at.xz, max(0.7, 0.004 * far));
    float open = clamp(0.72 + 0.03 * (at.y - landRound(at.xz)), 0.45, 1.0);
    float shade = isReflected ? 1.0 : findShade(at + normal * 0.15, 9.0, 22);
    vec3 light = findSunlight() * 1.35 * max(dot(normal, uSun), 0.0) * shade + mix(vec3(0.20, 0.22, 0.38), vec3(0.34, 0.42, 0.54), day) * open;
    return addHaze(findGround(at, normal) * light, way, far);
}

vec3 paint(vec2 screen) {
    day = smoothstep(0.02, 0.42, uSun.y);
    vec3 way = findWay(screen);
    float toWater = way.y < 0.0 ? -uEye.y / way.y : 1e5;
    float most = min(FAR, toWater);
    float far = march(uEye, way, 1.0, most, 90);
    vec3 colour;
    if (far <= most) colour = lightLand(uEye + way * far, way, far, false);
    else if (toWater < FAR) {
        vec3 at = uEye + way * toWater;
        // Two sheets of ripples, which slide across each other
        vec2 ripple = vec2(noise(at.xz * 1.3 + 0.7 * uWind), noise(at.xz * 1.3 - 0.6 * uWind + 40.0)) + vec2(noise(at.zx * 3.1 + 1.1 * uWind), noise(at.zx * 3.1 - uWind + 9.0)) - 1.0;
        vec3 normal = normalize(vec3(0.05 * ripple.x, 1.0, 0.05 * ripple.y));
        vec3 back = reflect(way, normal);
        back.y = abs(back.y);
        float reach = march(at, back, 0.4, 90.0, 34);
        vec3 seen = reach <= 90.0 ? lightLand(at + back * reach, back, reach, true) : findSky(back);
        float glance = 0.12 + 0.88 * pow(1.0 - max(-way.y, 0.0), 4.0);
        vec3 deep = mix(vec3(0.07, 0.09, 0.18), vec3(0.06, 0.26, 0.36), day);
        colour = mix(mix(vec3(0.30, 0.42, 0.34) * (0.3 + 0.7 * day), deep, 1.0 - smoothstep(-1.6, 0.0, landAt(at.xz))), seen, glance);
        colour += findSunlight() * 0.9 * pow(max(dot(back, uSun), 0.0), 380.0);
        colour = addHaze(colour, way, toWater);
    }
    else colour = findSky(way);

    // The glare in the lens, which every picture of the time had to have: rings on a line from the sun through the middle
    float ahead = dot(uSun, uForward);
    if (ahead > 0.2 && march(uEye, uSun, 1.0, FAR, 40) > FAR) {
        vec2 sun = vec2(dot(uSun, uRight), dot(uSun, uUp)) / ahead / 0.46;
        vec2 here = vec2((screen.x - 0.5) * uShape, 0.5 - screen.y) * 2.0;
        float strength = (1.0 - smoothstep(0.4 * uShape, 1.3 * uShape, length(sun))) * smoothstep(-0.03, 0.10, uSun.y);
        vec3 rings = vec3(0.0);
        for (int i = 0; i < 6; i++) {
            float along = 0.55 - 0.42 * float(i);
            float size = 0.05 + 0.055 * float((i * 3) % 5);
            float off = length(here - sun * along) / size;
            rings += (0.6 + 0.4 * cos(vec3(0.0, 2.1, 4.2) + 1.7 * float(i))) * (0.35 * (1.0 - smoothstep(0.94, 1.0, off)) + 0.5 * (1.0 - smoothstep(0.0, 0.10, abs(off - 0.95))));
        }
        colour += strength * findSunlight() * (0.13 * rings + 0.16 * exp(-3.2 * length(here - sun)) + 0.10 * exp(-24.0 * abs(here.y - sun.y)) * exp(-1.6 * abs(here.x - sun.x)));
    }
    return min(colour, 1.0);
}
`;function Re({shareModel:e}){let t=e(O),n=g();return{view:je({flight:t,detail:()=>n.level,width:o.width,height:o.height}),controls:[Z(n,`Lines`,[`Few`,`Some`,`Many`]),Ue(t)],glow:{colour:()=>4063098,brightness:()=>.22}}}function ze({shareModel:e}){let t=e(O),n=g();return{view:ve({flight:t,detail:()=>n.level,width:s.width,height:s.height}),controls:[Z(n,`Triangles`,[`Few`,`Some`,`Many`]),Ue(t)],...$(t)}}function Be({shareModel:e}){let t=e(O),n=g(`high`);return{view:se({flight:t,detail:()=>n.level,width:l.width,height:l.height}),controls:[Z(n,`Pixels`,[`Huge`,`Large`,`Small`]),Q(t)],...$(t)}}function Ve({shareModel:e}){let t=e(O);return{view:Ie({flight:t,width:a.width,height:a.height}),controls:[{kind:`slider`,label:`Haze`,min:0,max:1,value:()=>t.haze,onValueChanged:e=>{t.haze=e}},Q(t)],...$(t)}}function He({shareModel:e}){let t=e(O);return{view:ke({flight:t,width:c.width,height:c.height}),controls:[Q(t),{kind:`slider`,label:`Cloud`,min:0,max:1,value:()=>t.cloud,onValueChanged:e=>{t.cloud=e}}],...$(t,3)}}function Z(e,t,n){return{kind:`choice`,label:t,options:n,index:()=>h.indexOf(e.level),onIndexChanged:t=>{e.level=h[t]}}}function Ue(e){return{kind:`slider`,label:`Speed (all screens)`,min:0,max:1,value:()=>e.speed,onValueChanged:t=>{e.speed=t}}}function Q(e){return{kind:`slider`,label:`Sun (all screens)`,min:0,max:1,value:()=>e.dayTime,onValueChanged:t=>{e.dayTime=t}}}function $(e,t=1.3){let n=()=>Math.max(0,Math.min(1,e.sun[1]/.45));return{glow:{colour:()=>{let e=n();return Math.round(255-75*e)<<16|Math.round(168+44*e)<<8|Math.round(112+143*e)},brightness:()=>t*(.2+.4*n())}}}export{Be as startValleyColumns,ze as startValleyFlat,He as startValleyLight,Re as startValleyLines,Ve as startValleyWeather};