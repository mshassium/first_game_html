import * as THREE from 'three';
import { COLOR } from '../data/tuning';
import { tex } from './assets';
import { tween } from './clock';
import { Spring } from './spring';

const TINT: Record<string, number> = { slash: COLOR.S, ring: COLOR.F, phoenix: COLOR.R, burst: COLOR.I, jaws: COLOR.T, sun: 0xffc060 };
const quad = new THREE.PlaneGeometry(1, 1);

/** Живописная вспышка: проявляется от центра (или вдоль разреза), дышит жаром и гаснет. */
export class Glow {
  private static live = new Set<Glow>();
  static clear() { for (const g of Glow.live) g.end(); }
  private end() { this.mesh.removeFromParent(); this.mesh.material.dispose(); Glow.live.delete(this); }
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  constructor(scene: THREE.Scene, name: string, x: number, y: number, size: number, order: number, slash = false, heat = 0) {
    this.mesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({
      uniforms: { tint: { value: new THREE.Color(TINT[name]) }, map: { value: tex(name) }, a: { value: 1 }, open: { value: 0 }, t: { value: 0 }, heat: { value: heat }, slash: { value: slash ? 1 : 0 } },
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform sampler2D map; uniform float a,open,t,heat,slash; uniform vec3 tint; varying vec2 v;
        void main(){ vec2 q=v+heat*vec2(sin(v.y*22.-t*9.),cos(v.x*18.+t*7.))*(1.-v.y*.6);
          float d=mix(length(v-.5)*1.42,(v.x+v.y)*.5,slash);
          float m=1.-smoothstep(open*1.25-.22,open*1.25,d);
          vec3 c=texture2D(map,q).rgb; c=mix(c*mix(vec3(1.),tint*1.4,.45),c,smoothstep(.25,.9,a));
          gl_FragColor=vec4(pow(c,vec3(1.+(1.-a)*1.6))*a*m*1.25,1.);
          #include <colorspace_fragment>
        }`,
      blending: THREE.AdditiveBlending, transparent: true, depthTest: false,
    }));
    this.mesh.position.set(x, y, 240); this.mesh.scale.setScalar(size); this.mesh.renderOrder = order; scene.add(this.mesh); Glow.live.add(this);
  }
  /** Появиться за `inMs`, держаться, погаснуть. `move` — своё движение эффекта, k от 0 до 1 за всё время. */
  async play(inMs: number, hold: number, out: number, move?: (m: THREE.Mesh, k: number) => void) {
    const u = this.mesh.material.uniforms, all = inMs + hold + out;
    await tween(all, (k) => {
      const ms = k * all; u.t.value = ms / 1000; u.open.value = 1 - (1 - Math.min(1, ms / inMs)) ** 3;
      u.a.value = ms < inMs + hold ? 1 : (1 - (ms - inMs - hold) / out) ** 2;
      move?.(this.mesh, k);
    });
    this.end();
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
      if (Math.random() < 0.6) this.add({ x: Math.random() * 1080 - 540, y: 560 + Math.random() * 380, vx: 10 - Math.random() * 20, vy: 25 + Math.random() * 45, life: 2.5 + Math.random() * 2, size: 5 + Math.random() * 7 }, 0xff6a20);
      else { const side = Math.random() < 0.5 ? -1 : 1; this.add({ x: side * (330 + Math.random() * 200), y: -80 - Math.random() * 820, vx: 12 - Math.random() * 24, vy: 8 + Math.random() * 14, life: 4 + Math.random() * 3, size: 8 + Math.random() * 9 }, 0xffd98a); }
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
