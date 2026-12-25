import * as THREE from 'three';

const PARTICLE_VERT = /* glsl */ `
  attribute float aSize;
  attribute vec4 aColor;
  uniform float uPixelRatio;
  varying vec4 vColor;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (270.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  varying vec4 vColor;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float soft = smoothstep(0.5, 0.06, d);
    float core = smoothstep(0.26, 0.0, d);
    float a = vColor.a * soft;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb + core * 0.25, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

class ParticlePool {
  constructor(scene, max, blending) {
    this.max = max;
    this.particles = [];
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 4);
    this.size = new Float32Array(max);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 4));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setDrawRange(0, 0);
    this.material = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      uniforms: { uPixelRatio: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending,
      toneMapped: false,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 12;
    scene.add(this.points);
    this.geo = geo;
  }

  spawn(p) {
    if (this.particles.length >= this.max) this.particles.shift();
    this.particles.push(p);
  }

  update(dt) {
    const arr = this.particles;
    let write = 0;
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      p.life -= dt;
      if (p.life <= 0) continue;
      const t = 1 - p.life / p.maxLife;
      const dragF = Math.exp(-p.drag * dt);
      p.vx *= dragF;
      p.vy = p.vy * dragF + p.gravity * dt;
      p.vz *= dragF;
      p.x += p.vx * dt + (p.orbit ? Math.cos(p.phase + p.life * 7) * p.orbit * dt : 0);
      p.y += p.vy * dt;
      p.z += p.vz * dt + (p.orbit ? Math.sin(p.phase + p.life * 7) * p.orbit * dt : 0);
      if (p.floor !== undefined && p.y < p.floor) {
        p.y = p.floor;
        p.vy *= -0.36;
      }
      arr[write] = p;
      const out = write * 3;
      const c = write * 4;
      this.pos[out] = p.x;
      this.pos[out + 1] = p.y;
      this.pos[out + 2] = p.z;
      const cr = p.r0 + (p.r1 - p.r0) * t;
      const cg = p.g0 + (p.g1 - p.g0) * t;
      const cb = p.b0 + (p.b1 - p.b0) * t;
      this.col[c] = cr;
      this.col[c + 1] = cg;
      this.col[c + 2] = cb;
      const fade = p.fadeIn > 0 ? Math.min(1, t / p.fadeIn) : 1;
      this.col[c + 3] = p.a0 * (1 - t) * (p.aCurve === 'in' ? (1 - t) : 1) * fade;
      this.size[write] = p.s0 + (p.s1 - p.s0) * t;
      write++;
    }
    arr.length = write;
    this.geo.setDrawRange(0, write);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }
}

const _c0 = new THREE.Color();
const _c1 = new THREE.Color();

export class FxSystem {
  constructor(scene) {
    this.scene = scene;
    this.sparks = new ParticlePool(scene, 520, THREE.AdditiveBlending);
    this.smoke = new ParticlePool(scene, 180, THREE.NormalBlending);
    this.rings = [];
    this.slashes = [];
    this.ringPool = [];
    this.group = new THREE.Group();
    scene.add(this.group);
  }

  setPixelRatio(pr) {
    this.sparks.material.uniforms.uPixelRatio.value = pr;
    this.smoke.material.uniforms.uPixelRatio.value = pr;
  }

  /** Bright additive spark burst. */
  sparkBurst(pos, opts = {}) {
    const {
      count = 12,
      color = 0x7df9ff,
      color2 = color,
      speed = 5,
      speedVar = 0.6,
      size = 0.34,
      sizeVar = 0.5,
      life = 0.5,
      lifeVar = 0.4,
      gravity = -9,
      drag = 2.2,
      up = 0.6,
      radius = 0.15,
      dir = null,
      spread = 1,
      floor = 0.04,
      fadeIn = 0.08,
    } = opts;
    _c0.set(color);
    _c1.set(color2);
    for (let i = 0; i < count; i++) {
      let dx, dy, dz;
      if (dir) {
        dx = dir.x + (Math.random() - 0.5) * spread * 2;
        dy = dir.y + (Math.random() - 0.5) * spread * 2 + up * 0.35;
        dz = dir.z + (Math.random() - 0.5) * spread * 2;
      } else {
        const a = Math.random() * Math.PI * 2;
        const el = (Math.random() - 0.25) * spread;
        dx = Math.cos(a) * (1 - Math.abs(el) * 0.4);
        dy = up + el;
        dz = Math.sin(a) * (1 - Math.abs(el) * 0.4);
      }
      const l = Math.hypot(dx, dy, dz) || 1;
      const sp = speed * (1 - speedVar * Math.random());
      const lf = life * (1 - lifeVar * Math.random());
      const k = 0.15 + Math.random() * 0.85;
      this.sparks.spawn({
        x: pos.x + (Math.random() - 0.5) * radius * 2,
        y: pos.y + (Math.random() - 0.5) * radius * 2,
        z: pos.z + (Math.random() - 0.5) * radius * 2,
        vx: (dx / l) * sp,
        vy: (dy / l) * sp,
        vz: (dz / l) * sp,
        gravity,
        drag,
        life: lf,
        maxLife: lf,
        s0: size * (1 + Math.random() * sizeVar),
        s1: size * 0.15,
        r0: THREE.MathUtils.lerp(_c0.r, _c1.r, k),
        g0: THREE.MathUtils.lerp(_c0.g, _c1.g, k),
        b0: THREE.MathUtils.lerp(_c0.b, _c1.b, k),
        r1: _c1.r * 0.7,
        g1: _c1.g * 0.7,
        b1: _c1.b * 0.7,
        a0: 1,
        fadeIn,
        floor,
      });
    }
  }

  /** Soft normal-blended dust/smoke puff. */
  puff(pos, opts = {}) {
    const {
      count = 6,
      color = 0xc8b8cf,
      color2 = 0x8f86aa,
      speed = 1.6,
      size = 1.0,
      life = 0.7,
      up = 0.5,
      radius = 0.25,
      gravity = 0.35,
      drag = 2.8,
      alpha = 0.34,
      spread = 1,
      dir = null,
    } = opts;
    _c0.set(color);
    _c1.set(color2);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const dx = dir ? dir.x + (Math.random() - 0.5) * 1.2 * spread : Math.cos(a) * spread;
      const dz = dir ? dir.z + (Math.random() - 0.5) * 1.2 * spread : Math.sin(a) * spread;
      const sp = speed * (0.5 + Math.random() * 0.6);
      const lf = life * (0.7 + Math.random() * 0.6);
      const k = Math.random();
      this.smoke.spawn({
        x: pos.x + (Math.random() - 0.5) * radius * 2,
        y: pos.y + Math.random() * 0.2,
        z: pos.z + (Math.random() - 0.5) * radius * 2,
        vx: dx * sp,
        vy: up * (0.5 + Math.random()) * speed * 0.6,
        vz: dz * sp,
        gravity,
        drag,
        life: lf,
        maxLife: lf,
        s0: size * (0.5 + Math.random() * 0.35),
        s1: size * (1.25 + Math.random() * 0.55),
        r0: THREE.MathUtils.lerp(_c0.r, _c1.r, k),
        g0: THREE.MathUtils.lerp(_c0.g, _c1.g, k),
        b0: THREE.MathUtils.lerp(_c0.b, _c1.b, k),
        r1: _c1.r,
        g1: _c1.g,
        b1: _c1.b,
        a0: alpha,
        fadeIn: 0.16,
      });
    }
  }

  /** Expanding ground ring telegraph / impact wave. */
  ring(pos, opts = {}) {
    const {
      color = 0xff5b9d,
      from = 0.25,
      to = 2.4,
      duration = 0.45,
      opacity = 0.85,
      height = 0.06,
      thickness = 0.14,
      delay = 0,
      fadeIn = 0,
      ease = 'out',
      vertical = false,
    } = opts;
    let obj = this.ringPool.pop();
    if (!obj) {
      const geo = new THREE.RingGeometry(1 - 0.14, 1, 64);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      obj = new THREE.Mesh(geo, mat);
      obj.renderOrder = 8;
    }
    obj.geometry.dispose();
    obj.geometry = new THREE.RingGeometry(Math.max(0.01, 1 - thickness), 1, 64);
    obj.material.color.set(color);
    obj.material.opacity = 0;
    obj.position.set(pos.x, height, pos.z);
    obj.rotation.set(vertical ? Math.PI / 2 : -Math.PI / 2, 0, 0);
    obj.scale.setScalar(from);
    obj.visible = delay <= 0;
    this.group.add(obj);
    const entry = { mesh: obj, age: -delay, dur: duration, from, to, opacity, fadeIn, ease };
    this.rings.push(entry);
    return entry;
  }

  /** Katana-style luminous slash crescent. */
  slash(pos, facing, combo = 0, color = 0x7df9ff) {
    const finisher = combo === 2;
    const outer = finisher ? 3.65 : combo === 1 ? 3.3 : 3.15;
    const inner = finisher ? 0.7 : 0.9;
    const thetaLength = finisher ? Math.PI * 2 : 2.55;
    const thetaStart = finisher ? -Math.PI : Math.PI / 2 - thetaLength / 2;
    const geo = new THREE.RingGeometry(inner, outer, finisher ? 64 : 36, 2, thetaStart, thetaLength);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColorA: { value: new THREE.Color(finisher ? 0xffd68a : color) },
        uColorB: { value: new THREE.Color(0xffffff) },
        uOpacity: { value: 1 },
        uInner: { value: inner / outer },
        uStart: { value: thetaStart },
        uLength: { value: thetaLength },
        uArcFade: { value: finisher ? 0 : 1 },
        uProgress: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec2 vUv;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uOpacity;
        uniform float uInner;
        uniform float uStart;
        uniform float uLength;
        uniform float uArcFade;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float ang = atan(p.y, p.x);
          float t = clamp((ang - uStart) / uLength, 0.0, 1.0);
          float band = smoothstep(uInner, uInner + 0.22, r) * (1.0 - smoothstep(0.8, 1.0, r));
          float innerEdge = 1.0 - smoothstep(uInner, uInner + 0.12, r);
          float trail = mix(1.0, smoothstep(0.0, 0.1, t) * (1.0 - smoothstep(0.58, 1.0, t) * 0.82), uArcFade);
          float hot = (1.0 - smoothstep(0.82, 0.99, r)) * smoothstep(0.72, 0.97, r);
          float a = band * trail * uOpacity;
          a += hot * trail * uOpacity * 1.2;
          a += innerEdge * 0.65 * uOpacity * trail;
          vec3 col = mix(uColorA, uColorB, smoothstep(0.45, 1.0, r)) + hot * 0.8;
          gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(pos.x, 1.12, pos.z);
    mesh.renderOrder = 9;
    const holder = new THREE.Group();
    holder.position.set(0, 0, 0);
    holder.rotation.y = facing;
    holder.add(mesh);
    this.group.add(holder);
    this.slashes.push({
      holder,
      mesh,
      mat,
      age: 0,
      dur: finisher ? 0.36 : 0.26,
      dir: combo === 1 ? -1 : 1,
      spin: finisher ? Math.PI * 1.6 : 1.0,
    });
  }

  /** Quick icy impact flash at a point. */
  impact(pos, color = 0x7df9ff, power = 1) {
    this.sparkBurst(pos, { count: Math.round(10 * power), color, color2: 0xffffff, speed: 6 * power, size: 0.3, life: 0.32, gravity: -12, drag: 3.4, up: 0.4, radius: 0.15 });
    this.sparkBurst(pos, { count: Math.round(4 * power), color: 0xffe2a3, color2: 0xff6d6d, speed: 4 * power, size: 0.24, life: 0.26, gravity: -16, drag: 3, up: 0.3, radius: 0.1 });
  }

  /** Layered transformation / boss-phase shockwave: ground + vertical rings, sparks & dust. */
  shockwave(pos, opts = {}) {
    const { color = 0xffc04a, color2 = 0xffffff, power = 1, vertical = true } = opts;
    const p = power;
    this.ring(pos, { color, from: 0.35, to: 4.8 * p, duration: 0.52, thickness: 0.09, opacity: 0.95, ease: 'out', height: 0.058 });
    this.ring(pos, { color: color2, from: 0.2, to: 3.1 * p, duration: 0.38, thickness: 0.2, opacity: 0.85, ease: 'out', height: 0.064 });
    this.ring(pos, { color, from: 4.5 * p, to: 0.7, duration: 0.46, thickness: 0.045, opacity: 0.62, ease: 'in', height: 0.068 });
    if (vertical) {
      this.ring(pos, { color: color2, from: 0.4, to: 3.5 * p, duration: 0.42, thickness: 0.06, opacity: 0.72, ease: 'out', height: 1.15, vertical: true });
    }
    this.sparkBurst({ x: pos.x, y: 1.2, z: pos.z }, { count: Math.round(26 * p), color, color2, speed: 8.5 * p, size: 0.4, life: 0.7, gravity: -4.5, up: 1.0, radius: 0.6 });
    this.sparkBurst({ x: pos.x, y: 0.45, z: pos.z }, { count: Math.round(14 * p), color: color2, color2: color, speed: 5.2 * p, size: 0.3, life: 0.6, gravity: -1.2, up: 0.2, radius: 0.45 });
    this.puff(pos, { count: Math.round(8 * p), color, color2, size: 1.3, life: 0.75, up: 0.6, radius: 0.7, alpha: 0.26, speed: 2.2 });
  }

  update(dt) {
    this.sparks.update(dt);
    this.smoke.update(dt);

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dt;
      if (r.age < 0) continue;
      r.mesh.visible = true;
      const t = Math.min(1, r.age / r.dur);
      const te = r.ease === 'in' ? t * t : 1 - Math.pow(1 - t, 2.2);
      r.mesh.scale.setScalar(r.from + (r.to - r.from) * te);
      let op = r.opacity * (1 - t) * (1 - t);
      if (r.fadeIn > 0) op = Math.min(op, r.opacity * Math.min(1, t / r.fadeIn));
      r.mesh.material.opacity = op;
      if (t >= 1) {
        r.mesh.visible = false;
        this.group.remove(r.mesh);
        this.ringPool.push(r.mesh);
        this.rings.splice(i, 1);
      }
    }

    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.age += dt;
      const t = Math.min(1, s.age / s.dur);
      const e = 1 - Math.pow(1 - t, 2);
      s.mat.uniforms.uProgress.value = t;
      s.mat.uniforms.uOpacity.value = Math.pow(1 - t, 1.4) * (t < 0.12 ? t / 0.12 : 1);
      s.holder.rotation.y += s.dir * dt * s.spin * (1 - t * 0.4) * 6.2;
      s.mesh.scale.setScalar(0.78 + e * 0.26);
      s.mesh.position.y = 1.12 + Math.sin(t * Math.PI) * 0.07;
      if (t >= 1) {
        this.group.remove(s.holder);
        s.mesh.geometry.dispose();
        s.mat.dispose();
        this.slashes.splice(i, 1);
      }
    }
  }

  clear() {
    this.sparks.particles.length = 0;
    this.smoke.particles.length = 0;
    this.sparks.geo.setDrawRange(0, 0);
    this.smoke.geo.setDrawRange(0, 0);
    for (const r of this.rings) {
      r.mesh.visible = false;
      this.group.remove(r.mesh);
      this.ringPool.push(r.mesh);
    }
    this.rings.length = 0;
    for (const s of this.slashes) {
      this.group.remove(s.holder);
      s.mesh.geometry.dispose();
      s.mat.dispose();
    }
    this.slashes.length = 0;
  }
}
