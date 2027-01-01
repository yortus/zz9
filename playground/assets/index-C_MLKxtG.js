import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,r as c,s as l,t as u,u as d}from"./playground-ByX2NOb4.js";import{d as f,p,s as m}from"./view-tick-api-DAlrDFkv.js";import{n as h,t as g}from"./reaction-Bfs79Xnn.js";import{i as _,r as v}from"./when-conditions-6KGbF6B_.js";import{i as y,n as b}from"./jsx-runtime-Cv3g_kzU.js";import{t as x}from"./list-Ble0l13-.js";import{t as S}from"./perfmon-view-CvuxVj36.js";import"./src-B1VN_dYR.js";import{a as C,c as w,i as T,l as E,n as D,o as O,r as k,s as A,t as j}from"./editor-BdOBNszF.js";import{c as M,d as N,f as P,l as F,m as ee,n as I,o as L,r as R,u as z}from"./palettes-DHRVsLSX.js";var B={"@mvtjs/utils":{version:`0.10.2`,isPrivate:!1},"@mvtjs/pixi":{version:`0.10.2`,isPrivate:!1},"@mvtjs/html":{version:`0.10.2`,isPrivate:!1},"@mvtjs/three":{version:`0.10.2`,isPrivate:!1},"@mvtjs/pixi-3d":{version:`0.0.0`,isPrivate:!0},audio90:{version:`0.8.1`,isPrivate:!1},"pixi.js":{version:`8.23.0`,isPrivate:!1},"@pixi/3d":{version:`0.1.0`,isPrivate:!1},three:{version:`0.186.1`,isPrivate:!1},gsap:{version:`3.15.0`,isPrivate:!1},typescript:{version:`5.9.3`,isPrivate:!1},vite:{version:`8.3.4`,isPrivate:!1},"@types/three":{version:`0.186.0`,isPrivate:!1}},V=`import type { Container } from 'pixi.js';
import type { PerspectiveCamera, Scene } from 'three';
import type { Audio80 } from 'audio90';

// ---------------------------------------------------------------------------
// Interface
// ---------------------------------------------------------------------------

/**
 * What a project's \`start\` returns: anything with an \`update\`, usually the
 * model. Each frame, the playground calls \`update\`, then updates and
 * refreshes the views, then draws.
 */
export interface Ticked {
    readonly update: (deltaMs: number) => void;
}

/** What \`start\` returns: something to tick, or nothing, for a project with no model. */
export type StartResult = Ticked | void;

/** What every project's \`start\` is given. */
export interface StartOptions {
    /**
     * The Audio80, the sound chip the project's audio views play on. It is
     * made the first time it is read, so a project that never reads it makes
     * no sound.
     */
    readonly sound: Audio80;
    /** The width of the play area, in the project's own pixels. */
    readonly width: number;
    /** The height of the play area, in the project's own pixels. */
    readonly height: number;
}

/** What a Pixi project's \`start\` is given. */
export interface PixiStartOptions extends StartOptions {
    /** The container the project adds its views to. */
    readonly stage: Container;
}

/** What an HTML project's \`start\` is given. */
export interface HtmlStartOptions extends StartOptions {
    /** The element the project adds its views to. It fills the preview. */
    readonly root: HTMLElement;
}

/** What a three.js project's \`start\` is given. */
export interface ThreeStartOptions extends StartOptions {
    /** The scene the project adds its views to. */
    readonly scene: Scene;
    /** The camera the scene is drawn with, 5 units back from the origin. The project may move it. */
    readonly camera: PerspectiveCamera;
}

/** How a Pixi project is laid out and started. */
export interface PixiProjectOptions {
    /** The play area's width, in the project's own pixels. The preview scales it to fit. */
    readonly width: number;
    /** The play area's height, in the project's own pixels. */
    readonly height: number;
    /** The colour behind the stage, such as \`0x1a1a2e\`. */
    readonly background?: number;
    /** Whether to draw as pixel art: no smoothing, and positions rounded to whole pixels. */
    readonly pixelArt?: boolean;
    /** Builds the project's models and views, and returns what to tick. It may return a promise. */
    readonly start: (options: PixiStartOptions) => StartResult | Promise<StartResult>;
}

/** How an HTML project is laid out and started. */
export interface HtmlProjectOptions {
    /** The root's width, in CSS pixels. Without it, the root fills the preview's width. */
    readonly width?: number;
    /** The root's height, in CSS pixels. Without it, the root fills the preview's height. */
    readonly height?: number;
    /** The colour behind the root's elements, such as \`0x1a1a2e\`. Their text is light, so the default is near black. */
    readonly background?: number;
    /** Builds the project's models and views, and returns what to tick. It may return a promise. */
    readonly start: (options: HtmlStartOptions) => StartResult | Promise<StartResult>;
}

/** How a three.js project is laid out and started. */
export interface ThreeProjectOptions {
    /** The drawing's width, in pixels. The preview scales it to fit. */
    readonly width: number;
    /** The drawing's height, in pixels. */
    readonly height: number;
    /** The colour behind the scene, such as \`0x1a1a2e\`. */
    readonly background?: number;
    /** Builds the project's models and views, and returns what to tick. It may return a promise. */
    readonly start: (options: ThreeStartOptions) => StartResult | Promise<StartResult>;
}

/** A project drawn with Pixi, as \`definePixiProject\` returns it. */
export interface PixiProject extends PixiProjectOptions {
    readonly renderer: 'pixi';
}

/** A project built from HTML elements, as \`defineHtmlProject\` returns it. */
export interface HtmlProject extends HtmlProjectOptions {
    readonly renderer: 'html';
}

/** A project drawn with three.js, as \`defineThreeProject\` returns it. */
export interface ThreeProject extends ThreeProjectOptions {
    readonly renderer: 'three';
}

/** A project of any kind. Its \`main.ts\` exports it as \`project\`. */
export type Project = PixiProject | HtmlProject | ThreeProject;

/** The renderers a project can use. */
export type RendererKind = Project['renderer'];

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

/** Returns a project drawn with Pixi. Its \`start\` is given a stage to add views to. */
export function definePixiProject(options: PixiProjectOptions): PixiProject {
    return { ...options, renderer: 'pixi' };
}

/** Returns a project built from HTML elements. Its \`start\` is given a root element to add views to. */
export function defineHtmlProject(options: HtmlProjectOptions): HtmlProject {
    return { ...options, renderer: 'html' };
}

/** Returns a project drawn with three.js. Its \`start\` is given a scene and a camera. */
export function defineThreeProject(options: ThreeProjectOptions): ThreeProject {
    return { ...options, renderer: 'three' };
}
`,te=`// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

/**
 * Scales an element of a fixed size in CSS, as large as the sandbox's window
 * allows without changing its shape, and centres it. It scales again as the
 * window's size changes.
 */
export function fitToWindow(element: HTMLElement, width: number, height: number): void {
    element.style.position = 'absolute';
    element.style.left = '50%';
    element.style.top = '50%';
    element.style.transform = 'translate(-50%, -50%)';
    fit();
    window.addEventListener('resize', fit);

    function fit(): void {
        const scale = Math.min(window.innerWidth / width, window.innerHeight / height);
        element.style.width = \`\${Math.floor(width * scale)}px\`;
        element.style.height = \`\${Math.floor(height * scale)}px\`;
    }
}

/** The colour behind a project that names none. */
export const DEFAULT_BACKGROUND = 0x1a1a2e;
`,ne=`import { refreshView, updateView } from '@mvtjs/html';
import type { HtmlProject, HtmlStartOptions } from '../project-api';
import type { RendererHost } from './renderer-host';

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

/**
 * Makes an element for the project's views: of the project's size, or
 * filling the sandbox where it names none. The browser draws it, so a frame
 * needs no draw of its own.
 */
export function createHtmlHost(project: HtmlProject): RendererHost<Omit<HtmlStartOptions, 'sound'>> {
    const root = document.createElement('div');
    root.style.position = 'relative';
    root.style.overflow = 'auto';
    root.style.width = project.width === undefined ? '100%' : \`\${project.width}px\`;
    root.style.height = project.height === undefined ? '100%' : \`\${project.height}px\`;
    // Its own background, so its light text reads whatever the page's theme
    root.style.background = \`#\${(project.background ?? HTML_BACKGROUND).toString(16).padStart(6, '0')}\`;
    root.style.color = '#e6e6e6';
    root.style.font = '14px system-ui, sans-serif';
    document.body.append(root);
    return {
        startOptions: { root, width: root.clientWidth, height: root.clientHeight },
        update: (deltaMs) => updateView(root, deltaMs),
        refresh: () => refreshView(root),
        render: () => {},
    };
}

// ---------------------------------------------------------------------------
// Internals
// ---------------------------------------------------------------------------

/** The colour behind an HTML project that names none: the preview's, before themes. */
const HTML_BACKGROUND = 0x111111;
`,re=`import { Application, Container, TextureSource } from 'pixi.js';
import { createGpuTimer, refreshView, updateView } from '@mvtjs/pixi';
import type { PixiProject, PixiStartOptions } from '../project-api';
import { DEFAULT_BACKGROUND, fitToWindow } from './fit-to-window';
import type { RendererHost } from './renderer-host';

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

/**
 * Makes a Pixi application of the project's size, scaled to fit the
 * sandbox, with a container on its stage for the project's views. The
 * runner draws each frame itself, so the application's own ticker is
 * stopped. Each render is timed on the GPU, where the browser allows it.
 *
 * PixiJS 3D adds itself to a renderer only as the renderer starts, and so
 * does the renderer system that \`@mvtjs/pixi-3d\` draws a \`ScreenView\` with.
 * A project that draws 3D imports them. The sandbox loads the project's
 * module before it makes this host, so both are added in time. A project
 * that doesn't draw 3D never loads them.
 */
export async function createPixiHost(project: PixiProject): Promise<RendererHost<Omit<PixiStartOptions, 'sound'>>> {
    const { width, height } = project;
    const isPixelArt = project.pixelArt === true;
    if (isPixelArt) TextureSource.defaultOptions.scaleMode = 'nearest';
    const app = new Application();
    await app.init({
        width,
        height,
        background: project.background ?? DEFAULT_BACKGROUND,
        antialias: !isPixelArt,
        roundPixels: isPixelArt,
        resolution: window.devicePixelRatio,
        autoDensity: true,
        autoStart: false,
    });
    app.ticker.stop();
    document.body.append(app.canvas);
    fitToWindow(app.canvas, width, height);

    const stage = new Container();
    app.stage.addChild(stage);
    const gpuTimer = createGpuTimer({ renderer: app.renderer });
    return {
        startOptions: { stage, width, height },
        update: (deltaMs) => updateView(stage, deltaMs),
        refresh: () => refreshView(stage),
        render: () => app.render(),
        takeGpuMs: gpuTimer?.takeMedianMs,
    };
}
`,ie=`// ---------------------------------------------------------------------------
// Interface
// ---------------------------------------------------------------------------

/**
 * What a renderer gives the runner: what \`start\` is given besides the sound,
 * and the steps of a frame over the root the project's views go in.
 */
export interface RendererHost<O> {
    readonly startOptions: O;
    /** Calls \`updateView\` over the root. */
    readonly update: (deltaMs: number) => void;
    /** Calls \`refreshView\` over the root. */
    readonly refresh: () => void;
    /** Draws the frame, where the renderer draws to a canvas. */
    readonly render: () => void;
    /** Returns the GPU's milliseconds per frame since the last call, where the renderer can time the GPU. */
    readonly takeGpuMs?: () => number | undefined;
}
`,ae=`import type { Project, StartOptions, StartResult } from '../project-api';
import type { RendererHost } from './renderer-host';

// ---------------------------------------------------------------------------
// Interface
// ---------------------------------------------------------------------------

/** A sound chip, as the code that runs a project needs it: something that pauses and plays on. */
export interface ProjectSound {
    readonly pause: () => void;
    readonly resume: () => void;
}

/** A project's sound chip, made the first time \`chip\` is called. */
export interface LazySound {
    readonly chip: () => ProjectSound;
    /** The chip, once it is made, or undefined before. */
    readonly made: () => ProjectSound | undefined;
}

// ---------------------------------------------------------------------------
// Options
// ---------------------------------------------------------------------------

export interface RunProjectOptions<P extends Project> {
    readonly project: P;
    /** Makes the renderer the project draws with. */
    readonly createHost: (project: P) => RendererHost<object> | Promise<RendererHost<object>>;
    /** Makes the project's sound chip, the first time the project reads \`sound\`. */
    readonly createSound: () => ProjectSound;
}

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

/**
 * Runs a project on a page of its own, as an exported project does: makes
 * its renderer, calls \`start\`, and runs the MVT loop each frame. The
 * project's \`update\`, then \`updateView\` over its root, then \`refreshView\`,
 * then a draw.
 */
export async function runProject<P extends Project>(options: RunProjectOptions<P>): Promise<void> {
    const { project } = options;
    const sound = createLazySound(options.createSound);
    const host = await options.createHost(project);
    const startOptions = Object.defineProperty({ ...host.startOptions }, 'sound', { get: sound.chip, enumerable: true });
    const ticked = await (project.start as (o: StartOptions) => StartResult | Promise<StartResult>)(startOptions as StartOptions);
    let lastTime: number | undefined;
    requestAnimationFrame(frame);

    function frame(time: number): void {
        const deltaMs = lastTime === undefined ? 0 : Math.min(time - lastTime, MAX_FRAME_MS);
        lastTime = time;
        ticked?.update(deltaMs);
        host.update(deltaMs);
        host.refresh();
        host.render();
        requestAnimationFrame(frame);
    }
}

/**
 * The project's sound chip, made the first time it is read, so a project
 * that never reads \`sound\` makes no sound.
 */
export function createLazySound(create: () => ProjectSound): LazySound {
    let made: ProjectSound | undefined;
    return {
        chip() {
            made ??= create();
            return made;
        },
        made: () => made,
    };
}

// ---------------------------------------------------------------------------
// Internals
// ---------------------------------------------------------------------------

/** The longest frame the loop advances by, so a tab left in the background does not jump ahead. */
const MAX_FRAME_MS = 100;
`,oe=`import { Color, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { refreshView, updateView } from '@mvtjs/three';
import type { ThreeProject, ThreeStartOptions } from '../project-api';
import { DEFAULT_BACKGROUND, fitToWindow } from './fit-to-window';
import type { RendererHost } from './renderer-host';

// ---------------------------------------------------------------------------
// Functions
// ---------------------------------------------------------------------------

/**
 * Makes a WebGL renderer of the project's size, scaled to fit the sandbox,
 * a scene for the project's views, and a camera 5 units back from the
 * origin, looking at it.
 */
export function createThreeHost(project: ThreeProject): RendererHost<Omit<ThreeStartOptions, 'sound'>> {
    const { width, height } = project;
    const renderer = new WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height, false);
    document.body.append(renderer.domElement);
    fitToWindow(renderer.domElement, width, height);

    const scene = new Scene();
    scene.background = new Color(project.background ?? DEFAULT_BACKGROUND);
    const camera = new PerspectiveCamera(CAMERA_FOV, width / height, 0.1, 1000);
    camera.position.z = 5;
    return {
        startOptions: { scene, camera, width, height },
        update: (deltaMs) => updateView(scene, deltaMs),
        refresh: () => refreshView(scene),
        render: () => renderer.render(scene, camera),
    };
}

// ---------------------------------------------------------------------------
// Internals
// ---------------------------------------------------------------------------

/** The camera's vertical field of view, in degrees. */
const CAMERA_FOV = 50;
`,H=Uint8Array,U=Uint16Array,se=Int32Array,ce=new H([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),le=new H([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ue=new H([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),de=function(e,t){for(var n=new U(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new se(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},fe=de(ce,2),pe=fe.b,me=fe.r;pe[28]=258,me[258]=28;var he=de(le,0);he.b;for(var ge=he.r,_e=new U(32768),W=0;W<32768;++W){var G=(W&43690)>>1|(W&21845)<<1;G=(G&52428)>>2|(G&13107)<<2,G=(G&61680)>>4|(G&3855)<<4,_e[W]=((G&65280)>>8|(G&255)<<8)>>1}for(var ve=(function(e,t,n){for(var r=e.length,i=0,a=new U(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new U(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new U(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[_e[d]>>c]=l}else for(s=new U(r),i=0;i<r;++i)e[i]&&(s[i]=_e[o[e[i]-1]++]>>15-e[i]);return s}),K=new H(288),W=0;W<144;++W)K[W]=8;for(var W=144;W<256;++W)K[W]=9;for(var W=256;W<280;++W)K[W]=7;for(var W=280;W<288;++W)K[W]=8;for(var ye=new H(32),W=0;W<32;++W)ye[W]=5;var be=ve(K,9,0),xe=ve(ye,5,0),Se=function(e){return(e+7)/8|0},Ce=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new H(e.subarray(t,n))},we=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],Te=function(e,t,n){var r=Error(t||we[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Te),!n)throw r;return r},q=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},Ee=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},De=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:Pe,l:0};if(i==1){var o=new H(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new U(f+1),m=Oe(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,_=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var v=a[r].s;if(p[v]>t)h+=_-(1<<m-p[v]),p[v]=t;else break}for(h>>=g;h>0;){var y=a[r].s;p[y]<t?h-=1<<t-p[y]++-1:++r}for(;r>=0&&h;--r){var b=a[r].s;p[b]==t&&(--p[b],++h)}m=t}return{t:new H(p),l:m}},Oe=function(e,t,n){return e.s==-1?Math.max(Oe(e.l,t,n+1),Oe(e.r,t,n+1)):t[e.s]=n},ke=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new U(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},Ae=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},je=function(e,t,n){var r=n.length,i=Se(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},Me=function(e,t,n,r,i,a,o,s,c,l,u){q(t,u++,n),++i[256];for(var d=De(i,15),f=d.t,p=d.l,m=De(a,15),h=m.t,g=m.l,_=ke(f),v=_.c,y=_.n,b=ke(h),x=b.c,S=b.n,C=new U(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=De(C,7),E=T.t,D=T.l,O=19;O>4&&!E[ue[O-1]];--O);var k=l+5<<3,A=Ae(i,K)+Ae(a,ye)+o,j=Ae(i,f)+Ae(a,h)+o+14+3*O+Ae(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return je(t,u,e.subarray(c,c+l));var M,N,P,F;if(q(t,u,1+(j<A)),u+=2,j<A){M=ve(f,p,0),N=f,P=ve(h,g,0),F=h;var ee=ve(E,D,0);q(t,u,y-257),q(t,u+5,S-1),q(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)q(t,u+3*w,E[ue[w]]);u+=3*O;for(var I=[v,x],L=0;L<2;++L)for(var R=I[L],w=0;w<R.length;++w){var z=R[w]&31;q(t,u,ee[z]),u+=E[z],z>15&&(q(t,u,R[w]>>5&127),u+=R[w]>>12)}}else M=be,N=K,P=xe,F=ye;for(var w=0;w<s;++w){var B=r[w];if(B>255){var z=B>>18&31;Ee(t,u,M[z+257]),u+=N[z+257],z>7&&(q(t,u,B>>23&31),u+=ce[z]);var V=B&31;Ee(t,u,P[V]),u+=F[V],V>3&&(Ee(t,u,B>>5&8191),u+=le[V])}else Ee(t,u,M[B]),u+=N[B]}return Ee(t,u,M[256]),u+N[256]},Ne=new se([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Pe=new H(0),Fe=function(e,t,n,r,i,a){var o=a.z||e.length,s=new H(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=Ne[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new U(32768),g=a.h||new U(m+1),_=Math.ceil(n/3),v=2*_,y=function(t){return(e[t]^e[t+1]<<_^e[t+2]<<v)&m},b=new se(25e3),x=new U(288),S=new U(32),C=0,w=0,T=a.i||0,E=0,D=a.w||0,O=0;T+2<o;++T){var k=y(T),A=T&32767,j=g[k];if(h[A]=j,g[k]=A,D<=T){var M=o-T;if((C>7e3||E>24576)&&(M>423||!l)){u=Me(e,c,0,b,x,S,w,E,O,T-O,u),E=C=w=0,O=T;for(var N=0;N<286;++N)x[N]=0;for(var N=0;N<30;++N)S[N]=0}var P=2,F=0,ee=p,I=A-j&32767;if(M>2&&k==y(T-I))for(var L=Math.min(f,M)-1,R=Math.min(32767,T),z=Math.min(258,M);I<=R&&--ee&&A!=j;){if(e[T+P]==e[T+P-I]){for(var B=0;B<z&&e[T+B]==e[T+B-I];++B);if(B>P){if(P=B,F=I,B>L)break;for(var V=Math.min(I,B-2),te=0,N=0;N<V;++N){var ne=T-I+N&32767,re=ne-h[ne]&32767;re>te&&(te=re,j=ne)}}}A=j,j=h[A],I+=A-j&32767}if(F){b[E++]=268435456|me[P]<<18|ge[F];var ie=me[P]&31,ae=ge[F]&31;w+=ce[ie]+le[ae],++x[257+ie],++S[ae],D=T+P,++C}else b[E++]=e[T],++x[e[T]]}}for(T=Math.max(T,D);T<o;++T)b[E++]=e[T],++x[e[T]];u=Me(e,c,l,b,x,S,w,E,O,T-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=T,a.w=D)}else{for(var T=a.w||0;T<o+l;T+=65535){var oe=T+65535;oe>=o&&(c[u/8|0]=l,oe=o),u=je(c,u+1,e.subarray(T,oe))}a.i=o}return Ce(s,0,r+Se(u)+i)},Ie=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),Le=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=Ie[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},Re=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new H(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return Fe(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},ze=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},J=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function Be(e,t){return Re(e,t||{},0,0)}var Ve=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=ze(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new H(0),s],Ve(a,o,n,r))}},He=typeof TextEncoder<`u`&&new TextEncoder,Ue=typeof TextDecoder<`u`&&new TextDecoder;try{Ue.decode(Pe,{stream:!0})}catch{}function We(e,t){if(t){for(var n=new H(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(He)return He.encode(e);for(var i=e.length,a=new H(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new H(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return Ce(a,0,o)}var Ge=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&Te(9),t+=r+4}return t},Ke=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=Ge(l);J(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Te(10),J(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(J(e,t,n.crc),J(e,t+4,a<0?-a-2:a),J(e,t+8,n.size)),J(e,t+12,c),J(e,t+14,d),t+=16,o!=null&&(J(e,t,u),J(e,t+6,n.attrs),J(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;J(e,t,+m),J(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},qe=function(e,t,n,r,i){J(e,t,101010256),J(e,t+8,n),J(e,t+10,n),J(e,t+12,r),J(e,t+16,i)};function Je(e,t){t||={};var n={},r=[];Ve(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=We(o),f=d.length,p=l.comment,m=p&&We(p),h=m&&m.length,g=Ge(l.extra);f>65535&&Te(11);var _=u?Be(c,l):c,v=_.length,y=Le();y.p(c),r.push(ze(l,{size:c.length,crc:y.d(),c:_,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u})),i+=30+f+g+v,a+=76+2*(f+g)+(h||0)+v}for(var b=new H(a+22),x=i,S=a-i,C=0;C<r.length;++C){var d=r[C];Ke(b,d.o,d,d.f,d.u,d.c.length);var w=30+d.f.length+Ge(d.extra);b.set(d.c,d.o+w),Ke(b,i,d,d.f,d.u,d.c.length,d.o,d.m),i+=16+w+(d.m?d.m.length:0)}return qe(b,i,r.length,S,x),b}function Ye(e){let{name:t,packages:n}=e,r=tt(e.files),i=[{path:`package.json`,text:at(t,n)},{path:`tsconfig.json`,text:ot(r)},{path:`index.html`,text:st(t)},{path:`README.md`,text:lt(t,e.description??``,n,e.files)},{path:`src/index.ts`,text:ct(r)},{path:`src/playground.ts`,text:et(`../project-api/define-project.ts`)}];for(let e of[`renderer-host`,`run-project`,`fit-to-window`,Qe[r]])i.push({path:`src/runner/${e}.ts`,text:et(`../sandbox/${e}.ts`).replaceAll(`'../project-api'`,`'../playground'`)});for(let t of e.files)i.push({path:`src/${t.path}`,text:rt(t.text,t.path)});return{folder:it(t),files:i}}function Xe(e){let t={};for(let n of e.files)t[`${e.folder}/${n.path}`]=We(n.text);return Je(t)}var Ze=Object.assign({"../project-api/define-project.ts":V,"../sandbox/fit-to-window.ts":te,"../sandbox/html-host.ts":ne,"../sandbox/pixi-host.ts":re,"../sandbox/renderer-host.ts":ie,"../sandbox/run-project.ts":ae,"../sandbox/three-host.ts":oe}),Qe={pixi:`pixi-host`,html:`html-host`,three:`three-host`},$e={pixi:`createPixiHost`,html:`createHtmlHost`,three:`createThreeHost`};function et(e){let t=Ze[e];if(t===void 0)throw Error(`An export needs ${e}, which is not among its sources`);return t}function tt(e){let t=e.find(e=>e.path===`main.ts`)?.text??``,n=/\bdefine(Pixi|Html|Three)Project\b/.exec(t);return n===null?`pixi`:n[1].toLowerCase()}function nt(e,t){let n=e[t];return n!==void 0&&!n.isPrivate}function rt(e,t){let n=t.split(`/`).length-1,r=n===0?`./playground`:`${`../`.repeat(n)}playground`;return e.replace(/(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])playground\2/g,`$1$2${r}$2`)}function it(e){let t=e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``);return t===``?`mvt-project`:t}function at(e,t){let n=e=>{let n={};for(let r of e)nt(t,r)&&(n[r]=`^${t[r].version}`);return n};return`${JSON.stringify({name:it(e),private:!0,type:`module`,scripts:{dev:`vite`,build:`tsc && vite build`,preview:`vite preview`},dependencies:n(z),devDependencies:n(N)},void 0,4)}\n`}function ot(e){return`${JSON.stringify({compilerOptions:{target:`ES2022`,module:`ESNext`,moduleResolution:`bundler`,lib:[`ES2022`,`DOM`,`DOM.Iterable`],strict:!0,jsx:`react-jsx`,jsxImportSource:`@mvtjs/${e}`,skipLibCheck:!0,noEmit:!0,isolatedModules:!0,types:[`vite/client`]},include:[`src`]},void 0,4)}\n`}function st(e){return`<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${dt(e)}</title>
        <style>
            html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; background: #111111; }
            canvas { display: block; }
        </style>
    </head>
    <body>
        <script type="module" src="/src/index.ts"><\/script>
    </body>
</html>
`}function ct(e){let t=$e[e];return["// Runs the project: makes its renderer, calls its `start`, and ticks it each frame.",`import { createAudio80 } from 'audio90';`,`import { project } from './main';`,`import { ${t} } from './runner/${Qe[e]}';`,`import { runProject } from './runner/run-project';`,``,`void runProject({ project, createHost: ${t}, createSound: () => createAudio80() });`,``].join(`
`)}function lt(e,t,n,r){let i=z.filter(e=>n[e]?.isPrivate===!0&&ut(r,e)),a=i.length===1,o=i.length===0?[]:[``,`## Not on npm yet`,``,`The project imports ${i.map(e=>`\`${e}\``).join(`, `)}, which ${a?`is`:`are`} not on npm yet. So this project doesn't depend on ${a?`it`:`them`}, and it won't build until ${a?`it is`:`they are`} published.`];return[`# ${e}`,``,...t===``?[]:[t,``],`A project made in the MVT playground: a model, and views of it, ticked each frame.`,``,`## Running it`,``,"```sh",`npm install`,`npm run dev`,"```",``,"`npm run build` type-checks it and builds it into `dist/`.",``,`## Its files`,``,"- `src/main.ts` and the files beside it are the project, as it was in the playground.","- `src/playground.ts` is the playground's `define` functions.","- `src/runner/` runs the project, as the playground's preview did, and `src/index.ts` starts it.",...o,``].join(`
`)}function ut(e,t){let n=t.replace(/[.*+?^${}()|[\]\\/]/g,`\\$&`),r=RegExp(`['"]${n}['"/]|@jsxImportSource ${n}(?![\\w/-])`);return e.some(e=>r.test(e.text))}function dt(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var ft=Symbol(`Comlink.proxy`),pt=Symbol(`Comlink.endpoint`),mt=Symbol(`Comlink.releaseProxy`),ht=Symbol(`Comlink.finalizer`),gt=Symbol(`Comlink.thrown`),_t=e=>typeof e==`object`&&!!e||typeof e==`function`,vt=new Map([[`proxy`,{canHandle:e=>_t(e)&&e[ft],serialize(e){let{port1:t,port2:n}=new MessageChannel;return bt(e,t),[n,[n]]},deserialize(e){return e.start(),Ct(e)}}],[`throw`,{canHandle:e=>_t(e)&&gt in e,serialize({value:e}){let t;return t=e instanceof Error?{isError:!0,value:{message:e.message,name:e.name,stack:e.stack}}:{isError:!1,value:e},[t,[]]},deserialize(e){throw e.isError?Object.assign(Error(e.value.message),e.value):e.value}}]]);function yt(e,t){for(let n of e)if(t===n||n===`*`||n instanceof RegExp&&n.test(t))return!0;return!1}function bt(e,t=globalThis,n=[`*`]){t.addEventListener(`message`,function r(i){if(!i||!i.data)return;if(!yt(n,i.origin)){console.warn(`Invalid origin '${i.origin}' for comlink proxy`);return}let{id:a,type:o,path:s}=Object.assign({path:[]},i.data),c=(i.data.argumentList||[]).map(Y),l;try{let t=s.slice(0,-1).reduce((e,t)=>e[t],e),n=s.reduce((e,t)=>e[t],e);switch(o){case`GET`:l=n;break;case`SET`:t[s.slice(-1)[0]]=Y(i.data.value),l=!0;break;case`APPLY`:l=n.apply(t,c);break;case`CONSTRUCT`:l=Ft(new n(...c));break;case`ENDPOINT`:{let{port1:t,port2:n}=new MessageChannel;bt(e,n),l=Pt(t,[t])}break;case`RELEASE`:l=void 0;break;default:return}}catch(e){l={value:e,[gt]:0}}Promise.resolve(l).catch(e=>({value:e,[gt]:0})).then(n=>{let[i,s]=It(n);t.postMessage(Object.assign(Object.assign({},i),{id:a}),s),o===`RELEASE`&&(t.removeEventListener(`message`,r),St(t),ht in e&&typeof e[ht]==`function`&&e[ht]())}).catch(e=>{let[n,r]=It({value:TypeError(`Unserializable return value`),[gt]:0});t.postMessage(Object.assign(Object.assign({},n),{id:a}),r)})}),t.start&&t.start()}function xt(e){return e.constructor.name===`MessagePort`}function St(e){xt(e)&&e.close()}function Ct(e,t){let n=new Map;return e.addEventListener(`message`,function(e){let{data:t}=e;if(!t||!t.id)return;let r=n.get(t.id);if(r)try{r(t)}finally{n.delete(t.id)}}),At(e,n,[],t)}function wt(e){if(e)throw Error(`Proxy has been released and is not useable`)}function Tt(e){return X(e,new Map,{type:`RELEASE`}).then(()=>{St(e)})}var Et=new WeakMap,Dt=`FinalizationRegistry`in globalThis&&new FinalizationRegistry(e=>{let t=(Et.get(e)||0)-1;Et.set(e,t),t===0&&Tt(e)});function Ot(e,t){let n=(Et.get(t)||0)+1;Et.set(t,n),Dt&&Dt.register(e,t,e)}function kt(e){Dt&&Dt.unregister(e)}function At(e,t,n=[],r=function(){}){let i=!1,a=new Proxy(r,{get(r,o){if(wt(i),o===mt)return()=>{kt(a),Tt(e),t.clear(),i=!0};if(o===`then`){if(n.length===0)return{then:()=>a};let r=X(e,t,{type:`GET`,path:n.map(e=>e.toString())}).then(Y);return r.then.bind(r)}return At(e,t,[...n,o])},set(r,a,o){wt(i);let[s,c]=It(o);return X(e,t,{type:`SET`,path:[...n,a].map(e=>e.toString()),value:s},c).then(Y)},apply(r,a,o){wt(i);let s=n[n.length-1];if(s===pt)return X(e,t,{type:`ENDPOINT`}).then(Y);if(s===`bind`)return At(e,t,n.slice(0,-1));let[c,l]=Mt(o);return X(e,t,{type:`APPLY`,path:n.map(e=>e.toString()),argumentList:c},l).then(Y)},construct(r,a){wt(i);let[o,s]=Mt(a);return X(e,t,{type:`CONSTRUCT`,path:n.map(e=>e.toString()),argumentList:o},s).then(Y)}});return Ot(a,e),a}function jt(e){return Array.prototype.concat.apply([],e)}function Mt(e){let t=e.map(It);return[t.map(e=>e[0]),jt(t.map(e=>e[1]))]}var Nt=new WeakMap;function Pt(e,t){return Nt.set(e,t),e}function Ft(e){return Object.assign(e,{[ft]:!0})}function It(e){for(let[t,n]of vt)if(n.canHandle(e)){let[r,i]=n.serialize(e);return[{type:`HANDLER`,name:t,value:r},i]}return[{type:`RAW`,value:e},Nt.get(e)||[]]}function Y(e){switch(e.type){case`HANDLER`:return vt.get(e.name).deserialize(e.value);case`RAW`:return e.value}}function X(e,t,n,r){return new Promise(i=>{let a=Lt();t.set(a,i),e.start&&e.start(),e.postMessage(Object.assign({id:a},n),r)})}function Lt(){return[,,,,].fill(0).map(()=>Math.floor(Math.random()*(2**53-1)).toString(16)).join(`-`)}function Rt(e){let t,n=!1,r,i=!1,a=Promise.resolve();return{get isReady(){return n},start(){t===void 0&&(t=Ct(new Worker(new URL(`/zz9/playground/assets/language-worker-BEDKzNwh.js`,``+import.meta.url),{type:`module`})),s().then(()=>{n=!0}))},diagnostics:async()=>await o()?t.diagnostics():void 0,completions:async(e,n)=>await o()?t.completions(e,n):void 0,completionDetails:async(e,n,r)=>await o()?t.completionDetails(e,n,r):void 0,quickInfo:async(e,n)=>await o()?t.quickInfo(e,n):void 0,signatureHelp:async(e,n)=>await o()?t.signatureHelp(e,n):void 0,definition:async(e,n)=>await o()?t.definition(e,n):void 0,libraryDefinition:async(e,n)=>await o()?t.libraryDefinition(e,n):void 0,rename:async(e,n,r)=>await o()?t.rename(e,n,r):`The language service is still loading.`,organizeImports:async e=>await o()?t.organizeImports(e):[],keptBarrels:async()=>await o()?t.keptBarrels():void 0,fileRenameEdits:async(e,n)=>await o()?t.fileRenameEdits(e,n):[],format:async e=>await o()?t.format(e):[],libraryFileText:async e=>await o()?t.libraryFileText(e):void 0};async function o(){return n?(await s(),!0):!1}function s(){return a=a.then(async()=>{let n=e.files(),a=e.isBarrelKept();n===r&&a===i||t===void 0||(await t.setFiles(n,{isBarrelKept:a}),r=n,i=a)}),a}}var zt=typeof process<`u`,Bt=zt&&typeof process.versions?.node==`string`&&!(`window`in globalThis),Vt=!1;if(!Bt)try{Vt=typeof localStorage<`u`&&typeof localStorage.getItem==`function`}catch{}Vt&&localStorage.getItem(`DEBUG`)||zt&&{}.DEBUG;async function Ht(e){try{return qt(await Jt(e.indexedDB,e.name??Wt))}catch{return Ut()}}function Ut(){let e=new Map;return{isKept:!1,list:async()=>Qt([...e.values()]),load:async t=>e.get(t),save:async t=>{e.set(t.id,t)},remove:async t=>{e.delete(t)}}}var Wt=`zz9:mvt-playground`,Gt=`projects`,Kt=1;function qt(e){return{isKept:!0,list:async()=>Qt(await Yt(e,`readonly`,e=>e.getAll())),load:async t=>Zt(await Yt(e,`readonly`,e=>e.get(t))),save:async t=>{await Yt(e,`readwrite`,e=>e.put(Xt(t)))},remove:async t=>{await Yt(e,`readwrite`,e=>e.delete(t))}}}function Jt(e,t){return new Promise((n,r)=>{let i=e.open(t,Kt);i.onupgradeneeded=()=>{i.result.createObjectStore(Gt,{keyPath:`id`})},i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??Error(`Could not open ${t}`)),i.onblocked=()=>r(Error(`${t} is open in an older version elsewhere`))})}function Yt(e,t,n){return new Promise((r,i)=>{let a=e.transaction(Gt,t),o=n(a.objectStore(Gt));a.oncomplete=()=>r(o.result),a.onerror=()=>i(a.error??Error(`A project database request failed`)),a.onabort=()=>i(a.error??Error(`A project database request was stopped`))})}function Xt(e){return{id:e.id,name:e.name,files:e.files.map(e=>({path:e.path,text:e.text})),savedAt:e.savedAt,isBarrelKept:e.isBarrelKept??!0,description:e.description??``}}function Zt(e){if(typeof e!=`object`||!e)return;let{id:t,name:n,files:r,savedAt:i,isBarrelKept:a,description:o}=e;if(typeof t!=`string`||typeof n!=`string`||typeof i!=`number`||!Array.isArray(r))return;let s=[];for(let e of r){if(typeof e?.path!=`string`||typeof e.text!=`string`)return;s.push({path:e.path,text:e.text})}return{id:t,name:n,files:s,savedAt:i,isBarrelKept:a!==!1,description:typeof o==`string`?o:``}}function Qt(e){let t=[];for(let n of e){let e=Zt(n);e!==void 0&&t.push({id:e.id,name:e.name,description:e.description??``,savedAt:e.savedAt,fileCount:e.files.length})}return t.sort((e,t)=>t.savedAt-e.savedAt)}function $t(){try{let e=localStorage.getItem(tn);if(e===null)return{};let t=JSON.parse(e),n=typeof t.layout==`object`&&t.layout!==null?t.layout:{};return{isRunOnChange:typeof t.isRunOnChange==`boolean`?t.isRunOnChange:void 0,lastProjectId:typeof t.lastProjectId==`string`?t.lastProjectId:void 0,theme:T.includes(t.theme)?t.theme:void 0,layout:{filesWidth:nn(n.filesWidth),runWidth:nn(n.runWidth),consoleHeight:nn(n.consoleHeight),isFilesFolded:typeof n.isFilesFolded==`boolean`?n.isFilesFolded:void 0,isReferenceOpen:typeof n.isReferenceOpen==`boolean`?n.isReferenceOpen:void 0}}}catch{return{}}}function en(e){try{localStorage.setItem(tn,JSON.stringify(e))}catch{}}var tn=`zz9:mvt-playground-settings`;function nn(e){return typeof e==`number`&&Number.isFinite(e)?e:void 0}function rn(e){return b(`button`,{type:`button`,class:`help-button`,"aria-label":`Help`,title:`How the playground works`,"aria-expanded":e.isOpen,onClick:()=>e.onPressed?.()})}function an(){let e,t=``;return n=>(n!==e&&(e=n,t=n===void 0?``:n.line===void 0?n.path:`${n.path}:${n.line}`),t)}function on(e){let t=h({count:()=>e.entries().length});return b(`section`,{class:`console`,"aria-label":`Console`,children:b(`ol`,{class:`console-lines`,onRefresh:r,children:b(x,{items:e.entries,children:e=>{let t=an();return y(`li`,{class:()=>sn[e().level],children:[b(`button`,{type:`button`,class:`console-place`,visible:()=>e().location!==void 0,text:()=>t(e().location),onClick:()=>n(e().location)}),b(`span`,{class:`console-text`,text:()=>e().text})]})}})})});function n(t){t!==void 0&&e.onPlaceChosen?.(t)}function r(e){t.poll().count.increased&&(e.scrollTop=e.scrollHeight)}}var sn={log:`console-line`,info:`console-line`,warn:`console-line console-warn`,error:`console-line console-error`};function cn(e){let{dialogs:t}=e,n=h({shown:t.shown}),r=!1,i,a=()=>t.current(),o=()=>a()?.value!==void 0;return b(`div`,{class:`dialog-layer`,onRefresh:s,children:b(`div`,{class:`dialog`,visible:()=>a()!==void 0,onPointerDown:f,onKeyDown:d,children:y(`div`,{class:`dialog-panel`,role:`dialog`,"aria-modal":`true`,"aria-label":()=>a()?.title??``,tabIndex:-1,children:[b(`h2`,{class:`dialog-title`,text:()=>a()?.title??``}),b(`p`,{class:`dialog-message`,text:()=>a()?.message??``}),b(`input`,{type:`text`,class:`dialog-field`,autocomplete:`off`,spellcheck:!1,visible:o,ref:e=>{i=e},onRefresh:e=>c(e,!0)}),y(`div`,{class:`dialog-buttons`,children:[b(`button`,{type:`button`,class:`dialog-cancel`,text:`Cancel`,visible:()=>a()?.isCancellable??!1,onClick:u}),b(`button`,{type:`button`,class:()=>a()?.isDangerous===!0?`dialog-confirm dialog-confirm-danger`:`dialog-confirm`,text:()=>a()?.confirmLabel??``,onClick:l,onRefresh:e=>c(e,!1)})]})]})})});function s(){n.poll().shown.increased&&(i!==void 0&&(i.value=a()?.value??``),r=!0)}function c(e,t){if(!r||t!==o()||(r=!1,e.focus(),!t))return;let n=e;a()?.isValueChosen===!0?n.select():n.setSelectionRange(n.value.length,n.value.length)}function l(){t.answer(o()?i?.value??``:``)}function u(){a()?.isCancellable===!0?t.answer(void 0):t.answer(``)}function d(e){e.key===`Escape`?(e.preventDefault(),u()):e.key===`Enter`&&e.target===i&&(e.preventDefault(),l())}function f(e){e.target===e.currentTarget&&u()}}function ln(){let e,t,n=0;return{current:()=>e,shown:()=>n,confirm:async e=>await r({...e,isValueChosen:!1,isCancellable:!0,isDangerous:e.isDangerous??!1})!==void 0,prompt:e=>r({...e,isValueChosen:e.isValueChosen??!0,isCancellable:!0,isDangerous:!1}),tell:async e=>{await r({...e,confirmLabel:`OK`,isValueChosen:!1,isCancellable:!1,isDangerous:!1})},answer(n){let r=t;e=void 0,t=void 0,r?.(n)}};function r(r){return t?.(void 0),e=r,n++,new Promise(e=>{t=e})}}function un(e){let t=e.orientation===`vertical`,n=document.createElement(`div`);n.className=`divider divider-${e.orientation}`,n.tabIndex=0,n.setAttribute(`role`,`separator`),n.setAttribute(`aria-orientation`,e.orientation),n.setAttribute(`aria-label`,e.label);let r,i=!1;return n.addEventListener(`pointerdown`,e=>{n.setPointerCapture(e.pointerId),r=t?e.clientX:e.clientY,e.preventDefault()}),n.addEventListener(`pointermove`,n=>{if(r===void 0)return;let i=t?n.clientX:n.clientY;i!==r&&e.onDragged?.(i-r),r=i}),n.addEventListener(`pointerup`,o),n.addEventListener(`pointercancel`,o),n.addEventListener(`keydown`,t=>{let n=dn[t.key];n!==void 0&&(t.preventDefault(),e.onDragged?.(n))}),f(n,a),n;function a(){let e=r!==void 0;e!==i&&(i=e,n.classList.toggle(`divider-dragging`,e))}function o(){r=void 0}}var dn={ArrowLeft:-16,ArrowUp:-16,ArrowRight:16,ArrowDown:16};function fn(e){let t=[],n,r;return y(`nav`,{class:()=>e.isFolded()?`files files-folded`:`files`,"aria-label":`Files`,children:[y(`div`,{class:`files-head`,children:[b(`button`,{type:`button`,class:`files-fold`,title:()=>e.isFolded()?`Show the files`:`Hide the files`,text:()=>e.isFolded()?`›`:`‹`,onClick:()=>e.onFoldToggled?.()}),b(`span`,{class:`files-title`,text:`Files`}),b(`button`,{type:`button`,class:`files-add`,title:`Add a file`,text:`+`,onClick:()=>e.onAddPressed?.(``)})]}),b(`ul`,{class:`files-list`,children:b(x,{items:i,children:t=>{let n=_({watch:()=>t().path,compute:e=>`${e}/`}),r=()=>t().kind===`folder`,i=()=>r()&&e.foldedFolders().has(t().path),o=()=>t().path===e.fixedPath||e.isKeptBarrel(t().path),s=()=>r()?i()?e.problemCountOf(n()):0:e.problemCountOf(t().path),c=_({watch:s,compute:String});return y(`li`,{class:()=>gn(t(),!r()&&t().path===e.activePath(),e.isKeptBarrel(t().path)),children:[y(`button`,{type:`button`,class:`file-name`,onClick:()=>a(t()),children:[b(`span`,{class:`file-caret`,text:()=>r()?i()?`▸`:`▾`:``}),b(`span`,{class:`file-label`,text:()=>t().name})]}),b(`span`,{class:`file-problems`,title:()=>r()?`Errors in this folder`:`Errors in this file`,visible:()=>s()>0,text:c}),b(`button`,{type:`button`,class:`file-action`,title:`Add a file in this folder`,text:`+`,visible:r,onClick:()=>e.onAddPressed?.(t().path)}),b(`button`,{type:`button`,class:`file-action`,title:()=>r()?`Move this folder`:`Move or rename this file`,text:`✎`,visible:()=>!o(),onClick:()=>e.onMovePressed?.(t().path)}),b(`button`,{type:`button`,class:`file-action`,title:`Remove this file`,text:`×`,visible:()=>!r()&&!o(),onClick:()=>e.onRemovePressed?.(t().path)})]})}})})]});function i(){let i=e.paths(),a=e.foldedFolders();return(i!==n||a!==r)&&(t=_n(i,e.fixedPath,a),n=i,r=a),t}function a(t){t.kind===`folder`?e.onFolderToggled?.(t.path):e.onFileChosen?.(t.path)}}var pn=6,mn=hn();function hn(){let e=[];for(let t of[`folder`,`file`])for(let n=0;n<=pn;n++)for(let r of[!1,!0])for(let i of[!1,!0])e.push([`file`,`file-depth-${n}`,...t===`folder`?[`file-folder`]:[],...r?[`file-active`]:[],...i?[`file-kept`]:[]].join(` `));return e}function gn(e,t,n){let r=e.kind===`folder`?0:1,i=Math.min(e.depth,pn);return mn[((r*7+i)*2+ +!!t)*2+ +!!n]}function _n(e,t,n){let r=new Map,i=e=>{let t=r.get(e);return t===void 0&&(t={folders:new Set,files:[]},r.set(e,t)),t};for(let t of e){i(vn(t)).files.push(t);for(let e=vn(t);e!==``;e=vn(e))i(vn(e)).folders.add(e)}let a=[],o=(e,r)=>{let{folders:s,files:c}=i(e),l=c.filter(e=>e!==t).sort();e===``&&c.includes(t)&&a.push({kind:`file`,path:t,name:yn(t),depth:r});for(let e of[...s].sort())a.push({kind:`folder`,path:e,name:yn(e),depth:r}),n.has(e)||o(e,r+1);for(let e of l)a.push({kind:`file`,path:e,name:yn(e),depth:r})};return o(``,0),a}function vn(e){let t=e.lastIndexOf(`/`);return t===-1?``:e.slice(0,t)}function yn(e){return e.slice(e.lastIndexOf(`/`)+1)}function bn(e){let t=0,n=g({watch:e.saves,when:v,react:()=>{t=xn}});return y(`header`,{class:`header`,onUpdate:r,children:[b(`button`,{type:`button`,class:`header-projects`,text:`Projects`,onClick:()=>e.onProjectsPressed?.()}),b(`h1`,{class:`header-project`,text:e.projectName}),b(`button`,{type:`button`,class:`header-options`,title:`Project options`,"aria-label":`Project options`,text:`⚙`,onClick:()=>e.onOptionsPressed?.()}),b(`span`,{class:`header-saved`,text:`Saved`,visible:()=>t>0}),b(`button`,{type:`button`,class:()=>e.isReferenceOpen()?`header-reference header-reference-open`:`header-reference`,text:`Cheat sheet`,title:`The APIs your project can use, beside the code (F1)`,"aria-pressed":()=>e.isReferenceOpen(),onClick:()=>e.onReferencePressed?.()}),b(`button`,{type:`button`,class:`header-share`,text:`Share`,onClick:()=>e.onSharePressed?.()}),b(`button`,{type:`button`,class:`header-export`,text:`Export`,title:`Download the project as a Vite project, to run on your own machine`,onClick:()=>e.onExportPressed?.()})]});function r(e){t=Math.max(0,t-e),n()}}var xn=1500;function Sn(e){let t=!1,n=g({watch:e.isOpen,when:!0,react:()=>{t=!0}});return b(`div`,{class:`help-layer`,onRefresh:n,children:b(`div`,{class:`help`,visible:e.isOpen,onPointerDown:a,onKeyDown:i,children:y(`div`,{class:`help-panel`,role:`dialog`,"aria-modal":`true`,"aria-label":`Help`,tabIndex:-1,onRefresh:r,children:[y(`div`,{class:`help-head`,children:[b(`h2`,{class:`help-title`,text:`Welcome to the playground`}),b(`button`,{type:`button`,class:`help-close`,text:`Close`,onClick:()=>e.onClosed?.()})]}),En(e.libraries)]})})});function r(e){t&&(t=!1,e.focus(),e.scrollTop=0)}function i(t){t.key===`Escape`&&(t.preventDefault(),e.onClosed?.())}function a(t){t.target===t.currentTarget&&e.onClosed?.()}}var Z=e=>({kind:`paragraph`,text:e});function Cn(e){return[{title:`What's in a project`,blocks:[Z("Every project starts from `main.ts`. That file tells the playground about your project: how big it is, and what to do when it starts. You describe it with `definePixiProject`, and export the result as `project`, like this:"),{kind:`code`,text:wn},Z("For a page built from HTML elements, use `defineHtmlProject` instead. For a 3D scene, use `defineThreeProject`."),Z("When your project runs, the playground calls your `start` function. It hands you somewhere to put your views. That's a Pixi `stage` in this example, a `root` element for an HTML project, or a `scene` and `camera` for three.js. You also get `sound`, a little sound chip you can play notes on."),Z("Your `start` function must return a model. From then on, each frame, the playground moves that model forward by calling its `update`, then redraws your views to match. That's the heart of MVT: models change, and then views follow.")]},{title:`Libraries available for import`,blocks:[Z("Your files can import each other with paths such as `../models` or `./views`. They can also import these libraries by name:"),{kind:`list`,items:e.map(e=>`\`${e.name}\` - ${e.summary}`)},Z(`Packages not on this list aren't available in the playground.`)]},{title:`Files and folders`,blocks:[Z(`The file list on the left shows your files as a tree. Click a folder to fold it away. Point at a row to see its buttons. + adds a new file, and a folder's own + adds one inside that folder. ✎ moves or renames a file or a folder, and × deletes a file. When you move something, the playground updates every import that points to it, so nothing breaks.`),Z("You'll notice that each folder has an `index.ts`. This is called a barrel. It lists everything the folder offers to the rest of the project. That lets other files write `import { createBallModel } from './models'`, without needing to know which file inside the folder it lives in."),Z(`The playground writes these barrels for you, and keeps them up to date as you add and change files. It also helps you stick to the pattern. If a file reaches past a barrel to a file inside the folder, you'll see an error, usually with a one-click fix.`),Z(`Barrels are a good habit in bigger projects, but you don't have to use them. If you'd rather organise things your own way, click the ⚙ next to the project's name and switch them off. The playground then stops writing barrels, and stops checking your imports.`)]},{title:`Running your project`,blocks:[Z(`Your project runs in the preview on the right as soon as it opens. It restarts by itself a moment after you stop typing. If there's a problem that would stop it running, it waits until you've fixed it. To keep what's on screen while you edit, untick Run on change in the settings, the sliders at the top right of the page. Restart runs it again from the beginning, whenever you like.`),Z(`Step freezes time, and each press after that moves your project on one frame. That's handy for seeing exactly what happens. Slow runs it at a quarter of the speed, Fast at twice the speed, and Normal in real time. Each of them also carries on from where Step left off, or runs your project if it isn't running. A change you make while it's paused runs it again, paused on its first frame, so you can step through the new code.`),Z("Below the preview, the Console shows anything your project logs with `console.log`. Problems lists anything that's wrong, with a link to the exact place. Problems that stop your project from running come first. Type errors are listed too, but they won't stop it from running."),Z(`The Performance tab shows how fast your project runs, and how much work each frame does. Click its (i) to find out what each number means.`)]},{title:`Getting help from the editor`,blocks:[Z(`The editor understands TypeScript, so it can help you as you type. It suggests names as you go, including what you can import. Rest the pointer on a name to see its type signature and documentation. While you type a function call, it shows what the function expects. Problems are underlined, and many come with a quick fix. Right-click for more, such as renaming something everywhere it's used.`),Z(`Press Cheat sheet, at the top right, or F1, for the cheat sheet. It opens over the run, so your code keeps its room, and lists the APIs your project can use, arranged by what you might want to do, such as noticing changes or playing a sound. Each entry says what it's for. Click one to see an example, copy its import, or jump to its declaration. Search finds an API by its name, or by what it does.`),Z("Organise Imports tidies up the imports at the top of a file. It sorts them into one block, merges imports from the same place, and removes any you aren't using. It follows TypeScript's order, so `@mvtjs/pixi` comes before `pixi.js`. If you want to keep two groups of imports apart, put a comment between them.")]},{title:`Keyboard shortcuts`,blocks:[Z(`On a Mac, use Cmd wherever you see Ctrl.`),Z(`When you click in the preview, the keyboard goes to your project, so that games can use the keys. Click back in the editor to use these shortcuts again.`),{kind:`keys`,rows:Tn}]},{title:`Saving, sharing and exporting`,blocks:[Z(`There's no need to save. The playground keeps your projects in this browser, and saves them as you type. Open Projects to switch between them, start a new one, or open an example.`),Z(`Examples are yours to play with. As soon as you change one, it becomes a project of your own, and the original example stays as it was.`),Z(`Share gives you a link to send to someone. The whole project is packed into the link itself, so nothing is uploaded anywhere. Whoever opens the link gets their own copy to play with.`),Z(`Export downloads your project as a zip, so you can carry on working on it on your own computer, without the playground. Here's how to run it:`),{kind:`list`,items:[`Unzip it, and open a terminal in its folder.`,"Run `npm install` to fetch the libraries it needs.","Run `npm run dev`, then open the address it shows. Edit the files in `src/`, and the page updates each time you save.","Run `npm run build` to check the whole project for type errors. It also builds a finished copy of your page into `dist/`, and `npm run preview` lets you try it out."]}]},{title:`Colours`,blocks:[Z(`Pick a colour theme in the settings, the sliders at the top right of the page. There are dark and light themes, and the playground remembers your choice.`)]}]}var wn=`import { definePixiProject } from 'playground';
import { createBallModel } from './models';
import { BallView } from './views';

export const project = definePixiProject({
    width: 400,
    height: 300,
    start: ({ stage }) => {
        const model = createBallModel();
        stage.addChild(BallView({ model }));
        return model;
    },
});`,Tn=[[`Ctrl+Enter`,`Restart your project`],[`F1`,`Open the cheat sheet, or close it`],[`Ctrl+S`,`Save now (your projects also save as you type)`],[`Ctrl+P`,`Jump to a file by typing its name`],[`Ctrl+O`,`Open your projects`],[`Ctrl+Space`,`Show suggestions for the word you are typing`],[`F12, or Ctrl+click`,`Jump to where something is defined`],[`F2`,`Rename something everywhere it is used`],[`Ctrl+.`,`Show quick fixes for the problem under the cursor`],[`F8, Shift+F8`,`Jump to the next problem, or the previous one`],[`Shift+Alt+F`,`Tidy up the formatting of the file`],[`Shift+Alt+O`,`Organise the imports`],[`Ctrl+G`,`Jump to a line number`],[`Ctrl+F`,`Find, and replace`],[`Ctrl+/`,`Comment out a line, or uncomment it`]];function En(e){let t=document.createElement(`div`);t.className=`help-content`;for(let n of Cn(e)){let e=document.createElement(`h3`);e.className=`help-section`,e.textContent=n.title,t.append(e);for(let e of n.blocks)t.append(Dn(e))}return t}function Dn(e){switch(e.kind){case`paragraph`:return On(document.createElement(`p`),e.text);case`list`:{let t=document.createElement(`ul`);for(let n of e.items)t.append(On(document.createElement(`li`),n));return t}case`code`:{let t=document.createElement(`pre`);return t.className=`help-code`,t.textContent=e.text,t}case`keys`:{let t=document.createElement(`table`);t.className=`help-keys`;for(let[n,r]of e.rows){let e=t.insertRow(),i=e.insertCell(),a=document.createElement(`kbd`);a.textContent=n,i.append(a),e.insertCell().textContent=r}return t}}}function On(e,t){let n=t.split("`");for(let t=0;t<n.length;t++)if(t%2==0)e.append(n[t]);else{let r=document.createElement(`code`);r.textContent=n[t],e.append(r)}return e}function kn(e){return y(`section`,{class:`problems`,"aria-label":`Problems`,children:[b(`p`,{class:`problems-none`,visible:()=>e.problems().length===0,text:`No problems found.`}),b(`ol`,{class:`problems-lines`,children:b(x,{items:e.problems,children:t=>{let n=an();return y(`li`,{class:()=>An[t().isBlocking?`blocking`:t().severity],children:[b(`button`,{type:`button`,class:`problem-place`,text:()=>n(t()),onClick:()=>e.onPlaceChosen?.({path:t().path,line:t().line??1,column:t().column})}),b(`span`,{class:`problem-blocking`,visible:()=>t().isBlocking,text:`Stops the run`}),b(`span`,{class:`problem-text`,text:()=>t().message})]})}})})]})}var An={blocking:`problem problem-error`,error:`problem problem-error`,warning:`problem problem-warning`};function jn(e){let t=!1,n=``,r,i=g({watch:e.isOpen,when:!0,react:()=>{r!==void 0&&(r.value=e.name()),n=``,t=!0}});return b(`div`,{class:`options-layer`,onRefresh:i,children:b(`div`,{class:`options`,visible:e.isOpen,onPointerDown:c,onKeyDown:s,children:y(`div`,{class:`options-panel`,role:`dialog`,"aria-modal":`true`,"aria-label":`Project options`,children:[y(`div`,{class:`options-head`,children:[b(`h2`,{class:`options-title`,text:`Project options`}),b(`button`,{type:`button`,class:`options-close`,text:`Close`,onClick:()=>e.onClosed?.()})]}),b(`label`,{class:`options-label`,text:`Name`}),y(`div`,{class:`options-row`,children:[b(`input`,{type:`text`,class:`options-name`,"aria-label":`The project's name`,autocomplete:`off`,spellcheck:!1,ref:e=>{r=e},onRefresh:a}),b(`button`,{type:`button`,class:`options-rename`,text:`Rename`,onClick:o})]}),b(`p`,{class:`options-problem`,visible:()=>n!==``,text:()=>n}),b(`label`,{class:`options-label`,text:`Description (optional)`}),b(`textarea`,{class:`options-description`,"aria-label":`The project's description`,rows:3,placeholder:`What the project is, for the Projects list`,value:e.description,ref:e=>{e.maxLength=500},onInput:t=>e.onDescriptionTyped?.(t.target.value)}),y(`label`,{class:`options-check`,children:[b(`input`,{type:`checkbox`,checked:e.isBarrelKept,onChange:t=>e.onBarrelKeptToggled?.(t.target.checked)}),b(`span`,{text:`Auto-generate barrels`})]}),b(`p`,{class:`options-about`,text:()=>e.isBarrelKept()?Mn:Nn})]})})});function a(e){t&&(t=!1,e.focus(),e.select())}function o(){n=e.onRenamePressed?.(r?.value??``)??``,n===``&&r!==void 0&&(r.value=e.name())}function s(t){t.key===`Escape`?(t.preventDefault(),e.onClosed?.()):t.key===`Enter`&&t.target===r&&(t.preventDefault(),o())}function c(t){t.target===t.currentTarget&&e.onClosed?.()}}var Mn=`The playground writes each folder's index.ts, in place of any there, and imports from another folder go through it.`,Nn=`No rule at all, and barrels are ordinary files: keep them, change them, or have none. Import however you like.`;function Pn(e){let t=!1,n=g({watch:e.isOpen,when:!0,react:()=>{t=!0}});return b(`div`,{class:`projects-layer`,onRefresh:n,children:b(`div`,{class:`projects`,visible:e.isOpen,onPointerDown:s,onKeyDown:o,children:y(`div`,{class:`projects-panel`,role:`dialog`,"aria-modal":`true`,"aria-label":`Projects`,onRefresh:r,children:[y(`div`,{class:`projects-head`,children:[b(`h2`,{class:`projects-title`,text:`Projects`}),b(`button`,{type:`button`,class:`projects-close`,text:`Close`,onClick:()=>e.onClosed?.()})]}),y(`div`,{class:`projects-new`,children:[y(`select`,{class:`projects-new-menu`,"aria-label":`New project`,value:()=>``,onChange:i,children:[b(`option`,{value:``,text:`New project...`}),e.starters.map(e=>b(`option`,{value:e.id,title:e.description,text:`${e.name} project`}))]}),y(`select`,{class:`projects-example-menu`,"aria-label":`Open an example`,value:()=>``,onChange:a,children:[b(`option`,{value:``,text:`Open an example...`}),e.examples.map(e=>b(`option`,{value:e.id,text:e.name}))]})]}),b(`p`,{class:`projects-note`,visible:()=>!e.isKept(),text:`This browser keeps nothing for this site, so projects last only until the page closes. Export one to keep it.`}),b(`p`,{class:`projects-none`,visible:()=>e.projects().length===0,text:`No projects yet. Change an example, or make a new project, and it is kept here.`}),b(`ul`,{class:`projects-list`,children:b(x,{items:e.projects,children:t=>{let n=()=>t().id===e.openId(),r=_({watch:()=>t().savedAt,compute:e=>Fn(t().fileCount,e)});return y(`li`,{class:()=>n()?`project project-current`:`project`,children:[y(`button`,{type:`button`,class:`project-open`,onClick:()=>e.onOpenPressed?.(t().id),children:[b(`span`,{class:`project-name`,text:()=>t().name}),b(`span`,{class:`project-description`,visible:()=>t().description!==``,text:()=>t().description}),b(`span`,{class:`project-details`,text:r})]}),b(`button`,{type:`button`,class:`project-action`,text:`Duplicate`,onClick:()=>e.onDuplicatePressed?.(t().id)}),b(`button`,{type:`button`,class:`project-action`,text:`Delete`,title:`Delete this project`,disabled:n,onClick:()=>e.onDeletePressed?.(t().id)})]})}})})]})})});function r(e){t&&(t=!1,e.querySelector(`.projects-new-menu`)?.focus())}function i(t){let n=t.target.value,r=e.starters.find(e=>e.id===n);r!==void 0&&e.onNewPressed?.(r.id)}function a(t){let n=t.target.value;n!==``&&e.onExampleChosen?.(n)}function o(t){t.key===`Escape`&&(t.preventDefault(),e.onClosed?.())}function s(t){t.target===t.currentTarget&&e.onClosed?.()}}function Fn(e,t){let n=new Date(t).toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`});return`${e} ${e===1?`file`:`files`}, saved ${n}`}function In(e){let t=!1,n=g({watch:e.isOpen,when:!0,react:()=>{t=!0}});return b(`div`,{class:`quick-open-layer`,onRefresh:n,children:b(`div`,{class:`quick-open`,visible:e.isOpen,onPointerDown:a,children:y(`div`,{class:`quick-open-panel`,role:`dialog`,"aria-modal":`true`,"aria-label":`Open a file`,children:[b(`input`,{type:`text`,class:`quick-open-query`,placeholder:`Open a file by name`,autocomplete:`off`,spellcheck:!1,value:e.query,onInput:t=>e.onQueryTyped?.(t.target.value),onKeyDown:i,onRefresh:r}),b(`ul`,{class:`quick-open-matches`,children:b(x,{items:e.matches,children:t=>b(`li`,{children:b(`button`,{type:`button`,class:`quick-open-match`,text:t,onClick:()=>e.onPathChosen?.(t())})})})})]})})});function r(e){t&&(t=!1,e.focus())}function i(t){if(t.key===`Escape`)t.preventDefault(),e.onClosed?.();else if(t.key===`Enter`){t.preventDefault();let n=e.matches()[0];n!==void 0&&e.onPathChosen?.(n)}}function a(t){t.target===t.currentTarget&&e.onClosed?.()}}function Ln(e){return y(`div`,{class:`run-controls`,children:[b(o,{isPaused:e.isPaused,speed:e.speed,onStepPressed:e.onStepPressed,onSpeedPressed:e.onSpeedPressed}),b(`button`,{type:`button`,class:`run-restart`,title:`Run it again from the start (Ctrl+Enter)`,text:`Restart`,visible:()=>!t(),onClick:()=>e.onRestartPressed?.()}),b(`span`,{class:`run-phase`,text:()=>e.phase()===`preparing`?`Preparing...`:`Starting...`,visible:t})]});function t(){return e.phase()===`preparing`||e.phase()===`starting`}}function Rn(e){let t=()=>e.status()!==`idle`,n=()=>e.status()===`too-large`,r=!1,i=g({watch:t,when:!0,react:()=>{r=!0}});return b(`div`,{class:`share-layer`,onRefresh:i,children:b(`div`,{class:`share`,visible:t,onPointerDown:s,onKeyDown:o,children:y(`div`,{class:`share-panel`,role:`dialog`,"aria-modal":`true`,"aria-label":`Share`,tabIndex:-1,onRefresh:a,children:[y(`div`,{class:`share-head`,children:[b(`h2`,{class:`share-title`,text:`Share`}),b(`button`,{type:`button`,class:`share-close`,text:`Close`,onClick:()=>e.onClosed?.()})]}),y(`div`,{class:`share-body`,visible:()=>!n(),children:[b(`p`,{class:`share-about`,text:`Anyone with this link can open a copy of the project. The project is in the link itself, so nothing is uploaded.`}),y(`div`,{class:`share-row`,children:[b(`input`,{type:`text`,class:`share-link`,readOnly:!0,"aria-label":`The link`,value:()=>e.link()??``,onFocus:e=>e.target.select()}),b(`button`,{type:`button`,class:`share-copy`,text:`Copy`,disabled:()=>e.link()===void 0,onClick:()=>e.onCopyPressed?.()})]}),b(`p`,{class:()=>Bn[e.status()],role:`status`,text:()=>zn[e.status()]})]}),y(`div`,{class:`share-body`,visible:n,children:[b(`p`,{class:`share-about`,text:`This project is too large for a link. Export it instead, as a zip of a project of its own.`}),b(`div`,{class:`share-row`,children:b(`button`,{type:`button`,class:`share-export`,text:`Export`,onClick:()=>e.onExportPressed?.()})})]})]})})});function a(e){r&&(r=!1,e.focus())}function o(t){t.key===`Escape`&&(t.preventDefault(),e.onClosed?.())}function s(t){t.target===t.currentTarget&&e.onClosed?.()}}var zn={idle:``,sharing:`Making the link...`,copied:`Link copied to the clipboard.`,"too-large":``,failed:`The browser did not let the page copy the link. Select it, and copy it yourself.`},Bn={idle:`share-status`,sharing:`share-status`,copied:`share-status share-status-copied`,"too-large":`share-status`,failed:`share-status share-status-failed`};function Vn(e){let{model:t}=e,{layout:n}=t,r,i=-1,a=h({filesWidth:()=>n.filesWidth,runWidth:()=>n.runWidth,consoleHeight:()=>n.consoleHeight}),o=g({watch:()=>t.theme,react:x});x(t.theme);let s=_({watch:()=>t.activePath,compute:Un}),l=ln();return window.addEventListener(`keydown`,T),y(`div`,{class:()=>Kn[n.narrowPanel],onRefresh:o,onDestroyed:()=>window.removeEventListener(`keydown`,T),children:[b(bn,{projectName:()=>t.projectName,saves:()=>t.savesRequested,isReferenceOpen:()=>n.isReferenceOpen,onOptionsPressed:()=>n.openProjectOptions(),onReferencePressed:()=>n.toggleReference(),onProjectsPressed:()=>n.openProjects(),onSharePressed:()=>t.share(),onExportPressed:()=>t.exportProject()}),b(`nav`,{class:`panel-tabs`,"aria-label":`Panels`,children:Gn.map(e=>b(`button`,{type:`button`,class:()=>n.narrowPanel===e.kind?`panel-tab panel-tab-active`:`panel-tab`,text:e.label,onClick:()=>n.showPanel(e.kind)}))}),y(`div`,{class:d,ref:w,onRefresh:C,children:[b(fn,{paths:()=>t.paths,activePath:()=>t.activePath,fixedPath:L,isFolded:()=>n.isFilesFolded,foldedFolders:()=>n.foldedFolders,problemCountOf:t.problemCountOf,isKeptBarrel:t.isKeptBarrel,onFoldToggled:()=>n.toggleFiles(),onFolderToggled:e=>n.toggleFolder(e),onFileChosen:e=>t.openFile(e),onAddPressed:E,onMovePressed:O,onRemovePressed:M}),b(un,{orientation:`vertical`,label:`Resize the file list`,onDragged:e=>n.resizeFiles(e)}),y(`div`,{class:`editor-pane`,children:[y(`div`,{class:`editor-banner`,visible:f,children:[b(`span`,{class:`editor-banner-path`,text:()=>t.libraryFile?.path??``}),b(`span`,{class:`editor-banner-note`,text:`Read-only: a library's declarations`})]}),y(`div`,{class:`editor-banner`,visible:()=>t.isKeptBarrel(t.activePath),children:[b(`span`,{class:`editor-banner-note`,text:s}),b(`button`,{type:`button`,class:`editor-banner-button`,text:`Manage files myself`,onClick:()=>void k()})]}),b(j,{activePath:()=>t.activePath,textOf:t.textOf,isReadOnly:e=>e===t.libraryFile?.path||t.isKeptBarrel(e),projectsOpened:()=>t.projectsOpened,externalEdits:()=>t.externalEdits,shownPlace:()=>t.shownPlace,placesShown:()=>t.placesShown,typeChecks:()=>t.typeChecks,typeProblemsFor:p,theme:()=>t.theme,language:e.language,onTextEdited:(e,n)=>t.editFile(e,n),onDefinitionFound:m,onEditsWanted:e=>t.applyEdits(e),askNewName:e=>l.prompt({title:`Rename`,message:`Rename ${e}, everywhere it is used, to:`,value:e,confirmLabel:`Rename`}),tell:e=>void l.tell({title:`Cannot rename`,message:e})})]}),b(un,{orientation:`vertical`,label:`Resize the run`,onDragged:e=>n.resizeRun(e)}),b(`div`,{class:`reference-pane`,children:b(R,{model:t.reference,isOpen:()=>n.isReferenceOpen,chapterUrlOf:e=>c(e,`/zz9/playground/`),onCopyImportPressed:e=>void navigator.clipboard?.writeText(e).catch(()=>void 0),onDefinitionPressed:v,onClosed:()=>n.closeReference()})}),y(`div`,{class:`run-pane`,children:[b(Ln,{phase:()=>t.phase,isPaused:()=>t.isPaused,speed:()=>t.speed,onRestartPressed:()=>t.run(),onStepPressed:()=>t.step(),onSpeedPressed:e=>t.playAt(e)}),b(u,{sandboxDocument:()=>t.sandboxDocument,sandboxesStarted:()=>t.sandboxesStarted,isPaused:()=>t.isPaused,steps:()=>t.steps,speed:()=>t.speed,background:()=>D[t.theme].palette.background,isFocusTaken:()=>t.isRunByVisitor,placeholder:()=>t.phase===`preparing`?`Preparing...`:`Press Normal, or Ctrl+Enter, to run the project`,onSandboxMessage:e=>t.reportSandboxMessage(e)}),b(un,{orientation:`horizontal`,label:`Resize the console`,onDragged:e=>n.resizeConsole(e)}),y(`div`,{class:`run-tabs`,children:[y(`div`,{class:`run-tab-bar`,role:`tablist`,children:[b(`button`,{type:`button`,role:`tab`,class:()=>n.runPaneTab===`console`?`run-tab run-tab-active`:`run-tab`,text:`Console`,onClick:()=>n.showRunPaneTab(`console`)}),b(`button`,{type:`button`,role:`tab`,class:()=>n.runPaneTab===`problems`?`run-tab run-tab-active`:`run-tab`,text:()=>qn[Math.min(t.problemList.length,qn.length-1)],onClick:()=>n.showRunPaneTab(`problems`)}),b(`button`,{type:`button`,role:`tab`,class:()=>n.runPaneTab===`performance`?`run-tab run-tab-active`:`run-tab`,text:`Performance`,title:`How fast the project runs, and how much work each frame does`,onClick:()=>n.showRunPaneTab(`performance`)}),b(`button`,{type:`button`,class:`run-tab-clear`,text:`Clear`,visible:()=>n.runPaneTab===`console`,onClick:()=>t.clearConsole()})]}),b(`div`,{class:`run-tab-body`,visible:()=>n.runPaneTab===`console`,children:b(on,{entries:()=>t.consoleEntries,onPlaceChosen:e=>t.showPlace(e)})}),b(`div`,{class:`run-tab-body`,visible:()=>n.runPaneTab===`problems`,children:b(kn,{problems:()=>t.problemList,onPlaceChosen:e=>t.showPlace(e)})}),b(`div`,{class:`run-tab-body run-performance`,visible:()=>n.runPaneTab===`performance`,children:b(S,{metrics:()=>t.performance})})]})]})]}),b(In,{isOpen:()=>n.isQuickOpenOpen,query:()=>n.quickOpenQuery,matches:()=>n.quickOpenMatches,onQueryTyped:e=>n.setQuickOpenQuery(e),onPathChosen:e=>{n.closeQuickOpen(),t.openFile(e)},onClosed:()=>n.closeQuickOpen()}),b(Pn,{isOpen:()=>n.isProjectsOpen,projects:()=>t.keptProjects,openId:()=>t.projectId,isKept:()=>t.isKeepingProjects,starters:e.starters,examples:e.examples,onExampleChosen:e=>{n.closeProjects(),t.openExample(e)},onNewPressed:e=>{n.closeProjects(),t.newProject(e)},onOpenPressed:e=>{n.closeProjects(),e!==t.projectId&&t.requestProject({kind:`open`,id:e})},onDuplicatePressed:e=>t.requestProject({kind:`duplicate`,id:e}),onDeletePressed:A,onClosed:()=>n.closeProjects()}),b(Rn,{status:()=>t.shareStatus,link:()=>t.shareLink,onCopyPressed:()=>t.copyShareLink(),onExportPressed:()=>{t.closeShare(),t.exportProject()},onClosed:()=>t.closeShare()}),b(jn,{isOpen:()=>n.isProjectOptionsOpen,name:()=>t.projectName,description:()=>t.projectDescription,isBarrelKept:()=>t.isBarrelKept,onRenamePressed:e=>t.renameProject(e),onDescriptionTyped:e=>t.setProjectDescription(e),onBarrelKeptToggled:e=>t.setBarrelKept(e),onClosed:()=>n.closeProjectOptions()}),b(Sn,{isOpen:()=>n.isHelpOpen,libraries:Wn,onClosed:()=>n.closeHelp()}),b(cn,{dialogs:l})]});function d(){return n.isFilesFolded?n.isReferenceOpen?`workspace workspace-files-folded workspace-reference-open`:`workspace workspace-files-folded`:n.isReferenceOpen?`workspace workspace-reference-open`:`workspace`}function f(){return t.libraryFile!==void 0&&t.activePath===t.libraryFile.path}function p(e){if(r===void 0||i!==t.typeChecks){i=t.typeChecks,r=new Map;for(let e of t.typeProblems){let t=r.get(e.path)??[];t.push(e),r.set(e.path,t)}}return r.get(e)??Hn}function m(n){if(!n.isLibrary){t.showPlace({path:n.path,line:n.line,column:n.column});return}e.language?.libraryFileText(n.path).then(e=>{e!==void 0&&t.openLibraryFile({path:n.path,text:e,line:n.line,column:n.column})})}function v(t){t.from!==void 0&&e.language?.libraryDefinition(t.from,t.name).then(e=>{e!==void 0&&m(e)})}function x(e){I(document.documentElement,D[e])}function C(e){let{filesWidth:t,runWidth:n,consoleHeight:r}=a.poll(),i=e.style;t.changed&&i.setProperty(`--files-width`,`${t.current}px`),n.changed&&i.setProperty(`--run-width`,`${n.current}px`),r.changed&&i.setProperty(`--console-height`,`${r.current}px`)}function w(e){let t=e.style;t.setProperty(`--files-width`,`${n.filesWidth}px`),t.setProperty(`--run-width`,`${n.runWidth}px`),t.setProperty(`--console-height`,`${n.consoleHeight}px`)}function T(e){if(e.key===`F1`){e.preventDefault(),n.toggleReference();return}(e.ctrlKey||e.metaKey)&&(e.key===`Enter`?(e.preventDefault(),t.run()):e.key===`p`||e.key===`P`?(e.preventDefault(),n.openQuickOpen(t.paths)):e.key===`s`||e.key===`S`?(e.preventDefault(),t.save()):(e.key===`o`||e.key===`O`)&&(e.preventDefault(),n.openProjects()))}async function E(e){let n=(await l.prompt({title:`New file`,message:`Its path, such as models/ship-model.ts. A folder in the path is made if it is new.`,value:e===``?``:`${e}/`,confirmLabel:`Add`,isValueChosen:!1}))?.trim();if(n===void 0||n===``)return;let r=t.addFile(n);r!==void 0&&await l.tell({title:`Cannot add the file`,message:r})}async function O(n){let r=(await l.prompt({title:`Move`,message:`Move ${n}, and update its imports, to:`,value:n,confirmLabel:`Move`}))?.trim();if(r===void 0||r===``||r===n)return;let i=await(e.language?.fileRenameEdits(n,r)??Promise.resolve([])),a=t.movePath(n,r,i);a!==void 0&&await l.tell({title:`Cannot move it`,message:a})}async function k(){await l.confirm({title:`Manage files yourself?`,message:`No rule at all, and barrels are ordinary files: keep them, change them, or have none. Import however you like.`,confirmLabel:`Manage them myself`})&&t.setBarrelKept(!1)}async function A(e){let n=t.keptProjects.find(t=>t.id===e);n!==void 0&&await l.confirm({title:`Delete ${n.name}?`,message:`It cannot be brought back.`,confirmLabel:`Delete`,isDangerous:!0})&&t.requestProject({kind:`delete`,id:e})}async function M(e){await l.confirm({title:`Remove ${e}?`,message:`It cannot be brought back.`,confirmLabel:`Remove`,isDangerous:!0})&&t.removeFile(e)}}var Hn=[];function Un(e){return`Auto-generated. Exports everything in ${e.slice(0,e.lastIndexOf(`/`))}/.`}var Wn=P.filter(e=>!e.endsWith(`/jsx-runtime`)).map(e=>({name:e,summary:ee[e]})),Gn=[{kind:`files`,label:`Files`},{kind:`code`,label:`Code`},{kind:`reference`,label:`Cheat sheet`},{kind:`run`,label:`Run`}],Kn={files:`playground show-files`,code:`playground show-code`,reference:`playground show-reference`,run:`playground show-run`},qn=[`Problems`,...Array.from({length:9},(e,t)=>`Problems (${t+1})`),`Problems (10+)`];function Jn(e){let t;return document.addEventListener(`pointerdown`,r),document.addEventListener(`keydown`,i),y(`div`,{class:`settings`,ref:e=>t=e,onDestroyed:()=>{document.removeEventListener(`pointerdown`,r),document.removeEventListener(`keydown`,i)},children:[b(`button`,{type:`button`,class:`settings-button`,"aria-label":`Settings`,title:`Settings`,"aria-expanded":e.isOpen,onClick:()=>e.onPressed?.()}),y(`div`,{class:`settings-panel`,role:`group`,"aria-label":`Settings`,visible:e.isOpen,children:[y(`label`,{class:`settings-theme`,children:[b(`span`,{class:`settings-label`,text:`Colour theme`}),y(`select`,{class:`settings-theme-menu`,value:e.theme,onChange:n,children:[b(`optgroup`,{label:`Dark`,children:e.themes.filter(e=>e.scheme===`dark`).map(e=>b(`option`,{value:e.kind,text:e.name}))}),b(`optgroup`,{label:`Light`,children:e.themes.filter(e=>e.scheme===`light`).map(e=>b(`option`,{value:e.kind,text:e.name}))})]})]}),y(`label`,{class:`settings-check`,children:[b(`input`,{type:`checkbox`,checked:e.isRunOnChange,onChange:t=>e.onRunOnChangeToggled?.(t.target.checked)}),b(`span`,{text:`Run on change`})]}),b(`p`,{class:`settings-about`,text:Yn})]})]});function n(t){let n=t.target.value,r=e.themes.find(e=>e.kind===n);r!==void 0&&e.onThemeChosen?.(r.kind)}function r(n){e.isOpen()&&!(n.target instanceof Node&&t?.contains(n.target)===!0)&&e.onClosed?.()}function i(t){t.key===`Escape`&&e.isOpen()&&e.onClosed?.()}}var Yn=`Runs your project again half a second after you stop typing, if it has no problems. Turn it off to keep what's on screen while you edit.`,Xn=d(),Zn=$t(),Q=await pr(),Qn=await mr(Q,Zn.lastProjectId),$n=Qn.project.id??Zn.lastProjectId,$=C({project:Qn.project,savedLayout:Zn.layout,isRunOnChange:Zn.isRunOnChange,theme:Zn.theme,createId:Mr});Qn.exampleId!==void 0&&$.openExample(Qn.exampleId),kr($);var er=h({runs:()=>$.runsRequested,checks:()=>$.checksRequested,shares:()=>$.sharesRequested,copies:()=>$.copiesRequested,saves:()=>$.savesRequested,exports:()=>$.exportsRequested,projectChanges:()=>$.projectChanges,edits:()=>$.edits,exampleId:()=>$.exampleId}),tr=h({projectId:()=>$.projectId,isRunOnChange:()=>$.isRunOnChange,theme:()=>$.theme,filesWidth:()=>$.layout.filesWidth,runWidth:()=>$.layout.runWidth,consoleHeight:()=>$.layout.consoleHeight,isFilesFolded:()=>$.layout.isFilesFolded,isReferenceOpen:()=>$.layout.isReferenceOpen}),nr=Rt({files:()=>$.files,isBarrelKept:()=>$.isBarrelKept}),rr=document.getElementById(`playground`);if(rr===null)throw Error(`The page has no #playground element`);rr.append(Vn({model:$,examples:A,starters:w,language:nr}));var ir=document.querySelector(`.site-nav`),ar=document.getElementById(`site-nav-tools`),or=document.getElementById(`site-nav-end`);if(ir===null||ar===null||or===null)throw Error(`The page has no site nav with #site-nav-tools and #site-nav-end`);ar.append(Jn({themes:k,theme:()=>$.theme,isRunOnChange:()=>$.isRunOnChange,isOpen:()=>$.layout.isSettingsOpen,onPressed:()=>$.layout.toggleSettings(),onClosed:()=>$.layout.closeSettings(),onThemeChosen:e=>$.setTheme(e),onRunOnChangeToggled:e=>$.setRunOnChange(e)})),or.append(rn({isOpen:()=>$.layout.isHelpOpen,onPressed:()=>$.layout.isHelpOpen?$.layout.closeHelp():$.layout.openHelp()})),$.run(),requestAnimationFrame(()=>{nr.start(),vr($)});var sr;requestAnimationFrame(cr);function cr(e){let t=sr===void 0?0:Math.min(e-sr,ur);sr=e,$.update(t),lr($),Tr($),Cr($),p(rr,t),p(ir,t),m(rr),m(ir),requestAnimationFrame(cr)}function lr(e){let{runs:n,checks:r,shares:i,copies:a,saves:o,exports:s,projectChanges:c,edits:l,exampleId:u}=er.poll();if(n.increased&&hr(e),r.increased&&_r(e),i.increased&&Nr(e),a.increased&&Pr(e),s.increased&&jr(e),(c.changed||o.increased)&&Or(e),e.projectRequests.length>0)for(let t of e.takeProjectRequests())Ar(e,t);if(l.changed||u.changed){let e=u.current===void 0?``:t(u.current);history.replaceState(void 0,``,`${location.pathname}${location.search}${e}`)}}var ur=100,dr=3e5,fr=200;async function pr(){try{return await Ht({indexedDB})}catch{return Ut()}}async function mr(e,t){let r=l(location.hash);if(r.kind===`example`){let e=E(r.id);if(e!==void 0)return{project:e,exampleId:e.id};let t=await n(r.id);if(t!==void 0)return{project:{name:t.name,description:t.description,files:t.files}}}else if(r.kind===`shared`){let e=await i(r.encoded);if(e!==void 0)return{project:e}}for(let n of[t,(await e.list())[0]?.id]){let t=n===void 0?void 0:await e.load(n);if(t!==void 0)return{project:{id:t.id,name:t.name,description:t.description,files:t.files,isBarrelKept:t.isBarrelKept}}}return{project:A[0],exampleId:A[0].id}}async function hr(e){let t=e.runsRequested,n=await M({files:e.files}),r=await Xn;e.runsRequested===t&&(n.problems.length>0?e.reportProblems(n.problems):e.reportPrepared(Sr(e,n,r)))}async function gr(e){let t=e.checksRequested,n=await M({files:e.files}),r=await Xn;e.reportChecked({checkNumber:t,problems:n.problems,sandboxDocument:n.problems.length>0?void 0:Sr(e,n,r)})}async function _r(e){await yr(e)||(gr(e),xr(e))}async function vr(e){await br(),!await yr(e)&&xr(e)}async function yr(e){if(!e.isBarrelKept||!nr.isReady)return!1;let t=e.checksRequested,n=await nr.keptBarrels();return n===void 0||e.checksRequested!==t?!1:e.reportKeptBarrels(n)}async function br(){for(;!nr.isReady;)await new Promise(e=>setTimeout(e,fr))}async function xr(e){let t=e.checksRequested;await br();let n=await nr.diagnostics();n!==void 0&&e.reportTypeProblems({checkNumber:t,problems:n})}function Sr(e,t,n){return s({background:D[e.theme].palette.background,modules:t.modules,loops:t.loops,libraries:n.libraries,runnerUrl:n.runnerUrl,toModuleName:F,mainPath:L})}function Cr(e){let t=tr.poll();if(t.projectId.current!==void 0&&($n=t.projectId.current),!t.anyChanged)return;let{layout:n}=e;en({lastProjectId:$n,isRunOnChange:e.isRunOnChange,theme:e.theme,layout:{filesWidth:n.filesWidth,runWidth:n.runWidth,consoleHeight:n.consoleHeight,isFilesFolded:n.isFilesFolded,isReferenceOpen:n.isReferenceOpen}})}var wr=!1;function Tr(e){!wr&&e.layout.isReferenceOpen&&(wr=!0,(async()=>{try{let t=await fetch(r);e.reference.sheets=await t.json()}catch(e){console.error(`The cheat sheets could not be loaded`,e)}})())}var Er,Dr=!1;function Or(e){e.projectId!==void 0&&(Er={id:e.projectId,name:e.projectName,description:e.projectDescription,files:e.files,savedAt:Date.now(),isBarrelKept:e.isBarrelKept},!Dr&&(Dr=!0,(async()=>{try{for(;Er!==void 0;){let e=Er;Er=void 0,await Q.save(e)}}catch(e){console.error(`The project could not be saved`,e)}Dr=!1,await kr(e)})()))}async function kr(e){e.reportKeptProjects(await Q.list(),Q.isKept)}async function Ar(e,t){let n=t.kind===`delete`?void 0:await Q.load(t.id);if(t.kind===`open`&&n!==void 0)e.openProject({id:n.id,name:n.name,description:n.description,files:n.files,isBarrelKept:n.isBarrelKept});else if(t.kind===`duplicate`&&n!==void 0){let e=(await Q.list()).map(e=>e.name);await Q.save({...n,id:Mr(),name:O(n.name,e),savedAt:Date.now()})}else t.kind===`delete`&&await Q.remove(t.id);await kr(e)}function jr(e){let t=Ye({name:e.projectName,description:e.projectDescription,files:e.files,packages:B}),n=Xe(t),r=URL.createObjectURL(new Blob([n],{type:`application/zip`})),i=document.createElement(`a`);i.href=r,i.download=`${t.folder}.zip`,i.click(),setTimeout(()=>URL.revokeObjectURL(r),0)}function Mr(){let e=crypto.getRandomValues(new Uint8Array(16));return Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}async function Nr(t){let n={name:t.projectName,description:t.projectDescription,files:t.files,isBarrelKept:t.isBarrelKept},r=0;for(let e of n.files)r+=e.path.length+e.text.length;if(r>dr){t.reportShared(`too-large`);return}t.reportShareLink(`${location.origin}${location.pathname}${location.search}${a(await e(n))}`),await Pr(t)}async function Pr(e){let t=e.shareLink;if(t!==void 0)try{await navigator.clipboard.writeText(t),e.reportShared(`copied`)}catch{e.reportShared(`failed`)}}