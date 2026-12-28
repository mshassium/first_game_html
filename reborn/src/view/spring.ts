import { SPRING } from '../data/tuning';

export class Spring {
  v: number; t: number; d = 0; readonly soft: number;
  constructor(v: number, public k = SPRING.k, public c = SPRING.c) { this.v = this.t = v; this.soft = c; }
  step(dt: number) { this.d += ((this.t - this.v) * this.k - this.d * this.c) * dt; this.v += this.d * dt; }
  set(v: number) { this.v = this.t = v; this.d = 0; }
}
