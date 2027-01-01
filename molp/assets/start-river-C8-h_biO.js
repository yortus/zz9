import{D as e}from"./CanvasPool-7KKmLlPm.js";import{o as t}from"./view-tick-api-DRI3Vt82.js";import"./lib-Z3fdNtvF.js";import{t as n}from"./Text-D3QREUD_.js";import"./src-DklFogWe.js";import{t as r}from"./river-Bx9E3coj.js";import{l as i,o as a,t as o}from"./shared-B_G-Wf6c.js";function s({random:e,valleyLength:t,riverWidth:n}){let r=n*.62,i=new Float32Array(1800),a=new Float32Array(1800),o=new Float32Array(900),s=new Float32Array(43200),_=0,v=0,y=0,b=1,x=0,S=0,C=0,w=0;for(T();C<1300;)E();return{course:i,oldCourses:s,startAgain:T,get pointCount(){return _},get coursesLeft(){return v},get years(){return y},get speed(){return b},set speed(e){b=e},get version(){return x},update(e){if(e!==0)for(S=Math.min(4,S+e/c*b);S>=1;)S--,E()}};function T(){let n=[e.between(0,7),e.between(0,7),e.between(0,7)];w=e.between(0,7);let a=-m;_=Math.min(900,Math.floor((t+2*m)/r));for(let e=0;e<_;e++){let t=a+e*r;i[e*2]=t,i[e*2+1]=.5+.022*Math.sin(t*9+n[0])+.014*Math.sin(t*17+n[1])+.008*Math.sin(t*29+n[2])}A();for(let e=0;e<24;e++)s.set(i,e*900*2);v=0,y=0,C=0,x++}function E(){C++,y+=l,D(),C%6==0&&O(),k(),A(),x++,C%u===0&&(s.copyWithin(0,1800),s.set(i,41400),v++)}function D(){let e=Math.exp(-r/(n*f)),s=0;for(let t=1;t<_-1;t++){let r=i[t*2]-i[t*2-2],a=i[t*2+1]-i[t*2-1],c=i[t*2+2]-i[t*2],l=i[t*2+3]-i[t*2+1],u=r*r+a*a,d=Math.max(-.7,Math.min(.7,(r*l-a*c)/(u*Math.sqrt(u))*n));s=s*e+d*(1-e),o[t]=2.5*s-d}i[1]=.5+.03*Math.sin(C*.0061+w)+.02*Math.sin(C*.0142);for(let e=1;e<_-1;e++){let r=i[e*2+2]-i[e*2-2],s=i[e*2+3]-i[e*2-1],c=Math.sqrt(r*r+s*s)||1,l=i[e*2],u=i[e*2+1],f=Math.max(0,Math.min(1,Math.min(l+m,t+m-l)/(m*.8))),p=1+.45*Math.sin(l*11+w)*Math.sin(u*13+2*w),g=o[e]*n*d*f*p;a[e*2]=l+s/c*g,a[e*2+1]=u-r/c*g;let _=Math.abs(u-.5)-h;_>0&&(a[e*2+1]-=Math.sign(u-.5)*_*.02)}for(let e=1;e<_-1;e++)i[e*2]=a[e*2],i[e*2+1]=a[e*2+1]}function O(){let e=n*1.15;for(let t=0;t<_-g;t++)for(let n=_-1;n>=t+g;n--){let a=i[n*2]-i[t*2],o=i[n*2+1]-i[t*2+1],s=Math.sqrt(a*a+o*o);if(s>e){n-=Math.floor((s-e)/(r*1.1));continue}i.copyWithin((t+1)*2,n*2,_*2),_-=n-t-1;break}}function k(){let e=1,t=r;a[0]=i[0],a[1]=i[1];for(let n=1;n<_;n++){let o=i[n*2-2],s=i[n*2-1],c=i[n*2]-o,l=i[n*2+1]-s,u=Math.sqrt(c*c+l*l);for(;u>=t&&e<899;){let c=t/u;o+=(i[n*2]-o)*c,s+=(i[n*2+1]-s)*c,a[e*2]=o,a[e*2+1]=s,e++,u-=t,t=r}t-=u}a[e*2]=i[_*2-2],a[e*2+1]=i[_*2-1],t>r*.5&&e>2&&(a[e*2-2]=a[e*2],a[e*2-1]=a[e*2+1],e--),_=e+1,i[0]=a[0],i[1]=a[1];for(let e=1;e<_-1;e++)i[e*2]=a[e*2]+p*(a[e*2-2]+a[e*2+2]-2*a[e*2]),i[e*2+1]=a[e*2+1]+p*(a[e*2-1]+a[e*2+3]-2*a[e*2+1]);i[_*2-2]=a[_*2-2],i[_*2-1]=a[_*2-1]}function A(){for(let e=_;e<900;e++)i[e*2]=i[_*2-2],i[e*2+1]=i[_*2-1]}}var c=33,l=.55,u=105,d=.075,f=1.7,p=.02,m=.3,h=.36,g=7;function _({model:r,riverWidth:o,width:s,height:c}){let l=i({name:`river-paper`,width:s,height:c,fragment:v}),u=new Float32Array(86402),d=a({name:`river-old`,lineCount:43200,paths:{aCourse:u},hasRoundEnds:!0,numbers:[`uDepth`,`uWide`,`uCoursesLeft`],place:y}),f=a({name:`river-banks`,lineCount:899,paths:{aCourse:r.course},hasRoundEnds:!0,numbers:[`uDepth`,`uWide`],place:b}),p=a({name:`river-water`,lineCount:899,paths:{aCourse:r.course},hasRoundEnds:!0,numbers:[`uDepth`,`uWide`],place:x});for(let e of[d,f,p])e.setNumber(`uDepth`,c),e.setNumber(`uWide`,o*c),e.apply();let m=new n({text:``,x:s-16,y:c-12,anchor:1,resolution:2,style:{fontFamily:`Georgia, serif`,fontStyle:`italic`,fontSize:17,fill:4864038}}),h=new e({children:[l.view,d.view,f.view,p.view,m]}),g=-1,_=-1,S=-1;return t(h,()=>{let{version:e,coursesLeft:t,years:n}=r;if(e===g)return;g=e,f.resend(`aCourse`),p.resend(`aCourse`);let i=Math.floor(n/10);if(i!==S&&(S=i,m.text=`Year ${(i*10).toLocaleString(`en`)}`),t===_&&t!==0)return;_=t;let a=1800;for(let e=0;e<24;e++){let t=e*a;for(let e=0;e<a;e++)u[2*t+e]=r.oldCourses[t+e],u[2*t+a+e]=r.oldCourses[t+e]}d.resend(`aCourse`),d.setNumber(`uCoursesLeft`,t),d.apply()}),h}var v=`${o}
vec3 paint(vec2 at) {
    vec3 colour = vec3(0.925, 0.880, 0.775);
    colour *= 0.95 + 0.05 * noise(at * 5.0) + 0.03 * noise(at * 90.0);
    // The survey's square miles, in faint ink
    vec2 square = abs(fract(at * vec2(8.0, 6.0)) - 0.5);
    float line = smoothstep(0.492, 0.498, max(square.x, square.y));
    return mix(colour, vec3(0.60, 0.50, 0.38), 0.35 * line);
}
`,y=`
const float POINTS = 900.0;
const float COURSES = 24.0;

void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    float layer = floor(line / POINTS);
    float place = floor(layer / 2.0);
    float isInk = mod(layer, 2.0);
    from = aCourseFrom * uDepth;
    to = aCourseTo * uDepth;
    // From the end of one course to the start of the next isn't river, and neither is a list's repeated end
    if (mod(line, POINTS) > POINTS - 1.5 || uCoursesLeft - (COURSES - 1.0 - place) < 0.5) {
        from = vec2(-99.0);
        to = from;
    }
    width = mix(uWide * 1.16, uWide * 0.98, isInk);
    vec3 inks[6] = vec3[6](vec3(0.80, 0.42, 0.33), vec3(0.93, 0.76, 0.44), vec3(0.47, 0.62, 0.50), vec3(0.86, 0.58, 0.55), vec3(0.62, 0.68, 0.47), vec3(0.52, 0.62, 0.70));
    float number = uCoursesLeft - (COURSES - 1.0 - place);
    vec3 ink = inks[int(mod(number, 6.0))];
    float age = 1.0 - place / (COURSES - 1.0);
    vec3 paper = vec3(0.90, 0.85, 0.74);
    colour = vec4(mix(mix(vec3(0.40, 0.30, 0.22), ink, isInk), paper, 0.10 + 0.62 * age), 1.0);
}
`,b=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = aCourseFrom * uDepth;
    to = aCourseTo * uDepth;
    width = uWide * 1.35;
    colour = vec4(0.16, 0.20, 0.27, 1.0);
}
`,x=`
void placeLine(float line, float end, out vec2 from, out vec2 to, out float width, out vec4 colour) {
    from = aCourseFrom * uDepth;
    to = aCourseTo * uDepth;
    width = uWide * 1.10;
    colour = vec4(0.93, 0.97, 0.97, 1.0);
}
`;function S({random:e}){let t=s({random:e,valleyLength:r.width/r.height,riverWidth:C});return{view:_({model:t,riverWidth:C,width:r.width,height:r.height}),controls:[{kind:`slider`,label:`Speed`,min:0,max:4,value:()=>t.speed,onValueChanged:e=>{t.speed=e}},{kind:`button`,label:`Start again`,onPressed:t.startAgain}],update:t.update}}var C=.02;export{S as startRiver};