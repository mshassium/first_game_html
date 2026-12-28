import * as THREE from 'three';
import { DIM, LAYOUT } from '../data/tuning';
import { tex } from './assets';
import { RIVER, STAIRS } from '../data/water';
import { Spring } from './spring';
import { FLOW } from './water';

/** Пиксели эталона → мир: x вправо, y вверх, z к игроку. */
export const wx = (x: number) => x - LAYOUT.w / 2;
export const wy = (y: number) => LAYOUT.h / 2 - y;

const PROPS: [string, number, number, number][] = [['bowl_foe', 128, 205, 215], ['altar_foe', 945, 205, 226], ['bowl_me', 128, 1325, 225],
  ['altar_me', 950, 1325, 240], ['sundial', 540, 752, 200]];

export class Prop {
  scale = new Spring(1, 320, 13); turn = new Spring(0, 120, 11); show = new Spring(1);
  constructor(public mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshLambertMaterial>, public w: number, public h: number) {}
  step(dt: number) {
    this.scale.step(dt); this.turn.step(dt); this.show.step(dt);
    const s = this.scale.v * (1.4 - 0.4 * this.show.v);
    this.mesh.scale.set(this.w * s, this.h * s, 1); this.mesh.rotation.z = this.turn.v;
    this.mesh.material.opacity = Math.max(0, Math.min(1, this.show.v)); this.mesh.visible = this.show.v > 0.01;
  }
}

export class Stage {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 100, 9000);
  props: Record<string, Prop> = {};
  dim = new Spring(1, 90, 19);
  shake = new Spring(0, 900, 16);
  light = new THREE.PointLight(0xffffff, 0, 820, 1);
  power = new Spring(0, 120, 22);
  private ambient = new THREE.AmbientLight(0xffffff, Math.PI);
  private time = { value: 0 };
  /** Меню — картина поверх стола, под искрами: солнце дышит, вода и лава движутся. */
  menu = new Spring(1, 60, 16);
  private veil = new THREE.Mesh(new THREE.PlaneGeometry(9000, 4000), new THREE.MeshBasicMaterial({ color: 0x0b0a08, transparent: true, depthTest: false }));
  private gate = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: { path: { value: STAIRS.points }, map: { value: tex('menu') }, t: this.time, a: { value: 1 } }, transparent: true, depthTest: false,
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D map; uniform float t,a; uniform vec4 path[96]; varying vec2 v; ${FLOW}
      vec4 bed(float k){ float f=clamp(k,0.,1.)*95.; int i=int(min(floor(f),94.)); return mix(path[i],path[i+1],f-float(i)); }
      void main(){ vec3 b=texture2D(map,v).rgb; float warm=smoothstep(.2,.5,b.r-b.b);
        vec2 p=v*vec2(50.,90.);
        float y=1.-v.y, k=(y-${STAIRS.from.toFixed(4)})/${(STAIRS.to - STAIRS.from).toFixed(4)};
        if(k>0.&&k<1.){
          vec4 r=bed(k), up=bed(k-.022); float across=(v.x-r.x)/r.y;
          float water=smoothstep(.012,.06,b.g-b.r)*smoothstep(1.16,.94,abs(across))*smoothstep(0.,.02,k)*smoothstep(1.,.97,k);
          vec3 f=flow(r.z,across,r.w,t); float base=clamp((up.w-r.w)*2.2,0.,1.);
          b*=1.+water*f.z*.34;
          b+=water*(vec3(.36,.74,.70)*f.x*mix(.34,.62,r.w)+vec3(.62,.86,.84)*f.y*base*.75);
        }
        float sun=smoothstep(.42,0.,length((v-vec2(.5,.56))*vec2(1.,1.77)));
        b*=1.+warm*.16*sin(t*1.3+p.x*.2)+sun*(.1+.1*sin(t*.9));
        gl_FragColor=vec4(b,a);
        #include <colorspace_fragment>
      }`,
  }));
  private venoms: [Prop, THREE.MeshBasicMaterial][] = [];
  /** Свет у солнечных часов: чья половина горит, того и ход. */
  turnGlow = new THREE.Mesh(new THREE.PlaneGeometry(760, 420), new THREE.MeshBasicMaterial({ map: tex('pool'), blending: THREE.AdditiveBlending, transparent: true, depthTest: false }));
  turnSide = new Spring(0, 40, 11);

  constructor() {
    const { w, boardH } = LAYOUT;
    const far = new THREE.Mesh(new THREE.PlaneGeometry(boardH * 2.4, boardH * 1.25), new THREE.MeshBasicMaterial({ map: tex('board_far'), color: 0x555555, depthTest: false }));
    far.renderOrder = -10;
    const board = new THREE.Mesh(new THREE.PlaneGeometry(w, boardH), this.boardMaterial());
    board.renderOrder = -5;
    this.gate.renderOrder = 3500; this.veil.renderOrder = 3499; this.scene.add(this.veil, this.gate);
    this.light.position.set(0, 0, 160);
    this.scene.add(far, board, this.ambient, this.light);
    for (const [name, x, y, size] of PROPS) this.addProp(name, name, x, y, size);
    this.turnGlow.renderOrder = 0; this.scene.add(this.turnGlow);
  }

  addProp(key: string, art: string, x: number, y: number, size: number, order = 1) {
      const map = tex(art), img = map.image as HTMLImageElement;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map, transparent: true, depthTest: false }));
      mesh.position.set(wx(x), wy(y), 2); mesh.renderOrder = order;
      this.scene.add(mesh); const p = this.props[key] = new Prop(mesh, (size * img.width) / img.height, size);
    if (art !== 'trap') return p;
    // взведённая ловушка тлеет зелёным, пока ждёт
    const venom = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({ map: tex('jaws'), blending: THREE.AdditiveBlending, transparent: true, depthTest: false }));
    venom.renderOrder = order + 1; mesh.add(venom); this.venoms.push([p, venom.material]);
    return p;
  }

  /** Стол живой: вода колышется, лава дышит. Вода и лава узнаются по цвету картины. */
  private boardMaterial() {
    const m = new THREE.MeshLambertMaterial({ map: tex('board'), normalMap: tex('board_n'), depthTest: false });
    m.onBeforeCompile = (s) => {
      s.uniforms.uTime = this.time; s.uniforms.uRiver = { value: RIVER.points };
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec4 uRiver[96];' + FLOW).replace('#include <map_fragment>', `
        vec4 base = texture2D(map, vMapUv);
        float water = smoothstep(.04, .14, base.b - base.r), lava = smoothstep(.22, .5, base.r - base.b);
        vec2 p = vMapUv * vec2(60., 130.);
        float yy = 1. - vMapUv.y; yy = yy > .9004 ? 1.8008 - yy : yy; // ниже шва двор отражён
        if (water > .01 && yy > .68) {
          float f = vMapUv.x * 95.; int i = int(min(floor(f), 94.));
          vec4 r = mix(uRiver[i], uRiver[i + 1], f - float(i));
          float across = (yy - r.x) / r.y / sqrt(1. + r.w * r.w);
          // нарисованные блики сносит по течению: два снимка сменяют друг друга, скачка не видно
          vec2 dir = vec2(1., -r.w * .4576 * (1. - vMapUv.y > .9004 ? -1. : 1.)) / sqrt(1. + r.w * r.w) * .05;
          float a = fract(uTime * .32), b = fract(uTime * .32 + .5);
          vec4 A = texture2D(map, vMapUv - dir * (a - .5)), B = texture2D(map, vMapUv - dir * (b - .5));
          A = mix(base, A, smoothstep(.04, .12, A.b - A.r)); B = mix(base, B, smoothstep(.04, .12, B.b - B.r));
          base = mix(base, mix(A, B, abs(a - .5) * 2.), water);
          vec3 w = flow(r.z * .8, across, 0., uTime * .55);
          base.rgb *= 1. + water * w.z * .26; base.rgb += water * vec3(.30, .62, .66) * w.x * .26;
        }
        base.rgb *= 1. + lava * .4 * sin(uTime * 1.4 + p.x * .25 + p.y * .2);
        diffuseColor *= base;`);
    };
    return m;
  }

  resize(aspect: number) {
    const { w, h } = LAYOUT, visible = Math.max(h, w / aspect);
    this.camera.aspect = aspect;
    this.camera.position.z = visible / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
    this.camera.updateProjectionMatrix();
    // картина закрывает экран целиком, на широком — по центру с тёмными полями из размытого двора
    const img = tex('menu').image as HTMLImageElement, r = img.width / img.height, tall = Math.max(visible, Math.min(visible * aspect, visible * 0.6) / r) * 1.03;
    this.gate.scale.set(tall * r, tall, 1);
  }

  flash(x: number, y: number, color: number, power: number) {
    this.light.position.set(x, y, 170); this.light.color.set(color); this.power.v = power * 0.95; this.power.t = power * 0.5;
  }
  calm() { this.dim.t = 1; this.power.t = 0; }
  dark() { this.dim.t = DIM; }

  step(dt: number, t: number) {
    this.time.value = t;
    this.menu.step(dt); this.gate.material.uniforms.a.value = Math.min(1, this.menu.v); this.veil.material.opacity = Math.max(0, Math.min(1, this.menu.v)); this.gate.visible = this.veil.visible = this.menu.v > 0.01;
    this.dim.step(dt); this.power.step(dt); this.shake.step(dt);
    for (const p of Object.values(this.props)) p.step(dt);
    for (const [p, m] of this.venoms) m.color.setScalar(Math.max(0, Math.min(1, p.show.v)) * (0.75 + 0.25 * Math.sin(t * 2.6)));
    this.turnSide.step(dt);
    const s = this.turnSide.v, m = this.turnGlow.material;
    this.turnGlow.position.set(0, wy(LAYOUT.midY) - s * 62, 1); m.color.set(s > 0 ? 0x1fae9f : 0xc2491a).multiplyScalar(Math.min(1, Math.abs(s)) * (0.62 + 0.1 * Math.sin(t * 2)));
    this.ambient.intensity = Math.PI * this.dim.v;
    this.light.intensity = Math.max(0, this.power.v) * (1 + 0.08 * Math.sin(t * 31));
    this.camera.position.x = this.shake.v; this.camera.position.y = this.shake.v * 0.6;
  }
}

