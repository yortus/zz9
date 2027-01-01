import{a as e,i as t,n,t as r}from"./audio80-song-DFN30b1D.js";import{a as i,i as a,n as o,o as s,r as c,s as l}from"./note-driver-BsQl3TJU.js";function u(n){let r=n.envelope??d,a=n.note===void 0?f:i(n.note,`sound: note`),o=n.pulseWidth??.5;if(!(o>=0&&o<=1))throw Error(`sound: pulseWidth must be 0 to 1; got ${o}`);let s=n.pulseSweep?.to??o;if(!(s>=0&&s<=1))throw Error(`sound: pulseSweep.to must be 0 to 1; got ${s}`);let l=n.arpeggio??[];if(l.length>16)throw Error(`sound: an arpeggio has at most 16 notes; this one has ${l.length}`);let u=n.filterSweep;if(u!==void 0&&!(u.fromHz>0&&u.toHz>0))throw Error(`sound: a filter sweep's fromHz and toHz must be above 0; got ${u.fromHz} and ${u.toHz}`);let m=n.stepMs??16.666666666666668,v=c(n.steps??``).map((e,t)=>g(e,t)),y=n.lengthMs??(v.length>0?v.length*m:p);if(!(y>0))throw Error(`sound: lengthMs must be above 0; got ${y}`);let b={wave:e(n.wave??`pulse`),pulseWidth:o,wavetable:n.wavetable===void 0?[]:_(n.wavetable),attackMs:r.attackMs,decayMs:r.decayMs,sustain:r.sustain,releaseMs:r.releaseMs,volume:n.volume??1,filter:t(n.filter),echo:n.echo??0,note:a,lengthMs:y,glideTo:n.glideTo===void 0?NaN:i(n.glideTo,`sound: glideTo`),priority:n.priority??0,maxVoices:Math.max(1,n.maxVoices??1),stepMs:m,steps:v,arpeggio:l,vibratoSemitones:n.vibrato?.semitones??0,vibratoHz:n.vibrato?.hz??0,vibratoDelayMs:n.vibrato?.delayMs??0,pulseSweepMs:n.pulseSweep?.ms??0,pulseSweepTo:s,isPulseSweepPingPong:n.pulseSweep?.isPingPong??!1,filterSweepMs:u?.ms??0,filterSweepFromHz:u?.fromHz??0,filterSweepToHz:u?.toHz??0,syncSource:n.syncSource??-1,ringSource:n.ringSource??-1},x=Object.freeze({chip:`audio80`,data:b});return h.add(x),x}var d={attackMs:2,decayMs:0,sustain:1,releaseMs:60},f=60,p=250,m=[`triangle`,`saw`,`pulse`,`noise`,`wavetable`,`triangle+saw`,`triangle+pulse`,`saw+pulse`,`triangle+saw+pulse`],h=new WeakSet;function g(t,r){let i=`step ${r}`,c=-1,u=`none`,d=0,f=-1,p=-1,h=-1;for(let r of o(t)){let t=m.includes(r)?e(r):void 0,o=a(r),g=s(r,i),_=l(r,`v`,1),v=l(r,`p`,1),y=l(r,`f`,1);if(t!==void 0){if(c>=0)throw Error(`${i}: two waves`);c=t}else if(o!==void 0||g!==void 0){if(u!==`none`)throw Error(`${i}: two pitches`);u=g===void 0?`relative`:`absolute`,d=g??o??0}else if(_!==void 0){if(f>=0)throw Error(`${i}: two volumes`);f=_/15}else if(v!==void 0){if(p>=0)throw Error(`${i}: two pulse widths`);p=v/16}else if(y!==void 0){if(h>=0)throw Error(`${i}: two cutoffs`);h=n(y)}else throw Error(`${i}: '${r}' is not a wave, a pitch (+7, C-5), a volume (v0-vF), a pulse width (p0-pF) or a cutoff (f0-fF)`)}return{wave:c,pitchMode:u,pitch:d,volume:f,pulseWidth:p,cutoffHz:h}}function _(e){let t=e.replace(/\s+/g,``);if(!/^[0-9A-Fa-f]*$/.test(t)||t.length!==32)throw Error(`wavetable: needs 32 hex digits, one level (0-F) each; got '${e}'`);let n=[];for(let e=0;e<t.length;e++)n.push(parseInt(t[e],16));return n}var v=`89AC DEEF FFEE DCA9 8653 2110 0011 2356`,y=`8CEF EEDE EEDE EFEC 8310 1121 1121 1013`,b=u({wave:`saw`,filter:`a`,filterSweep:{fromHz:2600,toHz:280,ms:170},envelope:{attackMs:1,decayMs:220,sustain:0,releaseMs:80},arpeggio:[0,7,12],stepMs:22}),x=r({bpm:150,instruments:{P:b},filters:{a:{mode:`lowpass`,cutoffHz:1500,resonance:.45}},patterns:{twang:`
            | C-3 P
            | ===
        `},order:[`twang`],volume:1.6}),S=u({note:`G-5`,stepMs:35,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:60},priority:0,volume:.5,steps:`
        # wave   pitch  width
        pulse    +0     p4
        pulse    +7
        pulse    +12
    `}),C={wave:`pulse`,pulseWidth:.25,envelope:{attackMs:0,decayMs:25,sustain:0,releaseMs:0}},w=u({...C,note:`A-5`,lengthMs:25,priority:0,volume:.3}),T=u({...C,note:`C-6`,lengthMs:25,priority:0,volume:.3}),E=u({wave:`wavetable`,wavetable:v,envelope:{attackMs:0,decayMs:45,sustain:0,releaseMs:0},note:`E-5`,lengthMs:45,priority:0,volume:.5}),D={wave:`pulse`,pulseWidth:.35,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:40}},O=u({...D,note:`C-5`,glideTo:`G-5`,lengthMs:60,priority:1,volume:.35}),k=u({...D,note:`G-5`,glideTo:`C-5`,lengthMs:60,priority:1,volume:.35}),A=u({wave:`triangle`,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:90},note:`C-3`,glideTo:`G-2`,lengthMs:140,priority:1,volume:.7}),j=u({note:`E-5`,stepMs:50,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:80},priority:1,volume:.3,wave:`wavetable`,wavetable:y,steps:`
        +0
        +5
    `}),M=u({note:`A-5`,stepMs:50,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:80},priority:1,volume:.3,wave:`wavetable`,wavetable:y,steps:`
        +0
        -5
    `}),N=u({note:`C-5`,stepMs:40,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:200},echo:.3,priority:2,volume:.4,steps:`
        # wave   pitch  width
        pulse    +0     p3
        pulse    +7
        pulse    +12
        pulse    +19
    `}),P=u({note:`C-4`,stepMs:45,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:200},priority:2,volume:.5,steps:`
        # wave   pitch  vol
        noise    +24    v4
        noise    +12    v7
        noise    +26    v9
        noise    +14    vB
        noise    +28    vC
        noise    +15    vC
        noise    +27    vB
        noise    +14    vA
        noise    +26    v9
        noise    +13    v8
        noise    +25    v7
        noise    +12    v6
        noise    +24    v5
        noise    +11    v4
        noise    +23    v3
        noise    +10    v2
    `}),F=u({note:`C-6`,stepMs:25,lengthMs:175,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:15},priority:2,volume:.45,steps:`
        # wave      pitch   vol
        triangle    -36     vF
        noise       +0      vC
        noise       +3      vB
        noise       +0      vC
        noise       +2      vB
        noise       +0      vC
        noise       +3      vB
    `}),I=u({note:`C-6`,stepMs:25,lengthMs:227.5,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:15},priority:2,volume:.45,steps:`
        # wave   pitch  vol
        noise    +0     vC
        noise    +2     vC
        noise    -1     vB
        noise    +1     vB
        noise    -2     vA
        noise    -1     vA
        noise    -3     v9
        noise    -4     v8
        noise    +12    vF
    `}),L=u({wave:`wavetable`,wavetable:y,envelope:{attackMs:120,decayMs:500,sustain:0,releaseMs:300},arpeggio:[0,7,12,16,19,24],stepMs:60,echo:.5,note:`C-5`,lengthMs:700,priority:1,volume:.45}),R=u({note:`C-3`,stepMs:90,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:40},priority:2,volume:.35,steps:`
        # wave         vol
        saw+pulse      vF
        saw+pulse      v0
        saw+pulse      vF
    `}),z=u({note:`E-6`,stepMs:55,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:120},priority:2,volume:.35,steps:`
        # wave   pitch  width
        pulse    +0     p4
        pulse    +5
        pulse    +12
    `}),B=u({note:`E-7`,stepMs:55,envelope:{attackMs:0,decayMs:0,sustain:1,releaseMs:120},priority:2,volume:.35,steps:`
        pulse    +0     p4
        pulse    -7
        pulse    -12
    `});export{O as _,w as a,x as c,j as d,z as f,S as g,B as h,T as i,A as l,F as m,E as n,N as o,I as p,L as r,R as s,P as t,M as u,k as v};