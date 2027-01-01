import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import{n}from"./pixi-BUT9Dpbf.js";import"./lib-Z3fdNtvF.js";import"./src-DklFogWe.js";import{t as r}from"./flock-CvxgFMbU.js";import{l as i,o as a}from"./shared-B_G-Wf6c.js";var o=2400;function s({random:e,skyWidth:t}){let n=new Float32Array(o*2),r=new Float32Array(o*2),i=Math.ceil((t+2*l)/c)+1,a=Math.ceil((1+2*l)/c)+1,s=new Float32Array(i*a),g=new Float32Array(i*a),_=new Float32Array(i*a),v=new Float32Array(i*a),y=e.between(0,100),b=.5,x=.35,S=0,C=0,w=0,T=0,E=0,D=0,O=0;for(let i=0;i<o;i++){let a=e.between(0,2*Math.PI),o=.24*Math.sqrt(e.next());n[i*2]=t/2+1.5*o*Math.cos(a),n[i*2+1]=.42+.8*o*Math.sin(a),r[i*2]=.2+e.between(-.03,.03),r[i*2+1]=e.between(-.05,.05)}for(let e=0;e<45;e++)A(1/20);return{places:n,speeds:r,get seconds(){return S},get closeness(){return b},set closeness(e){b=e},get restlessness(){return x},set restlessness(e){x=e},get isHawkHere(){return C>0},get hawkX(){return w},get hawkY(){return T},get hawkHeading(){return E},sendHawk(e,n){C<=0&&(w=e<t/2?t+.08:-.08,T=Math.max(.05,n-.25),E=Math.atan2(n-T,e-w)),C=m,D=e,O=n},update(e){if(e===0)return;let t=Math.min(e,50)/1e3;C>0&&k(e,t),A(t)}};function k(e,n){let r=C<h,i=w>-.1&&w<t+.1&&T>-.1;C=Math.max(r&&i?1:0,C-e);let a=r?Math.atan2(-.6,Math.cos(E)>=0?1:-1):Math.atan2(O-T,D-w),o=Math.atan2(Math.sin(a-E),Math.cos(a-E));E+=Math.max(-4.2,Math.min(4.2,o*6))*n,w+=Math.cos(E)*f*n,T+=Math.sin(E)*f*n}function A(e){S+=e,j();let f=S+y,m=t*(.5+.17*Math.sin(f*.23)+.06*Math.sin(f*.61)),h=.42+.12*Math.sin(f*.31+1)+.05*Math.sin(f*.83),v=.0052-.004*b,E=.45+1.5*b,D=.12+1.1*x,O=C>0;for(let y=0;y<o;y++){let o=n[y*2],b=n[y*2+1],x=r[y*2],S=r[y*2+1],C=Math.max(0,Math.min(i-2.001,(o+l)/c-.5)),k=Math.max(0,Math.min(a-2.001,(b+l)/c-.5)),A=Math.floor(C),j=Math.floor(k),M=C-A,N=k-j,P=j*i+A,F=(1-M)*(1-N),I=M*(1-N),L=(1-M)*N,R=M*N,z=s[P],B=s[P+1],V=s[P+i],H=s[P+i+1],U=z*F+B*I+V*L+H*R+.001,W=(g[P]*F+g[P+1]*I+g[P+i]*L+g[P+i+1]*R)/U,G=(_[P]*F+_[P+1]*I+_[P+i]*L+_[P+i+1]*R)/U,K=(B-z)*(1-N)+(H-V)*N,q=(V-z)*(1-M)+(H-B)*M,J=(W-x)*3.2-K*v*4,Y=(G-S)*3.2-q*v*4,X=m-o,ee=h-b;J+=X*E*.95,Y+=ee*E*1.9,o<.16?J+=(.16-o)*9:o>t-.16&&(J-=(o-t+.16)*9),b<.14?Y+=(.14-b)*9:b>.74&&(Y-=(b-.74)*12);let Z=y*2.399;if(J+=D*.32*(Math.sin(b*9+f*1.1)+.6*Math.sin(Z+f*2.3)),Y+=D*.32*(Math.sin(o*8-f*.9)+.6*Math.cos(Z*1.7+f*2.7)),O){let e=o-w,t=b-T,n=e*e+t*t;if(n<p*p){let r=Math.sqrt(n)+.001,i=6.5*(1-r/p)/r;J+=e*i,Y+=t*i}}x+=J*e,S+=Y*e;let Q=Math.sqrt(x*x+S*S)+1e-6,$=Math.max(u,Math.min(d,Q));x*=$/Q,S*=$/Q,r[y*2]=x,r[y*2+1]=S,n[y*2]=o+x*e,n[y*2+1]=b+S*e}}function j(){s.fill(0),g.fill(0),_.fill(0);for(let e=0;e<o;e++){let t=Math.floor((n[e*2]+l)/c),o=Math.floor((n[e*2+1]+l)/c);if(t<0||o<0||t>=i||o>=a)continue;let u=o*i+t;s[u]++,g[u]+=r[e*2],_[u]+=r[e*2+1]}M(s),M(g),M(_)}function M(e){for(let t=0;t<a;t++)for(let n=0;n<i;n++){let r=t*i+n;v[r]=.5*e[r]+.25*(e[n>0?r-1:r]+e[n<i-1?r+1:r])}for(let t=0;t<a;t++)for(let n=0;n<i;n++){let r=t*i+n;e[r]=.5*v[r]+.25*(v[t>0?r-i:r]+v[t<a-1?r+i:r])}}}var c=.045,l=.4,u=.13,d=.42,f=.62,p=.24,m=7e3,h=1800;function g({model:r,width:s,height:c}){let l=i({name:`flock-sky`,width:s,height:c,fragment:v}),u=new Float32Array(_*2),d=new Float32Array(_*2),f=a({name:`flock`,lineCount:_,spots:{aPlace:u,aSpeed:d},hasRoundEnds:!0,numbers:[`uSeconds`,`uDepth`],place:y});f.setNumber(`uDepth`,c);let p=new e({children:[l.view,f.view]});p.cursor=`pointer`,n({target:p,onPressed:(e,t)=>r.sendHawk(e/c,t/c),onMoved:(e,t)=>r.sendHawk(e/c,t/c)});let m=-1;return t(p,()=>{let{seconds:e}=r;if(e!==m){m=e;for(let e=0;e<o;e++)h(e,r.places[e*2],r.places[e*2+1],r.speeds[e*2],r.speeds[e*2+1]);h(o,r.hawkX,r.hawkY,Math.cos(r.hawkHeading),Math.sin(r.hawkHeading)),f.showLines(r.isHawkHere?_:_-2),f.resend(`aPlace`),f.resend(`aSpeed`),f.setNumber(`uSeconds`,e),f.apply()}}),p;function h(e,t,n,r,i){let a=e*4;u[a]=t,u[a+1]=n,u[a+2]=t,u[a+3]=n,d[a]=r,d[a+1]=i,d[a+2]=r,d[a+3]=i}}var _=(o+1)*2,v=`
float wander(float x) {
    return sin(x * 3.1) + 0.5 * sin(x * 7.3 + 1.0) + 0.25 * sin(x * 17.0 + 2.0);
}

vec3 paint(vec2 at) {
    vec3 high = vec3(0.20, 0.25, 0.46);
    vec3 middle = vec3(0.72, 0.46, 0.55);
    vec3 low = vec3(1.0, 0.68, 0.38);
    vec3 colour = mix(high, middle, smoothstep(0.0, 0.55, at.y));
    colour = mix(colour, low, smoothstep(0.42, 0.84, at.y));
    // Where the sun has just gone down
    vec2 sun = (at - vec2(0.66, 0.86)) * vec2(1.0, 1.7);
    colour += vec3(0.42, 0.22, 0.04) * exp(-7.0 * dot(sun, sun));
    // Long, thin clouds, lit from beneath
    float streak = wander(at.x * 1.4 + at.y * 5.0) * 0.012;
    for (int i = 0; i < 4; i++) {
        float level = 0.30 + 0.115 * float(i) + streak * (1.0 + 0.4 * float(i));
        float thick = 0.012 + 0.010 * sin(at.x * (4.0 + float(i)) + float(i) * 2.0);
        float cloud = smoothstep(thick + 0.012, 0.0, abs(at.y - level)) * smoothstep(0.1, 0.9, 0.5 + 0.5 * sin(at.x * 5.0 + float(i) * 1.9));
        colour = mix(colour, mix(vec3(0.48, 0.32, 0.47), vec3(1.0, 0.62, 0.48), smoothstep(-0.012, 0.014, at.y - level)), 0.45 * cloud);
    }
    // Far hills, near hills, and trees along the nearest
    float far = 0.880 + 0.012 * wander(at.x * 1.6);
    colour = mix(colour, vec3(0.46, 0.30, 0.38), smoothstep(-0.0015, 0.0015, at.y - far));
    float near = 0.925 + 0.010 * wander(at.x * 1.2 + 4.0);
    float trees = 0.0;
    for (int i = 0; i < 9; i++) {
        float x = fract(float(i) * 0.618 + 0.05);
        float size = 0.018 + 0.016 * fract(float(i) * 0.37);
        vec2 away = (at - vec2(x, near - size * 0.95)) * vec2(1.333, 1.0) / size;
        // A round head of leaves with a ragged edge, on a trunk
        float angle = atan(away.y, away.x);
        float ragged = 0.92 + 0.07 * sin(angle * 3.0 + float(i) * 2.0) + 0.05 * sin(angle * 7.0 + float(i) * 5.0) + 0.03 * sin(angle * 17.0);
        float head = smoothstep(0.05, -0.05, length(away * vec2(0.92, 1.15) + vec2(0.0, 0.1)) - ragged * 0.85);
        float trunk = smoothstep(0.05, -0.05, abs(away.x) - 0.09) * step(0.0, away.y);
        trees = max(trees, max(head, trunk));
    }
    return mix(colour, vec3(0.11, 0.08, 0.14), max(trees, smoothstep(-0.0015, 0.0015, at.y - near)));
}
`,y=`
const float HAWK = ${o}.0;

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float bird = floor(line / 2.0);
    float side = mod(line, 2.0) * 2.0 - 1.0;
    float isHawk = step(HAWK - 0.5, bird);
    float own = fract(sin(bird * 12.9898) * 43758.5453);
    vec2 ahead = normalize(aSpeed + vec2(1e-5, 0.0));
    vec2 across = vec2(-ahead.y, ahead.x) * side;
    // Starlings beat their wings ten times a second or so, and the hawk hardly at all
    float beat = mix(sin(uSeconds * (52.0 + 14.0 * own) + own * 40.0), 0.75, isHawk);
    // Some fly nearer to us than others
    float span = mix(uDepth * (0.0052 + 0.0036 * own), uDepth * 0.034, isHawk);
    from = aPlace * uDepth + ahead * span * 0.35;
    to = aPlace * uDepth + (across * (0.55 + 0.45 * beat) - ahead * 0.55) * span;
    width = mix(span * 0.36, span * 0.26, isHawk) * mix(1.0, 0.35, end);
    colour = vec4(0.10, 0.07, 0.13, mix(0.62 + 0.38 * own, 1.0, isHawk));
}
`;function b({random:e}){let t=s({random:e,skyWidth:r.width/r.height});return{view:g({model:t,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Closeness`,min:0,max:1,value:()=>t.closeness,onValueChanged:e=>{t.closeness=e}},{kind:`slider`,label:`Restlessness`,min:0,max:1,value:()=>t.restlessness,onValueChanged:e=>{t.restlessness=e}}],update:t.update}}export{b as startFlock};