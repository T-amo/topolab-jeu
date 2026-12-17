/* La 3D de TopoLab : ville, pièces, local. Source remise en forme depuis la version compilée. */
import {
  Box3,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Fog,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  Quaternion,
  Raycaster,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  Shape,
  SphereGeometry,
  TetrahedronGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { hiver } from './hiver.js';
import { train } from './train.js';
window.makeG3 = function (i) {
  let t = (g) => new Color(g),
    e = (g, M, w) => new Vector3(g, M, w),
    n = () => matchMedia('(prefers-reduced-motion:reduce)').matches,
    force = !1,
    minuit = !1,
    s = () => {
      if (force) return !0;
      let g = document.documentElement.dataset.theme;
      return g ? g === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    },
    r = new WebGLRenderer({ antialias: !0, powerPreference: 'high-performance' }),
    o = (g) => {
      try {
        return localStorage.getItem(g);
      } catch {
        return null;
      }
    },
    a = (g, M) => {
      try {
        localStorage.setItem(g, M);
      } catch {}
    },
    c = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 4,
    l = Math.min(devicePixelRatio || 1, c ? 1.35 : 1.6),
    h = o('topolab-leger') === '1',
    u = +o('topolab-qualite') || 1;
  (u > 0.4 && u <= 1) || (u = 1);
  let d = () => r.setPixelRatio(h ? Math.min(1, devicePixelRatio || 1) : Math.max(1, l * u));
  (d(), (r.shadowMap.enabled = !0), (r.shadowMap.type = PCFShadowMap), (r.shadowMap.autoUpdate = !1));
  let p = r.domElement;
  ((p.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'), p.setAttribute('aria-hidden', 'true'));
  let _ = document.createElement('div');
  _.className = 'labs';
  let y = new PerspectiveCamera(30, 1, 0.5, 120),
    m = new MeshLambertMaterial({ vertexColors: !0 }),
    f = new MeshBasicMaterial({ vertexColors: !0 });
  class S {
    constructor(M = 0) {
      ((this.p = []), (this.n = []), (this.c = []), (this.m = M));
    }
    add(M, w, C = 0, D = 0, $ = 0, z = 0, G = 0, k = 0) {
      ((M = M.index ? M.toNonIndexed() : M),
        M.applyMatrix4(new Matrix4().compose(e(C, D, $), new Quaternion().setFromEuler(new Euler(z, G, k)), e(1, 1, 1))),
        M.computeVertexNormals());
      let pt = M.attributes,
        Dt = t(w);
      this.m && Dt.lerp(t('#8ea3c4'), this.m);
      for (let ae = 0; ae < pt.position.array.length; ae++) (this.p.push(pt.position.array[ae]), this.n.push(pt.normal.array[ae]));
      for (let ae = 0; ae < pt.position.count; ae++) this.c.push(Dt.r, Dt.g, Dt.b);
      return (M.dispose(), this);
    }
    box(M, w, C, D, $ = 0, z = 0, G = 0, k = 0, pt = 0, Dt = 0) {
      return this.add(new BoxGeometry(M, w, C), D, $, z + w / 2, G, pt, k, Dt);
    }
    cyl(M, w, C, D, $ = 0, z = 0, G = 0, k = 14, pt = 0, Dt = 0) {
      return this.add(new CylinderGeometry(M, w, C, k), D, $, z + C / 2, G, pt, k === 4 ? Math.PI / 4 : 0, Dt);
    }
    sph(M, w, C = 0, D = 0, $ = 0, z = 1, G = 1, k = 1) {
      return this.add(new IcosahedronGeometry(M, M < 0.4 ? 1 : 2).scale(z, G, k), w, C, D, $);
    }
    roof(M, w, C, D, $, z, G, k = 0) {
      let pt = new Shape();
      return (
        pt.moveTo(-M / 2, 0),
        pt.lineTo(M / 2, 0),
        pt.lineTo(0, w),
        this.add(new ExtrudeGeometry(pt, { depth: C, bevelEnabled: !1 }).translate(0, 0, -C / 2), D, $, z, G, 0, k)
      );
    }
    mesh(M = m, w = 1) {
      let C = new BufferGeometry();
      for (let [$, z] of [
        ['position', this.p],
        ['normal', this.n],
        ['color', this.c],
      ])
        C.setAttribute($, new Float32BufferAttribute(z, 3));
      let D = new Mesh(C, M);
      return (w && (D.castShadow = D.receiveShadow = !0), D);
    }
  }
  let x = (g) => {
      (g.traverse((M) => {
        (M.geometry && M.geometry.dispose(), M.userData.own && (M.material.map && M.material.map.dispose(), M.material.dispose()), M.isInstancedMesh && M.dispose());
      }),
        g.parent && g.parent.remove(g));
    },
    A = [],
    L = 0,
    P = (g) => 1 + 2.7 * Math.pow(g - 1, 3) + 1.7 * Math.pow(g - 1, 2),
    I = (g) => 1 - Math.pow(1 - g, 3),
    X = (g) => (g < 0.5 ? 4 * g * g * g : 1 - Math.pow(-2 * g + 2, 3) / 2),
    b = (g, M, w = {}) =>
      new Promise((C) => {
        if (n()) return (M(1), R(), C());
        (A.push({ s: performance.now() + (w.wait || 0), d: g, f: M, e: w.e || I, r: C, sh: w.sh }), w.wait && M(0));
      }),
    R = () => {
      r.shadowMap.needsUpdate = !0;
    };
  function H(g, M, w) {
    let C = new HemisphereLight(w ? '#8fa6e8' : '#ffffff', w ? '#2a2f55' : '#d9c3a4', w ? 1.3 : 2),
      D = new DirectionalLight(w ? '#b9c8ff' : '#fff1d6', w ? 1.1 : 2.5);
    return (
      (D.castShadow = !0),
      D.shadow.mapSize.set(1024, 1024),
      (D.shadow.bias = -6e-4),
      (D.shadow.normalBias = 0.03),
      Object.assign(D.shadow.camera, M),
      g.add(C, D, D.target),
      (g.userData.sun = D),
      D
    );
  }
  let tt = (g) => {
    x(g.g);
    let M = g.s.userData.sun;
    M && M.dispose();
    let w = g.s.background;
    (w && w.dispose && w.dispose(), g.s.clear());
  };
  function ft(g, M, w = '#e9b48c') {
    let C = new Group(),
      D = new S();
    (D.cyl(0.1, 0.11, 0.3, '#26365e', -0.1)
      .cyl(0.1, 0.11, 0.3, '#26365e', 0.1)
      .cyl(0.17, 0.25, 0.48, g, 0, 0.28)
      .sph(0.21, w, 0, 0.95)
      .sph(0.07, w, -0.27, 0.5)
      .sph(0.07, w, 0.27, 0.5),
      M
        ? D.add(new SphereGeometry(0.23, 12, 6, 0, 6.3, 0, 1.5), M, 0, 0.98).cyl(0.15, 0.15, 0.03, M, 0, 0.98, 0.17)
        : D.add(new SphereGeometry(0.23, 12, 6, 0, 6.3, 0, 1.4), '#5a2b23', 0, 0.97, -0.03));
    let $ = D.mesh(m, 0),
      z = new Mesh(new CircleGeometry(0.3, 16), O);
    return ((z.rotation.x = -Math.PI / 2), (z.position.y = 0.015), C.add($, z), (C.body = $), C);
  }
  let O = new MeshBasicMaterial({ color: '#14264a', transparent: !0, opacity: 0.22, depthWrite: !1 }),
    W = [0, 6.6, 12.6, 18.8, 26],
    K = [3, 5.2, 5.1, 6.6, 7.6],
    et = null,
    it = 0,
    j = 0,
    at = 1,
    ot = 0,
    Mt = '',
    Q = 1,
    Md = 1;
  let Wg = []; /* wagons achetés au monde 3 */
  const MV = () => (Md === 3 ? TR : Md === 2 ? HV : null),
    place = (g) => ((et && et.W) || W)[g],
    haut = (g) => (MV() ? MV().K : K)[g],
    cle = (g) => Md + '|' + g + '|' + s() + '|' + minuit + '|' + (Md === 3 ? Wg.join() : '');
  function rt(g, M, w, C, D, $, z, G, k, pt, Dt, ae = '#fff', Ue = 0) {
    for (let qe = 0; qe < $; qe++)
      for (let ye = 0; ye < z; ye++) {
        let ke = w + (qe - ($ - 1) / 2) * G,
          Me = C + ye * k;
        Ue
          ? (g.box(0.06, Dt + 0.14, pt + 0.14, ae, D, Me - 0.07, ke), M.box(0.1, Dt, pt, '#fff', D, Me, ke))
          : (g.box(pt + 0.14, Dt + 0.14, 0.06, ae, ke, Me - 0.07, D),
            M.box(pt, Dt, 0.1, '#fff', ke, Me, D),
            g.box(0.04, Dt, 0.13, ae, ke, Me, D),
            g.box(pt, 0.04, 0.13, ae, ke, Me + Dt * 0.55, D));
      }
  }
  let wt = (g, M, w, C = 1) =>
      g
        .cyl(0.09 * C, 0.13 * C, 0.9 * C, '#6b3a2c', M, 0, w, 7)
        .sph(0.75 * C, '#2f9a62', M, 1.5 * C, w)
        .sph(0.5 * C, '#48b577', M + 0.3 * C, 1.95 * C, w + 0.2 * C),
    Ut = [
      (g, M) => {
        (g.box(3.4, 1.9, 2.8, '#f7e6c6', 0, 0.1), g.roof(4, 1.3, 3.2, '#c2403f', 0, 2, 0), g.box(2, 1.4, 0.1, '#2b3f6b', -0.35, 0.1, 1.4));
        for (let w = 0; w < 4; w++) g.box(2, 0.05, 0.14, '#5a74ad', -0.35, 0.35 + w * 0.3, 1.42);
        (M.box(0.4, 0.4, 0.1, '#fff', 1.15, 1, 1.4), g.box(1.5, 0.12, 0.5, '#8a5a3c', 2.3, 0.5, 1.2).box(0.5, 0.4, 0.4, '#ff6a2b', 2.1, 0.62, 1.2));
      },
      (g, M) => {
        (g.box(3.6, 2.9, 2.8, '#37a0ab', 0, 0.1),
          g.cyl(1.9, 2.75, 0.9, '#b23c3f', 0, 3, 0, 4),
          rt(g, M, 0, 1.95, 1.41, 3, 1, 1.05, 0, 0.6, 0.7),
          g.box(3.8, 0.12, 0.9, '#ff6a2b', 0, 1.6, 1.75, 0, 0.25),
          M.box(1.8, 1, 0.1, '#fff', -0.6, 0.35, 1.4),
          g.box(0.7, 1.4, 0.1, '#14264a', 1.1, 0.1, 1.42));
      },
      (g, M) => {
        (g.box(3.4, 4.6, 2.8, '#eef2fa', 0, 0.1),
          g.box(3.6, 0.2, 3, '#2a62c4', 0, 4.7),
          rt(g, M, 0, 1.8, 1.41, 3, 3, 1, 0.95, 0.64, 0.66, '#2a62c4'),
          rt(g, M, 0, 1.8, 1.71, 2, 3, 1, 0.95, 0.64, 0.66, '#2a62c4', 1),
          M.box(1.7, 0.95, 0.1, '#fff', -0.6, 0.3, 1.4),
          g.box(0.7, 1.2, 0.1, '#2a62c4', 1, 0.1, 1.42).box(0.9, 0.5, 0.7, '#9fb0cc', 0.7, 4.9, -0.4));
      },
      (g, M) => {
        (g.box(3.2, 6.9, 2.8, '#2a62c4', 0, 0.1),
          g.cyl(0.1, 2.4, 0.9, '#ff6a2b', 0, 7, 0, 4),
          rt(g, M, 0, 1.8, 1.41, 4, 6, 0.74, 0.86, 0.5, 0.58, '#4d83df'),
          rt(g, M, 0, 1.8, 1.61, 3, 6, 0.8, 0.86, 0.5, 0.58, '#4d83df', 1),
          M.box(2.6, 1, 0.1, '#fff', 0, 0.3, 1.4),
          g.box(0.08, 1, 0.16, '#14264a', 0, 0.3, 1.4));
      },
    ],
    Tt = [
      (g, M) => {
        (g.box(3.6, 3.3, 3, '#ffcb55', 0, 0.1), g.roof(4.4, 2.3, 3.5, '#c2403f', 0, 3.4, 0));
        let w = '#6b3228';
        for (let C of [-1.75, -0.6, 0.6, 1.75]) g.box(0.14, 1.7, 0.1, w, C, 1.7, 1.52);
        for (let C of [1.7, 2.5, 3.28]) g.box(3.6, 0.14, 0.1, w, 0, C, 1.52);
        (g.box(0.12, 1, 0.09, w, -1.2, 1.65, 1.52, 0, 0, 0.9).box(0.12, 1, 0.09, w, 1.2, 1.65, 1.52, 0, 0, -0.9),
          g.roof(3.5, 1.8, 0.06, '#ffcb55', 0, 3.42, 1.75),
          g.box(0.12, 1.7, 0.1, w, 0, 3.4, 1.78),
          rt(g, M, 0, 2.55, 1.53, 3, 1, 1.15, 0, 0.5, 0.6, w),
          M.box(0.3, 0.4, 0.1, '#fff', -0.35, 3.85, 1.78).box(0.3, 0.4, 0.1, '#fff', 0.35, 3.85, 1.78));
        for (let C = 0; C < 8; C++) g.box(0.48, 0.09, 0.95, C % 2 ? '#fff' : '#d6383f', -1.68 + C * 0.48, 1.5, 1.95, 0, 0.35);
        (M.box(2, 1, 0.1, '#fff', -0.55, 0.35, 1.5), g.box(0.75, 1.35, 0.1, w, 1.2, 0.1, 1.52));
        for (let C of [-1.4, 0.2])
          (g.cyl(0.4, 0.4, 0.05, '#fff', C, 0.6, 2.8).cyl(0.04, 0.04, 1.6, '#5a6a8a', C, 0, 2.8, 6).cyl(0.02, 0.75, 0.35, '#d6383f', C, 1.45, 2.8, 8),
            g.box(0.3, 0.35, 0.3, w, C - 0.6, 0, 2.8).box(0.3, 0.35, 0.3, w, C + 0.6, 0, 2.8));
        g.box(0.4, 0.9, 0.4, '#a3443f', 1.1, 4.2, -0.6);
      },
      (g, M) => {
        (g.box(3.8, 3.5, 3, '#4a97dd', 0, 0.1),
          g.cyl(2, 2.9, 1.2, '#44568a', 0, 3.6, 0, 4),
          g.box(4, 0.16, 3.2, '#fff', 0, 3.55),
          rt(g, M, 0, 2.25, 1.51, 3, 1, 1.1, 0, 0.6, 0.9),
          g.box(3.6, 1.75, 0.1, '#14264a', 0, 0.1, 1.5).box(2.6, 0.42, 0.16, '#d6383f', 0, 1.75, 1.56),
          M.box(1.9, 1.2, 0.1, '#fff', -0.6, 0.35, 1.53).box(0.75, 1.4, 0.1, '#fff', 1.15, 0.2, 1.53));
        for (let [w, C] of [
          [-1.1, '#d6383f'],
          [-0.5, '#ffcb55'],
          [0, '#2f9a62'],
        ])
          g.cyl(0.1, 0.22, 0.55, C, w, 0.5, 1.68, 8).sph(0.1, '#e9b48c', w, 1.17, 1.68);
        for (let w = 0; w < 8; w++) g.box(0.45, 0.08, 0.7, w % 2 ? '#fff' : '#4a97dd', -1.58 + w * 0.45, 1.62, 1.9, 0, 0.35);
        g.box(0.7, 0.35, 0.35, '#8a5a3c', 1.9, 0, 2.2).sph(0.28, '#48b577', 1.75, 0.5, 2.2).sph(0.25, '#d6383f', 2.05, 0.48, 2.2);
      },
      (g, M) => {
        g.box(4, 5.3, 3, '#f1f6f1', 0, 0.1);
        for (let w = 0; w < 5; w++) g.box(4.2, 0.12, 3.2, '#15936d', 0, 1.4 + w * 0.99);
        (rt(g, M, 0, 1.62, 1.51, 4, 4, 0.94, 0.99, 0.7, 0.64, '#15936d'),
          rt(g, M, 0, 1.62, 2.01, 3, 4, 0.94, 0.99, 0.7, 0.64, '#15936d', 1),
          M.box(2.2, 1, 0.1, '#fff', -0.5, 0.25, 1.5),
          g
            .box(0.1, 1, 0.15, '#15936d', -0.5, 0.25, 1.5)
            .box(0.8, 1.2, 0.1, '#15936d', 1.3, 0.1, 1.52)
            .box(1, 0.5, 0.8, '#9fb0cc', -1, 5.5, -0.5)
            .sph(0.4, '#48b577', 1, 5.75, 0.6)
            .sph(0.3, '#2f9a62', 1.5, 5.65, 0.8));
      },
      (g, M) => {
        (g.box(5, 0.2, 3.8, '#f4c9cd', 0, 0, 0.2).box(4.7, 0.2, 3.5, '#e9b3b9', 0, 0.2, 0.15),
          g.box(4.4, 5.4, 2.8, '#e9a7b0', 0, 0.3),
          g.box(4.8, 0.25, 3.2, '#f9dde0', 0, 5.6).roof(4.9, 1.4, 3.2, '#d58f9a', 0, 5.85, 0),
          g.roof(3.9, 1.05, 0.1, '#f4c9cd', 0, 5.95, 1.62),
          g.add(new CylinderGeometry(0.3, 0.3, 0.12, 20), '#ffcb55', 0, 6.3, 1.7, Math.PI / 2),
          rt(g, M, 0, 2.75, 1.41, 5, 3, 0.84, 0.95, 0.42, 0.62, '#f9dde0'),
          rt(g, M, 0, 2.75, 2.21, 3, 3, 0.84, 0.95, 0.42, 0.62, '#f9dde0', 1),
          g.box(4.8, 0.2, 0.9, '#f9dde0', 0, 2.2, 1.75));
        for (let w of [-2.1, -1.25, 1.25, 2.1])
          g.cyl(0.17, 0.2, 1.8, '#fdf0f1', w, 0.4, 1.95, 12).box(0.5, 0.12, 0.5, '#fdf0f1', w, 0.4, 1.95).box(0.5, 0.12, 0.5, '#fdf0f1', w, 2.1, 1.95);
        g.box(1.2, 1.5, 0.12, '#5b2336', 0, 0.4, 1.42).box(0.05, 1.5, 0.16, '#ffcb55', 0, 0.4, 1.42);
      },
    ],
    zt = document.createElement('canvas');
  ((zt.width = 2), (zt.height = 128));
  function Wt(g) {
    let M = s();
    et && tt(et);
    if (MV()) return ((et = MV().ville(g, { wag: Wg })), R());
    let w = new Scene(),
      C = new Group();
    w.add(C);
    let D = zt.getContext('2d'),
      $ = D.createLinearGradient(0, 0, 0, 128);
    ((M ? ['#14264a', '#3c4f8f'] : ['#7fd0da', '#dff5ea']).forEach((ie, Re) => $.addColorStop(Re, ie)), (D.fillStyle = $), D.fillRect(0, 0, 2, 128));
    let z = new CanvasTexture(zt);
    ((z.colorSpace = SRGBColorSpace), (w.background = z), (w.fog = new Fog(M ? '#34467f' : '#c9ecea', 26, 62)));
    let G = H(w, { left: -24, right: 24, top: 16, bottom: -12, near: 1, far: 60 }, M);
    (G.position.set(4, 17, 15), G.target.position.set(13, 0, 0), G.target.updateMatrixWorld());
    let k = new S();
    (k.box(90, 0.4, 14, M ? '#4d7a68' : '#93d19c', 13, -0.42, -7),
      k.box(90, 0.4, 3.8, '#dbe1ec', 13, -0.36, 1.7),
      k.box(90, 0.3, 4.6, '#5d6a88', 13, -0.36, 5.9),
      k.box(90, 0.4, 9, '#dbe1ec', 13, -0.36, 12.7));
    for (let ie = -16; ie < 32; ie++) k.box(0.8, 0.02, 0.1, '#fff', ie * 1.8, -0.05, 5.9);
    for (let ie of [4.4, 5.1]) k.box(90, 0.03, 0.06, '#2d3858', 13, -0.06, ie);
    for (let [ie, Re, Ye] of [
      [-3.6, 0, 1],
      [3.2, -1.2, 1.1],
      [9.7, -1, 0.9],
      [15.6, -1.2, 1.2],
      [22.4, -0.8, 1.1],
      [29.8, 0.4, 1.2],
      [32, -1, 1],
      [-6, -1, 1.2],
    ])
      wt(k, ie, Re, Ye);
    let pt = M ? '#2b3d72' : '#9fd9c9',
      Dt = M ? '#344a86' : '#b6e0dc';
    for (let [ie, Re] of [
      [-12, 9],
      [2, 7],
      [14, 10],
      [29, 8],
      [41, 10],
    ])
      k.sph(Re, pt, ie, -3.4, -22, 1.4, 0.75, 0.5);
    for (let ie = 0; ie < 15; ie++) {
      let Re = 2.6 + ((ie * 37) % 5) * 0.45,
        Ye = -13 + ie * 3.6;
      k.box(2.7, Re, 2, Dt, Ye, 0, -11).roof(3, 1.5, 2.2, M ? '#42579a' : '#8fc7c9', Ye, Re, -11);
    }
    k.box(3, 6, 3, Dt, 10, 0, -14)
      .box(1.4, 3.5, 1.4, Dt, 9.3, 6, -13.6)
      .cyl(0.02, 0.85, 4.4, M ? '#42579a' : '#8fc7c9', 9.3, 9.5, -13.6, 8);
    let ae = new S();
    for (let ie of [3.5, 9.6, 15.8, 22.3]) (k.cyl(0.05, 0.07, 2.1, '#26365e', ie, 0, 3.1, 7), ae.sph(0.17, '#fff', ie, 2.2, 3.1));
    C.add(k.mesh());
    let Ue = [];
    [Ut[g], ...Tt].forEach((ie, Re) => {
      let Ye = Re && g < Re - 1,
        Qe = new Group(),
        zn = new S(Ye ? 0.62 : 0),
        ko = new S(Ye ? 0.5 : 0);
      ie(zn, ko);
      let ql = new MeshBasicMaterial({ vertexColors: !0, color: M ? (Ye ? '#4a5f96' : '#ffd873') : Ye ? '#b3c4dc' : '#c9effa' }),
        Vo = ko.mesh(ql, 0);
      ((Vo.userData.own = 1), Qe.add(zn.mesh(), Vo));
      let Hs = new Mesh(new BoxGeometry(4.6, K[Re] + 1, 5), new MeshBasicMaterial({ visible: !1 }));
      (Hs.position.set(0, K[Re] / 2, 0.5), (Hs.userData.i = Re), Qe.add(Hs), (Qe.position.x = W[Re]), (Qe.hit = Hs), C.add(Qe), Ue.push(Qe));
    });
    let qe = new MeshBasicMaterial({ vertexColors: !0, color: M ? '#ffd873' : '#fff4cf' }),
      ye = ae.mesh(qe, 0);
    ((ye.userData.own = 1), C.add(ye));
    let ke = new S(),
      Me = new S();
    for (let ie = 0; ie < 3; ie++)
      (ke
        .box(2.5, 1.25, 1.1, '#f4f7fb', ie * 2.65, 0.25)
        .box(2.52, 0.35, 1.14, '#15936d', ie * 2.65, 0.25)
        .box(2.3, 0.1, 0.9, '#9fb0cc', ie * 2.65, 1.5),
        Me.box(2.1, 0.5, 1.16, '#fff', ie * 2.65, 0.8),
        ie && ke.box(0.2, 1.1, 0.9, '#26365e', ie * 2.65 - 1.32, 0.3));
    ke.box(0.12, 0.9, 0.95, '#26365e', 6.6, 0.55);
    let un = new Group();
    (un.add(ke.mesh(m, 0), Me.mesh(Nt(M), 0)), un.position.set(-30, 0, 4.75));
    let ii = new S();
    ii.box(1.6, 0.4, 0.8, '#ff6a2b', 0, 0.18).box(0.9, 0.38, 0.72, '#ffd9c7', -0.05, 0.56);
    for (let ie of [-0.5, 0.5]) ii.cyl(0.17, 0.17, 0.86, '#14264a', ie, -0.26, 0, 10, Math.PI / 2);
    let Vs = new Group();
    (Vs.add(ii.mesh(m, 0)), Vs.position.set(20, 0.02, 7.1));
    let Wl = [
        ['#d6383f', -3, 0.5],
        ['#2a62c4', 9, -0.4],
        ['#ffcb55', 17, 0.35],
        ['#15936d', 27, -0.5],
      ].map(([ie, Re, Ye], Qe) => {
        let zn = ft(ie, 0, ['#e9b48c', '#8a5a3c', '#f3cba5', '#b87c55'][Qe]);
        return (zn.position.set(Re, 0, 3.3 - (Qe % 2) * 0.3), (zn.v = Ye), (zn.rotation.y = Ye > 0 ? 1.5 : -1.5), C.add(zn), zn);
      }),
      Xl = [-8, 3, 13, 22, 33].map((ie, Re) => {
        let Ye = new S();
        Ye.sph(1, '#fff', 0, 0, 0, 1.3, 0.7, 0.8).sph(0.8, '#fff', 1.2, -0.1, 0, 1.2, 0.7, 0.8).sph(0.7, '#fff', -1.2, -0.15, 0, 1.2, 0.6, 0.8);
        let Qe = Ye.mesh(new MeshBasicMaterial({ color: M ? '#5a70b5' : '#fff', fog: !1 }), 0);
        return ((Qe.userData.own = 1), Qe.position.set(ie, 9.2 + (Re % 3) * 0.9, -9), C.add(Qe), Qe);
      }),
      sa = new S();
    (sa.cyl(0.16, 0.11, 0.5, '#fff', 0, 0.2, 0.3, 10).sph(0.12, '#fff', 0, 0.05, 0.32),
      sa.sph(0.55, '#ff6a2b', 0, 0.28, 0, 1, 1, 0.6).add(new ConeGeometry(0.3, 0.5, 14), '#ff6a2b', 0, -0.36, 0, Math.PI));
    let zo = sa.mesh(f, 0);
    (C.add(un, Vs, zo), (et = { s: w, g: C, G: Ue, tram: un, car: Vs, ppl: Wl, cl: Xl, mark: zo }), R());
  }
  let Nt = (g) => new MeshBasicMaterial({ color: g ? '#ffd873' : '#bfe9f5' }),
    Ot = (g) => ({ x: (g.x - 180) / 40, z: (g.y - 250) / 40 }),
    U = (g, M = '#fff', w = '#8a5a3c') => {
      g.box(1.5, 0.09, 0.85, M, 0, 0.55);
      for (let C of [-0.65, 0.65]) for (let D of [-0.32, 0.32]) g.box(0.08, 0.55, 0.08, w, C, 0, D);
    },
    mt = '#ff6a2b',
    st = {
      pir: (g, M) => {
        g.box(1, 0.42, 0.7, '#1a1140', 0, 0.02).box(1.04, 0.06, 0.74, '#4b2a86', 0, 0.2);
        for (let w of [-0.35, 0, 0.35]) g.cyl(0.03, 0.04, 0.6, '#1a1140', w, 0.42, -0.2, 6);
        M.box(0.16, 0.16, 0.04, '#ff4d5a', -0.2, 0.2, 0.36).box(0.16, 0.16, 0.04, '#ff4d5a', 0.2, 0.2, 0.36).box(0.5, 0.05, 0.04, '#ff4d5a', 0, 0.08, 0.36);
      },
      net: (g) => {
        g.sph(0.75, '#fff', 0, 1.7).sph(0.52, '#eaf6ff', 0.8, 1.55).sph(0.48, '#eaf6ff', -0.8, 1.52).sph(0.42, '#fff', 0.35, 2.05);
      },
      box: (g, M) => {
        g.box(1.3, 0.5, 0.8, '#c78a5a', 0).box(1.36, 0.07, 0.86, '#a56c42', 0, 0.5).box(1.05, 0.2, 0.62, '#2a62c4', 0, 0.6);
        for (let w of [-0.4, 0.4]) g.cyl(0.03, 0.04, 0.6, '#14264a', w, 0.75, -0.22, 7);
        for (let w of [-0.3, -0.1, 0.1]) M.box(0.09, 0.06, 0.04, w > 0 ? '#ffcb55' : '#7dffc4', w, 0.68, 0.31);
      },
      fw: (g, M) => {
        g.box(1.4, 0.35, 0.8, '#5d6a88', 0);
        for (let w = 0; w < 4; w++)
          for (let C = 0; C < 3; C++) g.box(0.4, 0.17, 0.5, (w + C) % 2 ? '#d6383f' : '#b92c35', -0.43 + C * 0.43 + (w % 2 ? 0.08 : -0.05), 0.37 + w * 0.19);
        M.box(0.24, 0.2, 0.04, '#ffcb55', 0, 0.6, 0.28);
      },
      sw: (g, M, w) => {
        g.box(1.75, 0.3, 0.75, '#5d6a88', 0)
          .box(1.8, 0.3, 0.7, w.q > 2 ? '#26365e' : w.q > 1 ? '#2a62c4' : '#15936d', 0, 0.32)
          .box(1.8, 0.06, 0.72, w.q > 2 ? mt : w.q > 1 ? '#1d4790' : '#0f7556', 0, 0.32);
        for (let C = 0; C < w.max; C++) {
          let D = 1.6 / w.max;
          g.box(D * 0.72, 0.11, 0.04, '#14264a', -0.8 + D * (C + 0.5), 0.39, 0.35);
        }
      },
      ap: (g, M, w) => {
        if (w.rep) {
          g.box(0.6, 0.75, 0.4, '#fff', 0, 0.5).box(0.5, 0.5, 0.5, '#c78a5a', 0);
          for (let C of [-0.2, 0.2]) g.cyl(0.03, 0.03, 0.4, '#14264a', C, 1.2, 0, 6);
          M.box(0.1, 0.1, 0.04, '#ffcb55', 0, 0.8, 0.2);
          return;
        }
        (w.q > 1 && g.add(new TorusGeometry(0.4, 0.05, 6, 24), w.q > 2 ? mt : '#2a62c4', 0, 1.36, 0, Math.PI / 2),
          g.cyl(0.3, 0.36, 0.08, '#5d6a88', 0).cyl(0.045, 0.045, 1.25, '#9fb0cc', 0, 0.05, 0, 8).cyl(0.42, 0.34, 0.16, '#fff', 0, 1.3, 0, 20),
          M.sph(0.07, '#37a0ff', 0, 1.49));
      },
      pc: (g, M) => {
        (U(g, '#f4e0c2'),
          g
            .box(0.95, 0.6, 0.07, '#14264a', 0, 0.78, -0.12)
            .box(0.12, 0.2, 0.08, '#5d6a88', 0, 0.62, -0.16)
            .box(0.42, 0.03, 0.26, '#5d6a88', 0, 0.64, -0.14)
            .box(0.6, 0.04, 0.2, '#e8edf6', -0.04, 0.64, 0.22)
            .box(0.11, 0.04, 0.16, '#e8edf6', 0.42, 0.64, 0.22),
          M.box(0.85, 0.5, 0.02, '#8fe3ea', 0, 0.83, -0.075)
            .box(0.4, 0.05, 0.025, '#fff', -0.16, 1.17, -0.07)
            .box(0.6, 0.05, 0.025, '#d3f7fa', -0.06, 1.05, -0.07)
            .box(0.3, 0.05, 0.025, '#ffcb55', -0.2, 0.93, -0.07));
      },
      caisse: (g, M) => {
        (g
          .box(1.5, 0.6, 0.8, '#d6383f', 0)
          .box(1.6, 0.08, 0.9, '#fff', 0, 0.6)
          .box(0.75, 0.18, 0.5, '#5d6a88', -0.1, 0.68)
          .box(0.62, 0.48, 0.07, '#14264a', -0.1, 0.86, -0.05, 0, -0.3)
          .box(0.22, 0.1, 0.3, '#14264a', 0.52, 0.68, 0.1),
          M.box(0.52, 0.36, 0.02, '#8fe3ea', -0.1, 0.92, 0, 0, -0.3));
      },
      print: (g, M) => {
        (g
          .box(1.1, 0.5, 0.75, '#c78a5a', 0)
          .box(0.95, 0.4, 0.66, '#eef2fa', 0, 0.5)
          .box(0.97, 0.1, 0.68, '#5d6a88', 0, 0.72)
          .box(0.55, 0.4, 0.04, '#fff', 0, 0.85, -0.2, 0, -0.25)
          .box(0.55, 0.02, 0.4, '#fff', 0, 0.62, 0.42),
          M.box(0.08, 0.05, 0.03, '#7dffc4', 0.34, 0.8, 0.34));
      },
      srv: (g, M) => {
        g.box(0.95, 1.7, 0.8, '#26365e', 0);
        for (let w = 0; w < 5; w++) {
          g.box(0.8, 0.22, 0.04, '#4d649a', 0, 0.18 + w * 0.29, 0.4);
          for (let C = 0; C < 3; C++) M.box(0.06, 0.06, 0.03, C ? '#7dffc4' : '#37a0ff', 0.12 + C * 0.1, 0.26 + w * 0.29, 0.425);
        }
      },
      tel: (g, M) => {
        (g
          .cyl(0.48, 0.48, 0.07, '#fff', 0, 0.6, 0, 20)
          .cyl(0.06, 0.06, 0.6, '#5d6a88', 0, 0, 0, 8)
          .cyl(0.3, 0.34, 0.05, '#5d6a88', 0)
          .box(0.34, 0.6, 0.06, '#14264a', 0, 0.68, 0, 0, -0.35),
          M.box(0.28, 0.48, 0.02, '#ffcb55', 0, 0.74, 0.035, 0, -0.35));
      },
      tab: (g, M) => {
        (g
          .cyl(0.55, 0.55, 0.07, '#fff', 0, 0.6, 0, 20)
          .cyl(0.06, 0.06, 0.6, '#5d6a88', 0)
          .cyl(0.32, 0.36, 0.05, '#5d6a88', 0)
          .box(0.78, 0.56, 0.06, '#14264a', 0, 0.68, 0, 0, -0.4),
          M.box(0.68, 0.46, 0.02, '#ffcb55', 0, 0.73, 0.035, 0, -0.4));
      },
    },
    dt = (g, M, w, C = 1) =>
      g
        .cyl(0.24 * C, 0.18 * C, 0.35 * C, '#e0744c', M, 0, w, 12)
        .sph(0.34 * C, '#2f9a62', M, 0.65 * C, w)
        .sph(0.24 * C, '#48b577', M + 0.16 * C, 0.92 * C, w),
    nt = {
      resto: {
        f: ['#e8b878', '#dca565'],
        w: '#fff3da',
        t: '#d6383f',
        bg: ['#fbdca6', '#2a2540'],
        d: (g) => {
          (g
            .box(1.9, 0.9, 0.8, '#dbe1ec', -3.4, 0, -3.75)
            .box(1.9, 0.08, 0.86, '#26365e', -3.4, 0.9, -3.75)
            .cyl(0.28, 0.24, 0.3, '#d6383f', -3.8, 0.98, -3.75)
            .cyl(0.24, 0.2, 0.25, '#5d6a88', -3, 0.98, -3.75)
            .box(1.5, 0.5, 0.5, '#9fb0cc', -3.4, 1.75, -3.95),
            g.box(1.7, 1.6, 0.4, '#8a5a3c', 3.2, 0, -4));
          for (let M = 0; M < 3; M++)
            for (let w = 0; w < 6; w++) g.cyl(0.06, 0.08, 0.32, ['#2f7a52', '#8c2a40', '#d9a13b'][(M + w) % 3], 2.55 + w * 0.26, 0.12 + M * 0.5, -3.78, 8);
          (dt(g, -4.1, -0.2), dt(g, 4.2, -2.6, 0.8));
        },
      },
      shop: {
        f: ['#cfe3ee', '#bcd6e6'],
        w: '#f2f8ff',
        t: '#4a97dd',
        bg: ['#bfe4f2', '#1b2a50'],
        d: (g) => {
          for (let M of [-3.3, 3.1]) {
            g.box(1.9, 0.05, 0.05, '#5d6a88', M, 1.35, -3.6)
              .box(0.05, 1.35, 0.05, '#5d6a88', M - 0.9, 0, -3.6)
              .box(0.05, 1.35, 0.05, '#5d6a88', M + 0.9, 0, -3.6);
            for (let w = 0; w < 7; w++)
              g.box(0.07, 0.7, 0.45, ['#d6383f', '#ffcb55', '#15936d', '#4a97dd', '#ff6a2b', '#7a3fa0', '#fff'][w], M - 0.72 + w * 0.24, 0.62, -3.6);
          }
          dt(g, 4.2, -1.4);
        },
      },
      bur: {
        f: ['#d9c7a8', '#cdb893'],
        w: '#f3f7ee',
        t: '#15936d',
        bg: ['#cfe8c8', '#1c3038'],
        d: (g) => {
          g.box(2, 1.7, 0.4, '#f4e0c2', -3.2, 0, -4);
          for (let M = 0; M < 3; M++) {
            g.box(1.9, 0.05, 0.42, '#a56c42', -3.2, 0.5 * M + 0.06, -3.98);
            for (let w = 0; w < 8; w++) g.box(0.14, 0.34, 0.3, ['#d6383f', '#2a62c4', '#ffcb55', '#15936d'][(w * 3 + M) % 4], -4 + w * 0.2, 0.12 + M * 0.5, -3.86);
          }
          (g.box(1.7, 1, 0.06, '#fff', 3.1, 0.75, -4.15).box(1.1, 0.05, 0.07, '#2a62c4', 2.95, 1.4, -4.13).box(0.7, 0.05, 0.07, '#d6383f', 2.8, 1.2, -4.13),
            dt(g, 1.7, -3.8),
            dt(g, 4.2, -2.4));
        },
      },
      bank: {
        f: ['#ecdfe6', '#dccbd6'],
        w: '#fbeff2',
        t: '#b5566a',
        bg: ['#f1cdd6', '#2c2040'],
        d: (g) => {
          (g.box(2.2, 2, 0.3, '#9fb0cc', -3.1, 0, -4.05),
            g
              .add(new CylinderGeometry(0.8, 0.8, 0.25, 24), '#c9d3e4', -3.1, 1.02, -3.8, Math.PI / 2)
              .add(new TorusGeometry(0.35, 0.05, 8, 20), '#ffcb55', -3.1, 1.02, -3.6));
          for (let M = 0; M < 3; M++) g.box(0.95, 0.06, 0.06, '#ffcb55', -3.1, 0.99, -3.6, 0, 0, M * 1.047);
          for (let M of [2.1, 4]) g.cyl(0.2, 0.24, 1.9, '#fdf0f1', M, 0, -3.8, 14).box(0.6, 0.15, 0.6, '#fdf0f1', M, 0, -3.8);
          for (let M = 0; M < 3; M++) g.box(0.4 - 0.06 * M, 0.12, 0.26, '#ffcb55', 3.05, 0.12 * M, -3.8);
          dt(g, -4.2, -1.6);
        },
      },
    },
    Ft = ['#ff6a2b', '#2a62c4', '#d6383f', '#8a48b8', '#f0a92b', '#14264a'],
    q = null,
    T = 0,
    v = { x: 0, z: 0, d: 1, tx: 0, tz: 0, td: 1, fit: 20 };
  function V(g, M) {
    q && tt(q);
    let w = nt[g],
      C = s(),
      D = new Scene(),
      $ = new Group();
    (D.add($), (D.background = t(w.bg[C ? 1 : 0])), H(D, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }, !1).position.set(-6, 13, 8));
    let G = new S();
    G.box(10, 0.35, 9.7, w.w, 0, -0.42, 0.07);
    for (let ye = 0; ye < 14; ye++) G.box(9.4, 0.07, 0.65, w.f[ye % 2], 0, -0.07, -4.02 + ye * 0.645);
    for (let [ye, ke] of [
      [-2.85, 4],
      [2.85, 4],
    ])
      G.box(ke, 1.7, 0.2, w.w, ye, 0, -4.45).box(ke, 0.2, 0.26, w.t, ye, 1.7, -4.45).box(ke, 0.3, 0.24, w.t, ye, 0, -4.43);
    (G.box(0.2, 1.1, 9.2, w.w, -4.85, 0, 0.1).box(0.26, 0.16, 9.2, w.t, -4.85, 1.1, 0.1), (() => {
      let E = new S();
      (w.d(G, E), E.p.length && $.add(E.mesh(f, 0)));
    })(), $.add(G.mesh()));
    let k = ft('#ff6a2b', '#ffcb55');
    w.ici ? k.position.set(w.ici[0], 0, w.ici[1]) : k.position.set(-1.7, 0, -3.2);
    let pt = ft(w.c || { resto: '#d6383f', shop: '#4a97dd', bur: '#15936d', bank: '#26365e' }[g], 0);
    pt.visible = !w.sans;
    (pt.position.set(1.5, 0, -3.4), $.add(k, pt));
    let Dt = new Mesh(new RingGeometry(0.95, 1.1, 40), new MeshBasicMaterial({ color: '#ff6a2b', transparent: !0, side: 2 }));
    ((Dt.rotation.x = -Math.PI / 2), (Dt.position.y = 0.03), (Dt.visible = !1), $.add(Dt));
    let ae = new Group(),
      Ue = new S();
    (Ue.box(0.62, 0.42, 0.1, '#fff')
      .add(new ConeGeometry(0.3, 0.26, 3), '#ffcb55', 0, 0.3, 0.06, 0, 0, Math.PI)
      .box(0.66, 0.05, 0.12, '#14264a', 0, -0.03),
      ae.add(Ue.mesh(m, 0)),
      (ae.rotation.x = -0.6),
      (ae.visible = !1),
      $.add(ae));
    let qe = new Mesh(new BufferGeometry(), new MeshBasicMaterial({ color: '#ff6a2b' }));
    ((qe.visible = !1),
      $.add(qe),
      (q = { s: D, g: $, site: g, key: M, dv: {}, ln: {}, tech: k, cli: pt, ring: Dt, pk: ae, pre: qe, fx: [], night: C, fresh: 1 }),
      (T = 0),
      R(),
      (v.tx = v.tz = v.x = v.z = 0),
      (v.td = 1),
      (v.d = n() ? 1 : 1.35));
  }
  function lt(g, M, w) {
    let C = Ot(g),
      D = Ot(M);
    if (w) return new QuadraticBezierCurve3(e(C.x, 0.9, C.z), e((C.x + D.x) / 2, 2.2, (C.z + D.z) / 2), e(D.x, 1.4, D.z));
    let $ = (Ue) => (Ue.t === 'net' ? 1.5 : 0.4),
      z = D.x - C.x,
      G = D.z - C.z,
      k = Math.hypot(z, G) || 1,
      pt = (-G / k) * 0.18,
      Dt = (z / k) * 0.18,
      ae = (Ue, qe, ye) => e(C.x + z * Ue + pt * ye, qe, C.z + G * Ue + Dt * ye);
    return new CatmullRomCurve3([e(C.x, $(g), C.z), ae(0.16, 0.1, 0.4), ae(0.5, 0.07, 1), ae(0.84, 0.1, 0.4), e(D.x, $(M), D.z)], !1, 'catmullrom', 0.35);
  }
  let ht = t('#b6ff9e'),
    ct = t('#0c5c44'),
    It = (g, M) => {
      for (let w = 0; w < g.led.count; w++) g.led.setColorAt(w, w < g.n && Math.sin(M * 9 + w * 2.3) > -0.75 ? ht : ct);
      g.led.instanceColor.needsUpdate = !0;
    };
  function bt(g, M) {
    let w = new S(),
      C = new S(),
      D = new Group();
    (st[g.t](w, C, g), D.add(w.mesh()), C.p.length && D.add(C.mesh(f, 0)));
    let $ = Ot(g);
    if ((D.position.set($.x, 0, $.z), (D.k = g.t + g.max + (g.q || '') + (g.rep || '')), (D.leds = []), g.t === 'sw')) {
      let G = new InstancedMesh(new BoxGeometry(0.08, 0.06, 0.04), new MeshBasicMaterial(), g.max),
        k = new Matrix4();
      for (let pt = 0; pt < g.max; pt++) (G.setMatrixAt(pt, k.makeTranslation(-0.8 + (1.6 / g.max) * (pt + 0.5), 0.55, 0.36)), G.setColorAt(pt, t('#0f7556')));
      ((G.userData.own = 1), D.add(G), (D.led = G), (D.n = 0));
    }
    (g.t === 'ap' &&
      !g.rep &&
      (D.w = [0, 1, 2].map(() => {
        let G = new Mesh(new TorusGeometry(1, 0.025, 6, 40), new MeshBasicMaterial({ color: '#37a0ff', transparent: !0 }));
        return ((G.userData.own = 1), (G.rotation.x = Math.PI / 2), (G.position.y = 1.4), D.add(G), G);
      })),
      (D.bx = new Box3().setFromObject(D).expandByScalar(0.1)),
      q.g.add(D));
    let z = q.fresh;
    return (
      D.scale.setScalar(0.001),
      z || setTimeout(() => i.snd('pose'), 200),
      b(
        z ? 420 : 560,
        (G) => {
          z ? D.scale.setScalar(Math.max(0.001, G)) : (D.scale.setScalar(1), (D.position.y = (1 - G) * 3.5));
        },
        {
          wait: z ? 120 + M * 55 : 0,
          e: z
            ? P
            : (G) =>
                G < 1 / 2.75
                  ? 7.56 * G * G
                  : G < 2 / 2.75
                    ? 7.56 * (G -= 1.5 / 2.75) * G + 0.75
                    : G < 2.5 / 2.75
                      ? 7.56 * (G -= 2.25 / 2.75) * G + 0.94
                      : 7.56 * (G -= 2.625 / 2.75) * G + 0.984,
          sh: 1,
        },
      ).then(() => {
        z || Bt($.x, $.z, '#fff', 8);
      }),
      D
    );
  }
  function At(g, M, w, C) {
    let D = lt(M, w, g[2]),
      $ = new Group();
    if ((($.c = D), ($.a = g[0]), ($.b = g[1]), g[2])) {
      let G = new BufferGeometry().setFromPoints(D.getPoints(14)),
        k = new Points(G, new PointsMaterial({ color: '#37a0ff', size: 0.13 }));
      ((k.userData.own = 1), $.add(k));
    } else {
      let G = new Mesh(new TubeGeometry(D, 30, 0.06, 6), new MeshLambertMaterial({ color: Ft[T++ % 6] }));
      ((G.userData.own = 1), $.add(G));
      let k = G.geometry.index.count;
      (G.geometry.setDrawRange(0, 0), b(420, (pt) => G.geometry.setDrawRange(0, Math.round((k * pt) / 36) * 36), { wait: q.fresh ? 500 + C * 60 : 0 }));
    }
    let z = new Mesh(new SphereGeometry(0.09, 8, 6), new MeshBasicMaterial({ color: '#fff' }));
    return ((z.userData.own = 1), (z.visible = !n()), ($.dot = z), ($.ph = Math.random()), $.add(z), q.g.add($), $);
  }
  function Bt(g, M, w, C = 14, D = 0.3) {
    if (!(n() || !q))
      for (let $ = 0; $ < C; $++) {
        let z = new Mesh(new TetrahedronGeometry(0.1), new MeshBasicMaterial({ color: w }));
        ((z.userData.own = 1),
          z.position.set(g, D, M),
          (z.v = e((Math.random() - 0.5) * 3.4, 1.6 + Math.random() * 2.4, (Math.random() - 0.5) * 3.4)),
          (z.l = 1),
          q.g.add(z),
          q.fx.push(z));
      }
  }
  function Jt(g, M) {
    if (!q || n()) return;
    let w = Ot(g),
      C = new Mesh(new RingGeometry(0.85, 1, 40), new MeshBasicMaterial({ color: M, transparent: !0, side: 2 }));
    ((C.userData.own = 1),
      (C.rotation.x = -Math.PI / 2),
      C.position.set(w.x, 0.05, w.z),
      q.g.add(C),
      b(650, (D) => {
        (C.scale.setScalar(0.6 + D), (C.material.opacity = 1 - D));
      }).then(() => x(C)));
  }
  function ut(g) {
    if (!q || !g || g.t === 'net') return;
    let M = Ot(g),
      w = q.tech,
      C = w.position.clone(),
      D = M.x + (M.x > 3.2 ? -1.05 : 1.05),
      $ = M.z + 0.25,
      z = Math.hypot(D - C.x, $ - C.z);
    if (z < 0.2) return;
    let G = (w.id3 = (w.id3 || 0) + 1);
    ((w.rotation.y = Math.atan2(D - C.x, $ - C.z)),
      b(
        Math.min(900, 250 + z * 110),
        (k) => {
          w.id3 === G &&
            (w.position.set(C.x + (D - C.x) * k, 0, C.z + ($ - C.z) * k), (w.body.position.y = Math.abs(Math.sin(k * z * 3.2)) * 0.14), k === 1 && (w.rotation.y = -0.5));
        },
        { e: X },
      ));
  }
  let Ht = null,
    Xt = null,
    Vt = null,
    Rt = [];
  function Ct(g) {
    ((Pt = !1), Lt(900), (!q || q.key !== g.key || q.night !== s()) && V(g.site, g.key), (Ht = g.net), (Xt = g.sel), (Vt = g.slots || (g.slot ? [{ ...g.slot, id: '_slot' }] : [])));
    let M = 0;
    for (let z in q.dv) {
      let G = Ht.dev.find((k) => k.id === z);
      (!G || q.dv[z].k !== G.t + G.max + (G.q || '') + (G.rep || '')) && (x(q.dv[z]), delete q.dv[z], R());
    }
    for (let z of Ht.dev) q.dv[z.id] || (q.dv[z.id] = bt(z, M++));
    let w = new Set(),
      C = 0;
    for (let z of g.links) {
      let G = z[0] + '-' + z[1];
      (w.add(G),
        q.ln[G] ||
          (q.ln[G] = At(
            z,
            Ht.dev.find((k) => k.id === z[0]),
            Ht.dev.find((k) => k.id === z[1]),
            C++,
          )));
    }
    for (let z in q.ln) w.has(z) || (x(q.ln[z]), delete q.ln[z]);
    for (let z of Ht.dev) {
      let G = q.dv[z.id];
      G.led && ((G.n = g.used(z.id)), It(G, 9));
    }
    q.slots = q.slots || {};
    for (let z of Vt)
      if (!q.slots[z.id]) {
        let G = new Mesh(new BoxGeometry(z.w || 1.6, 0.5, z.d || 0.8), new MeshBasicMaterial({ color: z.col || '#fff', transparent: !0, opacity: 0.5 })),
          k = Ot(z);
        ((G.userData.own = 1), G.position.set(k.x, z.d ? 0.42 : 0.3, k.z), q.g.add(G), (q.slots[z.id] = G));
      }
    for (let z in q.slots) Vt.some((G) => G.id === z) || (x(q.slots[z]), delete q.slots[z]);
    q.fresh = 0;
    let D = Ht.dev.map((z) => ({ id: z.id, n: z.name, ...g.info(z), ...Ot(z), y: 0, dz: z.t === 'net' ? 0.3 : 0.62 }));
    for (let z of Vt) D.push({ id: z.id, n: z.n || 'Emplacement vide', c: 'free', ...Ot(z), y: 0, dz: 0.62 });
    let $ = JSON.stringify(D) + Xt;
    if ($ !== _.q || _.kind !== 'room') {
      ((_.q = $), (_.kind = 'room'));
      let z = document.activeElement && document.activeElement.dataset.d;
      ((_.innerHTML = ''),
        (Rt = D.map((G) => {
          let k = document.createElement('button');
          ((k.type = 'button'),
            (k.dataset.d = G.id),
            (k.className = 'l3' + (G.id === Xt ? ' s' : '') + (G.c ? ' ' + G.c : '') + (G.t && !G.ic ? ' two' : '')),
            G.ic && (k.innerHTML = G.ic));
          let pt = document.createElement('b');
          if (((pt.textContent = G.n), k.append(pt), G.t)) {
            let Dt = document.createElement('span');
            ((Dt.textContent = G.t), k.append(Dt));
          }
          return (_.append(k), z === G.id && k.focus(), { e: k, ...G });
        })));
    }
    {
      let z = (g.croix || []).join();
      (z !== _.k || !_.croix || _.croix.some((G) => !G.e.isConnected)) &&
        ((_.k = z),
        (_.croix || []).forEach((G) => G.e.remove()),
        (_.croix = (g.croix || []).map((G) => {
          let k = document.createElement('button');
          return (
            (k.type = 'button'),
            (k.className = 'cx'),
            (k.dataset.a = 'coupe:' + G),
            k.setAttribute('aria-label', 'D\xE9brancher ce c\xE2ble'),
            (k.innerHTML =
              '<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 3l10 10M13 3 3 13"/></svg>'),
            _.append(k),
            { e: k, k: G }
          );
        })));
    }
    {
      const z = JSON.stringify(g.bouts || []);
      if (z !== _.bq || (_.bouts || []).some((G) => !G.e.isConnected)) {
        _.bq = z;
        (_.bouts || []).forEach((G) => G.e.remove());
        _.bouts = (g.bouts || []).filter((G) => q.ln[G.k]).map((G) => {
          const k = document.createElement('i');
          k.className = 'bt ' + (G.c === 'up' ? '' : 'no');
          k.textContent = G.t + (G.e ? ' ' + G.e : '');
          _.append(k);
          return { e: k, k: G.k, z: G.z };
        });
      }
      q.rg = q.rg || {};
      const ro = new Set((g.rouge || []).filter((G) => q.ln[G]));
      for (const G of ro)
        if (!q.rg[G]) {
          const k = new Mesh(new SphereGeometry(0.15, 12, 8), new MeshBasicMaterial({ color: '#ff4d5a' })),
            pt = q.ln[G].c.getPoint(0.5);
          k.userData.own = 1;
          k.position.set(pt.x, 0.3, pt.z);
          q.g.add(k);
          q.rg[G] = k;
        }
      for (const G in q.rg) ro.has(G) || (x(q.rg[G]), delete q.rg[G]);
      if (ro.size || q.rgu) for (const G in q.ln) q.ln[G].dot && (q.ln[G].dot.visible = !ro.has(G) && !n());
      q.rgu = ro.size;
    }
    if (Xt) {
      let z = Ot(Ht.dev.find((G) => G.id === Xt));
      q.ring.position.set(z.x, 0.03, z.z);
    }
    q.ring.visible = !!Xt;
  }
  async function $t(g, M, w) {
    if (!q || n()) return;
    let C = q,
      D = C.pk;
    D.visible = !0;
    for (let z = 0; z + 1 < g.length; z++) {
      let G = C.ln[g[z] + '-' + g[z + 1]] || C.ln[g[z + 1] + '-' + g[z]];
      if (!G) break;
      i.snd('saut');
      let k = G.a !== g[z];
      if (
        (await b(
          w,
          (pt) => {
            let Dt = G.c.getPoint(k ? 1 - pt : pt);
            D.position.set(Dt.x, Math.max(Dt.y, 0.3) + 0.35 + Math.sin(pt * Math.PI) * 0.35, Dt.z);
          },
          { e: (pt) => pt },
        ),
        C !== q)
      )
        return;
    }
    let $ = Ht.dev.find((z) => z.id === g[g.length - 1]);
    if (g.length < 2 && $) {
      let z = Ot($);
      await b(250, (G) => D.position.set(z.x, 0.8 + G * 0.8, z.z));
    }
    ($ &&
      C === q &&
      (M
        ? Jt($, '#15b884')
        : (Bt(D.position.x, D.position.z, '#ff4d5a', 12, D.position.y),
          await b(260, (z) => {
            D.scale.setScalar(1 - z * 0.99);
          }))),
      (D.visible = !1),
      D.scale.setScalar(1));
  }
  let oe = [
      [6.6, 5.6],
      [7.8, 6.4],
      [9.2, 7.4],
      [10.4, 8.4],
    ],
    xe = [
      ['#b7bfcc', '#adb6c4'],
      ['#e8b878', '#dca565'],
      ['#c9d6ea', '#bccbe2'],
      ['#f3dfc2', '#ead2af'],
    ],
    Kt = ['#dfe4ec', '#fff3da', '#eef4ff', '#ffffff'],
    gt = ['#8a93a6', '#37a0ab', '#2a62c4', '#ff6a2b'],
    N = (g, M, w, C, D, $, z, G = 0) => g.add(new TorusGeometry(M, w, 8, 20), C, D, $, z, G),
    vt = (g, M = '#26365e') => {
      g.box(0.7, 0.8, 0.7, '#f4f7fb').box(0.8, 0.07, 0.8, M, 0, 0.8);
    },
    St = {
      r1: {
        p: (g, M) => [-g / 2 + 1.35, -M / 2 + 0.6],
        f: (g, M) => {
          g.box(2, 0.1, 0.8, '#c78a5a', 0, 0.75);
          for (let w of [-0.9, 0.9]) g.box(0.1, 0.75, 0.7, '#8a5a3c', w);
          (g.box(0.6, 0.5, 0.6, '#d6383f', 0.5, 0.2).box(1.9, 0.95, 0.06, '#a56c42', 0, 1.1, -0.36),
            [
              ['#ff6a2b', -0.7],
              ['#2a62c4', -0.4],
              ['#ffcb55', -0.1],
              ['#15936d', 0.2],
              ['#d6383f', 0.5],
              ['#26365e', 0.8],
            ].forEach(([w, C], D) => g.box(0.07, 0.4 + (D % 3) * 0.12, 0.05, w, C, 1.3, -0.31).box(0.18, 0.1, 0.05, '#5d6a88', C, 1.68 + (D % 3) * 0.06, -0.31)),
            N(g, 0.17, 0.05, '#2a62c4', -0.55, 0.9, 0.1, Math.PI / 2),
            N(g, 0.17, 0.05, '#ff6a2b', -0.1, 0.9, 0.15, Math.PI / 2));
        },
      },
      r2: {
        p: (g, M) => [g / 2 - 1.3, -M / 2 + 0.55],
        f: (g, M) => {
          for (let w of [-0.95, 0.95]) g.box(0.08, 2.1, 0.55, '#5d6a88', w);
          for (let w = 0; w < 4; w++) g.box(1.9, 0.07, 0.55, '#9fb0cc', 0, 0.15 + w * 0.6);
          for (let w = 0; w < 3; w++)
            g.box(0.5, 0.16, 0.4, ['#15936d', '#2a62c4', '#26365e'][w], -0.55 + w * 0.02, 0.22 + w * 0.6).box(
              0.5,
              0.16,
              0.4,
              ['#15936d', '#15936d', '#2a62c4'][w],
              -0.55,
              0.4 + w * 0.6,
            );
          for (let w = 0; w < 3; w++)
            for (let C = 0; C < 2; C++)
              g.cyl(0.17, 0.17, 0.3, ['#ff6a2b', '#ffcb55', '#d6383f', '#8a48b8', '#37a0ab', '#2a62c4'][w * 2 + C], 0.2 + C * 0.42, 0.22 + w * 0.6, 0, 14);
        },
      },
      r3: {
        p: (g, M) => [0, -M / 2 + 0.16],
        f: (g, M, w) => {
          g.box(2.5, 0.8, 0.06, '#1b2a50', 0, 1.72);
          let C = document.createElement('canvas');
          ((C.width = 512), (C.height = 160));
          let D = C.getContext('2d');
          ((D.font = '800 116px Gabarito,"Trebuchet MS",sans-serif'),
            (D.textAlign = 'center'),
            (D.textBaseline = 'middle'),
            (D.shadowColor = '#ff6a2b'),
            (D.shadowBlur = 26),
            (D.fillStyle = '#ffd9c7'),
            D.fillText('TopoLab', 256, 86),
            D.fillText('TopoLab', 256, 86));
          let $ = new CanvasTexture(C);
          $.colorSpace = SRGBColorSpace;
          let z = new Mesh(new PlaneGeometry(2.4, 0.75), new MeshBasicMaterial({ map: $, transparent: !0 }));
          ((z.userData.own = 1), z.position.set(0, 2.12, 0.05), w.add(z));
        },
      },
      s1: {
        p: (g, M) => [-g / 2 + 0.75, 0.55],
        r: Math.PI / 2,
        f: (g) => {
          g.box(2.1, 0.4, 0.85, '#37a0ab', 0, 0.12)
            .box(2.1, 0.55, 0.22, '#2f8f9b', 0, 0.5, -0.34)
            .box(0.22, 0.35, 0.85, '#2f8f9b', -1, 0.45)
            .box(0.22, 0.35, 0.85, '#2f8f9b', 1, 0.45)
            .box(0.42, 0.36, 0.14, '#ffcb55', -0.55, 0.55, -0.12, 0.2, -0.25)
            .box(0.42, 0.36, 0.14, '#ff6a2b', 0.5, 0.55, -0.12, -0.2, -0.25);
        },
      },
      s2: {
        p: (g, M) => [g / 2 - 0.75, -0.35],
        r: -Math.PI / 2,
        f: (g, M) => {
          (g
            .box(1.1, 0.85, 0.65, '#f4f7fb')
            .box(1.2, 0.07, 0.75, '#8a5a3c', 0, 0.85)
            .box(0.5, 0.62, 0.42, '#d6383f', -0.2, 0.92)
            .box(0.36, 0.1, 0.1, '#26365e', -0.2, 1.2, 0.24)
            .cyl(0.07, 0.06, 0.14, '#fff', -0.2, 0.93, 0.28, 12)
            .cyl(0.07, 0.06, 0.14, '#fff', 0.25, 0.93, 0.1, 12)
            .cyl(0.07, 0.06, 0.14, '#ffcb55', 0.42, 0.93, 0.1, 12),
            M.box(0.1, 0.06, 0.03, '#7dffc4', -0.32, 1.42, 0.22));
        },
      },
      b1: {
        p: (g, M) => [-g / 2 + 3.15, -M / 2 + 0.6],
        f: (g, M) => {
          g.box(0.95, 1.85, 0.8, '#26365e');
          for (let w = 0; w < 5; w++) {
            g.box(0.82, 0.24, 0.05, w % 2 ? '#15936d' : '#4d649a', 0, 0.18 + w * 0.32, 0.4);
            for (let C = 0; C < 4; C++) M.box(0.06, 0.06, 0.03, C % 2 ? '#7dffc4' : '#37a0ff', -0.05 + C * 0.1, 0.27 + w * 0.32, 0.43);
          }
        },
      },
      b2: {
        p: (g, M) => [-1.85, 1.55],
        f: (g, M) => {
          (U(g, '#f4e0c2'),
            g
              .box(0.6, 0.42, 0.05, '#14264a', -0.3, 0.8, -0.12)
              .box(0.6, 0.42, 0.05, '#14264a', 0.36, 0.8, -0.12)
              .box(0.6, 0.04, 0.2, '#e8edf6', 0, 0.64, 0.2)
              .cyl(0.24, 0.2, 0.1, '#2a62c4', 0, 0.42, 0.8, 14)
              .cyl(0.04, 0.04, 0.4, '#5d6a88', 0, 0, 0.8, 8)
              .box(0.46, 0.5, 0.08, '#2a62c4', 0, 0.5, 1.02),
            M.box(0.52, 0.34, 0.02, '#8fe3ea', -0.3, 0.84, -0.085).box(0.52, 0.34, 0.02, '#ffd9c7', 0.36, 0.84, -0.085));
        },
      },
      b3: {
        p: (g, M) => [1.95, -M / 2 + 0.16],
        f: (g, M) => {
          (g.box(1.75, 1.05, 0.08, '#14264a', 0, 1.1), M.box(1.62, 0.92, 0.02, '#1d4fa8', 0, 1.165, 0.045));
          for (let w = 0; w < 6; w++) M.box(0.14, 0.18 + [0.3, 0.12, 0.45, 0.26, 0.5, 0.38][w], 0.02, w === 4 ? '#ff6a2b' : '#8fe3ea', -0.6 + w * 0.22, 1.24, 0.06);
          M.box(0.22, 0.22, 0.02, '#7dffc4', 0.62, 1.75, 0.06);
        },
      },
      k1: {
        p: (g, M) => [2.35, 1.5],
        f: (g) => {
          g.cyl(0.95, 0.95, 0.09, '#fff', 0, 0.68, 0, 26).cyl(0.1, 0.1, 0.68, '#5d6a88').cyl(0.5, 0.55, 0.06, '#5d6a88');
          for (let M = 0; M < 4; M++) {
            let w = (M * Math.PI) / 2 + 0.5,
              C = Math.cos(w) * 1.3,
              D = Math.sin(w) * 1.3;
            g.cyl(0.26, 0.22, 0.1, ['#ff6a2b', '#2a62c4', '#15936d', '#ffcb55'][M], C, 0.42, D, 14).cyl(0.05, 0.05, 0.42, '#5d6a88', C, 0, D, 8);
          }
          g.box(0.4, 0.02, 0.3, '#8fd6dc', 0.2, 0.77, 0.1, 0.4).box(0.3, 0.02, 0.4, '#ffd9c7', -0.3, 0.77, -0.2, 0.2);
        },
      },
      k2: {
        p: (g, M) => [-g / 2 + 4.3, -M / 2 + 0.6],
        f: (g, M) => {
          g.box(0.95, 1.85, 0.8, '#1d3a6e');
          for (let w = 0; w < 5; w++) {
            g.box(0.82, 0.24, 0.05, '#ff6a2b', 0, 0.18 + w * 0.32, 0.4);
            for (let C = 0; C < 4; C++) M.box(0.06, 0.06, 0.03, '#fff3c2', -0.05 + C * 0.1, 0.27 + w * 0.32, 0.43);
          }
        },
      },
      k3: {
        p: (g, M) => [-0.1, M / 2 - 1.05],
        f: (g, M) => {
          (vt(g, '#ff6a2b'), g.box(1.05, 0.26, 0.45, '#ffcb55', 0, 1.1).cyl(0.1, 0.2, 0.25, '#e6a52d', 0, 0.87));
          for (let w = 0; w < 6; w++) M.box(0.09, 0.08, 0.03, '#fff', -0.38 + w * 0.15, 1.18, 0.23);
        },
      },
      h1: {
        p: (g, M) => [g / 2 - 0.75, M / 2 - 0.8],
        f: (g, M) => {
          (vt(g, '#4b2a86'), g.box(0.5, 0.2, 0.35, '#1a1140', 0, 0.9));
          for (let w of [-0.15, 0.15]) g.cyl(0.02, 0.02, 0.28, '#1a1140', w, 1.1, -0.08, 6);
          M.box(0.08, 0.08, 0.03, '#ff4d5a', -0.1, 0.96, 0.18).box(0.08, 0.08, 0.03, '#ff4d5a', 0.1, 0.96, 0.18);
        },
      },
      h2: {
        p: (g, M) => [g / 2 - 1.75, M / 2 - 0.8],
        f: (g) => {
          (vt(g, '#4b2a86'),
            N(g, 0.17, 0.045, '#ffcb55', 0, 1.1, 0),
            g.cyl(0.035, 0.035, 0.4, '#ffcb55', 0.17, 1.1, 0, 8),
            g.box(0.34, 0.24, 0.05, '#fff', -0.08, 1.28, 0.02, 0.3));
        },
      },
      h3: {
        p: (g, M) => [g / 2 - 2.75, M / 2 - 0.8],
        f: (g) => {
          (vt(g, '#4b2a86'), g.cyl(0.3, 0.05, 0.5, '#ffcb55', 0, 0.9, 0, 6).cyl(0.3, 0.3, 0.08, '#e6a52d', 0, 1.38, 0, 6).box(0.1, 0.3, 0.1, '#fff', 0, 1.05, 0.2));
        },
      },
    },
    yt = null,
    kt = { malo: ['#ff6a2b', 1.2, 0.75], ines: ['#2a62c4', -0.75, 0.85], sacha: ['#15936d', 0.35, -1.15] };
  function ce(g, M) {
    let w = yt.obj[g];
    if (!w || yt.o[g]) return;
    let C = new S(),
      D = new S(),
      $ = new Group();
    (w.f(C, D, $), $.add(C.mesh()), D.p.length && $.add(D.mesh(f, 0)));
    let [z, G] = w.p(yt.W, yt.D);
    ($.position.set(z, 0, G),
      ($.rotation.y = w.r || 0),
      yt.g.add($),
      (yt.o[g] = $),
      R(),
      M &&
        (($.visible = !1),
        (v.tx = z * 0.75),
        (v.tz = G * 0.7),
        (v.td = 0.62),
        Lt(4200),
        setTimeout(
          () => {
            !yt ||
              !$.parent ||
              (($.visible = !0),
              setTimeout(() => i.snd('pose'), 210),
              b(
                620,
                (k) => {
                  $.position.y = (1 - k) * 3.6;
                },
                {
                  e: (k) =>
                    k < 1 / 2.75
                      ? 7.56 * k * k
                      : k < 2 / 2.75
                        ? 7.56 * (k -= 1.5 / 2.75) * k + 0.75
                        : k < 2.5 / 2.75
                          ? 7.56 * (k -= 2.25 / 2.75) * k + 0.94
                          : 7.56 * (k -= 2.625 / 2.75) * k + 0.984,
                  sh: 1,
                },
              ).then(() => {
                yt && he(yt, z, G);
              }));
          },
          n() ? 0 : 700,
        ),
        setTimeout(
          () => {
            Ie === 'local' && ((v.tx = v.tz = 0), (v.td = 1));
          },
          n() ? 0 : 2700,
        )));
  }
  function he(g, M, w) {
    if (!n())
      for (let C = 0; C < 14; C++) {
        let D = new Mesh(new TetrahedronGeometry(0.1), new MeshBasicMaterial({ color: ['#ffcb55', '#ff6a2b', '#fff'][C % 3] }));
        ((D.userData.own = 1),
          D.position.set(M, 0.3, w),
          (D.v = e((Math.random() - 0.5) * 3.4, 1.8 + Math.random() * 2.4, (Math.random() - 0.5) * 3.4)),
          (D.l = 1),
          g.g.add(D),
          g.fx.push(D));
      }
  }
  let Se = (g, M) => {
    g.fx = g.fx.filter(
      (w) => (
        (w.v.y -= 9 * M),
        w.position.addScaledVector(w.v, M),
        (w.rotation.x += M * 8),
        (w.l -= M * 1.5),
        w.scale.setScalar(Math.max(0.01, w.l)),
        w.l <= 0 ? (x(w), !1) : !0
      ),
    );
  };
  function Fe(g) {
    yt && tt(yt);
    let M = s(),
      [w, C] = oe[g.lvl],
      D = g.lvl,
      $ = new Scene(),
      z = new Group();
    ($.add(z),
      ($.background = t(M ? '#1b2a50' : ['#cfdbe6', '#fbdca6', '#cfe0fb', '#ffe0c9'][D])),
      H($, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }, !1).position.set(-5, 13, 8));
    let k = new S(),
      pt = new S();
    k.box(w + 0.5, 0.35, C + 0.5, Kt[D], 0, -0.42);
    let Dt = Math.round(C / 0.6);
    for (let Me = 0; Me < Dt; Me++) k.box(w, 0.07, C / Dt, xe[D][Me % 2], 0, -0.07, -C / 2 + (C / Dt) * (Me + 0.5));
    if (
      (k
        .box(w + 0.4, 2.75, 0.2, Kt[D], 0, 0, -C / 2 - 0.1)
        .box(w + 0.46, 0.2, 0.27, gt[D], 0, 2.75, -C / 2 - 0.1)
        .box(w + 0.4, 0.26, 0.24, gt[D], 0, 0, -C / 2 - 0.09)
        .box(0.2, 1.7, C, Kt[D], -w / 2 - 0.1, 0, 0)
        .box(0.27, 0.16, C, gt[D], -w / 2 - 0.1, 1.7, 0),
      D === 0)
    )
      for (let Me = 0; Me < 7; Me++) k.box(2.5, 0.02, 0.06, '#9aa5b8', 0, 0.35 + Me * 0.32, -C / 2 + 0.02);
    if ((D === 1 && (k.box(1.3, 1, 0.06, '#fff', 2, 1.35, -C / 2 + 0.02), pt.box(1.1, 0.8, 0.05, M ? '#31437a' : '#bfe9f5', 2, 1.45, -C / 2 + 0.05)), D > 1)) {
      let Me = M ? '#31437a' : '#bfe9f5';
      for (let un of D === 2 ? [-0.1] : [-w / 2 + 1.5, 0.1, w / 2 - 1.5])
        (k.box(1.5, 0.75, 0.06, '#fff', un, D === 2 ? 1.75 : 1.85, -C / 2 + 0.01), pt.box(1.36, 0.6, 0.05, Me, un, D === 2 ? 1.83 : 1.93, -C / 2 + 0.03));
    }
    (D === 0 &&
      k.box(0.7, 0.55, 0.6, '#c78a5a', 2.5, 0, 1.9, 0.3).box(0.55, 0.45, 0.5, '#d99b68', 2.4, 0.55, 1.9, -0.2).box(0.6, 0.5, 0.5, '#c78a5a', 1.75, 0, 2.15, -0.15),
      D > 0 && (dt(k, -w / 2 + 0.6, -C / 2 + 2.2, 1.1), dt(k, w / 2 - 0.5, 1.3, 0.9)),
      D > 2 && k.cyl(1.5, 1.5, 0.03, '#ffd9c7', -0.1, 0.005, C / 2 - 1.1, 26));
    let ae = new S(),
      Ue = new S();
    (U(ae, '#fff'),
      ae
        .box(0.62, 0.04, 0.4, '#5d6a88', 0, 0.65)
        .box(0.62, 0.42, 0.04, '#5d6a88', 0, 0.68, -0.2, 0, -0.2)
        .cyl(0.22, 0.18, 0.1, '#ff6a2b', 0, 0.42, 0.85, 14)
        .cyl(0.04, 0.04, 0.42, '#5d6a88', 0, 0, 0.85, 8),
      Ue.box(0.54, 0.34, 0.02, '#8fe3ea', 0, 0.73, -0.175, 0, -0.2));
    let qe = new Group();
    (qe.add(ae.mesh(), Ue.mesh(f, 0)), qe.position.set(0.35, 0, -0.35), z.add(k.mesh(), qe), pt.p.length && z.add(pt.mesh(f, 0)));
    let ye = ft('#ff6a2b', '#ffcb55');
    (ye.position.set(-0.7, 0, -0.6), (ye.rotation.y = 0.5), z.add(ye));
    let ke = g.team.map((Me) => {
      let un = kt[Me],
        ii = ft(un[0], Me === 'ines' ? '#fff' : '#ffcb55');
      return (ii.position.set(un[1], 0, un[2]), z.add(ii), ii);
    });
    ((yt = { s: $, g: z, W: w, D: C, lvl: D, o: {}, gens: [ye, ...ke], fx: [], night: M, team: g.team.join() }), R());
  }
  let le = !1;
  (p.addEventListener('webglcontextlost', (g) => {
    (g.preventDefault(), (le = !0));
  }),
    p.addEventListener('webglcontextrestored', () => {
      ((le = !1), (Mn = 0), R());
    }));
  let Ae = 0,
    Be = null,
    Ie = '',
    Mn = 1,
    Ke = 1,
    Mi = 0,
    Fn = e(0, 0, 0);
  function ss() {
    if (!Be) return;
    let g = Be.clientWidth,
      M = Be.clientHeight;
    g && M && (g !== Mn || M !== Ke) && ((Mn = g), (Ke = M), r.setSize(g, M, !1), (y.aspect = g / M), y.updateProjectionMatrix());
  }
  let ti = 1.03,
    zs = 0.05;
  function ks() {
    let g = Math.tan((y.fov * Math.PI) / 360),
      M = Ie === 'local' && yt,
      w = (M ? M.W / 2 + 0.35 : 4.75) / (g * y.aspect) + (M ? M.D * 0.28 : 2.6),
      C = (M ? M.D / 2 + (M.air || 0.9) : 5.3) / g + 0.8;
    v.fit = Math.max(w, C);
    Ie === 'room' && q && q.site === 'atelier' && (v.fit *= 0.83); /* à l'établi, on se penche sur le serveur */
    let D = v.fit * v.d;
    (y.position.set(v.x + Math.sin(zs) * Math.cos(ti) * D, Math.sin(ti) * D + 0.2, v.z - 0.15 + Math.cos(zs) * Math.cos(ti) * D), y.lookAt(v.x, 0.2, v.z - 0.15));
  }
  function ia() {
    let g = Math.tan((y.fov * Math.PI) / 360),
      M = Math.max(22, 4.1 / (g * y.aspect)) * at;
    (y.position.set(it + 1.6, 3.4 + 2.6 * at, M), y.lookAt(it, 3.6 + (at - 1), 0));
  }
  let E = (g, M, w) => (Fn.set(g, M, w).project(y), { x: ((Fn.x + 1) / 2) * Mn, y: ((1 - Fn.y) / 2) * Ke }),
    B = { n: 0, s: 0, prev: 0, off: 0, hold: 40 };
  function Z(g) {
    if (B.off || h || g > 250 || g < 1 || B.hold-- > 0 || ((B.s += g), ++B.n < 50)) return;
    let M = B.s / B.n;
    if (((B.n = B.s = 0), B.prev && M > B.prev * 0.9)) ((u = Math.min(1, u / 0.8)), (B.off = 1), a('topolab-qualite', u));
    else if (M > 21 && l * u > 1.05) ((B.prev = M), (u *= 0.8), (B.hold = 12), a('topolab-qualite', u));
    else {
      ((B.prev = 0), (B.hold = 240));
      return;
    }
    (d(), (Mn = 0));
  }
  const HV = hiver({ minuit: () => minuit, S, ft, U, N, H, m, f, dt, calme: n, nuit: s, b, X, Nt });
  const TR = train({ S, ft, U, N, H, m, f, dt, calme: n, nuit: s, b, X, Nt });
  Object.assign(nt, HV.pieces, TR.pieces);
  Object.assign(st, HV.appareils, TR.appareils);
  let J = 0,
    Y = 0,
    Et = 0,
    Pt = !1,
    Lt = (g = 2500) => {
      J = Math.max(J, performance.now() + g);
    };
  function Gt(g) {
    requestAnimationFrame(Gt);
    let M = g < J || A.length > 0 || se.size > 0,
      w = g - Et;
    if (((Et = g), (!M && g - Y < (h ? 48 : 31)) || (M && g - Y < 14))) return;
    if (!A.length && !se.size && i.cache && i.cache()) {
      if (Pt) {
        ((Y = g), (Mi = g));
        return;
      }
      Pt = !0;
    } else Pt = !1;
    ((Y = g), Ae++, M && Z(w));
    let C = Math.min(0.05, (g - Mi) / 1e3 || 0);
    if (((Mi = g), (L = g / 1e3), A.length)) {
      let z = A;
      A = [];
      for (let G of z) {
        let k = Math.max(0, Math.min(1, (g - G.s) / G.d));
        (g >= G.s && G.f(k === 1 ? 1 : G.e(k)), G.sh && (k === 1 || (!h && Ae % 5 === 0)) && R(), k < 1 ? A.push(G) : G.r());
      }
    }
    if (le || !Be || !Be.isConnected || document.hidden || window.__pause) return;
    ss();
    let D = n(),
      $ = D ? 1 : 1 - Math.pow(8e-4, C);
    if (Ie === 'city') {
      ze || ((j += ot * C), (ot *= Math.pow(0.02, C)));
      let z = Math.min(13, y.aspect * 4.6);
      let bd = et.deb ?? -2.4,
        bf = et.fin ?? 28.4,
        bm = (bd + bf) / 2;
      if (((j = Math.max(Math.min(z + bd, bm), Math.min(Math.max(bf - z, bm), j))), (it += (j - it) * $), ia(), !D)) {
        (et.anim && et.anim(L, C), et.tram && ((et.tram.position.x = ((L * 3.2) % 78) - 34), (et.car.position.x = 44 - ((L * 4.4) % 64)), (et.car.rotation.y = Math.PI)));
        for (let G of et.ppl)
          ((G.position.x += G.v * C),
            (G.position.x > (et.bord || 31) || G.position.x < -6) && ((G.v *= -1), (G.rotation.y *= -1)),
            (G.body.position.y = Math.abs(Math.sin(L * 6 + G.id)) * 0.07));
        (et.cl || []).forEach((G, k) => {
          ((G.position.x += C * (0.12 + k * 0.03)), G.position.x > 44 && (G.position.x = -18));
        });
      }
      ((et.mark.visible = Q > 0),
        Q > 0 &&
          (et.mark.position.set(place(Q), Math.min(Md > 1 ? 9.4 : 8.3, haut(Q) + 1.25) + (D ? 0 : Math.abs(Math.sin(L * 2.6)) * 0.4), 0.6),
          (et.mark.rotation.y = D ? 0 : Math.sin(L * 1.6) * 0.5)));
      for (let G of Rt) {
        let k = E(G.x, -0.1, 3.4);
        G.e.style.transform = `translate(${k.x}px,${Math.min(k.y, Ke - 54)}px) translate(-50%,0)`;
      }
      r.render(et.s, y);
    } else if (Ie === 'local' && yt)
      ((v.x += (v.tx - v.x) * $ * 0.7),
        (v.z += (v.tz - v.z) * $ * 0.7),
        (v.d += (v.td - v.d) * $ * 0.45),
        ks(),
        D || !yt.anim || yt.anim(L),
        D ||
          yt.gens.forEach((z, G) => {
            ((z.body.position.y = yt.joy > L ? Math.abs(Math.sin(L * 9 + G)) * 0.4 : Math.abs(Math.sin(L * 2 + G * 1.7)) * 0.03),
              (z.rotation.y = 0.4 + Math.sin(L * 0.6 + G * 2) * 0.6));
          }),
        Se(yt, C),
        r.render(yt.s, y));
    else if (Ie === 'room' && q) {
      if (((v.x += (v.tx - v.x) * $), (v.z += (v.tz - v.z) * $), (v.d += (v.td - v.d) * $ * 0.6), ks(), !D)) {
        (q.ring.scale.setScalar(1 + Math.sin(L * 6) * 0.06),
          (q.cli.body.position.y = q.joy > L ? Math.abs(Math.sin(L * 9)) * 0.5 : Math.sin(L * 2.2) * 0.015),
          (q.cli.rotation.y = Math.sin(L * 0.7) * 0.35),
          q.joy > L && (q.tech.body.position.y = Math.abs(Math.cos(L * 9)) * 0.5));
        for (let k in q.ln) {
          let pt = q.ln[k],
            Dt = (L * 0.35 + pt.ph) % 1;
          (pt.dot.position.copy(pt.c.getPoint(Dt)), (pt.dot.position.y += 0.05));
        }
        for (let k in q.dv) {
          let pt = q.dv[k];
          (pt.led && Ae % 6 === 0 && It(pt, L),
            pt.w &&
              pt.w.forEach((Dt, ae) => {
                let Ue = (L * 0.5 + ae / 3) % 1;
                (Dt.scale.setScalar(0.35 + Ue * 1.1), (Dt.material.opacity = 1 - Ue));
              }),
            k === 'net' && (pt.position.y = Math.sin(L * 1.4) * 0.08));
        }
        (Object.values(q.slots || {}).forEach((k) => (k.material.opacity = 0.4 + Math.sin(L * 4) * 0.2)),
          (q.fx = q.fx.filter(
            (k) => (
              (k.v.y -= 9 * C),
              k.position.addScaledVector(k.v, C),
              (k.rotation.x += C * 8),
              (k.l -= C * 1.5),
              k.scale.setScalar(Math.max(0.01, k.l)),
              k.l <= 0 ? (x(k), !1) : !0
            ),
          )));
      }
      let z = [];
      for (let k of Rt) {
        ((k.w = k.w || k.e.offsetWidth), (k.h = k.h || k.e.offsetHeight));
        let pt = E(k.x, k.id === 'net' ? 1.05 : 0, k.z + k.dz);
        k.p = pt;
      }
      let G = [...Rt].sort((k, pt) => k.z - pt.z || k.x - pt.x);
      G.forEach((k, pt) => (k.rk = pt && G[pt - 1].z === k.z ? G[pt - 1].rk + 1 : 0));
      for (let k of G.sort((pt, Dt) => pt.z - Dt.z || (pt.rk % 2) - (Dt.rk % 2) || pt.x - Dt.x)) {
        let pt = k.p.y;
        for (let Dt of z) Math.abs(Dt.x - k.p.x) < (Dt.w + k.w) / 2 - 3 && pt < Dt.y + Dt.h && pt + k.h > Dt.y && (pt = Dt.y + Dt.h + 2);
        ((k.oy = (k.oy ?? pt) + (pt - (k.oy ?? pt)) * (D ? 1 : 0.25)),
          Math.abs(pt - k.oy) > 40 && (k.oy = pt),
          z.push({ x: k.p.x, y: pt, w: k.w, h: k.h }),
          (k.tf = `translate3d(${(k.p.x - k.w / 2).toFixed(1)}px,${k.oy.toFixed(1)}px,0)`),
          k.tf !== k.of && (k.e.style.transform = k.of = k.tf));
      }
      const vus = [];
      for (const k of _.bouts || []) {
        const pt = q.ln[k.k];
        if (pt) {
          const a0 = pt.c.getPoint(k.z ? 0.72 : 0.28),
            ae = E(a0.x, 0.2, a0.z);
          k.w = k.w || k.e.offsetWidth;
          for (const o of vus) Math.abs(o.x - ae.x) < (o.w + k.w) / 2 && Math.abs(o.y - ae.y) < 19 && (ae.y = o.y + 20);
          vus.push({ x: ae.x, y: ae.y, w: k.w });
          k.e.style.transform = `translate(${ae.x.toFixed(1)}px,${ae.y.toFixed(1)}px) translate(-50%,-50%)`;
        }
      }
      for (const k in q.rg || {}) q.rg[k].scale.setScalar(D ? 1 : 1 + Math.sin(L * 6) * 0.25);
      for (let k of _.croix || []) {
        let pt = q.ln[k.k];
        if (pt) {
          let Dt = pt.c.getPoint(0.5),
            ae = E(Dt.x, Dt.y + 0.1, Dt.z);
          k.e.style.transform = `translate(${ae.x - 19}px,${ae.y - 19}px)`;
        }
      }
      (q.gh && (q.gh.material.opacity = 0.35 + Math.sin(L * 5) * 0.3), r.render(q.s, y));
    }
  }
  let Qt = (g, M) => {
    let w = Ht.dev.find((z) => z.id === g);
    if (!w) return;
    let C = Ot(w),
      D = ni(M),
      $ = D && D !== g && !D.startsWith('_slot') ? ((z) => e(z.x, 0, z.z))(Ot(Ht.dev.find((z) => z.id === D))) : bn(M);
    (q.pre.geometry.dispose(),
      (q.pre.geometry = new TubeGeometry(
        new QuadraticBezierCurve3(e(C.x, 0.5, C.z), e((C.x + $.x) / 2, 1.1, (C.z + $.z) / 2), e($.x, D && D !== g ? 0.45 : 0.2, $.z)),
        14,
        0.06,
        6,
      )),
      (q.pre.visible = !0),
      Rt.forEach((z) => z.e.classList.toggle('s', z.id === g || z.id === D)));
  };
  function Zt(g, M) {
    if ((q && q.gh && (x(q.gh), (q.gh = null)), !g || !q || !Ht)) return;
    Lt(9e3);
    let w = Ht.dev.find(($) => $.id === g),
      C = Ht.dev.find(($) => $.id === M);
    if (!w || !C) return;
    let D = new Mesh(new TubeGeometry(lt(w, C), 30, 0.1, 6), new MeshBasicMaterial({ color: '#ff6a2b', transparent: !0, opacity: 0.6 }));
    ((D.userData.own = 1), q.g.add(D), (q.gh = D));
  }
  function qt(g, M) {
    ((Pt = !1),
      M !== 'room' && _.croix && (_.croix.forEach((w) => w.e.remove()), (_.croix = null), (_.k = '')),
      Lt(3e3),
      (Be = g),
      (Ie = M),
      g.append(p, _),
      (Mn = Ke = 0),
      (p.style.touchAction = M === 'city' ? 'pan-y' : 'none'),
      ss());
  }
  let se = new Map(),
    ze = 0,
    Yt = null,
    rn = 0,
    pe = new Raycaster(),
    jt = new Plane(e(0, 1, 0), 0),
    Bn = (g) => {
      let M = p.getBoundingClientRect();
      return { x: g.clientX - M.left, y: g.clientY - M.top };
    },
    me = (g) => (pe.setFromCamera(new Vector2((g.x / Mn) * 2 - 1, 1 - (g.y / Ke) * 2), y), pe),
    bn = (g) => me(g).ray.intersectPlane(jt, e(0, 0, 0)) || e(0, 0, 0),
    rs = () => Ke / (2 * v.fit * v.d * Math.tan((y.fov * Math.PI) / 360)),
    ei = new Vector3();
  function ni(g) {
    if (Ie !== 'room') return null;
    let M = null,
      w = 1e9,
      C = me(g).ray;
    for (let D in q.dv) {
      let $ = C.intersectBox(q.dv[D].bx, ei);
      if ($) {
        let z = $.distanceTo(C.origin);
        z < w && ((w = z), (M = D));
      }
    }
    if (M) return M;
    /* emplacements de l'atelier : la case touchée passe avant les étiquettes */
    if (Vt)
      for (let D of Vt)
        if (D.w) {
          let $ = Ot(D),
            z = bn(g);
          if (Math.abs(z.x - $.x) < D.w / 2 + 0.1 && Math.abs(z.z - $.z) < D.d / 2 + 0.1) return D.id;
        }
    for (let D of Rt) if (D.p && Math.abs(g.x - D.p.x) < D.w / 2 + 6 && g.y > D.oy - 5 && g.y < D.oy + D.h + 7) return D.id;
    w = Math.max(44, rs() * 0.75);
    for (let D of Rt) {
      let $ = E(D.x, D.id === 'net' ? 1.6 : 0.45, D.z),
        z = Math.hypot($.x - g.x, $.y - g.y);
      z < w && ((w = z), (M = D.id));
    }
    return M;
  }
  function De(g) {
    let M = null,
      w = Math.max(16, rs() * 0.16);
    for (let C in q.ln) {
      let D = q.ln[C];
      if (D.dot && !D.children[0].isPoints)
        for (let $ = 2; $ <= 18; $++) {
          let z = D.c.getPoint($ / 20),
            G = E(z.x, z.y, z.z),
            k = Math.hypot(G.x - g.x, G.y - g.y);
          k < w && ((w = k), (M = C));
        }
    }
    return M;
  }
  (p.addEventListener('pointerdown', (g) => {
    Lt();
    try {
      p.setPointerCapture(g.pointerId);
    } catch {}
    let M = Bn(g);
    if ((se.set(g.pointerId, M), Ie === 'city')) ((ze = 1), (ot = 0), (Yt = { p: M, x: j, m: 0, lx: M.x, t: g.timeStamp }));
    else {
      let w = se.size === 1 ? ni(M) : null;
      if (((Yt = { p: M, m: 0, id: w, x: v.tx, z: v.tz, w: bn(M) }), se.size === 2)) {
        let [C, D] = [...se.values()];
        ((rn = Math.hypot(C.x - D.x, C.y - D.y)), (Yt = { m: 1, d: v.td }), q && (q.pre.visible = !1));
      }
    }
  }),
    p.addEventListener('pointermove', (g) => {
      if (!se.size && Ie === 'room' && g.pointerType === 'mouse') {
        let C = i.depart && i.depart();
        C ? (Lt(500), Qt(C, Bn(g))) : q.pre.visible && (q.pre.visible = !1);
        return;
      }
      if (!se.has(g.pointerId) || !Yt) return;
      let M = Bn(g);
      if ((se.set(g.pointerId, M), se.size === 2 && Ie !== 'city')) {
        let [C, D] = [...se.values()];
        v.td = Math.max(0.35, Math.min(1.25, (Yt.d * rn) / Math.max(20, Math.hypot(C.x - D.x, C.y - D.y))));
        return;
      }
      if (!Yt.p || (Math.hypot(M.x - Yt.p.x, M.y - Yt.p.y) > 9 && (Yt.m = 1), !Yt.m)) return;
      if (Ie === 'city') {
        let C = (44 * Math.tan((y.fov * Math.PI) / 360)) / Ke;
        j = Yt.x - (M.x - Yt.p.x) * C;
        let D = (g.timeStamp - Yt.t) / 1e3;
        (D > 0 && (ot = ot * 0.6 - (((M.x - Yt.lx) * C) / D) * 0.4), (Yt.lx = M.x), (Yt.t = g.timeStamp));
        return;
      }
      if (Yt.id && !Yt.id.startsWith('_slot') && i.canDrag()) return Qt(Yt.id, M);
      let w = (2 * v.fit * v.d * Math.tan((y.fov * Math.PI) / 360)) / Ke;
      ((v.tx = Math.max(-4.5, Math.min(4.5, Yt.x - (M.x - Yt.p.x) * w))), (v.tz = Math.max(-4.5, Math.min(4.5, Yt.z - ((M.y - Yt.p.y) * w) / Math.sin(ti)))));
    }));
  let Sn = (g) => {
    if ((Lt(), !se.delete(g.pointerId))) return;
    let w = Yt,
      C = Bn(g);
    if (((ze = 0), se.size)) {
      Yt = null;
      return;
    }
    if (((Yt = null), q && (q.pre.visible = !1), !w || !w.p || g.type === 'pointercancel')) return;
    if (Ie === 'city') {
      if (!w.m) {
        let $ = me(C).intersectObjects(et.G.map((z) => z.hit))[0];
        $ && i.site($.object.userData.i);
      }
      return;
    }
    if (w.m) {
      if (w.id && i.canDrag()) {
        let $ = ni(C);
        if ($ === w.id) return i.tap(w.id);
        ($ && $ !== w.id && !$.startsWith('_slot') && !w.id.startsWith('_slot') && i.join(w.id, $), Rt.forEach((z) => z.e.classList.toggle('s', z.id === Xt)));
      }
      return;
    }
    if (w.id) return i.tap(w.id);
    if (Ie !== 'room') return;
    let D = De(C);
    i.cable(D);
  };
  (p.addEventListener('pointerup', Sn),
    p.addEventListener('pointercancel', Sn),
    p.addEventListener(
      'wheel',
      (g) => {
        (Lt(900),
          Ie !== 'city'
            ? (g.preventDefault(), (v.td = Math.max(0.35, Math.min(1.25, v.td * (1 + Math.sign(g.deltaY) * 0.1)))))
            : Math.abs(g.deltaX) > Math.abs(g.deltaY) && (g.preventDefault(), (j += g.deltaX * 0.02)));
      },
      { passive: !1 },
    ),
    requestAnimationFrame(Gt),
    Wt(0),
    (Mt = cle(0)),
    r.compile(et.s, y));
  let as = () => {
    let g = new Scene();
    H(g, { left: -1, right: 1, top: 1, bottom: -1, near: 1, far: 2 }, !1);
    let M = new BoxGeometry(1, 1, 1),
      w = new Float32BufferAttribute(new Float32Array(72).fill(1), 3);
    M.setAttribute('color', w);
    let C = [m, f, new MeshLambertMaterial(), new MeshBasicMaterial(), new MeshBasicMaterial({ transparent: !0, side: 2 }), new MeshBasicMaterial({ transparent: !0 })];
    for (let $ of C) {
      let z = new Mesh(M, $);
      ((z.receiveShadow = z.castShadow = $ === m), g.add(z));
    }
    let D = new InstancedMesh(M, new MeshBasicMaterial(), 1);
    (D.setColorAt(0, t('#fff')), g.add(D, new Points(M, new PointsMaterial({ size: 0.1 }))), r.compile(g, y), g.userData.sun.dispose(), D.dispose(), M.dispose());
  };
  setTimeout(() => {
    try {
      as();
    } catch {}
  }, 1600);
  let Xe = 0;
  return {
    leger(g) {
      if (g === void 0) return h;
      ((h = g), a('topolab-leger', g ? '1' : '0'), g || ((u = 1), (B = { n: 0, s: 0, prev: 0, off: 0, hold: 40 }), a('topolab-qualite', 1)), d(), (Mn = 0), (Pt = !1));
    },
    mem: () => ({ ...r.info.memory }),
    perdre: () => {
      let g = r.getContext().getExtension('WEBGL_lose_context');
      (g.loseContext(), setTimeout(() => g.restoreContext(), 400));
    },
    info: () => ({ ...r.info.render, dpr: r.getPixelRatio() }),
    mount: qt,
    sync: Ct,
    fly: $t,
    walk: (g) => ut(Ht && Ht.dev.find((M) => M.id === g)),
    dark: s,
    nuit: (g) => { force = !!g; },
    city(g, M) {
      let C = !Xe;
      Md = M.monde || 1;
      Wg = M.wag || [];
      minuit = !!M.minuit;
      let w = cle(M.lvl);
      ((Xe = 1),
        w !== Mt && (Wt(M.lvl), (Mt = w)),
        (Q = M.next),
        (_.kind = 'city'),
        (_.q = ''),
        (_.innerHTML = ''),
        (Rt = M.labels.map((D, $) => {
          let z = document.createElement('button');
          ((z.type = 'button'), (z.className = 'l3 c'), (z.dataset.a = D.a));
          let G = document.createElement('b'),
            k = document.createElement('span');
          return (
            (G.textContent = D.n),
            (k.textContent = D.t),
            z.append(G, k),
            (z.onfocus = () => {
              (Lt(1200), (j = place($)), (ot = 0));
            }),
            _.append(z),
            { e: z, x: place($) }
          );
        })),
        qt(g, 'city'),
        M.go != null && ((j = M.go === 1 ? 3.2 : place(M.go)), C && !n() && ((it = Md === 3 ? -12 : 26), (at = 1.25), b(1900, (D) => (at = 1.25 - 0.25 * D), { e: X }))));
    },
    zoom(g) {
      return b(
        520,
        (M) => {
          ((at = 1 - 0.5 * M), (j = place(g)));
        },
        { e: X },
      ).then(() => setTimeout(() => (at = 1), 400));
    },
    pointe: (g) => {
      let M = p.getBoundingClientRect(),
        w = (D) => [D.x + M.left, D.y + M.top];
      if (g.includes('-')) {
        let D = q.ln[g];
        if (!D) return null;
        let $ = D.c.getPoint(0.5);
        return w(E($.x, $.y + 0.1, $.z));
      }
      let C = Rt.find((D) => D.id === g);
      return C ? w(E(C.x, C.id === 'net' ? 1.6 : 0.45, C.z)) : null;
    },
    fantome: Zt,
    local(g, M) {
      let w = M.team.join(),
        F = (M.monde || 1) + '|' + (M.serveurs || []).join();
      (!yt || yt.lvl !== M.lvl || yt.night !== s() || yt.team !== w || yt.cle !== F || M.neuf === 'lvl') && (M.monde > 1 ? (yt && tt(yt), (yt = (M.monde === 3 ? TR : HV).salle(M)), R()) : Fe(M), (yt.cle = F), (yt.obj = M.monde === 3 ? TR.objets : M.monde === 2 ? HV.objets : St));
      for (let C in yt.o) (!M.a.includes(C) || C === M.neuf) && (x(yt.o[C]), delete yt.o[C]);
      if (
        ((_.innerHTML = ''),
        (_.q = ''),
        (_.kind = 'local'),
        (Rt = []),
        (v.tx = v.tz = 0),
        (v.td = 1),
        qt(g, 'local'),
        n() || ((v.d = 1.3), (v.x = v.z = 0)),
        M.neuf === 'lvl' && !n())
      )
        (M.a.forEach((C, D) => {
          ce(C);
          let $ = yt.o[C];
          $ && ($.scale.setScalar(0.001), b(420, (z) => $.scale.setScalar(Math.max(0.001, z)), { wait: 500 + D * 130, e: P, sh: 1 }));
        }),
          (yt.joy = L + 4),
          Lt(4500));
      else {
        for (let C of M.a) C !== M.neuf && ce(C);
        M.neuf && (ce(M.neuf, 1), (yt.joy = L + 3.5));
      }
    },
    async transforme(g) {
      if (!et) return;
      (Lt(5e3), (j = 0), (ot = 0));
      let M = et.G[0];
      (n() ||
        (await new Promise((C) => setTimeout(C, 700)),
        i.snd('boum'),
        await b(
          750,
          (C) => {
            ((M.scale.y = Math.max(0.01, 1 - C)), (M.position.x = Math.sin(C * 40) * 0.06));
          },
          { e: X, sh: 1 },
        )),
        Wt(g),
        (Mt = cle(g)));
      let w = et.G[0];
      (n() || ((w.scale.y = 0.01), i.snd('gagne'), await b(1e3, (C) => (w.scale.y = Math.max(0.01, C)), { e: P, sh: 1 })), (w.scale.y = 1), R());
    },
    rise() {
      let g = et && et.G[0];
      g && ((j = 0), b(900, (M) => (g.scale.y = Math.max(0.01, M)), { e: P, sh: 1 }).then(() => (g.scale.y = 1)));
    },
    depart: () => 0,
    view(g) {
      (Lt(900), g === '0' ? ((v.tx = v.tz = 0), (v.td = 1)) : (v.td = Math.max(0.35, Math.min(1.25, v.td * (g === '+' ? 0.75 : 1.33)))));
    },
    cadre(g) {
      const M = g && Ht && Ht.dev.find((w) => w.id === g),
        w = M && Ot(M);
      ((v.tx = w ? w.x * 0.75 : 0), (v.tz = w ? w.z * 0.75 : 0), (v.td = w ? 0.66 : 1), Lt(1200));
    },
    joy() {
      (Lt(3200), q && (q.joy = L + 3));
    },
    fusee: () => et && et.fusee && (Lt(4000), et.fusee(it)),
    signe: (g, M) => {
      let w = Ht && Ht.dev.find((C) => C.id === g);
      w && (Lt(1500), Jt(w, M ? '#15b884' : '#ff4d5a'), M || Bt(Ot(w).x, Ot(w).z, '#ff4d5a', 8, 0.6));
    },
    kind: () => Ie,
    loco: () => yt && { lvl: yt.lvl, o: Object.keys(yt.o) },
    pos: (g) => {
      let M = Rt.find((D) => D.id === g),
        w = E(M.x, M.id === 'net' ? 1.6 : 0.5, M.z),
        C = p.getBoundingClientRect();
      return [w.x + C.left, w.y + C.top];
    },
    rc: v,
    cam: () => [j, it],
  };
};
