import * as THREE from 'three';
import { GLOW, Letter } from '../data/tuning';
import { tex } from './assets';
import { Spring } from './spring';

const ASPECT = 400 / 572;
const plane = new THREE.PlaneGeometry(ASPECT, 1);
const shadowPlane = new THREE.PlaneGeometry(ASPECT * 1.72, 1.45);

/** Две половины карты для удара S: разрез от левого низа к правому верху. */
function half(upper: boolean) {
  const a = ASPECT / 2, g = new THREE.BufferGeometry();
  const p = upper ? [-a, -0.32, a, 0.32, a, 0.5, -a, 0.5] : [-a, -0.5, a, -0.5, a, 0.32, -a, -0.32];
  const pos: number[] = [], uv: number[] = [], n: number[] = [];
  for (let i = 0; i < 8; i += 2) { pos.push(p[i], p[i + 1], 0); uv.push(p[i] / ASPECT + 0.5, p[i + 1] + 0.5); n.push(0, 0, 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}
const halves = [half(true), half(false)];

export class CardView {
  group = new THREE.Group();
  x: Spring; y: Spring; z = new Spring(0, 200, 24); size: Spring; roll = new Spring(0); flip = new Spring(1, 90, 15);
  /** В руке карта жёсткая: ни наклона, ни отдачи пружин (решение Rail). Наклон остаётся только в полёте. */
  calm = false;
  glow = new Spring(GLOW.rest, 110, 18); focus = new Spring(0, 110, 20); fade = new Spring(1, 120, 22);
  /** Порядок в слое; активная карта всегда выше стола. */
  order = 10;
  cut = 0;
  /** Карты внутри колоды тени не дают: иначе тени складываются в чёрное пятно. */
  castsShadow = true;
  private front: THREE.MeshLambertMaterial;
  private back = new THREE.MeshLambertMaterial({ map: tex('back'), transparent: true, depthTest: false });
  private edge = new THREE.MeshLambertMaterial({ map: tex('back'), color: 0x1c1712, transparent: true, depthTest: false });
  private shadow = new THREE.MeshBasicMaterial({ map: tex('shadow'), transparent: true, depthTest: false });
  private faces: THREE.Mesh[]; private backMesh: THREE.Mesh; private edgeMesh: THREE.Mesh; private shadowMesh: THREE.Mesh;

  constructor(public letter: Letter, x: number, y: number, size: number, up = true) {
    this.x = new Spring(x, 170, 21); this.y = new Spring(y, 170, 21); this.size = new Spring(size, 190, 20); this.flip.set(up ? 1 : -1);
    this.front = new THREE.MeshLambertMaterial({ map: tex(`card_${letter}`), normalMap: tex(`card_${letter}_n`), emissiveMap: tex(`card_${letter}_g`), emissive: 0xffffff, transparent: true, depthTest: false });
    this.faces = [plane, ...halves].map((g) => new THREE.Mesh(g, this.front));
    this.backMesh = new THREE.Mesh(plane, this.back); this.backMesh.rotation.y = Math.PI;
    this.edge.side = THREE.DoubleSide;
    this.edgeMesh = new THREE.Mesh(plane, this.edge);
    this.shadowMesh = new THREE.Mesh(shadowPlane, this.shadow);
    this.group.add(this.edgeMesh, ...this.faces, this.backMesh);
  }
  addTo(s: THREE.Scene) { s.add(this.shadowMesh, this.group); }
  remove() { this.shadowMesh.removeFromParent(); this.group.removeFromParent(); for (const m of [this.front, this.back, this.edge, this.shadow]) m.dispose(); }

  step(dt: number, dim: number) {
    for (const s of [this.x, this.y, this.z, this.size, this.roll, this.flip, this.glow, this.focus, this.fade]) s.step(dt);
    const lean = this.calm ? 0 : 1; for (const s of [this.x, this.y, this.z, this.size, this.roll]) s.c = this.calm ? 2.1 * Math.sqrt(s.k) : s.soft;
    const h = this.size.v, lift = Math.max(0, this.z.v), a = Math.max(0, Math.min(1, this.fade.v));
    // карта в полёте клонится против движения
    const ry = Math.max(-0.7, Math.min(0.7, this.x.d * 0.00032)) * lean, rx = Math.max(-0.7, Math.min(0.7, -this.y.d * 0.0003)) * lean;
    const turn = ((1 - Math.max(-1.15, Math.min(1.15, this.flip.v))) * Math.PI) / 2;
    this.group.position.set(this.x.v, this.y.v, lift); this.group.scale.setScalar(h); this.group.rotation.set(rx, ry + turn, this.roll.v);
    const up = Math.cos(ry + turn) > 0;
    this.edgeMesh.position.z = up ? -0.022 : 0.022;
    const whole = this.cut === 0;
    this.faces[0].visible = up && whole; this.faces[1].visible = this.faces[2].visible = up && !whole; this.backMesh.visible = !up; this.edgeMesh.visible = whole && lift > 14; // толщина видна только у поднятой карты
    this.faces[1].position.set(-this.cut * 0.2, this.cut * 0.3, 0); this.faces[1].rotation.z = this.cut * 0.22;
    this.faces[2].position.set(this.cut * 0.2, -this.cut * 0.3, 0); this.faces[2].rotation.z = -this.cut * 0.3;
    // стол гаснет, а действующая карта остаётся в свету
    const lit = 1 + (1 / dim - 1) * Math.max(0, this.focus.v);
    this.front.color.setScalar(lit); this.back.color.setScalar(lit);
    this.front.emissiveIntensity = Math.max(0, this.glow.v) * (0.55 + 0.45 * Math.min(1, dim + this.focus.v));
    this.front.opacity = this.back.opacity = this.edge.opacity = a;
    this.shadowMesh.position.set(this.x.v + lift * 0.1, this.y.v - 7 - lift * 0.32, 1); this.shadowMesh.rotation.z = this.roll.v;
    this.shadowMesh.scale.set(h * Math.max(0.05, Math.abs(Math.cos(turn))) * (1 + lift * 0.0009), h * (1 + lift * 0.0009), 1);
    this.shadow.opacity = a * Math.max(0.25, 0.6 - lift * 0.0014) * (whole ? 1 : 0.3);
    this.shadowMesh.visible = this.castsShadow;
    const o = this.order * 4;
    this.shadowMesh.renderOrder = o; this.edgeMesh.renderOrder = o + 1; for (const f of this.faces) f.renderOrder = o + 2; this.backMesh.renderOrder = o + 2;
  }
}
