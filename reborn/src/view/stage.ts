import * as THREE from 'three';
import { DIM, isWide, LAYOUT, setLayout } from '../data/tuning';
import { tex } from './assets';
import { RIVER, RIVER_WIDE, STAIRS, STAIRS_WIDE } from '../data/water';
import { Spring } from './spring';
import { FLOW } from './water';

/** Пиксели эталона → мир: x вправо, y вверх, z к игроку. */
export const wx = (x: number) => x - LAYOUT.w / 2;
export const wy = (y: number) => LAYOUT.h / 2 - y;

/** Высота солнца на широкой картине меню, доля снизу. */
const SUN_WIDE = 0.64;

export class Prop {
  scale = new Spring(1, 320, 13); turn = new Spring(0, 120, 11); show = new Spring(1);
  constructor(public mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshLambertMaterial>, public w: number, public h: number) {}
  move(x: number, y: number, size: number) { this.w *= size / this.h; this.h = size; this.mesh.position.set(wx(x), wy(y), 2); }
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
  private gates = [this.gate('menu', STAIRS, 0.56), this.gate('menu_wide', STAIRS_WIDE, SUN_WIDE)];
  private wide = false;
  private boards: Record<string, THREE.Material>;
  private board: THREE.Mesh; private far: THREE.Mesh;
  private gate(art: string, stairs: typeof STAIRS, sunY: number) { const img = tex(art).image as HTMLImageElement; return new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: { .../* каждый ручей — своё русло */ Object.fromEntries(stairs.map((s, i) => [`path${i}`, { value: s.points }])), map: { value: tex(art) }, t: this.time, a: { value: 1 } }, transparent: true, depthTest: false,
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D map; uniform float t,a; varying vec2 v; ${FLOW}
      ${stairs.map((_, n) => `uniform vec4 path${n}[96]; vec4 bed${n}(float k){ float f=clamp(k,0.,1.)*95.; int i=int(min(floor(f),94.)); return mix(path${n}[i],path${n}[i+1],f-float(i)); }`).join('\n')}
      void main(){ vec3 b=texture2D(map,v).rgb; float warm=smoothstep(.2,.5,b.r-b.b);
        vec2 p=v*vec2(50.,90.);
        ${stairs.map((s, n) => `{ float k=(1.-v.y-${s.from.toFixed(4)})/${(s.to - s.from).toFixed(4)};
        if(k>0.&&k<1.){
          vec4 r=bed${n}(k), up=bed${n}(k-.022); float across=(v.x-r.x)/r.y;
          float water=smoothstep(.012,.06,b.g-b.r)*smoothstep(1.16,.94,abs(across))*smoothstep(0.,.02,k)*smoothstep(1.,.97,k);
          vec3 f=flow(r.z,across,r.w,t); float base=clamp((up.w-r.w)*2.2,0.,1.);
          b*=1.+water*f.z*.34;
          b+=water*(vec3(.36,.74,.70)*f.x*mix(.34,.62,r.w)+vec3(.62,.86,.84)*f.y*base*.75);
        } }`).join('\n')}
        float sun=smoothstep(.42,0.,length((v-vec2(.5,${sunY.toFixed(3)}))*vec2(${Math.max(1, img.width / img.height).toFixed(3)},${Math.max(1, img.height / img.width).toFixed(3)})));
        b*=1.+warm*.16*sin(t*1.3+p.x*.2)+sun*(.1+.1*sin(t*.9));
        gl_FragColor=vec4(b,a);
        #include <colorspace_fragment>
      }`,
  })); }
  private venoms: [Prop, THREE.MeshBasicMaterial][] = [];
  /** Свет у солнечных часов: чья половина горит, того и ход. */
  turnGlow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex('pool'), blending: THREE.AdditiveBlending, transparent: true, depthTest: false }));
  turnSide = new Spring(0, 40, 11);
  /** Игра по сети: вокруг солнечных часов догорает время хода. k — сколько осталось, от 1 до 0; null — партия без часов. */
  fuse: { k: number; mine: boolean } | null = null;
  private ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { k: { value: 1 }, a: { value: 0 }, t: this.time, c: { value: new THREE.Color() } }, transparent: true, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float k,a,t; uniform vec3 c; varying vec2 v; void main(){ float r=length(v), g=fract(atan(v.x,v.y)/6.28318+1.);
      float line=smoothstep(.07,.0,abs(r-.8)), halo=smoothstep(.2,0.,abs(r-.8))*.35, on=smoothstep(k+.006,k-.006,g), tip=smoothstep(.05,0.,abs(g-k))*smoothstep(.24,0.,abs(r-.8))*step(.004,k);
      gl_FragColor=vec4((c*(line+halo)*on+(c*.6+.5)*tip*(.8+.2*sin(t*17.)))*a,1.);
      #include <colorspace_fragment>
    }` }));

  constructor() {
    this.boards = { board: this.boardMaterial('board', RIVER), board_wide: this.boardMaterial('board_wide', RIVER_WIDE) };
    const far = this.far = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex('board_far'), color: 0x555555, depthTest: false }));
    far.renderOrder = -10;
    const board = this.board = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.boards.board);
    board.renderOrder = -5;
    for (const g of this.gates) g.renderOrder = 3500; this.veil.renderOrder = 3499; this.scene.add(this.veil, ...this.gates);
    this.light.position.set(0, 0, 160);
    this.scene.add(far, board, this.ambient, this.light);
    for (const [name, x, y, size] of LAYOUT.props) this.addProp(name, name, x, y, size);
    this.turnGlow.renderOrder = 0; this.ring.renderOrder = 2; this.scene.add(this.turnGlow, this.ring);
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
  private boardMaterial(art: string, { points, top, seam, ratio }: typeof RIVER) {
    const S = seam.toFixed(4), fold = (2 * seam).toFixed(4), m = new THREE.MeshLambertMaterial({ map: tex(art), normalMap: tex(`${art}_n`), depthTest: false });
    m.onBeforeCompile = (s) => {
      s.uniforms.uTime = this.time; s.uniforms.uRiver = { value: points };
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec4 uRiver[96];' + FLOW).replace('#include <map_fragment>', `
        vec4 base = texture2D(map, vMapUv);
        float water = smoothstep(.04, .14, base.b - base.r), lava = smoothstep(.22, .5, base.r - base.b);
        vec2 p = vMapUv * vec2(60., 130.);
        float yy = 1. - vMapUv.y; yy = yy > ${S} ? ${fold} - yy : yy; // ниже шва двор отражён
        if (water > .01 && yy > ${top.toFixed(3)}) {
          float f = vMapUv.x * 95.; int i = int(min(floor(f), 94.));
          vec4 r = mix(uRiver[i], uRiver[i + 1], f - float(i));
          float across = (yy - r.x) / r.y / sqrt(1. + r.w * r.w);
          // нарисованные блики сносит по течению: два снимка сменяют друг друга, скачка не видно
          vec2 dir = vec2(1., -r.w * ${ratio.toFixed(4)} * (1. - vMapUv.y > ${S} ? -1. : 1.)) / sqrt(1. + r.w * r.w) * .05;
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

  /** true — экран повернули, стол сменил раскладку. */
  resize(aspect: number) {
    const turned = isWide(aspect) !== this.wide; if (turned) setLayout(this.wide = !this.wide);
    const B = LAYOUT.board, G = LAYOUT.turnGlow; this.board.material = this.boards[B.art]; this.board.scale.set(B.w, B.h, 1); this.far.scale.set(Math.max(B.h * 2.4, B.w * 1.5), Math.max(B.h * 1.25, B.w), 1); this.turnGlow.scale.set(G.w, G.h, 1);
    if (turned) for (const [name, x, y, size] of LAYOUT.props) this.props[name].move(x, y, size);
    const { w, h } = LAYOUT, visible = Math.max(h, w / aspect);
    this.camera.aspect = aspect;
    this.camera.position.z = visible / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
    this.camera.updateProjectionMatrix();
    // картина меню закрывает экран целиком
    for (const g of this.gates) { const img = g.material.uniforms.map.value.image as HTMLImageElement, r = img.width / img.height, tall = Math.max(visible, (visible * aspect) / r) * 1.03; g.scale.set(tall * r, tall, 1); }
    return turned;
  }

  flash(x: number, y: number, color: number, power: number) {
    this.light.position.set(x, y, 170); this.light.color.set(color); this.power.v = power * 0.95; this.power.t = power * 0.5;
  }
  calm() { this.dim.t = 1; this.power.t = 0; }
  dark() { this.dim.t = DIM; }

  step(dt: number, t: number) {
    this.time.value = t;
    this.menu.step(dt); for (const [i, g] of this.gates.entries()) { g.material.uniforms.a.value = Math.min(1, this.menu.v); g.visible = this.menu.v > 0.01 && this.wide === (i === 1); } this.veil.material.opacity = Math.max(0, Math.min(1, this.menu.v)); this.veil.visible = this.menu.v > 0.01;
    this.dim.step(dt); this.power.step(dt); this.shake.step(dt);
    for (const p of Object.values(this.props)) p.step(dt);
    for (const [p, m] of this.venoms) m.color.setScalar(Math.max(0, Math.min(1, p.show.v)) * (0.75 + 0.25 * Math.sin(t * 2.6)));
    this.turnSide.step(dt);
    const s = this.turnSide.v, m = this.turnGlow.material;
    this.turnGlow.position.set(0, wy(LAYOUT.turnGlow.y) - s * LAYOUT.turnGlow.shift, 1); m.color.set(s > 0 ? 0x1fae9f : 0xc2491a).multiplyScalar(Math.min(1, Math.abs(s)) * (0.62 + 0.1 * Math.sin(t * 2)) * LAYOUT.turnGlow.power);
    const f = this.fuse, u = this.ring.material.uniforms, dial = this.props.sundial, last = f && f.k < 1 / 6;
    u.a.value += ((f ? this.dim.v * (last ? 0.75 + 0.25 * Math.sin(t * 9) : 1) : 0) - u.a.value) * Math.min(1, dt * 8); this.ring.visible = u.a.value > 0.01;
    if (f) { u.k.value = f.k; (u.c.value as THREE.Color).set(last ? 0xff4a1a : f.mine ? 0x3ce6dc : 0xff8a3a); }
    this.ring.position.copy(dial.mesh.position); this.ring.scale.setScalar(dial.h * 1.42);
    this.ambient.intensity = Math.PI * this.dim.v;
    this.light.intensity = Math.max(0, this.power.v) * (1 + 0.08 * Math.sin(t * 31));
    this.camera.position.x = this.shake.v; this.camera.position.y = this.shake.v * 0.6;
  }
}

