import{_ as e,d as t,h as n,o as r}from"./engine.D-_eYNAZ.js";import{C as i,S as a,c as o,g as s,h as c,n as l,o as u,s as d,u as f,v as p,y as m}from"./three.module.CHb8KTDU.js";var h=.8,g=`power2.inOut`,_={gate:{color:`--custard`,amount:.55,at:[.5,.86],bubbles:0},picks:{color:`--ramune`,amount:.7,at:[.66,.5],bubbles:.6},prize:{color:`--ramune`,amount:.6,at:[.5,.42],bubbles:1},film:{color:`--strawberry`,amount:.55,at:[.5,.5],bubbles:.3},more:{color:`--melon`,amount:.5,at:[.32,.55],bubbles:0},notice:{color:`--custard`,amount:.5,at:[.62,.5],bubbles:0},counter:{color:`--peach`,amount:.7,at:[.5,.34],bubbles:0}};function v(e){let t=e.startsWith(`--`)?getComputedStyle(document.documentElement).getPropertyValue(e).trim():e;t=t.replace(`#`,``),t.length===3&&(t=[...t].map(e=>e+e).join(``));let n=parseInt(t,16)||0;return new i((n>>16&255)/255,(n>>8&255)/255,(n&255)/255)}function y(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var b=`
uniform float uTime;
uniform float uScroll;
uniform vec2 uResolution;
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uLow;
uniform vec3 uSpillColor;
uniform float uSpill;
uniform vec2 uSpillPos;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  float y = 1.0 - vUv.y; // 0 at the top, as in the CSS gradient (top 0%, mid 46%, low 100%)
  vec3 top = mix(uTop, uMid, 0.6 * uScroll); // the dusk warms toward rose; mixing toward --sky-mid never darkens
  vec3 col = y < 0.46 ? mix(top, uMid, y / 0.46) : mix(uMid, uLow, (y - 0.46) / 0.54);
  col = mix(col, vec3(1.0, 0.97, 0.94), 0.2 * exp(-pow((y - 0.88) * 5.0, 2.0))); // a soft glow at the horizon
  vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
  float d = length((vUv - uSpillPos) * aspect);
  float spill = uSpill * exp(-d * d * 3.0);
  col = mix(col, uSpillColor, 0.5 * spill) + 0.05 * spill;
  col += (hash(gl_FragCoord.xy + fract(uTime * 7.0)) - 0.5) * (1.5 / 255.0); // dither: no banding
  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
}`,x=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,S=`
attribute vec4 aData;
attribute vec4 aTint;
uniform vec2 uResolution;
uniform float uTime;
uniform float uScrollY;
varying vec2 vUv;
varying vec4 vTint;
varying float vSeed;
varying float vFade;
vec4 toClip(vec2 centerPx, float sizePx) {
  vec2 px = centerPx + position.xy * sizePx;
  return vec4(px / uResolution * 2.0 - 1.0, 0.0, 1.0);
}`,C=`${S}
uniform float uDepth; // the share of the scroll this layer follows (parallax)
void main() {
  vUv = uv; vTint = aTint; vSeed = aData.w; vFade = 1.0;
  float pad = aData.z / uResolution.y;
  float span = 1.0 + 2.0 * pad;
  float y = fract(aData.y + uScrollY * uDepth / (uResolution.y * span) + uTime * 0.003 * (0.4 + aData.w)) * span - pad;
  float x = aData.x + 0.02 * sin(uTime * 0.11 + aData.w * 6.2832);
  gl_Position = toClip(vec2(x, y) * uResolution, aData.z);
}`,w=`
uniform float uSoft;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(vTint.rgb, vTint.a * (1.0 - smoothstep(uSoft, 1.0, d)));
}`,T=`${S}
void main() {
  vUv = uv; vTint = aTint; vSeed = aData.w;
  float twinkle = pow(0.5 + 0.5 * sin(uTime * (0.9 + 1.3 * aData.w) + aData.w * 40.0), 10.0);
  vFade = twinkle;
  float y = fract(aData.y + uScrollY * 0.06 / (uResolution.y * 1.1)) * 1.1 - 0.05;
  gl_Position = toClip(vec2(aData.x, y) * uResolution, aData.z * (0.55 + 0.45 * twinkle));
}`,E=`
varying vec2 vUv;
varying vec4 vTint;
varying float vFade;
void main() {
  vec2 p = vUv - 0.5;
  float rays = exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 4.0) + exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 4.0);
  float core = exp(-dot(p, p) * 90.0);
  gl_FragColor = vec4(vTint.rgb, vTint.a * clamp(rays * 0.9 + core, 0.0, 1.0) * vFade);
}`,D=`${S}
uniform float uAmount;
void main() {
  vUv = uv; vTint = aTint; vSeed = aData.w;
  float life = fract(aData.y + uTime * (0.03 + 0.035 * aData.w));
  float y = mix(-0.06, 1.06, life);
  float x = aData.x + 0.01 * sin(uTime * (1.1 + aData.w) + aData.w * 30.0);
  vFade = uAmount * smoothstep(0.0, 0.08, life) * (1.0 - smoothstep(0.85, 1.0, life));
  gl_Position = toClip(vec2(x, y) * uResolution, aData.z);
}`,O=`
varying vec2 vUv;
varying vec4 vTint;
varying float vFade;
void main() {
  vec2 p = vUv - 0.5;
  float r = length(p) * 2.0;
  float rim = smoothstep(0.62, 0.9, r) * (1.0 - smoothstep(0.9, 1.0, r));
  float fill = (1.0 - smoothstep(0.0, 1.0, r)) * 0.12;
  vec2 s = p - vec2(-0.16, 0.16);
  float shine = exp(-dot(s, s) * 160.0);
  gl_FragColor = vec4(vTint.rgb, vTint.a * clamp(rim * 0.75 + fill + shine, 0.0, 1.0) * vFade);
}`,k=`${S}
uniform float uAmount;
uniform vec2 uEmitter;
void main() {
  vUv = uv; vTint = aTint; vSeed = aData.w;
  float life = fract(aData.w + uTime * (0.16 + 0.06 * aData.y));
  vec2 c = uEmitter * uResolution + vec2((aData.x - 0.5) * 110.0, 24.0 + life * 120.0);
  vFade = uAmount * smoothstep(0.0, 0.25, life) * (1.0 - smoothstep(0.6, 1.0, life));
  vec2 px = c + position.xy * vec2(aData.z, aData.z * 2.0); // tall: twice as high as wide
  gl_Position = vec4(px / uResolution * 2.0 - 1.0, 0.0, 1.0);
}`,A=`
uniform float uTime;
varying vec2 vUv;
varying vec4 vTint;
varying float vSeed;
varying float vFade;
void main() {
  vec2 p = vUv - 0.5;
  float wave = 0.14 * sin(p.y * 8.0 + vSeed * 6.2832 + uTime * 1.6);
  float ends = smoothstep(0.5, 0.28, abs(p.y));
  float stroke = smoothstep(0.075, 0.035, abs(p.x - wave)) * ends;
  float shade = smoothstep(0.11, 0.05, abs(p.x - wave - 0.03)) * ends * 0.3;
  float a = stroke + shade * (1.0 - stroke);
  vec3 col = (vTint.rgb * stroke + vec3(0.8, 0.71, 0.7) * shade * (1.0 - stroke)) / max(a, 1e-4);
  gl_FragColor = vec4(col, a * vTint.a * vFade);
}`;function j(){let t=new u,n={uTime:{value:0},uScrollY:{value:0},uResolution:{value:new a(1,1)}},r=[],i={uTime:n.uTime,uResolution:n.uResolution,uScroll:{value:0},uTop:{value:v(`--sky-top`)},uMid:{value:v(`--sky-mid`)},uLow:{value:v(`--sky-low`)},uSpillColor:{value:v(_.gate.color)},uSpill:{value:0},uSpillPos:{value:new a(..._.gate.at)}},c=new s(2,2),l=new m({uniforms:i,vertexShader:x,fragmentShader:b,depthTest:!1,depthWrite:!1}),p=new f(c,l);p.frustumCulled=!1,p.renderOrder=-10,t.add(p),r.push(c,l);let S=new s(1,1);r.push(S);function j(e,i,a,s,c,l=1){let u=y(e.seed),p=new Float32Array(e.count*4),h=new Float32Array(e.count*4),g=e.tints.map(v);for(let t=0;t<e.count;t++){let n=u();p.set([u(),e.topBias?1-n**+e.topBias:n,e.size[0]+u()*(e.size[1]-e.size[0]),u()],t*4);let r=g[t%g.length];h.set([r.x,r.y,r.z,e.alpha[0]+u()*(e.alpha[1]-e.alpha[0])],t*4)}let _=new o;_.index=S.index,_.setAttribute(`position`,S.getAttribute(`position`)),_.setAttribute(`uv`,S.getAttribute(`uv`)),_.setAttribute(`aData`,new d(p,4)),_.setAttribute(`aTint`,new d(h,4)),_.instanceCount=e.count;let b=new m({uniforms:{...n,...s},vertexShader:i,fragmentShader:a,transparent:!0,depthTest:!1,depthWrite:!1,blending:l}),x=new f(_,b);return x.frustumCulled=!1,x.renderOrder=c,t.add(x),r.push(_,b),{mesh:x,material:b}}let M=`#ffffff`;j({count:16,seed:11,size:[16,44],alpha:[.26,.42],tints:[M,M,`--cream`,`--sky-top`]},C,w,{uDepth:{value:.12},uSoft:{value:.35}},-9);let N=j({count:6,seed:23,size:[40,64],alpha:[.9,1],tints:[M]},k,A,{uAmount:{value:0},uEmitter:{value:new a(.7,.35)}},-8),P=j({count:28,seed:37,size:[8,22],alpha:[.6,.9],tints:[M,M,`--ramune`]},D,O,{uAmount:{value:0}},-7);j({count:26,seed:53,size:[14,28],alpha:[.75,1],tints:[M,`#fff8e6`],topBias:1.6},T,E,{},-6,2),j({count:9,seed:71,size:[70,150],alpha:[.14,.24],tints:[M,`--strawberry`,M,`--custard`]},C,w,{uDepth:{value:.32},uSoft:{value:0}},-5);let F=P.material.uniforms.uAmount,I=N.material.uniforms.uAmount,L=N.material.uniforms.uEmitter.value;function R(t,n,r,a){let o=v(t);e.to(i.uSpillColor.value,{x:o.x,y:o.y,z:o.z,duration:h,ease:g,overwrite:!0}),e.to(i.uSpill,{value:n,duration:h,ease:g,overwrite:!0}),e.to(i.uSpillPos.value,{x:r,y:a,duration:h,ease:g,overwrite:!0})}function z(t){t.bubbles!==void 0&&e.to(F,{value:t.bubbles,duration:h,ease:g,overwrite:!0}),t.steam!==void 0&&e.to(I,{value:t.steam,duration:h,ease:g,overwrite:!0}),t.steamAt&&L.set(...t.steamAt)}function B(e){let t=_[e];R(t.color,t.amount,t.at[0],t.at[1]),z({bubbles:t.bubbles,steam:0})}return{group:t,update(e,t,r,a){n.uTime.value=e,n.uScrollY.value=t.y,n.uResolution.value.set(r,a),i.uScroll.value=t.progress,P.mesh.visible=F.value>.001,N.mesh.visible=I.value>.001},setSpill:R,setSection:B,setEffects:z,dispose(){e.killTweensOf([i.uSpill,i.uSpillColor.value,i.uSpillPos.value,F,I]),r.forEach(e=>e.dispose())}}}var M=2800,N=e=>2*Math.atan(e/2/M)*180/Math.PI,P=()=>Math.min(devicePixelRatio||1,innerWidth<768?1.25:1.5);function F(i){if(n())return null;let a=document.createElement(`canvas`),o=null;try{o=a.getContext(`webgl2`,{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:`default`})}catch{o=null}if(!o)return null;let s;try{s=new l({canvas:a,context:o})}catch{return null}let u=innerWidth,d=innerHeight;s.setPixelRatio(P()),s.setSize(u,d,!1),s.toneMapping=7,a.setAttribute(`aria-hidden`,`true`),i.append(a);let f=new p,m=new c(N(d),u/d,10,M*4);m.position.z=M;let h=j();f.add(h.group);let g=new Map;function _(){for(let[e,{object:t,fit:n}]of g){let r=e.getBoundingClientRect();if(t.visible=r.width>0&&r.bottom>-200&&r.top<d+200&&(n?.visible?.()??!0),t.visible&&(t.position.x=r.left+r.width/2-u/2,t.position.y=d/2-(r.top+r.height/2),t.userData.rect=r,n)){let e=r.width/n.width;t.scale.setScalar(e),n.update?.(r,e)}}}let v=!1,y=!1,b=e=>{v||document.hidden||(h.update(e,t(),u,d),_(),s.render(f,m),y||(y=!0,i.classList.add(`is-on`)))};e.ticker.add(b);let x=()=>{u=innerWidth,d=innerHeight,s.setPixelRatio(P()),s.setSize(u,d,!1),m.aspect=u/d,m.fov=N(d),m.updateProjectionMatrix()};addEventListener(`resize`,x);let S=e=>{e.preventDefault(),v=!0,i.classList.remove(`is-on`),r(`gl-off`,!0)};return a.addEventListener(`webglcontextlost`,S),{renderer:s,scene:f,camera:m,track(e,t,n){return g.set(e,{object:t,fit:n}),f.add(t),()=>{g.delete(e),f.remove(t)}},setSpill:h.setSpill,setSection:h.setSection,setEffects:h.setEffects,dispose(){e.ticker.remove(b),removeEventListener(`resize`,x),a.removeEventListener(`webglcontextlost`,S),g.clear(),h.dispose(),s.dispose(),a.remove(),i.classList.remove(`is-on`)}}}export{F as initStage};