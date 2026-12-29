import * as THREE from 'three';
import { COLOR, LAYOUT } from '../data/tuning';
import { tex } from './assets';
import { tween } from './clock';
import { Spring } from './spring';

const TINT: Record<string, number> = { slash: COLOR.S, ring: COLOR.F, phoenix: COLOR.R, burst: COLOR.I, sun: 0xffc060,
  dragon: COLOR.F, frost: COLOR.F, chain: COLOR.F, stag: COLOR.I, panther: COLOR.S, viper: COLOR.T, jaw: COLOR.T };
const quad = new THREE.PlaneGeometry(1, 1), strip = new THREE.PlaneGeometry(1, 1, 40, 1);
const NOISE = `float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
  float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }`;
/** Свет складывается со столом, а плотные места картинки ещё и заслоняют его: дух выглядит телом, а не бликом. */
const BODY = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, transparent: true, depthTest: false, side: THREE.DoubleSide } as const;

/** Откуда проявляется картинка: от центра, вдоль разреза, снизу вверх, от краёв внутрь. */
const REVEAL = { center: 0, slash: 1, up: 2, inward: 3 };
interface Look { reveal?: keyof typeof REVEAL; heat?: number; solid?: number; dissolve?: boolean }
/** Рычаги духа на каждый кадр: flap — взмах, fold — сложить крылья, power — яркость. */
export interface Pose { flap: number; fold: number; power: number }

/** Живописный дух или вспышка: проявляется, дышит, движется и гаснет. */
export class Glow {
  private static live = new Set<{ end(): void }>();
  static clear() { for (const g of Glow.live) g.end(); }
  static keep(g: { end(): void }) { Glow.live.add(g); }
  static forget(g: { end(): void }) { Glow.live.delete(g); }
  end() { this.mesh.removeFromParent(); this.mesh.material.dispose(); Glow.forget(this); }
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  constructor(scene: THREE.Scene, name: string, x: number, y: number, size: number, order: number, { reveal = 'center', heat = 0, solid = 0, dissolve = false }: Look = {}) {
    this.mesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({
      uniforms: { tint: { value: new THREE.Color(TINT[name]) }, map: { value: tex(name) }, a: { value: 1 }, open: { value: 0 }, t: { value: 0 }, heat: { value: heat }, mode: { value: REVEAL[reveal] },
        solid: { value: solid }, burn: { value: dissolve ? 1 : 0 }, pad: { value: dissolve ? 1.3 : 1 }, flap: { value: 0 }, fold: { value: 0 }, power: { value: 1 } },
      // запас вокруг картинки: крылья на взмахе выходят за её край
      vertexShader: 'uniform float pad; varying vec2 v; void main(){ v=(uv-.5)*pad+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*pad,1.); }',
      fragmentShader: `uniform sampler2D map; uniform float a,open,t,heat,mode,solid,burn,flap,fold,power; uniform vec3 tint; varying vec2 v; ${NOISE}
        void main(){ float w=abs(v.x-.5)*2.;
          vec2 q=vec2(.5+(v.x-.5)*(1.+fold*w),v.y+flap*.2*w*w)+heat*vec2(sin(v.y*22.-t*9.),cos(v.x*18.+t*7.))*(1.-v.y*.6);
          float d=mode<.5?length(v-.5)*1.42:mode<1.5?(v.x+v.y)*.5:mode<2.5?v.y:1.-max(w,abs(v.y-.5)*2.);
          float m=1.-smoothstep(open*1.25-.22,open*1.25,d);
          float inside=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
          vec4 px=texture2D(map,q)*inside; vec3 c=px.rgb; c=mix(c*mix(vec3(1.),tint*1.4,.45),c,smoothstep(.25,.9,a));
          float e=ns(v*13.+vec2(0.,-t*1.5))*.7+ns(v*31.)*.3, left=mix(1.,smoothstep(e-.12,e+.12,a*1.24-.12),burn);
          float edge=burn*left*(1.-left)*4.*step(a,.995);
          float body=px.a*solid*m*left*min(1.,a*2.);
          c=pow(c,vec3(1.+(1.-a)*1.6*(1.-burn)))*mix(a,left,burn)*m*mix(1.25,1.08,min(1.,solid))*power+c*tint*edge*2.5*m;
          gl_FragColor=vec4(c,body);
          #include <colorspace_fragment>
        }`,
      ...BODY,
    }));
    this.mesh.position.set(x, y, 240); this.mesh.scale.setScalar(size); this.mesh.renderOrder = order; scene.add(this.mesh); Glow.keep(this);
  }
  /** Появиться за `inMs`, держаться, погаснуть. `move` — своё движение эффекта, k от 0 до 1 за всё время, ms — от начала. */
  async play(inMs: number, hold: number, out: number, move?: (m: THREE.Mesh, k: number, ms: number, pose: Pose) => void) {
    const u = this.mesh.material.uniforms, all = inMs + hold + out, pose: Pose = { flap: 0, fold: 0, power: 1 };
    await tween(all, (k) => {
      const ms = k * all; u.t.value = ms / 1000; u.open.value = 1 - (1 - Math.min(1, ms / inMs)) ** 3;
      u.a.value = ms < inMs + hold ? 1 : (1 - (ms - inMs - hold) / out) ** (u.burn.value ? 1 : 2);
      move?.(this.mesh, k, ms, pose); u.flap.value = pose.flap; u.fold.value = pose.fold; u.power.value = pose.power;
    });
    this.end();
  }
}

/** Ледяная цепь: вылетает из точки, натягивается через карту и звенит, потом лопается. */
export class Chain {
  private mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>; private len: number;
  constructor(scene: THREE.Scene, private from: [number, number], private to: [number, number], order: number, private wide = 74) {
    this.len = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const img = tex('chain').image as HTMLImageElement;
    this.mesh = new THREE.Mesh(strip, new THREE.ShaderMaterial({
      uniforms: { map: { value: tex('chain') }, head: { value: 0 }, a: { value: 1 }, t: { value: 0 }, ring: { value: 0 }, turns: { value: this.len / ((wide * img.width) / img.height) } },
      vertexShader: `uniform float ring,t,head; varying vec2 v; void main(){ v=uv; vec3 p=position; p.y+=sin(uv.x*3.1416)*sin(uv.x*19.+t*70.)*ring*.5+sin(uv.x*3.1416/max(head,.05))*(1.-head)*.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform sampler2D map; uniform float head,a,turns; varying vec2 v; ${NOISE}
        void main(){ if(v.x>head) discard; vec4 px=texture2D(map,vec2(fract((v.x-head)*turns),v.y)); vec3 c=px.rgb;
          float n=ns(vec2(v.x*turns*9.,v.y*3.)), left=smoothstep(n-.1,n+.1,a*1.2-.1);
          c+=c*smoothstep(.12,0.,head-v.x)*2.;
          gl_FragColor=vec4(c*1.25*left,px.a*left);
          #include <colorspace_fragment>
        }`,
      ...BODY,
    }));
    this.mesh.position.set((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 250); this.mesh.scale.set(this.len, wide, 1);
    this.mesh.rotation.z = Math.atan2(to[1] - from[1], to[0] - from[0]); this.mesh.renderOrder = order; scene.add(this.mesh); Glow.keep(this);
  }
  end() { this.mesh.removeFromParent(); this.mesh.material.dispose(); Glow.forget(this); }
  /** Точки вдоль цепи: отсюда полетят осколки, когда она лопнет. */
  points(n: number) { return Array.from({ length: n }, (_, i) => { const k = (i + 0.5) / n; return [this.from[0] + (this.to[0] - this.from[0]) * k, this.from[1] + (this.to[1] - this.from[1]) * k] as const; }); }
  async play(fly: number, hold: number, out: number) {
    const u = this.mesh.material.uniforms, all = fly + hold + out;
    await tween(all, (k) => {
      const ms = k * all; u.t.value = ms / 1000; u.head.value = Math.min(1, ms / fly) ** 1.6;
      u.ring.value = ms < fly ? 0 : Math.exp(-(ms - fly) / 130) * (40 / this.wide); u.a.value = ms < fly + hold ? 1 : 1 - (ms - fly - hold) / out;
    });
    this.end();
  }
}

/** Ударная волна: рваное кольцо света разбегается от удара. */
export async function shock(scene: THREE.Scene, x: number, y: number, color: number, size: number, order: number, ms = 520) {
  const mesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({
    uniforms: { k: { value: 0 }, tint: { value: new THREE.Color(color) } }, blending: THREE.AdditiveBlending, transparent: true, depthTest: false,
    vertexShader: 'varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float k; uniform vec3 tint; varying vec2 v; ${NOISE}
      void main(){ float r=length(v)*2., g=atan(v.y,v.x), e=1.-pow(1.-k,3.), n=ns(vec2(g*7.,k*3.))*.09+ns(vec2(g*23.,1.))*.04;
        float d=(r+n-e*.92)/mix(.07,.035,k), l=(d>0.?exp(-d*d*6.):exp(-d*d*.35))*(1.-k)*(1.-k);
        gl_FragColor=vec4(mix(tint,vec3(1.),l*.4)*l,1.);
        #include <colorspace_fragment>
      }`,
  }));
  mesh.position.set(x, y, 238); mesh.scale.setScalar(size); mesh.renderOrder = order; scene.add(mesh);
  const me = { end() { mesh.removeFromParent(); mesh.material.dispose(); Glow.forget(me); } }; Glow.keep(me);
  await tween(ms, (k) => { mesh.material.uniforms.k.value = k; }); me.end();
}

const PIECES = 260;
interface Piece { x: number; y: number; z: number; vx: number; vy: number; g: number; life: number; age: number; size: number; long: number; turn: THREE.Euler; spin: number; c: THREE.Color }
/** Твёрдые осколки: лёд, камень, сталь, золотые листья. Кувыркаются и ловят свет гранью. */
export class Shards {
  private list: Piece[] = []; private mesh: THREE.InstancedMesh; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private c = new THREE.Color();
  constructor(scene: THREE.Scene) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.32, 0, 0.12, -0.5, 0, 0.5, 0.22, 0, -0.1, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, depthTest: false }), PIECES);
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.renderOrder = 3000; this.mesh.setColorAt(0, this.c); scene.add(this.mesh);
  }
  add(x: number, y: number, color: number, vx: number, vy: number, size: number, o: { g?: number; life?: number; long?: number } = {}) {
    if (this.list.length >= PIECES) return;
    this.list.push({ x, y, z: 230 + Math.random() * 60, vx, vy, g: o.g ?? -900, life: (o.life ?? 0.9) * (0.7 + Math.random() * 0.6), age: 0, size, long: o.long ?? 1.6, turn: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6), spin: 4 + Math.random() * 9, c: new THREE.Color(color) });
  }
  burst(x: number, y: number, colors: number[], n: number, speed: number, size = 26, spread = [150, 210]) {
    for (let i = 0; i < n; i++) {
      const dx = (Math.random() - 0.5) * spread[0], dy = (Math.random() - 0.5) * spread[1], a = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.7, s = speed * (0.35 + Math.random() * 0.9);
      this.add(x + dx, y + dy, colors[i % colors.length], Math.cos(a) * s, Math.sin(a) * s + speed * 0.3, size * (0.4 + Math.random()));
    }
  }
  clear() { this.list = []; this.mesh.count = 0; }
  step(dt: number) {
    this.list = this.list.filter((p) => (p.age += dt) < p.life); let n = 0;
    for (const p of this.list) {
      p.vy += p.g * dt; p.vx *= 1 - dt * 1.2; p.vy *= 1 - dt * 0.6; p.x += p.vx * dt; p.y += p.vy * dt; p.turn.x += p.spin * dt; p.turn.y += p.spin * 0.7 * dt;
      const s = p.size * Math.min(1, (1 - p.age / p.life) * 3); this.q.setFromEuler(p.turn);
      this.m.compose(new THREE.Vector3(p.x, p.y, p.z), this.q, new THREE.Vector3(s * p.long, s, s)); this.mesh.setMatrixAt(n, this.m);
      const lit = Math.abs(Math.cos(p.turn.x) * Math.cos(p.turn.y)); this.mesh.setColorAt(n++, this.c.copy(p.c).multiplyScalar(0.35 + 0.8 * lit + 1.6 * lit ** 12));
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

const MAX = 700;
interface Bit { x: number; y: number; z: number; vx: number; vy: number; g: number; life: number; age: number; size: number; c: THREE.Color }

/** Искры, пепел, светляки. Одна точечная сетка на всё. */
export class Sparks {
  private bits: Bit[] = [];
  private pos = new Float32Array(MAX * 3); private col = new Float32Array(MAX * 3); private size = new Float32Array(MAX);
  private geo = new THREE.BufferGeometry(); private mat: THREE.ShaderMaterial; private ambientIn = 0;
  constructor(scene: THREE.Scene) {
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); this.geo.setAttribute('tint', new THREE.BufferAttribute(this.col, 3)); this.geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { k: { value: 1 } }, blending: THREE.AdditiveBlending, transparent: true, depthTest: false,
      vertexShader: 'attribute vec3 tint; attribute float size; uniform float k; varying vec3 c; void main(){ c=tint; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=size*k/-p.z; gl_Position=projectionMatrix*p; }',
      fragmentShader: 'varying vec3 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(0.,1.-d); gl_FragColor=vec4(c*(a*a*.9+smoothstep(.72,1.,a)),1.);\n#include <colorspace_fragment>\n}',
    });
    const p = new THREE.Points(this.geo, this.mat); p.frustumCulled = false; p.renderOrder = 4000; scene.add(p);
  }
  resize(pixelsHigh: number, fov: number) { this.mat.uniforms.k.value = pixelsHigh / (2 * Math.tan((fov * Math.PI) / 360)); }
  add(b: Partial<Bit> & { x: number; y: number }, color: number) {
    if (this.bits.length < MAX) this.bits.push({ z: 60, vx: 0, vy: 0, g: 0, life: 1, age: 0, size: 12, ...b, c: new THREE.Color(color) });
  }
  burst(x: number, y: number, color: number, n: number, speed: number, size = 15) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, s = speed * (0.25 + Math.random() * 0.9);
      this.add({ x, y, z: 200, vx: Math.cos(a) * s, vy: Math.sin(a) * s + speed * 0.25, g: -speed * 1.1, life: 0.5 + Math.random() * 0.8, size: size * (0.4 + Math.random()) }, i % 4 ? color : 0xffffff);
    }
  }
  step(dt: number, t: number) {
    if (dt === 0) return;
    this.ambientIn -= dt;
    if (this.ambientIn < 0) {
      this.ambientIn = 0.13;
      if (Math.random() < 0.6) this.add({ x: (Math.random() - 0.5) * LAYOUT.w * 1.1, y: LAYOUT.h * (0.3 + Math.random() * 0.2), vx: 10 - Math.random() * 20, vy: 25 + Math.random() * 45, life: 2.5 + Math.random() * 2, size: 5 + Math.random() * 7 }, 0xff6a20);
      else { const side = Math.random() < 0.5 ? -1 : 1; this.add({ x: side * LAYOUT.w * (0.3 + Math.random() * 0.2), y: -LAYOUT.h * (0.04 + Math.random() * 0.43), vx: 12 - Math.random() * 24, vy: 8 + Math.random() * 14, life: 4 + Math.random() * 3, size: 8 + Math.random() * 9 }, 0xffd98a); }
    }
    let n = 0;
    this.bits = this.bits.filter((b) => (b.age += dt) < b.life);
    for (const b of this.bits) {
      b.vy += b.g * dt; b.vx *= 1 - dt * 0.9; b.x += (b.vx + Math.sin(t * 1.3 + b.life * 9) * 9) * dt; b.y += b.vy * dt;
      const k = b.age / b.life, a = Math.min(1, k * 6) * (1 - k);
      this.pos.set([b.x, b.y, b.z], n * 3); this.col.set([b.c.r * a, b.c.g * a, b.c.b * a], n * 3); this.size[n++] = b.size * 2;
    }
    this.geo.setDrawRange(0, n);
    for (const a of ['position', 'tint', 'size']) this.geo.attributes[a].needsUpdate = true;
  }
}

/** Мягкая кайма света вокруг карты или гнезда: «сюда можно» и «сюда не хватает». */
export class Aura {
  private mesh = new THREE.Mesh(quad, new THREE.MeshBasicMaterial({ map: tex('aura'), blending: THREE.AdditiveBlending, transparent: true, depthTest: false }));
  power = new Spring(0, 90, 18); color = new THREE.Color(0xffffff);
  constructor(scene: THREE.Scene, private phase = 0) { scene.add(this.mesh); this.mesh.visible = false; }
  at(x: number, y: number, h: number, order: number, roll = 0) { this.mesh.position.set(x, y, 14); this.mesh.scale.set(h * 1.02, h * 1.335, 1); this.mesh.rotation.z = roll; this.mesh.renderOrder = order; }
  step(dt: number, t: number) {
    this.power.step(dt); const p = this.power.v; this.mesh.visible = p > 0.01;
    this.mesh.material.color.copy(this.color).multiplyScalar(Math.max(0, p) * (0.78 + 0.22 * Math.sin(t * 3.4 + this.phase)));
  }
}
