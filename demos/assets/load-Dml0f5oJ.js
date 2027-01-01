import{D as e,H as t}from"./CanvasPool-DJLhluv8.js";import{c as n,p as r,s as i}from"./view-tick-api-Bx8Zd7pt.js";import{t as a}from"./watch-CPNSZWXD.js";import{r as o}from"./notes-C9Gcd42w.js";import{n as s}from"./parse-relative-pitch-Dzof3Lo9.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./Assets-BB72VgNQ.js";import{c as g,n as _,o as v,r as y}from"./audio90-commands-CrPdPyC3.js";import{t as b}from"./audio90-sound-ids-oAsXA0KB.js";import{n as x}from"./to-pan-3VN2hVix.js";import{t as S}from"./audio90-sound-XmHPQJ_7.js";import{a as ee}from"./main-CC9frRMj.js";import{v as te}from"./container-mixin-BwbzsYEp.js";import{l as C,s as w}from"./Filter-B_kMPERc.js";import"./src-Co_tUM1g.js";import{a as ne}from"./pixi-CA_9eE7y.js";function re(e){let{song:t,sampleRate:n,bits:r}=e,i=t.reverb!==void 0||t.echo!==void 0||t.chorus!==void 0,a=f({sampleRate:n,character:t.character,queueCapacity:ae,hasEffects:i}),o=m({soundIds:b({onSound:(e,t)=>a.defineSound(e,t),onSample:(e,t)=>a.defineSample(e,t)})});o.write(4,0,_.reverb,y.reverb.level,0,0),o.write(4,0,_.echo,y.echo.level,0,0),o.write(4,0,_.chorus,y.chorus.level,0,0);let s=d(o);s.start(t,0,1,0);let c=6e4/(t.bpm*t.rowsPerBeat),l=t.swing*c,u=0;for(let e=0;e<t.order.length;e++){let n=t.patterns[t.order[e].pattern].rowCount;for(let r=0;r<n;r++){let i=r%2==1?l:0,a=r+1<n&&r%2==0?l:0;s.playRow(t,e,r,u+i,c+a-i,1),u+=c}}s.release(t,u);let p=Math.max(1,Math.round(e.lengthMs*n/1e3)),h=new Float32Array(p),g=new Float32Array(p),v=1e3/n,x=0;for(let e=0;e<p;e+=ie){let t=(e+ie)*v,n=0;for(;x+n<o.count&&o.commands[(x+n)*6+1]<t&&n<ae/2;)n++;n>0&&a.enqueue(o.commands.subarray(x*6),n),x+=n,a.render(h,g,e,Math.min(ie,p-e),e*v,v)}return se(h,g,r)}var ie=128,ae=4096,oe=.9;function se(e,t,n){let r=e.length,i=0;for(let n=0;n<r;n++)i=Math.max(i,Math.abs(e[n]+t[n])*.5);let a=i>0?oe/i:0,o=(1<<n-1)-1,s=1<<16-n,c=new Int16Array(r);for(let n=0;n<r;n++){let r=(e[n]+t[n])*.5*a;c[n]=Math.max(-32768,Math.min(32767,Math.round(r*o)*s))}return c}function T(e){let t=x(e.rate??ue,de,fe,`rate`,`sample`),n=e.bits??16;if(!pe.includes(n))throw Error(`sample: bits: ${n} is not one of ${pe.join(`, `)}`);let r=e.rootNote===void 0?me:s(e.rootNote,`sample: rootNote`),i=x(e.lengthMs??e.bounce.durationMs,Number.MIN_VALUE,1/0,`lengthMs`,`sample`),a=Math.max(1,Math.round(i*t/1e3)),o=e.slices??1;if(!(Number.isInteger(o)&&o>=1&&o<=he))throw Error(`sample: slices: ${o} is not a whole number from 1 to ${he}`);let c=e.loop;if(c!==void 0&&o>1)throw Error(`sample: a sliced sample cannot loop`);if(c!==void 0&&!(c.fromMs>=0&&c.toMs>c.fromMs&&c.toMs<=i))throw Error(`sample: loop: from ${c.fromMs} ms to ${c.toMs} ms is not a part of the sample's ${i} ms`);let l,u=Object.freeze({chip:`audio90`,slices:o,length:a,get data(){if(l===void 0){let s=re({song:e.bounce,sampleRate:t,bits:n,lengthMs:i});l=Object.freeze({data:s,sampleRate:t,rootNote:r,loopStart:c===void 0?-1:Math.round(c.fromMs*t/1e3),loopEnd:c===void 0?-1:Math.min(a,Math.round(c.toMs*t/1e3)),isPingPong:c?.isPingPong??!1,slices:o})}return l}});return le.set(u,e),u}function ce(e){let t=0;for(let n of e)t+=n.length;if(t>262144){let n=e.map((e,t)=>`sample ${t}: ${e.length}`).join(`, `);throw Error(`prepareAudio90Samples: these samples need ${t} samples of memory, more than the chip's ${c} (${n})`)}for(let t of e)t.data}var le=new WeakMap,ue=32e3,de=8e3,fe=32e3,pe=[8,12,16],me=60,he=256;function ge(e,t){let n,i=`Textures not loaded - call load() before get() (spritesheet: '${e}')`;return{async load(){n||=(await h.load({src:e,data:{textureOptions:{scaleMode:`nearest`}}}),_e(t,e))},get(){return r(n!==void 0,i),n}}}function _e(e,t){let n={};for(let i in e){let a=e[i];if(typeof a==`string`){let e=h.get(a);r(e,()=>`Texture '${a}' not found after loading '${t}'`),n[i]=e}else n[i]=_e(a,t)}return n}function ve(e,t,n,r){let i=(n*e.channelCount+r)*p.stride,{cells:a}=t,s=a[i+0],c=a[i+2],u=a[i+3],d=s===-2?`===`:s===-1||a[i+1]===1?`...`:o(s);d+=c<0?`  `:` ${e.instrumentLetters[c]}`,d+=u<0?`   `:` ${l(`v`,u,1)}`;for(let e of p.tokens){if(e.kind===`slide`){let e=a[i+7];e!==0&&(d+=` ${l(e>0?`u`:`d`,Math.abs(e),2)}`);continue}if(e.field===3)continue;let t=a[i+e.field];e.kind===`flag`?t===1&&(d+=` ${e.token}`):t>=0&&(d+=t===e.bare?` ${e.prefix}`:` ${l(e.prefix,t,e.digits)}`)}return d}function ye(e){let t=v(e),n=t?.voiceCount??0,r=new Float32Array(g(n));t?.attach(r);let i=!0;return{voiceCount:n,points:r.subarray(0,n*64),pans:r.subarray(n*64),destroy(){i&&(i=!1,t?.detach(r),r.fill(0))}}}var be=S({engine:`fm`,algorithm:`2>1 4>3`,operators:[{envelope:{attackMs:1,decayMs:900,sustain:.15,releaseMs:220}},{level:.9,velocity:.7,envelope:{attackMs:0,decayMs:400,sustain:.1,releaseMs:150}},{ratio:2,level:.5,envelope:{attackMs:1,decayMs:700,sustain:.1,releaseMs:200}},{ratio:7,level:.25,velocity:1,envelope:{attackMs:0,decayMs:80,sustain:0,releaseMs:40}}],rateScaling:.3,envelope:{attackMs:1,decayMs:0,sustain:1,releaseMs:200},volume:.45,reverb:.2}),xe=S({engine:`fm`,algorithm:`2>1 4>3`,operators:[{envelope:{attackMs:2,decayMs:1800,sustain:.2,releaseMs:300}},{level:.3,velocity:.8,envelope:{attackMs:0,decayMs:900,sustain:.1,releaseMs:200}},{level:.6,detuneCents:7,envelope:{attackMs:2,decayMs:1200,sustain:.1,releaseMs:300}},{ratio:11,level:.12,velocity:1,envelope:{attackMs:0,decayMs:120,sustain:0,releaseMs:60}}],rateScaling:.4,envelope:{attackMs:1,decayMs:0,sustain:1,releaseMs:300},volume:.5,chorus:.4,reverb:.3}),Se=S({engine:`fm`,operators:[{ratio:1},{ratio:2,level:.6},{ratio:3,level:.3},{ratio:4,level:.35,envelope:{attackMs:0,decayMs:60,sustain:.5,releaseMs:40}}],envelope:{attackMs:2,decayMs:0,sustain:1,releaseMs:50},volume:.3}),E=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:0,decayMs:500,sustain:.5,releaseMs:60}},{level:1.6,velocity:.6,envelope:{attackMs:0,decayMs:180,sustain:.2,releaseMs:60}}],feedback:.35,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:50},volume:.55}),Ce=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:0,decayMs:400,sustain:.3,releaseMs:60}},{level:2,velocity:.8,envelope:{attackMs:0,decayMs:60,sustain:0,releaseMs:30}}],feedback:.2,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:60},volume:.55}),D=S({engine:`fm`,algorithm:`2>1 4>3`,operators:[{envelope:{attackMs:25,decayMs:400,sustain:.8,releaseMs:150}},{level:1.3,envelope:{attackMs:60,decayMs:300,sustain:.6,releaseMs:150}},{detuneCents:9,envelope:{attackMs:25,decayMs:400,sustain:.8,releaseMs:150}},{ratio:2,level:.5,envelope:{attackMs:50,decayMs:300,sustain:.4,releaseMs:150}}],feedback:.2,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:150},vibrato:{semitones:.1,hz:5.5,delayMs:300},volume:.4,reverb:.2}),we=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:0,decayMs:2e3,sustain:.7,releaseMs:120}},{level:1.4,envelope:{attackMs:0,decayMs:600,sustain:.6,releaseMs:120}}],feedback:.85,filter:{cutoffHz:3800,resonance:.2,drive:.7},envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:120},vibrato:{semitones:.25,hz:6,delayMs:250},volume:.35,echo:.25}),Te=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:0,decayMs:2500,sustain:0,releaseMs:800}},{ratio:3.5,level:1.2,envelope:{attackMs:0,decayMs:1500,sustain:0,releaseMs:800}}],envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:800},volume:.35,reverb:.5,echo:.2}),Ee=S({engine:`fm`,algorithm:`2>1`,operators:[{wave:`half-sine`,envelope:{attackMs:2,decayMs:600,sustain:.7,releaseMs:90}},{ratio:2,level:.7,wave:`abs-sine`,envelope:{attackMs:0,decayMs:300,sustain:.5,releaseMs:90}}],feedback:.3,envelope:{attackMs:1,decayMs:0,sustain:1,releaseMs:90},vibrato:{semitones:.15,hz:5,delayMs:200},volume:.4}),De=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:0,decayMs:400,sustain:.6,releaseMs:60}},{level:1.1,wave:`half-sine`,envelope:{attackMs:0,decayMs:200,sustain:.3,releaseMs:60}}],feedback:.4,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:60},volume:.5}),Oe=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:10,decayMs:800,sustain:.6,releaseMs:150}},{ratio:1,level:.5,wave:`quarter-sine`,envelope:{attackMs:0,decayMs:500,sustain:.4,releaseMs:150}}],envelope:{attackMs:5,decayMs:0,sustain:1,releaseMs:150},volume:.25}),ke=S({oscillator:{wave:`saw`,unison:7,detune:.3,spread:.8},filter:{cutoffHz:5e3,resonance:.1},modEnvelope:{to:`cutoff`,amount:.6,envelope:{attackMs:0,decayMs:250,sustain:0,releaseMs:100}},envelope:{attackMs:5,decayMs:300,sustain:.8,releaseMs:450},lfo:{rateHz:5.2,pitch:.08},volume:.3,echo:.3,reverb:.35}),O=S({oscillator:{wave:`saw`,unison:5,detune:.25,spread:.9},filter:{cutoffHz:1800,resonance:.15},envelope:{attackMs:500,decayMs:600,sustain:.85,releaseMs:1200},volume:.25,chorus:.3,reverb:.5}),Ae=S({oscillator:{wave:`saw`,unison:5,detune:.25,spread:.9},filter:{cutoffHz:2400,resonance:.15},envelope:{attackMs:20,decayMs:0,sustain:1,releaseMs:300},lfo:{shape:`square`,rateBeats:1/4,volume:1},volume:.25,reverb:.3}),je=S({oscillator:{wave:`saw`},filter:{cutoffHz:280,resonance:.88,drive:.4,keyTrack:.5,accent:.6},modEnvelope:{to:`cutoff`,amount:3.2,envelope:{attackMs:0,decayMs:200,sustain:0,releaseMs:40}},envelope:{attackMs:1,decayMs:0,sustain:1,releaseMs:25},glideMs:70,isLegato:!0,volume:.45,echo:.15}),Me=S({oscillator:{wave:`saw`,unison:2,detune:.12,spread:.3},sub:.6,filter:{cutoffHz:500,resonance:.2},lfo:{rateHz:.3,cutoff:.6},envelope:{attackMs:5,decayMs:0,sustain:1,releaseMs:120},volume:.4}),Ne=S({oscillator:{wave:`sine`},envelope:{attackMs:3,decayMs:0,sustain:1,releaseMs:80},volume:.7}),Pe=S({oscillator:{wave:`saw`,unison:3,detune:.2,spread:.5},filter:{cutoffHz:1200,resonance:.3},modEnvelope:{to:`cutoff`,amount:2.2,envelope:{attackMs:0,decayMs:160,sustain:0,releaseMs:60}},envelope:{attackMs:1,decayMs:260,sustain:.25,releaseMs:120},volume:.3,reverb:.3,echo:.2}),Fe=S({oscillator:{wave:`pulse`,pulseWidth:.3,unison:2,detune:.1,spread:.6},filter:{cutoffHz:600,resonance:.4},modEnvelope:{to:`cutoff`,amount:3,envelope:{attackMs:0,decayMs:120,sustain:0,releaseMs:60}},envelope:{attackMs:0,decayMs:300,sustain:0,releaseMs:80},volume:.3,echo:.4,reverb:.3}),Ie=S({oscillator:{wave:`saw`,unison:5,detune:.2,spread:.7},filter:{mode:`lowpass12`,cutoffHz:2200,resonance:.1},envelope:{attackMs:300,decayMs:0,sustain:1,releaseMs:600},vibrato:{semitones:.08,hz:5,delayMs:400},volume:.3,chorus:.3,reverb:.4}),k=S({oscillator:{wave:`sine`},modEnvelope:{to:`pitch`,amount:24,envelope:{attackMs:0,decayMs:45,sustain:0,releaseMs:0}},envelope:{attackMs:0,decayMs:380,sustain:0,releaseMs:60},note:`C-2`,volume:1.2}),Le=S({oscillator:{wave:`sine`},modEnvelope:{to:`pitch`,amount:24,envelope:{attackMs:0,decayMs:60,sustain:0,releaseMs:0}},envelope:{attackMs:0,decayMs:900,sustain:0,releaseMs:200},note:`A#1`,volume:1.2}),A=S({oscillator:{wave:`triangle`},noise:.9,modEnvelope:{to:`pitch`,amount:7,envelope:{attackMs:0,decayMs:30,sustain:0,releaseMs:0}},filter:{mode:`highpass`,cutoffHz:350,resonance:.1},envelope:{attackMs:0,decayMs:160,sustain:0,releaseMs:60},note:`D-4`,volume:.7,reverb:.25}),j=S({oscillator:{unison:0},noise:1,filter:{mode:`bandpass`,cutoffHz:1300,resonance:.5},envelope:{attackMs:0,decayMs:160,sustain:0,releaseMs:80},volume:.8,reverb:.3}),M=S({oscillator:{unison:0},noise:.8,filter:{mode:`highpass`,cutoffHz:7500,resonance:.2},envelope:{attackMs:0,decayMs:50,sustain:0,releaseMs:30},volume:.45,pan:.3}),N=S({oscillator:{unison:0},noise:.8,filter:{mode:`highpass`,cutoffHz:7e3,resonance:.2},envelope:{attackMs:0,decayMs:240,sustain:0,releaseMs:60},volume:.35,pan:.3}),Re=S({oscillator:{unison:0},noise:.6,filter:{mode:`highpass`,cutoffHz:9e3},envelope:{attackMs:4,decayMs:35,sustain:0,releaseMs:20},volume:.35,pan:-.4}),P=S({oscillator:{unison:0},noise:.9,filter:{mode:`highpass`,cutoffHz:4500,resonance:.1},envelope:{attackMs:0,decayMs:1400,sustain:0,releaseMs:400},volume:.35,reverb:.3}),ze=S({oscillator:{wave:`sine`},modEnvelope:{to:`pitch`,amount:9,envelope:{attackMs:0,decayMs:70,sustain:0,releaseMs:0}},envelope:{attackMs:0,decayMs:300,sustain:0,releaseMs:80},note:`G-2`,volume:.9,reverb:.2}),Be=S({oscillator:{wave:`sine`},noise:.15,modEnvelope:{to:`pitch`,amount:3,envelope:{attackMs:0,decayMs:50,sustain:0,releaseMs:0}},filter:{cutoffHz:900},envelope:{attackMs:0,decayMs:1300,sustain:0,releaseMs:300},volume:.9,reverb:.4}),Ve=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:40,decayMs:0,sustain:1,releaseMs:150}},{ratio:2,level:.18,envelope:{attackMs:70,decayMs:300,sustain:.6,releaseMs:150}}],envelope:{attackMs:30,decayMs:0,sustain:1,releaseMs:160},vibrato:{semitones:.12,hz:5,delayMs:250},volume:.4,echo:.3,reverb:.3}),He=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:0,decayMs:450,sustain:0,releaseMs:120}},{ratio:4,level:.7,envelope:{attackMs:0,decayMs:60,sustain:0,releaseMs:40}}],envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:120},volume:.45,reverb:.2}),Ue=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:8,decayMs:600,sustain:.7,releaseMs:90}},{ratio:2,level:.35,envelope:{attackMs:0,decayMs:200,sustain:.3,releaseMs:90}}],feedback:.2,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:90},vibrato:{semitones:.2,hz:6.5,delayMs:180},volume:.4,echo:.15}),We=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:0,decayMs:260,sustain:0,releaseMs:50}},{level:.8,envelope:{attackMs:0,decayMs:90,sustain:0,releaseMs:40}}],envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:50},volume:.6}),Ge=S({oscillator:{wave:`saw`,unison:3,detune:.15,spread:.5},filter:{cutoffHz:3500,resonance:.2},modEnvelope:{to:`cutoff`,amount:1.2,envelope:{attackMs:0,decayMs:200,sustain:0,releaseMs:120}},envelope:{attackMs:2,decayMs:300,sustain:.75,releaseMs:120},vibrato:{semitones:.15,hz:6,delayMs:200},volume:.3,echo:.25,reverb:.2}),Ke=S({oscillator:{wave:`saw`},sub:.4,filter:{cutoffHz:350,resonance:.35},modEnvelope:{to:`cutoff`,amount:2.5,envelope:{attackMs:0,decayMs:110,sustain:0,releaseMs:60}},envelope:{attackMs:0,decayMs:200,sustain:.5,releaseMs:60},volume:.55}),qe=S({oscillator:{wave:`saw`,unison:2,detune:.12},filter:{cutoffHz:700,resonance:.5,drive:.9},modEnvelope:{to:`cutoff`,amount:2,envelope:{attackMs:0,decayMs:160,sustain:0,releaseMs:80}},envelope:{attackMs:0,decayMs:300,sustain:.6,releaseMs:80},volume:.4}),Je=S({oscillator:{wave:`pulse`,pulseWidth:.3},filter:{cutoffHz:2500,resonance:.2},envelope:{attackMs:200,decayMs:0,sustain:1,releaseMs:600},lfo:{shape:`triangle`,rateHz:.6,pitch:4},volume:.2,echo:.4,reverb:.4}),Ye=S({engine:`fm`,algorithm:`2>1 4>3`,operators:[{envelope:{attackMs:3,decayMs:2600,sustain:.25,releaseMs:900}},{level:.22,velocity:.8,envelope:{attackMs:0,decayMs:1200,sustain:.1,releaseMs:400}},{level:.5,detuneCents:6,envelope:{attackMs:3,decayMs:1800,sustain:.15,releaseMs:900}},{ratio:14,level:.07,velocity:1,envelope:{attackMs:0,decayMs:110,sustain:0,releaseMs:50}}],rateScaling:.3,envelope:{attackMs:2,decayMs:0,sustain:1,releaseMs:900},lfo:{rateBeats:2,pan:.6,isRetriggered:!1},volume:.56,chorus:.5,reverb:.5}),Xe=S({oscillator:{wave:`saw`,unison:6,detune:.12,spread:1},filter:{cutoffHz:1100,resonance:.1,keyTrack:.3},lfo:{rateHz:.08,cutoff:.8,isRetriggered:!1},envelope:{attackMs:2200,decayMs:1e3,sustain:.9,releaseMs:3e3},volume:.28,chorus:.6,reverb:.7}),Ze=S({engine:`fm`,algorithm:`2>1`,operators:[{envelope:{attackMs:6,decayMs:380,sustain:0,releaseMs:200}},{level:.35,envelope:{attackMs:0,decayMs:160,sustain:.1,releaseMs:100}}],filter:{mode:`lowpass12`,cutoffHz:1800},lfo:{rateHz:.05,brightness:.3,isRetriggered:!1},envelope:{attackMs:6,decayMs:0,sustain:1,releaseMs:200},volume:.6,echo:.6,reverb:.4}),Qe=S({oscillator:{wave:`triangle`},sub:.35,filter:{cutoffHz:420,keyTrack:.3},envelope:{attackMs:8,decayMs:600,sustain:.75,releaseMs:180},glideMs:90,isLegato:!0,volume:.7}),$e=S({oscillator:{wave:`saw`,unison:2,detune:.05,spread:.5},filter:{cutoffHz:1400,resonance:.2,keyTrack:.5},envelope:{attackMs:90,decayMs:800,sustain:.8,releaseMs:900},glideMs:140,isLegato:!0,vibrato:{semitones:.12,hz:4.5,delayMs:500},volume:.18,echo:.5,reverb:.6,chorus:.3}),et=S({oscillator:{unison:0},noise:1,filter:{mode:`bandpass`,cutoffHz:900,resonance:.5},lfo:{rateHz:.11,cutoff:1.5,isRetriggered:!1},envelope:{attackMs:3e3,decayMs:0,sustain:1,releaseMs:3e3},volume:.27,reverb:.6}),tt=S({oscillator:{wave:`sine`},modEnvelope:{to:`pitch`,amount:24,envelope:{attackMs:0,decayMs:50,sustain:0,releaseMs:0}},envelope:{attackMs:1,decayMs:520,sustain:0,releaseMs:60},note:`A-1`,volume:.95}),nt=T({rate:32e3,rootNote:`C-4`,lengthMs:750,bounce:u({bpm:120,instruments:{B:D,S:pt(),n:mt(),k:Le},patterns:{hit:`
                # brass chord                   | strings | crack | drum
                | C-4 B | E-4 B | G-4 B | C-3 B | C-5 S   | n     | k
                | ...   | ...   | ...   | ...   | ...     | ...   | ...
                | ===   | ===   | ===   | ===   | ===     | ...   | ...
            `},order:[`hit`]})}),rt=T({rate:26e3,bits:12,slices:32,bounce:u({bpm:170,swing:.08,instruments:{k,s:A,h:M},patterns:{bar:`
                # kick | snare | hat
                | k    |       | h
                |      |       | h v5
                |      |       | h
                |      | s v4  | h v5
                |      | s     | h
                |      |       | h v5
                |      | s v3  | h
                | k    | s v4  | h v6
                |      |       | h
                |      | s v3  | h v5
                | k    |       | h
                |      |       | h v5
                |      | s     | h
                |      |       | h v5
                | k    | s v3  | h
                |      | s v5  | h v6
            `,turn:`
                | k    |       | h
                |      |       | h v5
                | k    |       | h
                |      | s v4  | h v5
                |      | s     | h
                |      |       | h v5
                |      | s v3  | h
                |      |       | h v6
                | k    | s v5  | h
                |      | s v3  | h v5
                | k    |       | h
                |      | s v4  | h v5
                |      | s     | h
                |      | s v4  | h v5
                |      | s v6  | h
                |      | s v8  | h v6
            `},order:[`bar`,`turn`]})}),it=T({rate:32e3,rootNote:`A-3`,lengthMs:1200,loop:{fromMs:400,toMs:1150,isPingPong:!0},bounce:u({bpm:100,instruments:{a:ht(700,1),b:ht(1220,.6),c:ht(2600,.3)},patterns:{aah:`| A-3 a | A-3 b | A-3 c`},order:[`aah`]})}),at=T({rate:32e3,rootNote:`C-4`,lengthMs:1200,loop:{fromMs:500,toMs:1150,isPingPong:!0},bounce:u({bpm:100,instruments:{s:Ie},patterns:{held:`| C-4 s`},order:[`held`]})}),ot=T({rate:16574,bits:8,rootNote:`A-2`,lengthMs:300,loop:{fromMs:100,toMs:100+2e4/110},bounce:F(ft(`saw`,1600),`A-2`)}),st=T({rate:16574,bits:8,rootNote:`A-4`,lengthMs:300,loop:{fromMs:100,toMs:100+8e4/440},bounce:F(ft(`pulse`,5e3),`A-4`)}),ct=T({rate:16574,bits:8,rootNote:`C-4`,lengthMs:450,bounce:F(k,`C-2`)}),lt=T({rate:16574,bits:8,rootNote:`C-4`,lengthMs:250,bounce:F(A,`D-4`)}),ut=T({rate:16574,bits:8,rootNote:`C-4`,lengthMs:100,bounce:F(M,`C-6`)}),dt=[nt,rt,it,at,ot,st,ct,lt,ut];function F(e,t){return u({bpm:15,instruments:{t:e},patterns:{held:`| ${t} t`},order:[`held`]})}function ft(e,t){return S({oscillator:{wave:e,pulseWidth:.3},filter:{mode:`lowpass12`,cutoffHz:t},envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:20}})}function pt(){return S({oscillator:{wave:`saw`,unison:4,detune:.1,chord:[0,4,7,12]},filter:{mode:`lowpass12`,cutoffHz:3500,resonance:.1},envelope:{attackMs:8,decayMs:300,sustain:.6,releaseMs:200}})}function mt(){return S({oscillator:{unison:0},noise:1,filter:{mode:`highpass`,cutoffHz:1500,resonance:.1},envelope:{attackMs:0,decayMs:220,sustain:0,releaseMs:100},volume:.8})}function ht(e,t){return S({oscillator:{wave:`pulse`,pulseWidth:.2},filter:{mode:`bandpass`,cutoffHz:e,resonance:.6},envelope:{attackMs:150,decayMs:0,sustain:1,releaseMs:200},vibrato:{semitones:.08,hz:4.8,delayMs:200},volume:t})}var gt=S({engine:`sample`,sample:nt,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:150},volume:.9,reverb:.3}),I=S({engine:`sample`,sample:rt,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:20},volume:1,note:`C-4`}),_t=S({engine:`sample`,sample:it,envelope:{attackMs:120,decayMs:0,sustain:1,releaseMs:700},volume:.55,chorus:.3,reverb:.5}),vt=S({engine:`sample`,sample:at,envelope:{attackMs:60,decayMs:0,sustain:1,releaseMs:500},volume:.55,echo:.3,reverb:.3}),yt=S({engine:`sample`,sample:ot,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:40},volume:.6}),bt=S({engine:`sample`,sample:st,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:60},vibrato:{semitones:.25,hz:6,delayMs:200},volume:.45}),xt=S({engine:`sample`,sample:st,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:40},stepMs:40,volume:.3}),St=S({engine:`sample`,sample:ct,note:`C-4`,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:20},volume:.9}),Ct=S({engine:`sample`,sample:lt,note:`C-4`,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:20},volume:.7}),wt=S({engine:`sample`,sample:ut,note:`C-4`,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:20},volume:.5}),Tt=new Map([[be,`House piano`],[xe,`Electric piano`],[Se,`Organ`],[E,`FM bass`],[Ce,`Slap bass`],[D,`Brass`],[we,`FM guitar`],[Te,`Bell`],[Ee,`Card lead`],[De,`Card bass`],[Oe,`Card chords`],[ke,`Supersaw`],[O,`Pad`],[Ae,`Gated pad`],[je,`Acid bass`],[Me,`Reese bass`],[Ne,`Sub bass`],[Pe,`Rave stab`],[Fe,`Pluck`],[Ie,`Strings`],[k,`Kick`],[Le,`Boom kick`],[A,`Snare`],[j,`Clap`],[M,`Closed hat`],[N,`Open hat`],[Re,`Shaker`],[P,`Crash`],[ze,`Tom`],[Be,`Timpani`],[Ve,`Flute`],[gt,`Orchestra hit`],[I,`Breakbeat`],[_t,`Choir aah`],[vt,`Sampled strings`],[He,`Marimba`],[Ue,`Whistle`],[We,`Bouncing bass`],[Ge,`Euro lead`],[Ke,`Octave bass`],[qe,`Dirty bass`],[Je,`Siren`],[Ye,`Dream keys`],[Xe,`Haze pad`],[Ze,`Glass arpeggio`],[Qe,`Deep bass`],[$e,`Dream lead`],[et,`Wind`],[tt,`Soft kick`],[yt,`Module bass`],[bt,`Module lead`],[xt,`Module chords`],[St,`Module kick`],[Ct,`Module snare`],[wt,`Module hat`]]),Et={name:`Breakdown, Build`,style:`Trance`,techniques:[`A supersaw lead: seven detuned saws spread across the stereo field`,`A pad gated into sixteenths by a square LFO timed in beats`,`The gated pad brightening bar by bar with the f token`,`A snare roll that doubles its rate each bar`,`Plucks through an echo timed in beats`],song:u({bpm:138,volume:1.58,instruments:{L:ke,p:Fe,D:O,g:Ae,B:E,k,s:A,o:N,C:P},pump:{channel:5,depth:.35,releaseMs:200},reverb:{size:.8,decayMs:2600,level:.4},echo:{timeBeats:.75,feedback:.4,isPingPong:!0,level:.35},mixer:[{},{pan:-.3},{},{}],patterns:{breakdown:`
            # lead | pluck    | pad       | gated pad | bass | kick | snare | open hat | crash
            |      | D-5 p vC | D-4 D c37 |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
            |      | D-6 p v9 |           |           |      |      |       |          |
            |      | A-5 p vC |           |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
            |      | D-6 p v9 |           |           |      |      |       |          |
            |      | D-5 p vC |           |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
            |      | D-6 p v9 |           |           |      |      |       |          |
            |      | A-5 p vC |           |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
            |      | D-6 p v9 |           |           |      |      |       |          |
            |      | A#4 p vC | A#3 D c47 |           |      |      |       |          |
            |      | D-5 p v9 |           |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A#5 p v9 |           |           |      |      |       |          |
            |      | F-5 p vC |           |           |      |      |       |          |
            |      | D-5 p v9 |           |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A#5 p v9 |           |           |      |      |       |          |
            |      | A#4 p vC |           |           |      |      |       |          |
            |      | D-5 p v9 |           |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A#5 p v9 |           |           |      |      |       |          |
            |      | F-5 p vC |           |           |      |      |       |          |
            |      | D-5 p v9 |           |           |      |      |       |          |
            |      | F-5 p v9 |           |           |      |      |       |          |
            |      | A#5 p v9 |           |           |      |      |       |          |
            |      | C-5 p vC | C-4 D c47 |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | G-5 p v9 |           |           |      |      |       |          |
            |      | C-6 p v9 |           |           |      |      |       |          |
            |      | G-5 p vC |           |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | G-5 p v9 |           |           |      |      |       |          |
            |      | C-6 p v9 |           |           |      |      |       |          |
            |      | C-5 p vC |           |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | G-5 p v9 |           |           |      |      |       |          |
            |      | C-6 p v9 |           |           |      |      |       |          |
            |      | G-5 p vC |           |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | G-5 p v9 |           |           |      |      |       |          |
            |      | C-6 p v9 |           |           |      |      |       |          |
            |      | A-4 p vC | A-3 D c37 |           |      |      |       |          |
            |      | C-5 p v9 |           |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
            |      | E-5 p vC |           |           |      |      |       |          |
            |      | C-5 p v9 |           |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
            |      | A-4 p vC |           |           |      |      |       |          |
            |      | C-5 p v9 |           |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
            |      | E-5 p vC |           |           |      |      |       |          |
            |      | C-5 p v9 |           |           |      |      |       |          |
            |      | E-5 p v9 |           |           |      |      |       |          |
            |      | A-5 p v9 |           |           |      |      |       |          |
        `,build:`
            # lead | pluck    | pad | gated pad    | bass | kick | snare | open hat | crash
            |      | D-5 p vC |     | D-4 g c37 f6 |      |      | s v6  |          |
            |      | F-5 p v9 |     |              |      |      |       |          |
            |      | A-5 p v9 |     |              |      |      |       |          |
            |      | D-6 p v9 |     |              |      |      |       |          |
            |      | A-5 p vC |     |              |      |      | s v6  |          |
            |      | F-5 p v9 |     |              |      |      |       |          |
            |      | A-5 p v9 |     |              |      |      |       |          |
            |      | D-6 p v9 |     |              |      |      |       |          |
            |      | D-5 p vC |     |              |      |      | s v6  |          |
            |      | F-5 p v9 |     |              |      |      |       |          |
            |      | A-5 p v9 |     |              |      |      |       |          |
            |      | D-6 p v9 |     |              |      |      |       |          |
            |      | A-5 p vC |     |              |      |      | s v6  |          |
            |      | F-5 p v9 |     |              |      |      |       |          |
            |      | A-5 p v9 |     |              |      |      |       |          |
            |      | D-6 p v9 |     |              |      |      |       |          |
            |      | A#4 p vC |     | A#3 g c47 f9 |      |      | s v8  |          |
            |      | D-5 p v9 |     |              |      |      |       |          |
            |      | F-5 p v9 |     |              |      |      | s v8  |          |
            |      | A#5 p v9 |     |              |      |      |       |          |
            |      | F-5 p vC |     |              |      |      | s v8  |          |
            |      | D-5 p v9 |     |              |      |      |       |          |
            |      | F-5 p v9 |     |              |      |      | s v8  |          |
            |      | A#5 p v9 |     |              |      |      |       |          |
            |      | A#4 p vC |     |              |      |      | s v8  |          |
            |      | D-5 p v9 |     |              |      |      |       |          |
            |      | F-5 p v9 |     |              |      |      | s v8  |          |
            |      | A#5 p v9 |     |              |      |      |       |          |
            |      | F-5 p vC |     |              |      |      | s v8  |          |
            |      | D-5 p v9 |     |              |      |      |       |          |
            |      | F-5 p v9 |     |              |      |      | s v8  |          |
            |      | A#5 p v9 |     |              |      |      |       |          |
            |      | C-5 p vC |     | C-4 g c47 fC |      |      | s vA  |          |
            |      | E-5 p v9 |     |              |      |      | s vA  |          |
            |      | G-5 p v9 |     |              |      |      | s vA  |          |
            |      | C-6 p v9 |     |              |      |      | s vA  |          |
            |      | G-5 p vC |     |              |      |      | s vA  |          |
            |      | E-5 p v9 |     |              |      |      | s vA  |          |
            |      | G-5 p v9 |     |              |      |      | s vA  |          |
            |      | C-6 p v9 |     |              |      |      | s vA  |          |
            |      | C-5 p vC |     |              |      |      | s vA  |          |
            |      | E-5 p v9 |     |              |      |      | s vA  |          |
            |      | G-5 p v9 |     |              |      |      | s vA  |          |
            |      | C-6 p v9 |     |              |      |      | s vA  |          |
            |      | G-5 p vC |     |              |      |      | s vA  |          |
            |      | E-5 p v9 |     |              |      |      | s vA  |          |
            |      | G-5 p v9 |     |              |      |      | s vA  |          |
            |      | C-6 p v9 |     |              |      |      | s vA  |          |
            |      | A-4 p vC |     | A-3 g c37 fF |      |      | s vC  |          |
            |      | C-5 p v9 |     |              |      |      | s vC  |          |
            |      | E-5 p v9 |     |              |      |      | s vC  |          |
            |      | A-5 p v9 |     |              |      |      | s vC  |          |
            |      | E-5 p vC |     |              |      |      | s vC  |          |
            |      | C-5 p v9 |     |              |      |      | s vC  |          |
            |      | E-5 p v9 |     |              |      |      | s vC  |          |
            |      | A-5 p v9 |     |              |      |      | s vC  |          |
            |      | A-4 p vC |     |              |      |      | s vC  |          |
            |      | C-5 p v9 |     |              |      |      | s vC  |          |
            |      | E-5 p v9 |     |              |      |      | s vC  |          |
            |      | A-5 p v9 |     |              |      |      | s vC  |          |
            |      | E-5 p vC |     |              |      |      | s vC  |          |
            |      | C-5 p v9 |     |              |      |      | s vC  |          |
            |      | E-5 p v9 |     |              |      |      | s vC  |          |
            |      | A-5 p v9 |     |              |      |      | s vC  |          |
        `,drop:`
            # lead  | pluck    | pad       | gated pad | bass  | kick | snare | open hat | crash
            | A-4 L | D-5 p vC | D-4 D c37 |           |       | k    |       |          | C
            |       | F-5 p v9 |           |           |       |      |       |          |
            |       | A-5 p v9 |           |           | D-2 B |      |       | o        |
            | D-5 L | D-6 p v9 |           |           |       |      |       |          |
            |       | A-5 p vC |           |           | ===   | k    |       |          |
            |       | F-5 p v9 |           |           |       |      |       |          |
            | F-5 L | A-5 p v9 |           |           | D-2 B |      |       | o        |
            |       | D-6 p v9 |           |           |       |      |       |          |
            | E-5 L | D-5 p vC |           |           | ===   | k    |       |          |
            |       | F-5 p v9 |           |           |       |      |       |          |
            | D-5 L | A-5 p v9 |           |           | D-2 B |      |       | o        |
            |       | D-6 p v9 |           |           |       |      |       |          |
            | C-5 L | A-5 p vC |           |           | ===   | k    |       |          |
            |       | F-5 p v9 |           |           |       |      |       |          |
            | A-4 L | A-5 p v9 |           |           | D-2 B |      |       | o        |
            |       | D-6 p v9 |           |           |       |      |       |          |
            | A#4 L | A#4 p vC | A#3 D c47 |           |       | k    |       |          |
            |       | D-5 p v9 |           |           |       |      |       |          |
            |       | F-5 p v9 |           |           | A#1 B |      |       | o        |
            | D-5 L | A#5 p v9 |           |           |       |      |       |          |
            |       | F-5 p vC |           |           | ===   | k    |       |          |
            |       | D-5 p v9 |           |           |       |      |       |          |
            | F-5 L | F-5 p v9 |           |           | A#1 B |      |       | o        |
            |       | A#5 p v9 |           |           |       |      |       |          |
            |       | A#4 p vC |           |           | ===   | k    |       |          |
            |       | D-5 p v9 |           |           |       |      |       |          |
            | D-5 L | F-5 p v9 |           |           | A#1 B |      |       | o        |
            |       | A#5 p v9 |           |           |       |      |       |          |
            | F-5 L | F-5 p vC |           |           | ===   | k    |       |          |
            |       | D-5 p v9 |           |           |       |      |       |          |
            |       | F-5 p v9 |           |           | A#1 B |      |       | o        |
            |       | A#5 p v9 |           |           |       |      |       |          |
            | G-5 L | C-5 p vC | C-4 D c47 |           |       | k    |       |          |
            |       | E-5 p v9 |           |           |       |      |       |          |
            |       | G-5 p v9 |           |           | C-2 B |      |       | o        |
            | E-5 L | C-6 p v9 |           |           |       |      |       |          |
            |       | G-5 p vC |           |           | ===   | k    |       |          |
            |       | E-5 p v9 |           |           |       |      |       |          |
            | C-5 L | G-5 p v9 |           |           | C-2 B |      |       | o        |
            |       | C-6 p v9 |           |           |       |      |       |          |
            | E-5 L | C-5 p vC |           |           | ===   | k    |       |          |
            |       | E-5 p v9 |           |           |       |      |       |          |
            | G-5 L | G-5 p v9 |           |           | C-2 B |      |       | o        |
            |       | C-6 p v9 |           |           |       |      |       |          |
            | A-5 L | G-5 p vC |           |           | ===   | k    |       |          |
            |       | E-5 p v9 |           |           |       |      |       |          |
            | G-5 L | G-5 p v9 |           |           | C-2 B |      |       | o        |
            |       | C-6 p v9 |           |           |       |      |       |          |
            | E-5 L | A-4 p vC | A-3 D c37 |           |       | k    |       |          |
            |       | C-5 p v9 |           |           |       |      |       |          |
            |       | E-5 p v9 |           |           | A-1 B |      |       | o        |
            |       | A-5 p v9 |           |           |       |      |       |          |
            |       | E-5 p vC |           |           | ===   | k    |       |          |
            |       | C-5 p v9 |           |           |       |      |       |          |
            | C-5 L | E-5 p v9 |           |           | A-1 B |      |       | o        |
            |       | A-5 p v9 |           |           |       |      |       |          |
            | A-4 L | A-4 p vC |           |           | ===   | k    |       |          |
            |       | C-5 p v9 |           |           |       |      |       |          |
            |       | E-5 p v9 |           |           | A-1 B |      |       | o        |
            |       | A-5 p v9 |           |           |       |      |       |          |
            | E-5 L | E-5 p vC |           |           | ===   | k    |       |          |
            |       | C-5 p v9 |           |           |       |      |       |          |
            |       | E-5 p v9 |           |           | A-1 B |      |       | o        |
            |       | A-5 p v9 |           |           |       |      |       |          |
        `},order:[`breakdown`,`build`,`drop`,`drop`],loop:0})},Dt={name:`Copper Sky`,style:`Amiga module`,techniques:[`Four channels, panned hard left and right in pairs, as the Amiga's sound chip had them`,`Samples bounced at 16.5 kHz and 8 bits, their tones looped over a whole number of cycles`,`The sampler character: no smoothing between the samples, so the 8-bit grit stays`,`Chords as fast arpeggios on the lead's own sample (a37, a47)`,`Vibrato on the held notes, as the trackers added it`],song:u({bpm:125,volume:.76,character:`sampler`,instruments:{B:yt,L:bt,C:xt,k:St,s:Ct,h:wt},mixer:[{pan:-.9},{pan:.9},{pan:.9},{pan:-.9}],patterns:{intro:`
            # bass (left) | lead (right) | chords (right) | drums (left)
            | A-2 B       |              | A-4 C a37      | k
            |             |              |                |
            | A-2         |              |                | h v8
            |             |              |                |
            | A-3         |              |                | s
            |             |              |                |
            | A-2         |              |                | h v8
            |             |              |                |
            | A-2         |              |                | k
            |             |              |                |
            | A-3         |              |                | k vB
            |             |              |                |
            | A-2         |              |                | s
            |             |              |                |
            | A-3         |              |                | h v8
            |             |              |                |
            | F-2         |              | F-4 a47        | k
            |             |              |                |
            | F-2         |              |                | h v8
            |             |              |                |
            | F-3         |              |                | s
            |             |              |                |
            | F-2         |              |                | h v8
            |             |              |                |
            | F-2         |              |                | k
            |             |              |                |
            | F-3         |              |                | k vB
            |             |              |                |
            | F-2         |              |                | s
            |             |              |                |
            | F-3         |              |                | h v8
            |             |              |                |
            | C-3         |              | C-5 a47        | k
            |             |              |                |
            | C-3         |              |                | h v8
            |             |              |                |
            | C-4         |              |                | s
            |             |              |                |
            | C-3         |              |                | h v8
            |             |              |                |
            | C-3         |              |                | k
            |             |              |                |
            | C-4         |              |                | k vB
            |             |              |                |
            | C-3         |              |                | s
            |             |              |                |
            | C-4         |              |                | h v8
            |             |              |                |
            | G-2         |              | G-4 a47        | k
            |             |              |                |
            | G-2         |              |                | h v8
            |             |              |                |
            | G-3         |              |                | s
            |             |              |                |
            | G-2         |              |                | h v8
            |             |              |                |
            | G-2         |              |                | k
            |             |              |                |
            | G-3         |              |                | k vB
            |             |              |                |
            | G-2         |              |                | s
            |             |              |                |
            | G-3         |              |                | s vA
            |             |              |                |
        `,theme:`
            # bass (left) | lead (right) | chords (right) | drums (left)
            | A-2 B       | E-5 L        | A-4 C a37      | k
            |             |              |                |
            | A-2         |              |                | h v8
            |             |              |                |
            | A-3         | A-5 L        |                | s
            |             |              |                |
            | A-2         |              |                | h v8
            |             |              |                |
            | A-2         | G-5 L        |                | k
            |             |              |                |
            | A-3         | E-5 L        |                | k vB
            |             |              |                |
            | A-2         | C-5 L        |                | s
            |             |              |                |
            | A-3         |              |                | h v8
            |             |              |                |
            | F-2         | D-5          | F-4 a47        | k
            |             |              |                |
            | F-2         | C-5          |                | h v8
            |             |              |                |
            | F-3         | A-4          |                | s
            |             |              |                |
            | F-2         |              |                | h v8
            |             |              |                |
            | F-2         | C-5          |                | k
            |             |              |                |
            | F-3         |              |                | k vB
            |             |              |                |
            | F-2         | F-5          |                | s
            |             |              |                |
            | F-3         |              |                | h v8
            |             |              |                |
            | C-3         | E-5          | C-5 a47        | k
            |             |              |                |
            | C-3         |              |                | h v8
            |             |              |                |
            | C-4         |              |                | s
            |             |              |                |
            | C-3         | D-5          |                | h v8
            |             |              |                |
            | C-3         | C-5          |                | k
            |             |              |                |
            | C-4         | D-5          |                | k vB
            |             |              |                |
            | C-3         | E-5          |                | s
            |             |              |                |
            | C-4         |              |                | h v8
            |             |              |                |
            | G-2         | D-5 ~        | G-4 a47        | k
            |             |              |                |
            | G-2         |              |                | h v8
            |             |              |                |
            | G-3         |              |                | s
            |             |              |                |
            | G-2         |              |                | h v8
            |             |              |                |
            | G-2         | B-4          |                | k
            |             |              |                |
            | G-3         |              |                | k vB
            |             |              |                |
            | G-2         | G-4          |                | s
            |             |              |                |
            | G-3         |              |                | s vA
            |             |              |                |
        `,answer:`
            # bass (left) | lead (right) | chords (right) | drums (left)
            | A-2 B       | C-6 L        | A-4 C a37      | k
            |             |              |                |
            | A-2         |              |                | h v8
            |             |              |                |
            | A-3         | B-5 L        |                | s
            |             |              |                |
            | A-2         | A-5 L        |                | h v8
            |             |              |                |
            | A-2         | G-5 L        |                | k
            |             |              |                |
            | A-3         |              |                | k vB
            |             |              |                |
            | A-2         | E-5 L        |                | s
            |             |              |                |
            | A-3         |              |                | h v8
            |             |              |                |
            | F-2         | F-5          | F-4 a47        | k
            |             |              |                |
            | F-2         |              |                | h v8
            |             |              |                |
            | F-3         | E-5          |                | s
            |             |              |                |
            | F-2         | D-5          |                | h v8
            |             |              |                |
            | F-2         | C-5          |                | k
            |             |              |                |
            | F-3         |              |                | k vB
            |             |              |                |
            | F-2         | A-4          |                | s
            |             |              |                |
            | F-3         |              |                | h v8
            |             |              |                |
            | C-3         | G-5          | C-5 a47        | k
            |             |              |                |
            | C-3         |              |                | h v8
            |             |              |                |
            | C-4         | E-5          |                | s
            |             |              |                |
            | C-3         |              |                | h v8
            |             |              |                |
            | C-3         | C-6          |                | k
            |             |              |                |
            | C-4         |              |                | k vB
            |             |              |                |
            | C-3         | B-5          |                | s
            |             |              |                |
            | C-4         |              |                | h v8
            |             |              |                |
            | G-2         | A-5 ~        | G-4 a47        | k
            |             |              |                |
            | G-2         |              |                | h v8
            |             |              |                |
            | G-3         |              |                | s
            |             |              |                |
            | G-2         |              |                | h v8
            |             |              |                |
            | G-2         |              |                | k
            |             |              |                |
            | G-3         |              |                | k vB
            |             |              |                |
            | G-2         | G#5          |                | s
            |             |              |                |
            | G-3         |              |                | s vA
            |             |              |                |
        `,calm:`
            # bass (left) | lead (right) | chords (right) | drums (left)
            | A-2 B v9    | A-5 ~ L      | A-4 C a37      | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            | F-2 v9      | A-5 ~        | F-4 a47        | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             | C-6 ~        |                | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            | C-3 v9      | G-5 ~        | C-5 a47        | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            | G-2 v9      | B-5 ~        | G-4 a47        | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             |              |                | h v6
            |             |              |                |
            |             |              |                |
            |             |              |                |
            |             | G#5          |                |
            |             |              |                |
            |             |              |                |
            |             |              |                |
        `},order:[`intro`,`theme`,`answer`,`theme`,`calm`,`answer`],loop:1})},Ot={name:`Fuse Box`,style:`Big beat`,techniques:[`The jungle tune's break played five semitones down, so its slices fit 127 beats a minute`,`The break's last beats chopped into repeats, and a snare roll from its own snare slice`,`A riff of two saws driven hard into a resonant filter`,`An acid line with accents, and the orchestra hit on the downbeats`,`A siren for the breakdown: a pulse bent slowly up and down by an LFO`],song:u({bpm:127,volume:1.45,character:`sampler`,instruments:{b:I,k:Le,R:qe,a:je,H:gt,Z:Je,x:P},reverb:{size:.5,decayMs:1400,level:.3},echo:{timeBeats:.75,feedback:.35,isPingPong:!0,level:.3},mixer:[{},{},{},{pan:.3,echo:.3},{reverb:.3},{pan:-.2}],patterns:{introA:`
            # break     | kick | riff | acid | stab | siren | crash
            | G-3 b s00 |      |      |      |      |       |
            | G-3 s01   |      |      |      |      |       |
            | G-3 s02   |      |      |      |      |       |
            | G-3 s03   |      |      |      |      |       |
            | G-3 s04   |      |      |      |      |       |
            | G-3 s05   |      |      |      |      |       |
            | G-3 s06   |      |      |      |      |       |
            | G-3 s07   |      |      |      |      |       |
            | G-3 s08   |      |      |      |      |       |
            | G-3 s09   |      |      |      |      |       |
            | G-3 s0A   |      |      |      |      |       |
            | G-3 s0B   |      |      |      |      |       |
            | G-3 s0C   |      |      |      |      |       |
            | G-3 s0D   |      |      |      |      |       |
            | G-3 s0E   |      |      |      |      |       |
            | G-3 s0F   |      |      |      |      |       |
        `,introB:`
            # break     | kick | riff | acid | stab | siren | crash
            | G-3 b s10 |      |      |      |      |       |
            | G-3 s11   |      |      |      |      |       |
            | G-3 s12   |      |      |      |      |       |
            | G-3 s13   |      |      |      |      |       |
            | G-3 s14   |      |      |      |      |       |
            | G-3 s15   |      |      |      |      |       |
            | G-3 s16   |      |      |      |      |       |
            | G-3 s17   |      |      |      |      |       |
            | G-3 s18   |      |      |      |      |       |
            | G-3 s19   |      |      |      |      |       |
            | G-3 s1A   |      |      |      |      |       |
            | G-3 s1B   |      |      |      |      |       |
            | G-3 s1C   |      |      |      |      |       |
            | G-3 s1D   |      |      |      |      |       |
            | G-3 s1E   |      |      |      |      |       |
            | G-3 s1F   |      |      |      |      |       |
        `,grooveA:`
            # break     | kick | riff  | acid | stab | siren | crash
            | G-3 b s00 |      | E-2 R |      |      |       |
            | G-3 s01   |      |       |      |      |       |
            | G-3 s02   |      | ===   |      |      |       |
            | G-3 s03   |      | E-2 R |      |      |       |
            | G-3 s04   |      | G-2 R |      |      |       |
            | G-3 s05   |      |       |      |      |       |
            | G-3 s06   |      | E-2 R |      |      |       |
            | G-3 s07   |      |       |      |      |       |
            | G-3 s08   |      | A-2 R |      |      |       |
            | G-3 s09   |      |       |      |      |       |
            | G-3 s0A   |      | A#2 R |      |      |       |
            | G-3 s0B   |      | B-2 R |      |      |       |
            | G-3 s0C   |      |       |      |      |       |
            | G-3 s0D   |      |       |      |      |       |
            | G-3 s0E   |      | D-3 R |      |      |       |
            | G-3 s0F   |      |       |      |      |       |
        `,grooveB:`
            # break     | kick | riff  | acid | stab | siren | crash
            | G-3 b s10 |      | E-2 R |      |      |       |
            | G-3 s11   |      |       |      |      |       |
            | G-3 s12   |      | ===   |      |      |       |
            | G-3 s13   |      | E-2 R |      |      |       |
            | G-3 s14   |      | G-2 R |      |      |       |
            | G-3 s15   |      |       |      |      |       |
            | G-3 s16   |      | E-2 R |      |      |       |
            | G-3 s17   |      |       |      |      |       |
            | G-3 s18   |      | A-2 R |      |      |       |
            | G-3 s19   |      |       |      |      |       |
            | G-3 s1A   |      | A#2 R |      |      |       |
            | G-3 s1B   |      | B-2 R |      |      |       |
            | G-3 s1C   |      |       |      |      |       |
            | G-3 s1D   |      |       |      |      |       |
            | G-3 s1E   |      | D-3 R |      |      |       |
            | G-3 s1F   |      |       |      |      |       |
        `,dropA:`
            # break     | kick | riff  | acid    | stab  | siren | crash
            | G-3 b s00 | k    | E-2 R | E-3 a ! | E-4 H |       | x
            | G-3 s01   |      |       |         |       |       |
            | G-3 s02   |      | ===   | E-3     |       |       |
            | G-3 s03   |      | E-2 R | E-4     |       |       |
            | G-3 s04   |      | G-2 R |         |       |       |
            | G-3 s05   |      |       | E-3 !   |       |       |
            | G-3 s06   |      | E-2 R | G-3     |       |       |
            | G-3 s07   |      |       |         |       |       |
            | G-3 s08   | k    | A-2 R | E-3 !   |       |       |
            | G-3 s09   |      |       |         |       |       |
            | G-3 s0A   |      | A#2 R | D-4     |       |       |
            | G-3 s0B   |      | B-2 R | E-3     |       |       |
            | G-3 s0C   |      |       |         |       |       |
            | G-3 s0D   |      |       | G-3 !   |       |       |
            | G-3 s0E   |      | D-3 R | A-3     |       |       |
            | G-3 s0F   |      |       |         |       |       |
        `,dropB:`
            # break     | kick | riff  | acid    | stab | siren | crash
            | G-3 b s10 | k    | E-2 R | E-3 a ! |      |       |
            | G-3 s11   |      |       |         |      |       |
            | G-3 s12   |      | ===   | E-3     |      |       |
            | G-3 s13   |      | E-2 R | E-4     |      |       |
            | G-3 s14   |      | G-2 R |         |      |       |
            | G-3 s15   |      |       | E-3 !   |      |       |
            | G-3 s16   |      | E-2 R | G-3     |      |       |
            | G-3 s17   |      |       |         |      |       |
            | G-3 s18   | k    | A-2 R | E-3 !   |      |       |
            | G-3 s19   |      |       |         |      |       |
            | G-3 s1A   |      | A#2 R | D-4     |      |       |
            | G-3 s1B   |      | B-2 R | E-3     |      |       |
            | G-3 s14   |      |       |         |      |       |
            | G-3 s10   |      |       | G-3 !   |      |       |
            | G-3 s14   |      | D-3 R | A-3     |      |       |
            | G-3 s10   |      |       |         |      |       |
        `,roll:`
            # break        | kick | riff | acid | stab  | siren | crash
            | G-3 b s04 v9 |      |      |      |       |       |
            |              |      |      |      |       |       |
            | G-3 s04 v9   |      |      |      |       |       |
            |              |      |      |      |       |       |
            | G-3 s04 v9   |      |      |      |       |       |
            |              |      |      |      |       |       |
            | G-3 s04 v9   |      |      |      |       |       |
            |              |      |      |      |       |       |
            | G-3 s04 vA   |      |      |      |       |       |
            | G-3 s04 vA   |      |      |      |       |       |
            | G-3 s04 vA   |      |      |      |       |       |
            | G-3 s04 vA   |      |      |      |       |       |
            | G-3 s04 vC   |      |      |      | E-4 H |       |
            | G-3 s04 vC   |      |      |      |       |       |
            | G-3 s04 vC   |      |      |      |       |       |
            | G-3 s04 vC   |      |      |      |       |       |
        `,drift:`
            # break | kick | riff  | acid | stab | siren | crash
            |       |      | E-2 R |      |      | B-4 Z |
            |       |      |       |      |      |       |
            |       |      | ===   |      |      |       |
            |       |      | E-2 R |      |      |       |
            |       |      | G-2 R |      |      |       |
            |       |      |       |      |      |       |
            |       |      | E-2 R |      |      |       |
            |       |      |       |      |      |       |
            |       |      | A-2 R |      |      |       |
            |       |      |       |      |      |       |
            |       |      | A#2 R |      |      |       |
            |       |      | B-2 R |      |      |       |
            |       |      |       |      |      |       |
            |       |      |       |      |      |       |
            |       |      | D-3 R |      |      |       |
            |       |      |       |      |      |       |
        `},order:[`introA`,`introB`,`introA`,`introB`,`grooveA`,`grooveB`,`grooveA`,`grooveB`,`roll`,`dropA`,`dropB`,`dropA`,`dropB`,`drift`,`drift`,`drift`,`roll`,`dropA`,`dropB`,`dropA`,`dropB`],loop:4})},kt={name:`Hairpin Night`,style:`Racing game Eurobeat`,techniques:[`The octave bass: the root on the beat, the octave on the offbeat`,`A lead of three bright saws, doubled an octave down in the chorus`,`Rave stabs as whole chords from one voice (c37, c47), on the offbeats`,`A verse in A minor lifting into a chorus that starts on F`,`Open hats on every offbeat, at 156 beats a minute`],song:u({bpm:156,volume:1.68,instruments:{L:Ge,S:Pe,B:Ke,k,c:j,h:M,o:N,x:P},reverb:{size:.5,decayMs:1300,level:.3},echo:{timeBeats:.75,feedback:.3,isPingPong:!0,level:.3},mixer:[{pan:0},{pan:.25},{pan:-.25}],patterns:{intro:`
            # lead  | lead, octave down | stabs        | bass  | kick | clap | hat  | open hat | crash
            |       |                   |              | A-2 B | k    |      |      |          | x
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | A-4 S c37 vC | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | A-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | A-4 c37 vA   | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | A-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | A-4 c37 vC   | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | A-2   | k    | c    |      |          |
            |       |                   | A-4 c37 vA   |       |      |      | h v5 |          |
            |       |                   |              | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | F-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | F-4 c47 vC   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | F-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | F-4 c47 vA   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | F-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | F-4 c47 vC   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | F-2   | k    | c    |      |          |
            |       |                   | F-4 c47 vA   |       |      |      | h v5 |          |
            |       |                   |              | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | G-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | G-4 c47 vC   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | G-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | G-4 c47 vA   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | G-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | G-4 c47 vC   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | G-2   | k    | c    |      |          |
            |       |                   | G-4 c47 vA   |       |      |      | h v5 |          |
            |       |                   |              | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | E-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | E-4 c37 vC   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | E-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | E-4 c37 vA   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | E-5 L |                   |              | E-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5 L |                   | E-4 c37 vC   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5 L |                   |              | E-2   | k    | c    |      |          |
            |       |                   | E-4 c37 vA   |       |      |      | h v5 |          |
            | B-5 L |                   |              | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
        `,verse:`
            # lead  | lead, octave down | stabs        | bass  | kick | clap | hat  | open hat | crash
            | E-5 L |                   |              | A-2 B | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5 L |                   | A-4 S c37 vC | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | C-6 L |                   |              | A-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5 L |                   | A-4 c37 vA   | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5 L |                   |              | A-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | A-4 c37 vC   | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | E-5 L |                   |              | A-2   | k    | c    |      |          |
            |       |                   | A-4 c37 vA   |       |      |      | h v5 |          |
            |       |                   |              | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | F-5   |                   |              | F-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5   |                   | F-4 c47 vC   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | C-6   |                   |              | F-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5   |                   | F-4 c47 vA   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5   |                   |              | F-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | F-4 c47 vC   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | F-5   |                   |              | F-2   | k    | c    |      |          |
            |       |                   | F-4 c47 vA   |       |      |      | h v5 |          |
            |       |                   |              | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5   |                   |              | G-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5   |                   | G-4 c47 vC   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | D-6   |                   |              | G-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5   |                   | G-4 c47 vA   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5   |                   |              | G-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | G-4 c47 vC   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5   |                   |              | G-2   | k    | c    |      |          |
            |       |                   | G-4 c47 vA   |       |      |      | h v5 |          |
            |       |                   |              | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | E-5   |                   |              | E-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | E-4 c37 vC   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | E-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | E-4 c37 vA   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5   |                   |              | E-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | E-4 c37 vC   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5   |                   |              | E-2   | k    | c    |      |          |
            |       |                   | E-4 c37 vA   |       |      |      | h v5 |          |
            |       |                   |              | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
        `,chorus:`
            # lead  | lead, octave down | stabs        | bass  | kick | clap | hat  | open hat | crash
            | A-5 L | A-4 L v9          |              | F-2 B | k    |      |      |          | x
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | F-4 S c47 vC | F-3   |      |      |      | o        |
            | C-6 L | C-5 L v9          |              |       |      |      | h v5 |          |
            |       |                   |              | F-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5 L | A-4 L v9          | F-4 c47 vA   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5 L | G-4 L v9          |              | F-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5 L | A-4 L v9          | F-4 c47 vC   | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | C-6 L | C-5 L v9          |              | F-2   | k    | c    |      |          |
            |       |                   | F-4 c47 vA   |       |      |      | h v5 |          |
            |       |                   |              | F-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5   | B-4 v9            |              | G-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | G-4 c47 vC   | G-3   |      |      |      | o        |
            | D-6   | D-5 v9            |              |       |      |      | h v5 |          |
            |       |                   |              | G-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5   | B-4 v9            | G-4 c47 vA   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5   | A-4 v9            |              | G-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5   | B-4 v9            | G-4 c47 vC   | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | D-6   | D-5 v9            |              | G-2   | k    | c    |      |          |
            |       |                   | G-4 c47 vA   |       |      |      | h v5 |          |
            |       |                   |              | G-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | E-6   | E-5 v9            |              | E-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | E-4 c37 vC   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | E-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | D-6   | D-5 v9            | E-4 c37 vA   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | B-5   | B-4 v9            |              | E-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | E-4 c37 vC   | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5   | G-4 v9            |              | E-2   | k    | c    |      |          |
            |       |                   | E-4 c37 vA   |       |      |      | h v5 |          |
            |       |                   |              | E-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5   | A-4 v9            |              | A-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | A-4 c37 vC   | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   |              | A-2   | k    | c    |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            |       |                   | A-4 c37 vA   | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | E-5   | E-4 v9            |              | A-2   | k    |      |      |          |
            |       |                   |              |       |      |      | h v5 |          |
            | G-5   | G-4 v9            | A-4 c37 vC   | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
            | A-5   | A-4 v9            |              | A-2   | k    | c    |      |          |
            |       |                   | A-4 c37 vA   |       |      |      | h v5 |          |
            |       |                   |              | A-3   |      |      |      | o        |
            |       |                   |              |       |      |      | h v5 |          |
        `},order:[`intro`,`verse`,`verse`,`chorus`,`chorus`,`intro`,`verse`,`chorus`,`chorus`],loop:1})},At={name:`Lantern`,style:`Ballad`,techniques:[`A four-operator FM electric piano, its tine brighter the harder it is struck`,`A choir's "aah" from a sample, held in a back-and-forth loop`,`An FM bell whose modulator is not a whole multiple of the note`,`The chorus and a long reverb, as the era's ballads had them`],song:u({bpm:72,volume:.88,instruments:{E:xe,u:Ne,A:_t,L:Te,k,s:A,h:M},reverb:{size:.9,decayMs:3500,damping:.5,level:.45},chorus:{depth:.6,rateHz:.5,level:.5},echo:{timeBeats:.5,feedback:.3,level:.2},mixer:[{pan:-.3},{},{pan:.3},{},{pan:-.5},{pan:.5}],patterns:{verse:`
            # keys     | keys     | keys     | bass  | choir | choir | bell  | kick | snare | hat
            | E-4 E vB | G-4 E vB | C-5 E vB | C-3 u | E-4 A | G-4 A | E-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | D-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            | E-4 E v7 | G-4 E v7 | C-5 E v7 |       |       |       | C-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | G-4 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | D-4 E vB | G-4 E vB | B-4 E vB | B-2 u | D-4 A | G-4 A | B-4 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | D-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | D-4 E v7 | G-4 E v7 | B-4 E v7 |       |       |       | G-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | E-4 E vB | A-4 E vB | C-5 E vB | A-2 u | C-4 A | E-4 A | A-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | G-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            | E-4 E v7 | A-4 E v7 | C-5 E v7 |       |       |       | E-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | C-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | F-4 E vB | A-4 E vB | C-5 E vB | F-2 u | C-4 A | F-4 A | C-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | A-4 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | F-4 E v7 | A-4 E v7 | C-5 E v7 |       |       |       | C-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | D-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
        `,chorus:`
            # keys     | keys     | keys     | bass  | choir | choir | bell  | kick | snare | hat
            | F-4 E vB | A-4 E vB | C-5 E vB | F-2 u | C-4 A | F-4 A | C-6 L | k v9 |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | A-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            | F-4 E v7 | A-4 E v7 | C-5 E v7 |       |       |       | F-5 L |      | s v6  | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       | k v7 |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | A-5 L |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | D-4 E vB | G-4 E vB | B-4 E vB | G-2 u | D-4 A | G-4 A | B-5 L | k v9 |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | G-5 L |      |       |
            |          |          |          |       |       |       |       |      |       |
            | D-4 E v7 | G-4 E v7 | B-4 E v7 |       |       |       | D-5 L |      | s v6  | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       | k v7 |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | E-4 E vB | G#4 E vB | B-4 E vB | E-2 u | B-3 A | E-4 A | G#5 L | k v9 |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | B-5 L |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | E-4 E v7 | G#4 E v7 | B-4 E v7 |       |       |       | E-6 L |      | s v6  | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       | k v7 |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | E-4 E vB | A-4 E vB | C-5 E vB | A-2 u | C-4 A | E-4 A | C-6 L | k v9 |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       | B-5 L |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            | E-4 E v7 | A-4 E v7 | C-5 E v7 |       |       |       | A-5 L |      | s v6  | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       | k v7 |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       | h v3
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
            |          |          |          |       |       |       |       |      |       |
        `},order:[`verse`,`verse`,`chorus`,`chorus`],loop:0})},jt={name:`Long Exposure`,style:`Ambient house`,techniques:[`Four chords of E major, each a third below the last, which all hold B and E, so every change is smooth`,`An FM electric piano that sways between the speakers, on an LFO timed in beats`,`Two pads that take turns, so each chord swells in over the last one's long release`,`A soft FM arpeggio of three notes across the sixteenths, through the ping-pong echo, its brightness drifting`,`Wind: white noise through a band-pass filter, swept by a slow LFO`,`A gliding lead, and a bass that holds one note under the chords in the breakdown`],song:u({bpm:112,volume:1.43,instruments:{k:tt,c:j,h:M,o:N,B:Qe,D:Xe,E:Ye,A:Ze,L:$e,W:et},pump:{channel:0,depth:.3,releaseMs:260},reverb:{size:.85,decayMs:3800,level:.45},echo:{timeBeats:.75,feedback:.5,toneHz:2600,isPingPong:!0,level:.4},chorus:{depth:.6,rateHz:.3,level:.5},mixer:[{},{pan:.2,reverb:.25},{},{pan:-.15},{pan:.15},{pan:-.25},{pan:.25},{pan:-.3,echo:.3},{pan:.1,reverb:.2},{}],patterns:{intro:`
            # kick | hats, clap | bass | pad       | pad       | keys | keys | arp      | lead | wind
            |      |            |      | B-3 D c47 | ===       |      |      | B-4 A v6 |      | C-4 W vC
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      | ===       | B-3 D c59 |      |      | F#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | F#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      | B-3 c25   | ===       |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | G#5 v4   |      |
            |      |            |      | ===       | B-3 c5A   |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | A-5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | A-5 v6   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v6   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v6   |      |
            |      |            |      |           |           |      |      | A-5 v4   |      |
            |      |            |      |           |           |      |      | B-4 v4   |      |
            |      |            |      |           |           |      |      | E-5 v4   |      |
        `,groove:`
            # kick | hats, clap | bass  | pad       | pad       | keys     | keys     | arp      | lead | wind
            | k    | h v5       | E-2 B | B-3 D c47 | ===       | G#3 E vC | D#4 E vC | B-4 A v9 |      | C-4 W v8
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       |       |           |           |          |          | G#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | c v7       |       |           |           |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | G#5 v6   |      |
            |      | o v5       |       |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | h v5       |       |           |           |          |          | G#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       | ===   |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | G#5 v6   |      |
            | k    | c v7       | E-2   |           |           | ===      | ===      | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       | ===   |           |           | G#3 v8   | D#4 v8   | G#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | h v5       | E-2   |           |           |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | G#5 v6   |      |
            |      | o v5       |       |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | c v7       |       |           |           |          |          | G#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       |       |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | G#5 v6   |      |
            | k    | h v5       |       |           |           |          |          | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       | ===   |           |           |          |          | G#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | c v7       | B-2   |           |           | ===      | ===      | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | G#5 v6   |      |
            |      | o v5       |       |           |           | G#3 vC   | E-4 vC   | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | h v5       | C#2   | ===       | B-3 D c59 |          |          | F#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       |       |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | F#5 v6   |      |
            | k    | c v7       |       |           |           |          |          | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       |       |           |           |          |          | F#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | h v5       |       |           |           |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | F#5 v6   |      |
            |      | o v5       | ===   |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | c v7       | C#2   |           |           | ===      | ===      | F#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       | ===   |           |           | G#3 v8   | E-4 v8   | E-5 v6   |      |
            |      |            |       |           |           |          |          | F#5 v6   |      |
            | k    | h v5       | C#2   |           |           |          |          | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       |       |           |           |          |          | F#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | c v7       |       |           |           |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | F#5 v6   |      |
            |      | o v5       |       |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | h v5       |       |           |           |          |          | F#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       | ===   |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | F#5 v6   |      |
            | k    | c v7       | G#2   |           |           | ===      | ===      | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       |       |           |           | G#3 vC   | C#4 vC   | F#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | h v5       | A-1   | B-3 c25   | ===       |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | G#5 v6   |      |
            |      | o v5       |       |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | c v7       |       |           |           |          |          | G#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       |       |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | G#5 v6   |      |
            | k    | h v5       |       |           |           |          |          | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       | ===   |           |           |          |          | G#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | c v7       | A-1   |           |           | ===      | ===      | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | G#5 v6   |      |
            |      | o v5       | ===   |           |           | G#3 v8   | C#4 v8   | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | h v5       | A-1   |           |           |          |          | G#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       |       |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | G#5 v6   |      |
            | k    | c v7       |       |           |           |          |          | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       |       |           |           |          |          | G#5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | h v5       |       |           |           |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | G#5 v6   |      |
            |      | o v5       | ===   |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | c v7       | E-2   |           |           | ===      | ===      | G#5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       |       |           |           | A-3 vC   | E-4 vC   | E-5 v6   |      |
            |      |            |       |           |           |          |          | G#5 v6   |      |
            | k    | h v5       | F#1   | ===       | B-3 c5A   |          |          | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       |       |           |           |          |          | A-5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | c v7       |       |           |           |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | A-5 v6   |      |
            |      | o v5       |       |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | h v5       |       |           |           |          |          | A-5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       | ===   |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | A-5 v6   |      |
            | k    | c v7       | F#1   |           |           | ===      | ===      | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       | ===   |           |           | A-3 v8   | E-4 v8   | A-5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | h v5       | F#1   |           |           |          |          | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | A-5 v6   |      |
            |      | o v5       |       |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
            | k    | c v7       |       |           |           |          |          | A-5 v9   |      |
            |      | h v3       |       |           |           |          |          | B-4 v6   |      |
            |      | o v5       |       |           |           |          |          | E-5 v6   |      |
            |      |            |       |           |           |          |          | A-5 v6   |      |
            | k    | h v5       |       |           |           |          |          | B-4 v9   |      |
            |      | h v3       |       |           |           |          |          | E-5 v6   |      |
            |      | o v5       | ===   |           |           |          |          | A-5 v6   |      |
            |      |            |       |           |           |          |          | B-4 v6   |      |
            | k    | c v7       | C#2   |           |           | ===      | ===      | E-5 v9   |      |
            |      | h v3       |       |           |           |          |          | A-5 v6   |      |
            |      | o v5       |       |           |           |          |          | B-4 v6   |      |
            |      |            |       |           |           |          |          | E-5 v6   |      |
        `,drift:`
            # kick | hats, clap | bass  | pad       | pad       | keys     | keys     | arp      | lead  | wind
            | k    | h v5       | E-2 B | B-3 D c47 | ===       | G#3 E vC | D#4 E vC | B-4 A v9 | B-5 L | C-4 W v8
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       |       |           |           |          |          | G#5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | c v7       |       |           |           |          |          | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | G#5 v6   |       |
            |      | o v5       |       |           |           |          |          | B-4 v6   |       |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | h v5       |       |           |           |          |          | G#5 v9   |       |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       | ===   |           |           |          |          | E-5 v6   | G#5   |
            |      |            |       |           |           |          |          | G#5 v6   |       |
            | k    | c v7       | E-2   |           |           | ===      | ===      | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       | ===   |           |           | G#3 v8   | D#4 v8   | G#5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | h v5       | E-2   |           |           |          |          | E-5 v9   | F#5   |
            |      | h v3       |       |           |           |          |          | G#5 v6   |       |
            |      | o v5       |       |           |           |          |          | B-4 v6   |       |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | c v7       |       |           |           |          |          | G#5 v9   |       |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       |       |           |           |          |          | E-5 v6   |       |
            |      |            |       |           |           |          |          | G#5 v6   |       |
            | k    | h v5       |       |           |           |          |          | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       | ===   |           |           |          |          | G#5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | c v7       | B-2   |           |           | ===      | ===      | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | G#5 v6   |       |
            |      | o v5       |       |           |           | G#3 vC   | E-4 vC   | B-4 v6   | ===   |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | h v5       | C#2   | ===       | B-3 D c59 |          |          | F#5 v9   | G#5   |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       |       |           |           |          |          | E-5 v6   |       |
            |      |            |       |           |           |          |          | F#5 v6   |       |
            | k    | c v7       |       |           |           |          |          | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       |       |           |           |          |          | F#5 v6   | F#5   |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | h v5       |       |           |           |          |          | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | F#5 v6   |       |
            |      | o v5       | ===   |           |           |          |          | B-4 v6   | E-5   |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | c v7       | C#2   |           |           | ===      | ===      | F#5 v9   |       |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       | ===   |           |           | G#3 v8   | E-4 v8   | E-5 v6   |       |
            |      |            |       |           |           |          |          | F#5 v6   |       |
            | k    | h v5       | C#2   |           |           |          |          | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       |       |           |           |          |          | F#5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | c v7       |       |           |           |          |          | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | F#5 v6   |       |
            |      | o v5       |       |           |           |          |          | B-4 v6   |       |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | h v5       |       |           |           |          |          | F#5 v9   |       |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       | ===   |           |           |          |          | E-5 v6   |       |
            |      |            |       |           |           |          |          | F#5 v6   |       |
            | k    | c v7       | G#2   |           |           | ===      | ===      | B-4 v9   | ===   |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       |       |           |           | G#3 vC   | C#4 vC   | F#5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | h v5       | A-1   | B-3 c25   | ===       |          |          | E-5 v9   | C#6   |
            |      | h v3       |       |           |           |          |          | G#5 v6   |       |
            |      | o v5       |       |           |           |          |          | B-4 v6   |       |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | c v7       |       |           |           |          |          | G#5 v9   |       |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       |       |           |           |          |          | E-5 v6   |       |
            |      |            |       |           |           |          |          | G#5 v6   |       |
            | k    | h v5       |       |           |           |          |          | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       | ===   |           |           |          |          | G#5 v6   | B-5   |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | c v7       | A-1   |           |           | ===      | ===      | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | G#5 v6   |       |
            |      | o v5       | ===   |           |           | G#3 v8   | C#4 v8   | B-4 v6   |       |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | h v5       | A-1   |           |           |          |          | G#5 v9   | G#5   |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       |       |           |           |          |          | E-5 v6   |       |
            |      |            |       |           |           |          |          | G#5 v6   |       |
            | k    | c v7       |       |           |           |          |          | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       |       |           |           |          |          | G#5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | h v5       |       |           |           |          |          | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | G#5 v6   |       |
            |      | o v5       | ===   |           |           |          |          | B-4 v6   |       |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | c v7       | E-2   |           |           | ===      | ===      | G#5 v9   | E-5   |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       |       |           |           | A-3 vC   | E-4 vC   | E-5 v6   |       |
            |      |            |       |           |           |          |          | G#5 v6   |       |
            | k    | h v5       | F#1   | ===       | B-3 c5A   |          |          | B-4 v9   | G#5   |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       |       |           |           |          |          | A-5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | c v7       |       |           |           |          |          | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | A-5 v6   |       |
            |      | o v5       |       |           |           |          |          | B-4 v6   | B-5   |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | h v5       |       |           |           |          |          | A-5 v9   |       |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       | ===   |           |           |          |          | E-5 v6   |       |
            |      |            |       |           |           |          |          | A-5 v6   |       |
            | k    | c v7       | F#1   |           |           | ===      | ===      | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       | ===   |           |           | A-3 v8   | E-4 v8   | A-5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | h v5       | F#1   |           |           |          |          | E-5 v9   | F#5   |
            |      | h v3       |       |           |           |          |          | A-5 v6   |       |
            |      | o v5       |       |           |           |          |          | B-4 v6   |       |
            |      |            |       |           |           |          |          | E-5 v6   |       |
            | k    | c v7       |       |           |           |          |          | A-5 v9   |       |
            |      | h v3       |       |           |           |          |          | B-4 v6   |       |
            |      | o v5       |       |           |           |          |          | E-5 v6   |       |
            |      |            |       |           |           |          |          | A-5 v6   |       |
            | k    | h v5       |       |           |           |          |          | B-4 v9   |       |
            |      | h v3       |       |           |           |          |          | E-5 v6   |       |
            |      | o v5       | ===   |           |           |          |          | A-5 v6   |       |
            |      |            |       |           |           |          |          | B-4 v6   |       |
            | k    | c v7       | C#2   |           |           | ===      | ===      | E-5 v9   |       |
            |      | h v3       |       |           |           |          |          | A-5 v6   |       |
            |      | o v5       |       |           |           |          |          | B-4 v6   | ===   |
            |      |            |       |           |           |          |          | E-5 v6   |       |
        `,float:`
            # kick | hats, clap | bass     | pad       | pad       | keys     | keys     | arp      | lead  | wind
            |      |            | E-2 B v9 | B-3 D c47 | ===       | G#3 E vC | D#4 E vC | B-4 A v9 | E-6 L | C-4 W vC
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v9   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           | ===      | ===      | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           | G#3 v8   | D#4 v8   | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v9   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v9   | D#6   |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           | ===      | ===      | E-5 v9   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      | o v3       |          |           |           | G#3 vC   | E-4 vC   | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          | ===       | B-3 D c59 |          |          | F#5 v9   | B-5   |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | F#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | F#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v9   |       |
            |      |            |          |           |           |          |          | F#5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           | ===      | ===      | F#5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           | G#3 v8   | E-4 v8   | E-5 v6   |       |
            |      |            |          |           |           |          |          | F#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | F#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v9   |       |
            |      |            |          |           |           |          |          | F#5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | F#5 v9   | G#5   |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | F#5 v6   |       |
            |      |            |          |           |           | ===      | ===      | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           | G#3 vC   | C#4 vC   | F#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          | B-3 c25   | ===       |          |          | E-5 v9   | C#6   |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           | ===      | ===      | E-5 v9   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      | o v3       |          |           |           | G#3 v8   | C#4 v8   | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | G#5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v9   | B-5   |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           | ===      | ===      | G#5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           | A-3 vC   | E-4 vC   | E-5 v6   |       |
            |      |            |          |           |           |          |          | G#5 v6   |       |
            |      |            |          | ===       | B-3 c5A   |          |          | B-4 v9   | A-5   |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | A-5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v9   |       |
            |      |            |          |           |           |          |          | A-5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | A-5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | A-5 v6   |       |
            |      |            |          |           |           | ===      | ===      | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           | A-3 v8   | E-4 v8   | A-5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v9   |       |
            |      |            |          |           |           |          |          | A-5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | A-5 v9   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      | o v3       |          |           |           |          |          | E-5 v6   |       |
            |      |            |          |           |           |          |          | A-5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v9   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
            |      | o v3       |          |           |           |          |          | A-5 v6   |       |
            |      |            |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           | ===      | ===      | E-5 v9   | ===   |
            |      |            |          |           |           |          |          | A-5 v6   |       |
            |      | o v3       |          |           |           |          |          | B-4 v6   |       |
            |      |            |          |           |           |          |          | E-5 v6   |       |
        `},order:[`intro`,`groove`,`drift`,`float`,`drift`],loop:1})},Mt={name:`Meadow Hop`,style:`16-bit platformer`,techniques:[`A whistling lead of two FM operators, with a quick vibrato on the long notes`,`A marimba of two operators, a modulator four times the note, playing broken chords`,`A bouncing FM bass: the root, the fifth and the octave, short`,`A light swing, and the console character`],song:u({bpm:140,swing:.12,volume:1.23,character:`console`,instruments:{W:Ue,M:He,B:We,k,s:A,h:M},reverb:{size:.4,decayMs:1e3,level:.25},mixer:[{pan:.1},{pan:-.35}],patterns:{intro:`
            # lead | marimba  | bass  | kick | snare | hat
            |      | C-5 M vC | C-3 B | k    |       |
            |      |          | ===   |      |       |
            |      | E-5 v9   |       |      |       | h v5
            |      |          | C-3 B |      |       |
            |      | G-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | E-5 v9   | G-3 B | k    |       | h v5
            |      |          | ===   |      |       |
            |      | C-5 vC   | C-4 B | k    |       |
            |      |          | ===   |      |       |
            |      | E-5 v9   |       |      |       | h v5
            |      |          | G-3 B |      |       |
            |      | G-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | C-6 v9   | C-3 B |      |       | h v5
            |      |          | ===   |      |       |
            |      | A-4 vC   | A-2   | k    |       |
            |      |          | ===   |      |       |
            |      | C-5 v9   |       |      |       | h v5
            |      |          | A-2   |      |       |
            |      | E-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | C-5 v9   | E-3   | k    |       | h v5
            |      |          | ===   |      |       |
            |      | A-4 vC   | A-3   | k    |       |
            |      |          | ===   |      |       |
            |      | C-5 v9   |       |      |       | h v5
            |      |          | E-3   |      |       |
            |      | E-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | A-5 v9   | A-2   |      |       | h v5
            |      |          | ===   |      |       |
            |      | F-4 vC   | F-2   | k    |       |
            |      |          | ===   |      |       |
            |      | A-4 v9   |       |      |       | h v5
            |      |          | F-2   |      |       |
            |      | C-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | A-4 v9   | C-3   | k    |       | h v5
            |      |          | ===   |      |       |
            |      | F-4 vC   | F-3   | k    |       |
            |      |          | ===   |      |       |
            |      | A-4 v9   |       |      |       | h v5
            |      |          | C-3   |      |       |
            |      | C-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | F-5 v9   | F-2   |      |       | h v5
            |      |          | ===   |      |       |
            |      | G-4 vC   | G-2   | k    |       |
            |      |          | ===   |      |       |
            |      | B-4 v9   |       |      |       | h v5
            |      |          | G-2   |      |       |
            |      | D-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | B-4 v9   | D-3   | k    |       | h v5
            |      |          | ===   |      |       |
            |      | G-4 vC   | G-3   | k    |       |
            |      |          | ===   |      |       |
            |      | B-4 v9   |       |      |       | h v5
            |      |          | D-3   |      |       |
            |      | D-5 v9   | ===   |      | s     |
            |      |          |       |      |       |
            |      | G-5 v9   | G-2   |      |       | h v5
            |      |          | ===   |      |       |
        `,theme:`
            # lead  | marimba  | bass  | kick | snare | hat
            | G-5 W | C-5 M vC | C-3 B | k    |       |
            |       |          | ===   |      |       |
            | E-5 W | E-5 v9   |       |      |       | h v5
            |       |          | C-3 B |      |       |
            | G-5 W | G-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | C-6 W | E-5 v9   | G-3 B | k    |       | h v5
            |       |          | ===   |      |       |
            |       | C-5 vC   | C-4 B | k    |       |
            |       |          | ===   |      |       |
            | B-5 W | E-5 v9   |       |      |       | h v5
            |       |          | G-3 B |      |       |
            | A-5 W | G-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | G-5 W | C-6 v9   | C-3 B |      |       | h v5
            |       |          | ===   |      |       |
            | A-5   | A-4 vC   | A-2   | k    |       |
            |       |          | ===   |      |       |
            |       | C-5 v9   |       |      |       | h v5
            |       |          | A-2   |      |       |
            | C-6   | E-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | A-5   | C-5 v9   | E-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | E-5   | A-4 vC   | A-3   | k    |       |
            |       |          | ===   |      |       |
            |       | C-5 v9   |       |      |       | h v5
            |       |          | E-3   |      |       |
            | G-5   | E-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | A-5 v9   | A-2   |      |       | h v5
            |       |          | ===   |      |       |
            | F-5   | F-4 vC   | F-2   | k    |       |
            |       |          | ===   |      |       |
            | A-5   | A-4 v9   |       |      |       | h v5
            |       |          | F-2   |      |       |
            | C-6   | C-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | A-4 v9   | C-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | D-6   | F-4 vC   | F-3   | k    |       |
            |       |          | ===   |      |       |
            | C-6   | A-4 v9   |       |      |       | h v5
            |       |          | C-3   |      |       |
            | A-5   | C-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | F-5 v9   | F-2   |      |       | h v5
            |       |          | ===   |      |       |
            | B-5   | G-4 vC   | G-2   | k    |       |
            |       |          | ===   |      |       |
            |       | B-4 v9   |       |      |       | h v5
            |       |          | G-2   |      |       |
            | D-6   | D-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | B-5   | B-4 v9   | D-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | G-5 ~ | G-4 vC   | G-3   | k    |       |
            |       |          | ===   |      |       |
            |       | B-4 v9   |       |      |       | h v5
            |       |          | D-3   |      |       |
            |       | D-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | G-5 v9   | G-2   |      |       | h v5
            |       |          | ===   |      |       |
        `,home:`
            # lead  | marimba  | bass  | kick | snare | hat
            | G-5 W | C-5 M vC | C-3 B | k    |       |
            |       |          | ===   |      |       |
            | E-5 W | E-5 v9   |       |      |       | h v5
            |       |          | C-3 B |      |       |
            | G-5 W | G-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | C-6 W | E-5 v9   | G-3 B | k    |       | h v5
            |       |          | ===   |      |       |
            |       | C-5 vC   | C-4 B | k    |       |
            |       |          | ===   |      |       |
            | B-5 W | E-5 v9   |       |      |       | h v5
            |       |          | G-3 B |      |       |
            | A-5 W | G-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | G-5 W | C-6 v9   | C-3 B |      |       | h v5
            |       |          | ===   |      |       |
            | A-5   | A-4 vC   | A-2   | k    |       |
            |       |          | ===   |      |       |
            |       | C-5 v9   |       |      |       | h v5
            |       |          | A-2   |      |       |
            | C-6   | E-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | A-5   | C-5 v9   | E-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | E-5   | A-4 vC   | A-3   | k    |       |
            |       |          | ===   |      |       |
            |       | C-5 v9   |       |      |       | h v5
            |       |          | E-3   |      |       |
            | G-5   | E-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | A-5 v9   | A-2   |      |       | h v5
            |       |          | ===   |      |       |
            | F-5   | F-4 vC   | F-2   | k    |       |
            |       |          | ===   |      |       |
            | A-5   | A-4 v9   |       |      |       | h v5
            |       |          | F-2   |      |       |
            | C-6   | C-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | A-4 v9   | C-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | D-6   | F-4 vC   | F-3   | k    |       |
            |       |          | ===   |      |       |
            | C-6   | A-4 v9   |       |      |       | h v5
            |       |          | C-3   |      |       |
            | A-5   | C-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | F-5 v9   | F-2   |      |       | h v5
            |       |          | ===   |      |       |
            | B-5   | G-4 vC   | G-2   | k    |       |
            |       |          | ===   |      |       |
            | A-5   | B-4 v9   |       |      |       | h v5
            |       |          | G-2   |      |       |
            | G-5   | D-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | D-6   | B-4 v9   | D-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | C-6 ~ | G-4 vC   | G-3   | k    |       |
            |       |          | ===   |      |       |
            |       | B-4 v9   |       |      |       | h v5
            |       |          | D-3   |      |       |
            |       | D-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | G-5 v9   | G-2   |      |       | h v5
            |       |          | ===   |      |       |
        `,bridge:`
            # lead  | marimba  | bass  | kick | snare | hat
            | A-5 W | F-4 M vC | F-2 B | k    |       |
            |       |          | ===   |      |       |
            |       | A-4 v9   |       |      |       | h v5
            |       |          | F-2 B |      |       |
            |       | C-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | C-6 W | A-4 v9   | C-3 B | k    |       | h v5
            |       |          | ===   |      |       |
            | F-6 W | F-4 vC   | F-3 B | k    |       |
            |       |          | ===   |      |       |
            |       | A-4 v9   |       |      |       | h v5
            |       |          | C-3 B |      |       |
            | E-6 W | C-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | F-5 v9   | F-2 B |      |       | h v5
            |       |          | ===   |      |       |
            | D-6   | G-4 vC   | G-2   | k    |       |
            |       |          | ===   |      |       |
            |       | B-4 v9   |       |      |       | h v5
            |       |          | G-2   |      |       |
            |       | D-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            | B-5   | B-4 v9   | D-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | G-5 ~ | G-4 vC   | G-3   | k    |       |
            |       |          | ===   |      |       |
            |       | B-4 v9   |       |      |       | h v5
            |       |          | D-3   |      |       |
            |       | D-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | G-5 v9   | G-2   |      |       | h v5
            |       |          | ===   |      |       |
            | G-5   | E-4 vC   | E-2   | k    |       |
            |       |          | ===   |      |       |
            |       | G-4 v9   |       |      |       | h v5
            |       |          | E-2   |      |       |
            | B-5   | B-4 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | G-4 v9   | B-2   | k    |       | h v5
            |       |          | ===   |      |       |
            | E-6   | E-4 vC   | E-3   | k    |       |
            |       |          | ===   |      |       |
            |       | G-4 v9   |       |      |       | h v5
            |       |          | B-2   |      |       |
            | D-6   | B-4 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | E-5 v9   | E-2   |      |       | h v5
            |       |          | ===   |      |       |
            | C-6   | A-4 vC   | A-2   | k    |       |
            |       |          | ===   |      |       |
            |       | C-5 v9   |       |      |       | h v5
            |       |          | A-2   |      |       |
            | B-5   | E-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | C-5 v9   | E-3   | k    |       | h v5
            |       |          | ===   |      |       |
            | A-5   | A-4 vC   | A-3   | k    |       |
            |       |          | ===   |      |       |
            |       | C-5 v9   |       |      |       | h v5
            |       |          | E-3   |      |       |
            | G#5   | E-5 v9   | ===   |      | s     |
            |       |          |       |      |       |
            |       | A-5 v9   | A-2   |      |       | h v5
            |       |          | ===   |      |       |
        `},order:[`intro`,`theme`,`home`,`bridge`,`theme`,`home`],loop:1})},Nt={name:`Night Bus`,style:`Jungle`,techniques:[`A break programmed from analog drums, bounced at 26 kHz and 12 bits, and cut into 32 slices`,`The slices replayed in a new order with the s token, one a sixteenth`,`A reese bass: two saws drifting against each other, with a sub an octave down`,`A choir's "aah", bounced from a pulse through three band-pass filters`,`The sampler character: each sample's own grit kept, with no smoothing`],song:u({bpm:170,volume:1.22,character:`sampler`,instruments:{b:I,R:Me,D:O,A:_t,h:M,C:P},reverb:{size:.7,decayMs:2400,level:.35},mixer:[{},{},{reverb:.3},{pan:.2,reverb:.3}],patterns:{intro:`
            # break | reese | pad       | choir | hat | crash
            |       |       | D-4 D c37 | D-4 A |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           | F-4 A |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
            |       |       |           |       |     |
        `,roll:`
            # break | reese | pad       | choir | hat  | crash
            | b s00 | D-2 R | D-4 D c37 |       |      |
            | b s01 |       |           |       |      |
            | b s02 |       |           |       | h v4 |
            | b s03 |       |           |       |      |
            | b s04 |       |           |       |      |
            | b s05 |       |           |       |      |
            | b s06 |       |           |       | h v4 |
            | b s07 |       |           |       |      |
            | b s08 |       |           |       |      |
            | b s09 |       |           |       |      |
            | b s0A |       |           |       | h v4 |
            | b s0B |       |           |       |      |
            | b s0C |       |           |       |      |
            | b s0D |       |           |       |      |
            | b s0E |       |           |       | h v4 |
            | b s0F |       |           |       |      |
            | b s10 |       |           |       |      |
            | b s11 |       |           |       |      |
            | b s12 |       |           |       | h v4 |
            | b s13 |       |           |       |      |
            | b s14 |       |           |       |      |
            | b s15 |       |           |       |      |
            | b s16 |       |           |       | h v4 |
            | b s17 |       |           |       |      |
            | b s18 |       |           |       |      |
            | b s19 |       |           |       |      |
            | b s1A |       |           |       | h v4 |
            | b s1B |       |           |       |      |
            | b s1C |       |           |       |      |
            | b s1D |       |           |       |      |
            | b s1E |       |           |       | h v4 |
            | b s1F |       |           |       |      |
        `,chop:`
            # break | reese | pad       | choir | hat  | crash
            | b s00 | D-2 R | D-4 D c37 | D-4 A |      | C
            | b s01 |       |           |       |      |
            | b s04 |       |           |       | h v4 |
            | b s03 |       |           |       |      |
            | b s04 |       |           |       |      |
            | b s05 |       |           |       |      |
            | b s02 |       |           |       | h v4 |
            | b s07 |       |           |       |      |
            | b s08 |       |           |       |      |
            | b s09 |       |           |       |      |
            | b s0C |       |           |       | h v4 |
            | b s0B |       |           |       |      |
            | b s0C |       |           |       |      |
            | b s0D |       |           |       |      |
            | b s0E |       |           |       | h v4 |
            | b s0F |       |           |       |      |
            | b s10 |       |           | F-4 A |      |
            | b s11 |       |           |       |      |
            | b s14 |       |           |       | h v4 |
            | b s13 |       |           |       |      |
            | b s04 |       |           |       |      |
            | b s05 |       |           |       |      |
            | b s16 |       |           |       | h v4 |
            | b s07 |       |           |       |      |
            | b s18 |       |           |       |      |
            | b s19 |       |           |       |      |
            | b s18 |       |           |       | h v4 |
            | b s1B |       |           |       |      |
            | b s1C |       |           |       |      |
            | b s1D |       |           |       |      |
            | b s1E |       |           |       | h v4 |
            | b s1F |       |           |       |      |
        `},order:[`intro`,`intro-4`,`roll`,`roll-4`,`chop-7`,`chop-5`,`roll`,`roll-4`,`chop-7`,`chop-5`],loop:2})},Pt={name:`Round One`,style:`Fighting game`,techniques:[`A slapped bass of two FM operators: a pluck that snaps, then a round body`,`Velocity on every bass note, which changes how hard the modulator bites`,`Brass stabs on the offbeats, and the orchestra hit at the top of each phrase`,`Tom fills to turn the phrase round`,`The console character`],song:u({bpm:144,volume:1.43,character:`console`,instruments:{B:Ce,R:D,H:gt,G:we,k,s:A,h:M,o:N,t:ze},reverb:{size:.5,decayMs:1500,level:.3},echo:{timeBeats:.75,feedback:.25,level:.2},mixer:[{},{pan:-.35},{pan:.35},{},{pan:.2}],patterns:{groove:`
            # bass     | brass | brass | hit   | guitar | kick | snare | hat  | open hat | tom
            | A-2 B vF |       |       | A-4 H |        | k    |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | A-2 B v8 |       |       |       |        |      |       | h v6 |          |
            | A-3 B vB |       |       |       |        |      |       | h v3 |          |
            |          |       |       |       |        |      | s     | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | G-2 B vD | C-5 R | E-5 R |       |        |      |       | h v6 |          |
            | A-2 B v9 | ===   | ===   |       |        | k    |       | h v3 |          |
            |          |       |       |       |        |      |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | C-3 B vD |       |       |       |        | k    |       | h v6 |          |
            | A-3 B v9 |       |       |       |        |      |       | h v3 |          |
            | A-2 B vC |       |       |       |        |      | s     | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | G-2 B vB | C-5 R | E-5 R |       |        |      |       |      | o        |
            | E-2 B v9 | ===   | ===   |       |        |      |       | h v3 |          |
            | A-2 B vF |       |       |       |        | k    |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | A-2 B v8 |       |       |       |        |      |       | h v6 |          |
            | A-3 B vB |       |       |       |        |      |       | h v3 |          |
            |          |       |       |       |        |      | s     | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | G-2 B vD | C-5 R | E-5 R |       |        |      |       | h v6 |          |
            | A-2 B v9 | ===   | ===   |       |        | k    |       | h v3 |          |
            |          |       |       |       |        |      |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | C-3 B vD |       |       |       |        | k    |       | h v6 |          |
            | A-3 B v9 |       |       |       |        |      |       | h v3 |          |
            | A-2 B vC |       |       |       |        |      | s     | h v6 |          | A-2 t
            |          |       |       |       |        |      |       | h v3 |          | G-2 t
            | G-2 B vB | C-5 R | E-5 R |       |        |      |       |      | o        | E-2 t
            | E-2 B v9 | ===   | ===   |       |        |      |       | h v3 |          | D-2 t
        `,lead:`
            # bass     | brass | brass | hit   | guitar | kick | snare | hat  | open hat | tom
            | A-2 B vF |       |       | A-4 H | E-5 G  | k    |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | A-2 B v8 |       |       |       | G-5 G  |      |       | h v6 |          |
            | A-3 B vB |       |       |       |        |      |       | h v3 |          |
            |          |       |       |       | A-5 G  |      | s     | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | G-2 B vD | C-5 R | E-5 R |       |        |      |       | h v6 |          |
            | A-2 B v9 | ===   | ===   |       |        | k    |       | h v3 |          |
            |          |       |       |       | G-5 G  |      |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | C-3 B vD |       |       |       | E-5 G  | k    |       | h v6 |          |
            | A-3 B v9 |       |       |       |        |      |       | h v3 |          |
            | A-2 B vC |       |       |       | D-5 G  |      | s     | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | G-2 B vB | C-5 R | E-5 R |       |        |      |       |      | o        |
            | E-2 B v9 | ===   | ===   |       |        |      |       | h v3 |          |
            | A-2 B vF |       |       |       | E-5 G  | k    |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | A-2 B v8 |       |       |       | G-5 G  |      |       | h v6 |          |
            | A-3 B vB |       |       |       |        |      |       | h v3 |          |
            |          |       |       |       | A-5 G  |      | s     | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | G-2 B vD | C-5 R | E-5 R |       | C-6 G  |      |       | h v6 |          |
            | A-2 B v9 | ===   | ===   |       |        | k    |       | h v3 |          |
            |          |       |       |       | A-5 G  |      |       | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | C-3 B vD |       |       |       |        | k    |       | h v6 |          |
            | A-3 B v9 |       |       |       |        |      |       | h v3 |          |
            | A-2 B vC |       |       |       |        |      | s     | h v6 |          |
            |          |       |       |       |        |      |       | h v3 |          |
            | G-2 B vB | C-5 R | E-5 R |       |        |      |       |      | o        |
            | E-2 B v9 | ===   | ===   |       |        |      |       | h v3 |          |
        `},order:[`groove`,`groove+5`,`lead`,`lead+5`,`groove`,`groove+5`,`lead`,`lead-2`],loop:0})},Ft={name:`Scramble Wing`,style:`16-bit shooter`,techniques:[`An FM lead guitar: one operator feeding back hard, through a driven filter`,`A chugging FM bass on every eighth, accented on the beat`,`FM brass as power chords: the root and the fifth`,`The console character: FM rounded to 9 bits, with a small step at each zero crossing`,`A tom fill to bring the theme round`],song:u({bpm:152,volume:1.15,character:`console`,instruments:{G:we,B:E,R:D,k,s:A,h:M,C:P,t:ze},reverb:{size:.4,decayMs:1200,level:.25},echo:{timeBeats:.5,feedback:.3,toneHz:3e3,level:.3},mixer:[{pan:.15},{},{pan:-.4},{pan:.4}],patterns:{riff:`
            # guitar | bass     | brass | brass | kick | snare | hat  | crash | tom
            |        | E-2 B vD | E-4 R | B-4 R | k    |       | h v6 | C     |
            |        |          |       |       |      |       |      |       |
            |        | E-2 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            |        | E-2 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | E-2 B v9 | E-4 R | B-4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            |        | E-2 B vD | ===   | ===   | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | E-2 B v9 | E-4 R | B-4 R |      |       | h v4 |       |
            |        |          |       |       | k    |       |      |       |
            |        | E-2 B vD | ===   | ===   |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | E-2 B v9 |       |       |      |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B vD | C-4 R | G-4 R | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            |        | C-2 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 | C-4 R | G-4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B vD | ===   | ===   | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 | C-4 R | G-4 R |      |       | h v4 |       |
            |        |          |       |       | k    |       |      |       |
            |        | C-2 B vD | ===   | ===   |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 |       |       |      |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B vD | D-4 R | A-4 R | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            |        | D-2 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B v9 | D-4 R | A-4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B vD | ===   | ===   | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B v9 | D-4 R | A-4 R |      |       | h v4 |       |
            |        |          |       |       | k    |       |      |       |
            |        | D-2 B vD | ===   | ===   |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B v9 |       |       |      |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            |        | B-1 B vD | B-3 R | F#4 R | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | B-1 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            |        | B-1 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | B-1 B v9 | B-3 R | F#4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            |        | B-1 B vD | ===   | ===   | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | B-1 B v9 | B-3 R | F#4 R |      |       | h v4 |       |
            |        |          |       |       | k    |       |      |       |
            |        | B-1 B vD | ===   | ===   |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | B-1 B v9 |       |       |      |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
        `,theme:`
            # guitar | bass     | brass | brass | kick | snare | hat  | crash | tom
            | B-4 G  | E-2 B vD | E-4 R | B-4 R | k    |       | h v6 | C     |
            |        |          |       |       |      |       |      |       |
            |        | E-2 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            | E-5 G  | E-2 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            | F#5 G  | E-2 B v9 | E-4 R | B-4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            | G-5 G  | E-2 B vD | ===   | ===   | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | E-2 B v9 | E-4 R | B-4 R |      |       | h v4 |       |
            |        |          |       |       | k    |       |      |       |
            | F#5 G  | E-2 B vD | ===   | ===   |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            | E-5 G  | E-2 B v9 |       |       |      |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            | G-5 G  | C-2 B vD | C-4 R | G-4 R | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            | E-5 G  | C-2 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 | C-4 R | G-4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            | C-5 G  | C-2 B vD | ===   | ===   | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 | C-4 R | G-4 R |      |       | h v4 |       |
            |        |          |       |       | k    |       |      |       |
            | E-5 G  | C-2 B vD | ===   | ===   |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | C-2 B v9 |       |       |      |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            | F#5 G  | D-2 B vD | D-4 R | A-4 R | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            | A-5 G  | D-2 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            | G-5 G  | D-2 B v9 | D-4 R | A-4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            | F#5 G  | D-2 B vD | ===   | ===   | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B v9 | D-4 R | A-4 R |      |       | h v4 |       |
            |        |          |       |       | k    |       |      |       |
            | D-5 G  | D-2 B vD | ===   | ===   |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | D-2 B v9 |       |       |      |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            | D#5 G  | B-1 B vD | B-3 R | F#4 R | k    |       | h v6 |       |
            |        |          |       |       |      |       |      |       |
            |        | B-1 B v9 |       |       |      |       | h v4 |       |
            |        |          | ===   | ===   |      |       |      |       |
            |        | B-1 B vD |       |       |      | s     | h v6 |       |
            |        |          |       |       |      |       |      |       |
            | F#5 G  | B-1 B v9 | B-3 R | F#4 R | k    |       | h v4 |       |
            |        |          |       |       |      |       |      |       |
            | B-5 G  | B-1 B vD | ===   | ===   | k    |       | h v6 |       | D-3 t
            |        |          |       |       |      |       |      |       |
            |        | B-1 B v9 | B-3 R | F#4 R |      |       | h v4 |       | C-3 t
            |        |          |       |       | k    |       |      |       |
            |        | B-1 B vD | ===   | ===   |      | s     | h v6 |       | A#2 t
            |        |          |       |       |      |       |      |       |
            |        | B-1 B v9 |       |       |      |       | h v4 |       | G-2 t
            |        |          |       |       |      |       |      |       |
        `},order:[`riff`,`theme`,`theme`,`riff+5`,`theme`],loop:1})},It={name:`Setup Complete`,style:`PC sound card`,techniques:[`Two-operator FM, with the half-sine, abs-sine and quarter-sine operator waves of the era's cheaper FM chips`,`Chords as fast arpeggios (a37, a47), stepping at 60 Hz, as the trackers played them`,`An octave bass of two operators, feeding back`,`A dry mix, as a sound card played it`],song:u({bpm:125,volume:1.66,instruments:{L:Ee,C:Oe,B:De,k,s:A,h:M},mixer:[{pan:.15},{pan:-.25}],patterns:{arps:`
            # lead | chord     | bass     | kick | snare | hat
            |      | C-4 C a37 | C-2 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | C-3 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | C-2 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | C-3 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | C-2 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | C-3 B v9 | k    |       | h v5
            |      |           |          |      |       |
            |      |           | C-2 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | C-3 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      | G#3 C a47 | G#1 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | G#2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | G#1 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | G#2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | G#1 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | G#2 B v9 | k    |       | h v5
            |      |           |          |      |       |
            |      |           | G#1 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | G#2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      | A#3 C a47 | A#1 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | A#2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | A#1 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | A#2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | A#1 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | A#2 B v9 | k    |       | h v5
            |      |           |          |      |       |
            |      |           | A#1 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | A#2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      | G-3 C a37 | G-1 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | G-2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | G-1 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | G-2 B v9 |      |       | h v5
            |      |           |          |      |       |
            |      |           | G-1 B vC | k    |       |
            |      |           |          |      |       |
            |      |           | G-2 B v9 | k    |       | h v5
            |      |           |          |      |       |
            |      |           | G-1 B vC |      | s     |
            |      |           |          |      |       |
            |      |           | G-2 B v9 |      |       | h v5
            |      |           |          |      |       |
        `,verse:`
            # lead  | chord     | bass     | kick | snare | hat
            | G-5 L | C-4 C a37 | C-2 B vC | k    |       |
            |       |           |          |      |       |
            |       |           | C-3 B v9 |      |       | h v5
            | D#5 L |           |          |      |       |
            |       |           | C-2 B vC |      | s     |
            |       |           |          |      |       |
            | C-5 L |           | C-3 B v9 |      |       | h v5
            |       |           |          |      |       |
            | D-5 L |           | C-2 B vC | k    |       |
            |       |           |          |      |       |
            | D#5 L |           | C-3 B v9 | k    |       | h v5
            |       |           |          |      |       |
            | F-5 L |           | C-2 B vC |      | s     |
            |       |           |          |      |       |
            | G-5 L |           | C-3 B v9 |      |       | h v5
            |       |           |          |      |       |
            | G#5 L | G#3 C a47 | G#1 B vC | k    |       |
            |       |           |          |      |       |
            |       |           | G#2 B v9 |      |       | h v5
            |       |           |          |      |       |
            |       |           | G#1 B vC |      | s     |
            |       |           |          |      |       |
            | G-5 L |           | G#2 B v9 |      |       | h v5
            |       |           |          |      |       |
            | F-5 L |           | G#1 B vC | k    |       |
            |       |           |          |      |       |
            |       |           | G#2 B v9 | k    |       | h v5
            |       |           |          |      |       |
            | D#5 L |           | G#1 B vC |      | s     |
            |       |           |          |      |       |
            |       |           | G#2 B v9 |      |       | h v5
            |       |           |          |      |       |
            | F-5 L | A#3 C a47 | A#1 B vC | k    |       |
            |       |           |          |      |       |
            |       |           | A#2 B v9 |      |       | h v5
            | D-5 L |           |          |      |       |
            |       |           | A#1 B vC |      | s     |
            |       |           |          |      |       |
            | A#4 L |           | A#2 B v9 |      |       | h v5
            |       |           |          |      |       |
            | C-5 L |           | A#1 B vC | k    |       |
            |       |           |          |      |       |
            | D-5 L |           | A#2 B v9 | k    |       | h v5
            |       |           |          |      |       |
            | D#5 L |           | A#1 B vC |      | s     |
            |       |           |          |      |       |
            | F-5 L |           | A#2 B v9 |      |       | h v5
            |       |           |          |      |       |
            | G-5 L | G-3 C a37 | G-1 B vC | k    |       |
            |       |           |          |      |       |
            |       |           | G-2 B v9 |      |       | h v5
            |       |           |          |      |       |
            |       |           | G-1 B vC |      | s     |
            |       |           |          |      |       |
            |       |           | G-2 B v9 |      |       | h v5
            |       |           |          |      |       |
            | D-5 L |           | G-1 B vC | k    |       |
            |       |           |          |      |       |
            |       |           | G-2 B v9 | k    |       | h v5
            |       |           |          |      |       |
            | A#4 L |           | G-1 B vC |      | s     |
            |       |           |          |      |       |
            |       |           | G-2 B v9 |      |       | h v5
            |       |           |          |      |       |
        `},order:[`arps`,`verse`,`verse`,`arps`,`verse`],loop:1})},Lt={name:`Slow Burn`,style:`Trip-hop`,techniques:[`The jungle tune's break played an octave down: half its speed and darker, the sound of pitched-down samples`,`Each slice an octave down lasts a sixteenth at 84 beats a minute, so the break fits the slower tempo`,`A sine sub bass, held`,`A four-operator FM electric piano, chorused, through the echo`,`The sampler character, and a heavy swing`],song:u({bpm:84,swing:.12,volume:.85,character:`sampler`,instruments:{b:I,u:Ne,E:xe,S:Ie},reverb:{size:.6,decayMs:2200,damping:.6,level:.35},echo:{timeBeats:.75,feedback:.45,toneHz:2500,level:.35},mixer:[{},{},{pan:-.35,echo:.3},{echo:.3},{pan:.35,echo:.3},{reverb:.3}],patterns:{sparse:`
            # break | bass  | keys     | keys     | keys     | strings
            |       | C-2 u | D#4 E vB | A#4 E vB | D-5 E vB | C-4 S c37 v8
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       | D#4 E v7 | A#4 E v7 | D-5 E v7 |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       | ===   |          |          |          |
            |       |       |          |          |          |
            |       | G#1 u | C-4 E vB | G-4 E vB | D#5 E vB | G#3 S c47 v8
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       | C-4 E v7 | G-4 E v7 | D#5 E v7 |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       | ===   |          |          |          |
            |       |       |          |          |          |
            |       | F-1 u | G#4 E vB | C-5 E vB | D#5 E vB | F-3 S c37 v8
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       | G#4 E v7 | C-5 E v7 | D#5 E v7 |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       | ===   |          |          |          |
            |       |       |          |          |          |
            |       | G-1 u | F-4 E vB | B-4 E vB | D-5 E vB | G-3 S c47 v8
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       | F-4 E v7 | B-4 E v7 | D-5 E v7 |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       |       |          |          |          |
            |       | ===   |          |          |          |
            |       |       |          |          |          |
        `,groove:`
            # break     | bass  | keys     | keys     | keys     | strings
            | C-3 b s00 | C-2 u | D#4 E vB | A#4 E vB | D-5 E vB | C-4 S c37 v8
            | C-3 b s01 |       |          |          |          |
            | C-3 b s02 |       |          |          |          |
            | C-3 b s03 |       |          |          |          |
            | C-3 b s04 |       |          |          |          |
            | C-3 b s05 |       |          |          |          |
            | C-3 b s06 |       |          |          |          |
            | C-3 b s07 |       |          |          |          |
            | C-3 b s08 |       |          |          |          |
            | C-3 b s09 |       |          |          |          |
            | C-3 b s0A |       | D#4 E v7 | A#4 E v7 | D-5 E v7 |
            | C-3 b s0B |       |          |          |          |
            | C-3 b s0C |       |          |          |          |
            | C-3 b s0D |       |          |          |          |
            | C-3 b s0E | ===   |          |          |          |
            | C-3 b s0F |       |          |          |          |
            | C-3 b s10 | G#1 u | C-4 E vB | G-4 E vB | D#5 E vB | G#3 S c47 v8
            | C-3 b s11 |       |          |          |          |
            | C-3 b s12 |       |          |          |          |
            | C-3 b s13 |       |          |          |          |
            | C-3 b s14 |       |          |          |          |
            | C-3 b s15 |       |          |          |          |
            | C-3 b s16 |       |          |          |          |
            | C-3 b s17 |       |          |          |          |
            | C-3 b s18 |       |          |          |          |
            | C-3 b s19 |       |          |          |          |
            | C-3 b s1A |       | C-4 E v7 | G-4 E v7 | D#5 E v7 |
            | C-3 b s1B |       |          |          |          |
            | C-3 b s1C |       |          |          |          |
            | C-3 b s1D |       |          |          |          |
            | C-3 b s1E | ===   |          |          |          |
            | C-3 b s1F |       |          |          |          |
            | C-3 b s00 | F-1 u | G#4 E vB | C-5 E vB | D#5 E vB | F-3 S c37 v8
            | C-3 b s01 |       |          |          |          |
            | C-3 b s02 |       |          |          |          |
            | C-3 b s03 |       |          |          |          |
            | C-3 b s04 |       |          |          |          |
            | C-3 b s05 |       |          |          |          |
            | C-3 b s06 |       |          |          |          |
            | C-3 b s07 |       |          |          |          |
            | C-3 b s08 |       |          |          |          |
            | C-3 b s09 |       |          |          |          |
            | C-3 b s0A |       | G#4 E v7 | C-5 E v7 | D#5 E v7 |
            | C-3 b s0B |       |          |          |          |
            | C-3 b s0C |       |          |          |          |
            | C-3 b s0D |       |          |          |          |
            | C-3 b s0E | ===   |          |          |          |
            | C-3 b s0F |       |          |          |          |
            | C-3 b s10 | G-1 u | F-4 E vB | B-4 E vB | D-5 E vB | G-3 S c47 v8
            | C-3 b s11 |       |          |          |          |
            | C-3 b s12 |       |          |          |          |
            | C-3 b s13 |       |          |          |          |
            | C-3 b s14 |       |          |          |          |
            | C-3 b s15 |       |          |          |          |
            | C-3 b s16 |       |          |          |          |
            | C-3 b s17 |       |          |          |          |
            | C-3 b s18 |       |          |          |          |
            | C-3 b s19 |       |          |          |          |
            | C-3 b s1A |       | F-4 E v7 | B-4 E v7 | D-5 E v7 |
            | C-3 b s1B |       |          |          |          |
            | C-3 b s14 |       |          |          |          |
            | C-3 b s15 |       |          |          |          |
            | C-3 b s1E | ===   |          |          |          |
            | C-3 b s1F |       |          |          |          |
        `},order:[`sparse`,`groove`,`groove`,`sparse`],loop:1})},Rt={name:`Squelch`,style:`Acid house`,techniques:[`One saw into a resonant 24 dB filter, with a filter envelope that snaps shut`,`Accents (!) that open the filter further and play louder`,`Slides: a legato instrument glides into a note that overlaps the one before`,`The filter opened a step at a time across the tune with the f token`,`Eight rows a beat, so each sixteenth is a note and its release`],song:u({bpm:126,rowsPerBeat:8,volume:2.26,instruments:{a:je,k,c:j,h:M,o:N,S:Pe},reverb:{size:.4,decayMs:1200,level:.3},echo:{timeBeats:.75,feedback:.35,level:.25},patterns:{intro:`
            # acid | kick | clap | hat  | open hat | stab
            |      | k    |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
            |      |      |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
            |      | k    |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
            |      |      |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
            |      | k    |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
            |      |      |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
            |      | k    |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
            |      |      |      | h v3 |          |
            |      |      |      |      |          |
            |      |      |      | h v6 |          |
            |      |      |      |      |          |
        `,acid4:`
            # acid       | kick | clap | hat  | open hat | stab
            | A-2 a ! f4 | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a !    | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | D#3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | E-3 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-2 a !    | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a      | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | D-3 a !    |      |      | h v6 |          |
            |            |      |      |      |          |
            | C-3 a      |      |      | h v3 | o        |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            |            |      |      |      |          |
        `,acid7:`
            # acid       | kick | clap | hat  | open hat | stab
            | A-2 a ! f7 | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a !    | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | D#3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | E-3 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-2 a !    | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a      | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | D-3 a !    |      |      | h v6 |          |
            |            |      |      |      |          |
            | C-3 a      |      |      | h v3 | o        |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            |            |      |      |      |          |
        `,acidA:`
            # acid       | kick | clap | hat  | open hat | stab
            | A-2 a ! fA | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a !    | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | D#3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | E-3 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-2 a !    | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a      | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | D-3 a !    |      |      | h v6 |          |
            |            |      |      |      |          |
            | C-3 a      |      |      | h v3 | o        |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            |            |      |      |      |          |
        `,acidD:`
            # acid       | kick | clap | hat  | open hat | stab
            | A-2 a ! fD | k    |      | h v3 |          | A-4 S c37
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a !    | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | D#3 a      |      |      | h v3 | o        | A-4 S c37 v9
            |            |      |      |      |          |
            | E-3 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-2 a !    | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a      | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | D-3 a !    |      |      | h v6 |          |
            |            |      |      |      |          |
            | C-3 a      |      |      | h v3 | o        |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            |            |      |      |      |          |
        `,acidF:`
            # acid       | kick | clap | hat  | open hat | stab
            | A-2 a ! fF | k    |      | h v3 |          | A-4 S c37
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a !    | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | D#3 a      |      |      | h v3 | o        | A-4 S c37 v9
            |            |      |      |      |          |
            | E-3 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-2 a !    | k    |      | h v3 |          |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | A-3 a      |      |      | h v3 | o        |
            |            |      |      |      |          |
            | A-2 a      |      |      | h v6 |          |
            | ===        |      |      |      |          |
            | C-3 a      | k    | c    | h v3 |          |
            | ===        |      |      |      |          |
            | D-3 a !    |      |      | h v6 |          |
            |            |      |      |      |          |
            | C-3 a      |      |      | h v3 | o        |
            | ===        |      |      |      |          |
            | G-2 a      |      |      | h v6 |          |
            |            |      |      |      |          |
        `},order:[`intro`,`intro`,`acid4`,`acid7`,`acidA`,`acidD`,`acidF`,`acidF`,`acidD+5`,`acidF+5`,`acidD`,`acidA`,`acid7`,`acid4`],loop:2})},zt=[{name:`Warehouse Keys`,style:`House`,techniques:[`An FM piano with a hammer's click, struck hard on the offbeats`,`An organ of four FM operators side by side, as drawbars`,`One pattern moved to the minor sevenths on D and E by transposing it in the order`,`Analog drums: a falling sine, filtered noise, a shaker on every sixteenth`,`A swung sixteenth, as the decade's drum machines swung`],song:u({bpm:122,swing:.1,volume:1.72,instruments:{P:be,B:Se,D:O,k,c:j,o:N,x:Re},reverb:{size:.5,decayMs:1400,level:.35},mixer:[{pan:-.3},{pan:0},{pan:.3},{},{reverb:.3}],patterns:{beat:`
            # keys | keys | keys | bass | pad | kick | clap | open hat | shaker
            |      |      |      |      |     | k    |      |          | x v6
            |      |      |      |      |     |      |      |          | x v3
            |      |      |      |      |     |      |      | o        | x v6
            |      |      |      |      |     |      |      |          | x v3
            |      |      |      |      |     | k    | c    |          | x v6
            |      |      |      |      |     |      |      |          | x v3
            |      |      |      |      |     |      |      | o        | x v6
            |      |      |      |      |     |      |      |          | x v3
            |      |      |      |      |     | k    |      |          | x v6
            |      |      |      |      |     |      |      |          | x v3
            |      |      |      |      |     |      |      | o        | x v6
            |      |      |      |      |     |      |      |          | x v3
            |      |      |      |      |     | k    | c    |          | x v6
            |      |      |      |      |     |      |      |          | x v3
            |      |      |      |      |     |      |      | o        | x v6
            |      |      |      |      |     |      |      |          | x v3
        `,groove:`
            # keys | keys | keys | bass  | pad | kick | clap | open hat | shaker
            |      |      |      | A-2 B |     | k    |      |          | x v6
            |      |      |      |       |     |      |      |          | x v3
            |      |      |      | ===   |     |      |      | o        | x v6
            |      |      |      | A-2 B |     |      |      |          | x v3
            |      |      |      | ===   |     | k    | c    |          | x v6
            |      |      |      |       |     |      |      |          | x v3
            |      |      |      | A-3 B |     |      |      | o        | x v6
            |      |      |      | ===   |     |      |      |          | x v3
            |      |      |      |       |     | k    |      |          | x v6
            |      |      |      |       |     |      |      |          | x v3
            |      |      |      | A-2 B |     |      |      | o        | x v6
            |      |      |      | ===   |     |      |      |          | x v3
            |      |      |      | C-3 B |     | k    | c    |          | x v6
            |      |      |      | ===   |     |      |      |          | x v3
            |      |      |      | E-3 B |     |      |      | o        | x v6
            |      |      |      | ===   |     |      |      |          | x v3
        `,grooveF:`
            # keys | keys | keys | bass  | pad | kick | clap | open hat | shaker
            |      |      |      | F-2 B |     | k    |      |          | x v6
            |      |      |      |       |     |      |      |          | x v3
            |      |      |      | ===   |     |      |      | o        | x v6
            |      |      |      | F-2 B |     |      |      |          | x v3
            |      |      |      | ===   |     | k    | c    |          | x v6
            |      |      |      |       |     |      |      |          | x v3
            |      |      |      | F-3 B |     |      |      | o        | x v6
            |      |      |      | ===   |     |      |      |          | x v3
            |      |      |      |       |     | k    |      |          | x v6
            |      |      |      |       |     |      |      |          | x v3
            |      |      |      | F-2 B |     |      |      | o        | x v6
            |      |      |      | ===   |     |      |      |          | x v3
            |      |      |      | A-2 B |     | k    | c    |          | x v6
            |      |      |      | ===   |     |      |      |          | x v3
            |      |      |      | C-3 B |     |      |      | o        | x v6
            |      |      |      | ===   |     |      |      |          | x v3
        `,keys:`
            # keys     | keys     | keys     | bass  | pad | kick | clap | open hat | shaker
            | C-5 P vD | E-5 P vD | G-5 P vD | A-2 B |     | k    |      |          | x v6
            |          |          |          |       |     |      |      |          | x v3
            | ===      | ===      | ===      | ===   |     |      |      | o        | x v6
            | C-5 P vA | E-5 P vA | G-5 P vA | A-2 B |     |      |      |          | x v3
            |          |          |          | ===   |     | k    | c    |          | x v6
            | ===      | ===      | ===      |       |     |      |      |          | x v3
            | C-5 P vB | E-5 P vB | G-5 P vB | A-3 B |     |      |      | o        | x v6
            |          |          |          | ===   |     |      |      |          | x v3
            | ===      | ===      | ===      |       |     | k    |      |          | x v6
            |          |          |          |       |     |      |      |          | x v3
            | C-5 P vA | E-5 P vA | G-5 P vA | A-2 B |     |      |      | o        | x v6
            |          |          |          | ===   |     |      |      |          | x v3
            | ===      | ===      | ===      | C-3 B |     | k    | c    |          | x v6
            | C-5 P v9 | E-5 P v9 | G-5 P v9 | ===   |     |      |      |          | x v3
            |          |          |          | E-3 B |     |      |      | o        | x v6
            | ===      | ===      | ===      | ===   |     |      |      |          | x v3
        `,keysF:`
            # keys     | keys     | keys     | bass  | pad | kick | clap | open hat | shaker
            | A-4 P vD | C-5 P vD | E-5 P vD | F-2 B |     | k    |      |          | x v6
            |          |          |          |       |     |      |      |          | x v3
            | ===      | ===      | ===      | ===   |     |      |      | o        | x v6
            | A-4 P vA | C-5 P vA | E-5 P vA | F-2 B |     |      |      |          | x v3
            |          |          |          | ===   |     | k    | c    |          | x v6
            | ===      | ===      | ===      |       |     |      |      |          | x v3
            | A-4 P vB | C-5 P vB | E-5 P vB | F-3 B |     |      |      | o        | x v6
            |          |          |          | ===   |     |      |      |          | x v3
            | ===      | ===      | ===      |       |     | k    |      |          | x v6
            |          |          |          |       |     |      |      |          | x v3
            | A-4 P vA | C-5 P vA | E-5 P vA | F-2 B |     |      |      | o        | x v6
            |          |          |          | ===   |     |      |      |          | x v3
            | ===      | ===      | ===      | A-2 B |     | k    | c    |          | x v6
            | A-4 P v9 | C-5 P v9 | E-5 P v9 | ===   |     |      |      |          | x v3
            |          |          |          | C-3 B |     |      |      | o        | x v6
            | ===      | ===      | ===      | ===   |     |      |      |          | x v3
        `,lift:`
            # keys     | keys     | keys     | bass | pad       | kick | clap | open hat | shaker
            | C-5 P vD | E-5 P vD | G-5 P vD |      | A-3 D c37 |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | ===      | ===      | ===      |      |           |      |      |          | x v6
            | C-5 P vA | E-5 P vA | G-5 P vA |      |           |      |      |          | x v3
            |          |          |          |      |           |      |      |          | x v6
            | ===      | ===      | ===      |      |           |      |      |          | x v3
            | C-5 P vB | E-5 P vB | G-5 P vB |      |           |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | ===      | ===      | ===      |      |           |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | C-5 P vA | E-5 P vA | G-5 P vA |      |           |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | ===      | ===      | ===      |      |           |      |      |          | x v6
            | C-5 P v9 | E-5 P v9 | G-5 P v9 |      |           |      |      |          | x v3
            |          |          |          |      |           |      |      |          | x v6
            | ===      | ===      | ===      |      |           |      |      |          | x v3
        `,liftF:`
            # keys     | keys     | keys     | bass | pad       | kick | clap | open hat | shaker
            | A-4 P vD | C-5 P vD | E-5 P vD |      | F-3 D c47 |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | ===      | ===      | ===      |      |           |      |      |          | x v6
            | A-4 P vA | C-5 P vA | E-5 P vA |      |           |      |      |          | x v3
            |          |          |          |      |           |      |      |          | x v6
            | ===      | ===      | ===      |      |           |      |      |          | x v3
            | A-4 P vB | C-5 P vB | E-5 P vB |      |           |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | ===      | ===      | ===      |      |           |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | A-4 P vA | C-5 P vA | E-5 P vA |      |           |      |      |          | x v6
            |          |          |          |      |           |      |      |          | x v3
            | ===      | ===      | ===      |      |           |      |      |          | x v6
            | A-4 P v9 | C-5 P v9 | E-5 P v9 |      |           |      |      |          | x v3
            |          |          |          |      |           |      |      |          | x v6
            | ===      | ===      | ===      |      |           |      |      |          | x v3
        `},order:[`beat`,`beat`,`groove`,`grooveF`,`keys`,`keysF`,`keys-7`,`keys-5`,`keys`,`keysF`,`keys-7`,`keys-5`,`lift`,`liftF`,`lift-7`,`lift-5`,`keys`,`keysF`,`keys-7`,`keys-5`],loop:2})},Et,Rt,Nt,Lt,Ot,jt,At,Ft,{name:`Wayfarer's Road`,style:`16-bit role-playing game`,techniques:[`Sampled strings: a held string note bounced into a sample, looped, and played at every pitch`,`The console character's soft sample interpolation, which dulls the highs as the era's console did`,`A flute of two FM operators, breathing in, with a slow vibrato`,`A harp from a plucked pulse, arpeggiating the chord`,`The echo with a filter on its repeats, each one darker`],song:u({bpm:100,volume:1.03,character:`console`,instruments:{F:Ve,S:vt,B:E,T:Be,p:Fe},reverb:{size:.7,decayMs:2400,level:.3},echo:{timeMs:280,feedback:.4,toneHz:2200,level:.35},mixer:[{},{pan:-.4},{},{pan:.4},{},{},{pan:.3}],patterns:{a:`
            # flute | strings | strings | strings | bass     | timpani  | harp
            | D-5 F | G-3 S   | B-3 S   | D-4 S   | G-2 B v9 | G-3 T    | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | D-5 p v7
            |       |         |         |         |          |          |
            | B-4 F |         |         |         |          |          | G-5 p v7
            |       |         |         |         |          |          |
            | D-5 F |         |         |         | G-2 B v7 |          | D-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            | G-5 F |         |         |         |          |          | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            | F#5 F | G-3 S   | B-3 S   | E-4 S   | E-2 B v9 |          | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            | E-5 F |         |         |         |          |          | E-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | G-5 p v7
            |       |         |         |         |          |          |
            | B-4 F |         |         |         | E-2 B v7 |          | E-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            | C-5 F | G-3 S   | C-4 S   | E-4 S   | C-2 B v9 | C-3 T v9 | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | C-5 p v7
            |       |         |         |         |          |          |
            | E-5 F |         |         |         |          |          | E-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | G-5 p v7
            |       |         |         |         |          |          |
            | G-5 F |         |         |         | C-2 B v7 |          | E-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | C-5 p v7
            |       |         |         |         |          |          |
            | E-5 F |         |         |         |          |          | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | C-5 p v7
            |       |         |         |         |          |          |
            | F#5 F | F#3 S   | A-3 S   | D-4 S   | D-2 B v9 |          | F#4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | A-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | D-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | F#5 p v7
            |       |         |         |         |          |          |
            | D-5 F |         |         |         | D-2 B v7 |          | D-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | A-4 p v7
            |       |         |         |         |          |          |
            | A-4 F |         |         |         |          |          | F#4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | A-4 p v7
            |       |         |         |         |          |          |
        `,b:`
            # flute | strings | strings | strings | bass     | timpani  | harp
            | E-5 F | G-3 S   | C-4 S   | E-4 S   | C-2 B v9 | C-3 T    | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | C-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | E-5 p v7
            |       |         |         |         |          |          |
            | D-5 F |         |         |         |          |          | G-5 p v7
            |       |         |         |         |          |          |
            | C-5 F |         |         |         | C-2 B v7 |          | E-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | C-5 p v7
            |       |         |         |         |          |          |
            | E-5 F |         |         |         |          |          | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | C-5 p v7
            |       |         |         |         |          |          |
            | D-5 F | F#3 S   | A-3 S   | D-4 S   | D-2 B v9 |          | F#4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | A-4 p v7
            |       |         |         |         |          |          |
            | F#5 F |         |         |         |          |          | D-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | F#5 p v7
            |       |         |         |         |          |          |
            | A-5 F |         |         |         | D-2 B v7 |          | D-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | A-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | F#4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | A-4 p v7
            |       |         |         |         |          |          |
            | B-4 F | F#3 S   | B-3 S   | D-4 S   | B-1 B v9 | B-2 T v9 | F#4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            | D-5 F |         |         |         |          |          | D-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | F#5 p v7
            |       |         |         |         |          |          |
            | F#5 F |         |         |         | B-1 B v7 |          | D-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            | D-5 F |         |         |         |          |          | F#4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            | E-5 F | G-3 S   | B-3 S   | E-4 S   | E-2 B v9 |          | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | E-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | G-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         | E-2 B v7 |          | E-5 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | G-4 p v7
            |       |         |         |         |          |          |
            |       |         |         |         |          |          | B-4 p v7
            |       |         |         |         |          |          |
        `},order:[`a`,`b`,`a`,`b`],loop:0})},Pt,It,Dt,kt,Mt],Bt=ge(`/zz9/demos/assets/tune-tracker-textures.json`,{font:`font`});function Vt(e){let{tuneCount:t}=e,n=0,r=!1,i=0,a=0,o={tuneCount:t,get tuneIndex(){return n},get isPlaying(){return r},get starts(){return i},get playedMs(){return a},chooseTune(e){Ht(e,t)&&e!==n&&(n=e,r&&s())},playTune(e){Ht(e,t)&&(n=e,s())},moveChoice(e){o.chooseTune(Ut(n+e,t))},playOrStop(){r?o.stop():s()},stop(){r=!1,a=0},update(e){r&&(a+=e)}};return o;function s(){r=!0,i++,a=0}}function Ht(e,t){return Number.isInteger(e)&&e>=0&&e<t}function Ut(e,t){return(e%t+t)%t}function Wt(e){let t=Vt(e);return{tracker:t,update(e){t.update(e)}}}function Gt(e){let{music:t}=e,n=new C,r=a({isPlaying:e.isPlaying,starts:e.starts});return e.isPlaying()&&t.play(e.songAt(e.tuneIndex())),i(n,o),n;function o(){let n=r.poll();n.isPlaying.current?n.starts.increased&&t.play(e.songAt(e.tuneIndex())):n.isPlaying.changed&&t.stop()}}var L=6,R=10,Kt=127,qt=128,Jt=129,Yt=130,Xt=131;function Zt(n){let{sheet:r}=n,i=[],a=e.EMPTY;for(let n=32;n<=Xt;n++){let o=n-32,s=new t(r.frame.x+o%Qt*L,r.frame.y+Math.floor(o/Qt)*R,L,R);i[n]=new e({source:r.source,frame:s}),n===32&&(a=i[n])}for(let e=0;e<32;e++)i[e]=a;return{glyphs:i}}function z(e){let{font:t,length:n}=e,{glyphs:r}=t,i=r[32],a=new C,o=[];for(let e=0;e<n;e++){let t=new w(i);t.x=e*L,o.push(t),a.addChild(t)}let s={container:a,length:n,write(e,t,r){let i=Math.min(n,r+e.length);for(let n=Math.max(0,r);n<i;n++)s.writeGlyph(e.charCodeAt(n-r),t,n)},writeGlyph(e,t,a){if(a<0||a>=n)return;let s=o[a];s.texture=e<r.length?r[e]:i,s.tint=t},writeNumber(e,t,n,r,i){let a=Math.max(0,Math.floor(e));for(let e=t-1;e>=0;e--){let t=a%n;s.writeGlyph(t<10?$t+t:en+t-10,r,i+e),a=Math.floor(a/n)}},clearFrom(e){for(let t=Math.max(0,e);t<n;t++)o[t].texture=i}};return s}var Qt=16,$t=48,en=65,tn=658970,nn=1910592,rn=4017528,B=724764,an=263692,on=2506878,sn=791078,cn=9419007,V=14081264,H=8226984,U=16777215,W=16769162,G=6219440,ln=15659775,un=9082552,dn=6281215,fn=8188570,pn=16757844,mn=3424362,hn=2898008,gn=7042195,_n=12634336,vn=W;function yn(t){let{font:r,height:a}=t,{points:o,pans:s,voiceCount:c}=t.scope,l,u=new Float64Array(16),d=0,f=new C,p=[];for(let e=0;e<16;e++)p.push(m(e));return n(f,g),i(f,_),f;function m(e){let t=new C;t.visible=!1,f.addChild(t);let n=z({font:r,length:2});n.writeNumber(e+1,2,10,cn,0),t.addChild(n.container);let i=h(t,an);i.y=bn;let a=h(t,B);a.y=xn;let o=h(t,G);o.y=xn;let s=h(t,H);s.y=Cn,s.setSize(wn,Tn);let c=[];for(let e=0;e<64;e++)c.push(h(t,G));return{container:t,well:i,track:a,level:o,pan:s,points:c,width:0}}function h(t,n){let r=new w(e.WHITE);return r.tint=n,t.addChild(r),r}function g(e){let t=e/kn;for(let e=0;e<16;e++){let n=Math.min(1,b(e)*On);u[e]=Math.max(n,u[e]-t)}}function _(){let e=t.sheet();e!==l&&v(e);for(let e=0;e<d;e++)y(p[e],e)}function v(e){l=e,d=e.song.channelCount;let t=Math.floor((800-e.width*L)/2);for(let n=0;n<16;n++){let r=p[n];if(r.container.visible=n<d,n>=d)continue;let i=e.channelWidths[n]*L-2;r.width=i,r.container.position.set(t+e.channelColumns[n]*L,Math.floor((a-En)/2)),r.well.setSize(i,K),r.track.setSize(i,Sn);for(let e=0;e<64;e++){let t=r.points[e];t.x=Math.round(e*(i-1)/63),t.setSize(1,1)}}}function y(e,t){let n=t*64,r=b(t),i=r>0?1/Math.max(r,Dn):0,a=bn+K/2,c=K/2-1;for(let t=0;t<64;t++)e.points[t].y=Math.round(a-.5-(i===0?0:o[n+t]*i*c));e.level.setSize(Math.round(e.width*u[t]),Sn),e.pan.visible=r>0,r>0&&(e.pan.x=Math.round((s[t]+1)/2*(e.width-wn)))}function b(e){if(e>=c)return 0;let t=e*64,n=0;for(let e=0;e<64;e++)n=Math.max(n,Math.abs(o[t+e]));return n}}var bn=R,K=16,xn=bn+K+2,Sn=2,Cn=xn+Sn+1,wn=3,Tn=2,En=Cn+Tn,Dn=.02,On=2,kn=600;function q(e){let{font:t,width:n,height:r,heading:i}=e,a=new C,o=new te;if(An(o,0,0,n,r,nn,rn,B),i!==``&&An(o,2,14,n-4,r-14-2,an,B,rn),a.addChild(o),i!==``){let e=z({font:t,length:i.length});e.write(i,cn,0),e.container.position.set(4,Math.floor((14-R)/2)+1),a.addChild(e.container)}return a}function J(e){e.cacheAsTexture({resolution:1,scaleMode:`nearest`})}function An(e,t,n,r,i,a,o,s){e.rect(t,n,r,i).fill(a),e.rect(t,n,r,1).fill(o),e.rect(t,n,1,i).fill(o),e.rect(t,n+i-1,r,1).fill(s),e.rect(t+r-1,n,1,i).fill(s)}function jn(e){let{font:t,width:n,height:r}=e,a=Math.floor((n-8)/L),o,s=q({font:t,width:n,height:r,heading:`INSTRUMENTS`}),c=[];for(let e=0;e<11;e++){let n=z({font:t,length:a});n.container.position.set(4,16+e*R),c.push(n),s.addChild(n.container)}return J(s),i(s,l),s;function l(){let t=e.song();if(t!==o){o=t;for(let n=0;n<11;n++){let r=c[n];if(r.clearFrom(0),n>=t.instruments.length)continue;let i=t.instruments[n];r.write(t.instrumentLetters[n],dn,0),r.write(e.nameOf(i),V,3),r.write(Nn(i),H,Mn)}s.updateCacheTexture()}}}var Mn=19;function Nn(e){let{data:t}=e;if(e.engine===`fm`)return`FM, ${t.operators.length} operators`;if(e.engine===`sample`){let t=e.sample?.slices??1;return t>1?`sample, ${t} slices`:`sample`}return t.unison>1?`analog, ${t.unison} stacked`:`analog`}function Pn(e,t,n){return Math.max(0,Math.min(e-Math.floor(n/2),t-n))}function Fn(t){let{font:n,width:r,height:o}=t,s=Math.floor((r-8)/L),c=a({orderIndex:t.orderIndex,isPlaying:t.isPlaying}),l,u=[],d=q({font:n,width:r,height:o,heading:`ORDER`}),f=new w(e.WHITE);f.tint=on,f.setSize(s*L+2,R),f.x=3,d.addChild(f);let p=[];for(let e=0;e<11;e++){let t=z({font:n,length:s});t.container.position.set(4,16+e*R),p.push(t),d.addChild(t.container)}return J(d),i(d,m),d;function m(){let e=c.poll(),n=t.song();if(n===l&&!e.orderIndex.changed&&!e.isPlaying.changed)return;n!==l&&(u=n.order.map(({pattern:e,transpose:t})=>n.patterns[e].name+In(t))),l=n;let r=e.orderIndex.current,i=Pn(r,u.length,11);for(let t=0;t<11;t++){let a=p[t],o=i+t;if(a.clearFrom(0),o>=u.length)continue;let s=o===r;s&&e.isPlaying.current&&a.writeGlyph(Kt,G,0),o===n.loop&&a.writeGlyph(Xt,W,1),a.writeNumber(o,2,16,s?W:H,3),a.write(u[o],s?U:V,6)}f.y=16+(r-i)*R,d.updateCacheTexture()}}function In(e){return e===0?``:e>0?`+${e}`:String(e)}function Ln(e){let{song:t}=e,n=t.patterns.map(e=>{let n=[];for(let r=0;r<e.rowCount;r++){let i=[];for(let n=0;n<t.channelCount;n++)i.push(ve(t,e,r,n));n.push(i)}return n}),r=Array(t.channelCount).fill(1);for(let e of n)for(let t of e)for(let e=0;e<t.length;e++)r[e]=Math.max(r[e],Hn(t[e]).length);let i=[],a=[],o=3;for(let e=0;e<t.channelCount;e++){i.push(o);let t=8+r[e]*Bn;a.push(t),o+=t+1}let s=[],c=[];for(let e of n){let n=new Uint8Array(e.length*o).fill(Rn),l=new Uint8Array(e.length*o);for(let s=0;s<e.length;s++){let c={glyphs:n,inks:l,at:s*o},u=s%(t.rowsPerBeat*zn)===0?10:s%t.rowsPerBeat===0?9:8;Y(c,0,s.toString(16).toUpperCase().padStart(2,`0`),u),Wn(c,2,Jt,7);for(let n=0;n<t.channelCount;n++){let t=i[n];Un(c,t,e[s][n],r[n]),Wn(c,t+a[n],Jt,7)}}s.push(n),c.push(l)}return{song:t,width:o,channelColumns:i,channelWidths:a,glyphs:s,inks:c}}var Rn=32,zn=4,Bn=4,Vn=3;function Hn(e){let t=e.slice(8).trim();return t===``?[]:t.split(` `)}function Un(e,t,n,r){let i=n.slice(0,3);i===`...`?X(e,t,3):Y(e,t,i,i===`===`?3:2);let a=n.charAt(4);a===` `?X(e,t+4,1):Y(e,t+4,a,4);let o=n.slice(6,8);o===`  `?X(e,t+6,2):Y(e,t+6,o,5);let s=Hn(n);for(let n=0;n<r;n++){let r=t+8+n*Bn+1;n<s.length?Y(e,r,s[n],6):X(e,r,Vn)}}function Y(e,t,n,r){for(let i=0;i<n.length;i++)Wn(e,t+i,n.charCodeAt(i),r)}function X(e,t,n){for(let r=0;r<n;r++)Wn(e,t+r,Yt,1)}function Wn(e,t,n,r){e.glyphs[e.at+t]=n,e.inks[e.at+t]=r}function Gn(t){let{font:n,lineCount:r,height:o}=t,s=Math.floor((r-1)/2),c=Math.floor((o-r*R)/2),l=a({orderIndex:t.orderIndex,row:t.row}),u,d=new C,f=new w(e.WHITE);f.tint=an,f.setSize(800,o),d.addChild(f);let p=new C;p.y=c,d.addChild(p);let m=[];for(let t=0;t<r;t++){let n=new w(e.WHITE);n.tint=sn,n.y=t*R,m.push(n),p.addChild(n)}let h=new w(e.WHITE);h.tint=on,h.y=s*R,p.addChild(h);let g=[];for(let e=0;e<r;e++){let t=z({font:n,length:Kn});t.container.y=e*R,g.push(t),p.addChild(t.container)}return J(p),i(d,_),d;function _(){let e=l.poll(),n=t.sheet();if(n===u&&!e.orderIndex.changed&&!e.row.changed)return;n!==u&&v(n);let i=e.orderIndex.current,a=i,o=e.row.current;for(let e=s;e>=0;e--)y(e,n,a,o,i),o--,o<0&&a>=0&&(a--,o=a<0?0:n.song.patterns[n.song.order[a].pattern].rowCount-1);a=i,o=e.row.current;for(let e=s+1;e<r;e++)o++,a>=0&&o>=n.song.patterns[n.song.order[a].pattern].rowCount&&(a++,o=0,a>=n.song.order.length&&(a=n.song.loop)),y(e,n,a,o,i);p.updateCacheTexture()}function v(e){u=e;let t=e.width*L;p.x=Math.floor((800-t)/2),h.setSize(t,R);for(let e=0;e<r;e++)m[e].setSize(t,R)}function y(e,t,n,r,i){let a=g[e];if(n<0){a.clearFrom(0),m[e].visible=!1;return}let o=t.song.order[n].pattern,c=t.glyphs[o],l=t.inks[o],u=r*t.width;for(let e=0;e<t.width;e++)a.writeGlyph(c[u+e],Jn[l[u+e]],e);a.clearFrom(t.width),a.container.alpha=n===i?1:qn,m[e].visible=e!==s&&r%t.song.rowsPerBeat===0}}var Kn=Math.floor(800/L),qn=.45,Jn=(()=>{let e=Array(11).fill(16777215);return e[0]=16777215,e[1]=mn,e[2]=ln,e[3]=un,e[4]=dn,e[5]=fn,e[6]=pn,e[7]=hn,e[8]=gn,e[9]=_n,e[10]=vn,e})();function Yn(e){let{font:t,width:n,height:r}=e,a=Math.floor((n-8)/L),o,s=q({font:t,width:n,height:r,heading:`SONG`}),c=[];for(let e=0;e<11;e++){let n=z({font:t,length:a});n.container.position.set(4,16+e*R),c.push(n),s.addChild(n.container)}return J(s),i(s,l),s;function l(){let t=e.tune();if(t===o)return;o=t;let{name:n,style:r,song:i}=t;for(let e of c)e.clearFrom(0);c[0].write(n,U,0),c[1].write(r,H,0),Z(c[3],`TEMPO`,`${i.bpm} BPM`),Z(c[4],`ROWS`,`${i.rowsPerBeat} a beat`),Z(c[5],`SWING`,`${Math.round(i.swing*100)}%`),Z(c[6],`CHANNELS`,String(i.channelCount)),Z(c[7],`PATTERNS`,`${i.patterns.length}, ${i.order.length} in order`),Z(c[8],`LENGTH`,Zn(i.durationMs)),Z(c[9],`SOUND`,i.character??`unchanged`),Z(c[10],`EFFECTS`,Qn(i).join(` `)),s.updateCacheTexture()}}var Xn=9;function Z(e,t,n){e.write(t,H,0),e.write(n,W,Xn)}function Zn(e){let t=Math.round(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function Qn(e){let t=[];return e.reverb!==void 0&&t.push(`reverb`),e.echo!==void 0&&t.push(`echo`),e.chorus!==void 0&&t.push(`chorus`),e.pump!==void 0&&t.push(`pump`),t.length===0&&t.push(`none`),t}function $n(e){let{font:n,width:r,height:o}=e,s=a({isPlaying:e.isPlaying,seconds:()=>Math.floor(e.playedMs()/1e3),orderIndex:e.orderIndex,row:e.row}),c=Math.floor((o-R)/2)+1,l=q({font:n,width:r,height:o,heading:``}),u=z({font:n,length:er.length+1+tr.length});u.write(er,U,0),u.write(tr,H,er.length+1),u.container.position.set(4,c),l.addChild(u.container);let d=new C,f=new te;f.rect(0,0,Q,o-2).fill(rn),f.rect(1,1,Q-1,o-3).fill(B),f.rect(1,1,Q-2,o-4).fill(2898526),d.addChild(f);let p=z({font:n,length:nr});p.container.position.set(Math.floor((Q-nr*L)/2),c-1),d.addChild(p.container),d.position.set(Math.floor((r-Q)/2),1),d.eventMode=`static`,d.cursor=`pointer`,d.hitArea=new t(0,0,Q,o-2),d.on(`pointertap`,()=>e.onPlayPressed()),l.addChild(d);let m=z({font:n,length:$.length});return m.write($,H,0),m.container.position.set(r-4-$.length*L,c),l.addChild(m.container),g(e.isPlaying()),_(e.orderIndex()),v(e.row()),y(Math.floor(e.playedMs()/1e3)),J(l),i(l,h),l;function h(){let e=s.poll();e.anyChanged&&(e.isPlaying.changed&&g(e.isPlaying.current),e.orderIndex.changed&&_(e.orderIndex.current),e.row.changed&&v(e.row.current),e.seconds.changed&&y(e.seconds.current),l.updateCacheTexture())}function g(e){p.writeGlyph(e?qt:Kt,e?W:G,0),p.write(e?`STOP`:`PLAY`,V,2)}function _(e){m.writeNumber(e,2,16,W,rr)}function v(e){m.writeNumber(e,2,16,W,ir)}function y(e){m.writeNumber(Math.floor(e/60),2,10,V,ar),m.writeNumber(e%60,2,10,V,ar+3)}}var er=`TUNE TRACKER`,tr=`for the Audio90`,Q=52,nr=6,$=`ORDER ..  ROW ..  TIME ..:..`,rr=$.indexOf(`..`),ir=$.indexOf(`ROW`)+4,ar=$.indexOf(`TIME`)+5;function or(n){let{font:r,width:o,height:s,names:c}=n,l=Math.floor((o-8)/L),u=a({tuneIndex:n.tuneIndex,isPlaying:n.isPlaying}),d=0,f=q({font:r,width:o,height:s,heading:`TUNES`}),p=new w(e.WHITE);p.tint=on,p.setSize(l*L+2,R),p.x=3,f.addChild(p);let m=[];for(let e=0;e<11;e++){let i=z({font:r,length:l});i.container.position.set(4,16+e*R),i.container.eventMode=`static`,i.container.cursor=`pointer`,i.container.hitArea=new t(0,0,l*L,R),i.container.on(`pointertap`,()=>{d+e<c.length&&n.onTuneChosen(d+e)}),m.push(i),f.addChild(i.container)}return g(n.tuneIndex(),n.isPlaying()),J(f),i(f,h),f;function h(){let e=u.poll();e.anyChanged&&(g(e.tuneIndex.current,e.isPlaying.current),f.updateCacheTexture())}function g(e,t){d=Pn(e,c.length,11);for(let n=0;n<11;n++){let r=m[n],i=d+n;if(r.clearFrom(0),i>=c.length)continue;let a=i===e;a&&t&&r.writeGlyph(Kt,G,0),r.writeNumber(i+1,2,10,a?W:V,2),r.write(c[i],a?U:V,5)}p.y=16+(e-d)*R}}function sr(t){let{model:n,music:r,scope:i,tunes:a,instrumentNames:o,font:s}=t,c=a.map(e=>Ln({song:e.song})),l=()=>a[n.tuneIndex],u=()=>a[n.tuneIndex].song,d=()=>c[n.tuneIndex],f=()=>r.song===u()?r.orderIndex:0,p=()=>r.song===u()?r.row:0,m=new C,h=new w(e.WHITE);h.tint=tn,h.setSize(800,500),m.addChild(h),m.addChild(Gt({music:r,songAt:e=>a[e].song,tuneIndex:()=>n.tuneIndex,isPlaying:()=>n.isPlaying,starts:()=>n.starts})),m.addChild($n({font:s,width:800,height:14,isPlaying:()=>n.isPlaying,playedMs:()=>n.playedMs,orderIndex:f,row:p,onPlayPressed:()=>n.playOrStop()}));let g=or({font:s,width:172,height:136,names:a.map(e=>e.name),tuneIndex:()=>n.tuneIndex,isPlaying:()=>n.isPlaying,onTuneChosen:e=>n.playTune(e)});g.position.set(0,16),m.addChild(g);let _=Yn({font:s,width:210,height:136,tune:l});_.position.set(174,16),m.addChild(_);let v=Fn({font:s,width:118,height:136,song:u,orderIndex:f,isPlaying:()=>n.isPlaying});v.position.set(386,16),m.addChild(v);let y=jn({font:s,width:294,height:136,song:u,nameOf:e=>o.get(e)??``});y.position.set(506,16),m.addChild(y);let b=yn({font:s,height:36,sheet:d,scope:i});b.y=154,m.addChild(b);let x=Gn({font:s,lineCount:30,height:308,sheet:d,orderIndex:f,row:p});return x.y=192,m.addChild(x),m}function cr(e){let{model:t,controls:n,...r}=e,i=t.tracker,a=new C;return a.addChild(ne({controls:n,onXDirectionChanged:e=>{e!==`none`&&i.moveChoice(e===`left`?-1:1)},onYDirectionChanged:e=>{e!==`none`&&i.moveChoice(e===`up`?-1:1)},onPrimaryPressed:i.playOrStop}),sr({...r,model:i})),a}var lr=ee(async()=>(await Bt.load(),ce(dt),{kind:`pixi`,soundChip:`audio90`,pixelArt:!0,screenWidth:800,screenHeight:500,thumbnailAdvanceMs:ur,arcadeControls:`keys-only`,thumbnailInput:(e,t)=>{t===0&&e.setHeld(`script`,`primary`,!0)},start({stage:e,music:t,controls:n}){let r=Wt({tuneCount:zt.length}),i=Zt({sheet:Bt.get().font}),a=ye(t),o=cr({model:r,music:t,scope:a,tunes:zt,instrumentNames:Tt,font:i,controls:n});return e.addChild(o),{update(e){r.update(e)},destroy(){a.destroy(),e.removeChild(o),o.destroy({children:!0})}}}})),ur=9e3;export{lr as load};