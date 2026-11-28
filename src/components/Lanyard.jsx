import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { PROFILE } from '../data'

const CW = 2.0, CH = 2.9, CLIP = 0.42, CL = CH + CLIP // tamanho do crachá e distância argola -> base
const RED = '#d71920', INK = '#111318'

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')] }
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t }
const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r) }

function frontTexture() {
  const [c, x] = mk(1024, 1472)
  x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, 1024, 1472)
  for (let i = 0; i < 6000; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.025})`; x.fillRect(Math.random() * 1024, Math.random() * 1472, 2, 2) }
  x.fillStyle = RED; x.fillRect(0, 0, 1024, 330) // faixa superior
  rr(x, 372, 36, 280, 52, 26); x.fillStyle = '#7d0d12'; x.fill(); rr(x, 380, 44, 264, 36, 18); x.fillStyle = '#2a0406'; x.fill() // fenda do clipe
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '900 150px Inter, Arial Black, sans-serif'; x.fillText('DEVELOPER', 512, 262)
  rr(x, 100, 390, 824, 560, 28); x.save(); x.clip() // área da foto (silhueta, sem foto real)
  const g = x.createLinearGradient(0, 390, 0, 950); g.addColorStop(0, '#f1f2f5'); g.addColorStop(1, '#d8dbe2'); x.fillStyle = g; x.fillRect(100, 390, 824, 560)
  x.fillStyle = '#c3c7d1'; x.beginPath(); x.ellipse(512, 960, 280, 250, 0, Math.PI, 0); x.fill()
  x.fillStyle = '#b3b8c4'; x.beginPath(); x.arc(512, 640, 110, 0, 7); x.fill(); x.restore()
  x.fillStyle = INK; x.font = '800 92px Inter, Arial, sans-serif'; x.fillText(PROFILE.fullName, 512, 1060)
  x.fillStyle = '#2f3540'; x.font = '600 42px Inter, Arial, sans-serif'; x.fillText('Técnico em Informática para Internet', 512, 1120)
  x.fillStyle = RED; x.font = '800 40px Inter, Arial, sans-serif'; x.fillText('SENAC  ·  T.I.I 15', 512, 1180)
  x.fillStyle = INK; x.fillRect(100, 1230, 824, 4)
  x.textAlign = 'left'; x.font = '900 92px Inter, Arial Black, sans-serif'; x.fillText('PORTFÓLIO', 100, 1390)
  for (let i = 0; i < 18; i++) x.fillRect(790 + i * 7, 1318, i % 3 ? 3 : 5, 80) // código de barras
  return tex(c)
}
function backTexture() {
  const [c, x] = mk(1024, 1472)
  x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, 1024, 1472); x.fillStyle = RED; x.fillRect(0, 0, 1024, 200)
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '800 64px Inter, Arial, sans-serif'; x.fillText('FALE COMIGO', 512, 128)
  x.fillStyle = INK
  for (let i = 0; i < 25; i++) for (let j = 0; j < 25; j++) if (Math.random() > 0.5 || (i < 7 && j < 7) || (i > 17 && j < 7) || (i < 7 && j > 17)) x.fillRect(212 + i * 24, 330 + j * 24, 22, 22)
  x.font = '600 40px Inter, Arial, sans-serif'; x.fillText('linkedin.com/in/thales-gomes7', 512, 1050)
  x.fillStyle = RED; x.font = '800 44px Inter, Arial, sans-serif'; x.fillText(PROFILE.fullName, 512, 1120)
  return tex(c)
}
function strapMaps() { // fita vermelha de tecido com costura e o nome em branco
  const [c, x] = mk(128, 1024); x.fillStyle = RED; x.fillRect(0, 0, 128, 1024)
  x.fillStyle = '#fff'; x.font = '700 52px Inter, Arial, sans-serif'; x.textAlign = 'center'; x.save(); x.translate(64, 512); x.rotate(Math.PI / 2)
  x.fillText(PROFILE.fullName + '   •   ' + PROFILE.fullName, 0, 18); x.restore()
  x.strokeStyle = '#ffb3b6'; x.setLineDash([14, 10]); x.lineWidth = 3; x.beginPath(); x.moveTo(10, 0); x.lineTo(10, 1024); x.moveTo(118, 0); x.lineTo(118, 1024); x.stroke()
  const [b, y] = mk(128, 1024); y.fillStyle = '#808080'; y.fillRect(0, 0, 128, 1024)
  for (let j = 0; j < 1024; j += 4) { y.fillStyle = j % 8 ? '#9a9a9a' : '#6a6a6a'; y.fillRect(0, j, 128, 2) }
  const m = tex(c); m.wrapT = THREE.RepeatWrapping; const bm = tex(b, false); bm.wrapT = THREE.RepeatWrapping; return [m, bm]
}

export default function Lanyard() {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer)
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.8
    const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 60); cam.position.set(0, 0.1, 9)
    const key = new THREE.DirectionalLight(0xfff6ec, 2.2); key.position.set(-3, 4, 6); scene.add(key)
    const rim = new THREE.DirectionalLight(0xffd9da, 1.4); rim.position.set(4, 2, -4); scene.add(rim)

    // ---- crachá (PVC com verniz) ----
    const card = new THREE.Group()
    card.add(new THREE.Mesh(new RoundedBoxGeometry(CW, CH, 0.05, 6, 0.08), new THREE.MeshPhysicalMaterial({ color: '#ececec', roughness: 0.45, clearcoat: 0.6 })))
    const faceMat = (map) => new THREE.MeshPhysicalMaterial({ map, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.12 })
    const front = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.03, CH - 0.03), faceMat(frontTexture())); front.position.z = 0.0255
    const back = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.03, CH - 0.03), faceMat(backTexture())); back.rotation.y = Math.PI; back.position.z = -0.0255
    card.add(front, back)
    const steel = new THREE.MeshPhysicalMaterial({ color: '#cfd5df', metalness: 1, roughness: 0.2, clearcoat: 0.3 })
    const plate = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.2, 0.09, 4, 0.04), steel); plate.position.set(0, CH / 2 - 0.1, 0)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.026, 16, 40), steel); ring.position.set(0, CH / 2 + 0.17, 0)
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 20), steel); pin.position.set(0, CH / 2 + 0.03, 0)
    card.add(plate, ring, pin); scene.add(card)

    // ---- fita (corda de verlet + tecido) ----
    let U = 0.0084 // unidades 3D por pixel (muda no celular)
    const N = 10, SEG = 0.6
    const home = { x: 0, y: 6 }, anc = { x: 0, y: 6 }, lim = { x: 1, yMin: -2, yMax: 2, xw: 3, floor: -3 }
    const pts = Array.from({ length: N + 2 }, (_, i) => ({ x: 0.0001 * i, y: 6 - i * SEG, px: 0.0001 * i, py: 6 - i * SEG }))
    const rib = new THREE.BufferGeometry()
    rib.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3)); rib.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((N + 1) * 4), 2))
    const idx = []; for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
    rib.setIndex(idx); rib.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(Array.from({ length: (N + 1) * 2 }, () => [0, 0, 1]).flat()), 3))
    const [sMap, sBump] = strapMaps()
    const strap = new THREE.Mesh(rib, new THREE.MeshPhysicalMaterial({ map: sMap, bumpMap: sBump, bumpScale: 0.25, emissive: 0xffffff, emissiveMap: sMap, emissiveIntensity: 0.04, side: THREE.DoubleSide, roughness: 0.75, sheen: 0.4, sheenColor: new THREE.Color('#ffb3b6'), sheenRoughness: 0.5 }))
    strap.frustumCulled = false; scene.add(strap)

    // ---- interação: o crachá repousa no lugar original, mas pode ser arrastado livremente pela tela ----
    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), target = new THREE.Vector3()
    let drag = false, swallow = 0
    const cv = renderer.domElement
    Object.assign(cv.style, { position: 'fixed', inset: '0', width: '100vw', height: '100vh', zIndex: 40, pointerEvents: 'none' })
    const aim = (e) => { mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, cam) }
    const onCard = (e) => { if (cv.style.visibility === 'hidden') return false; aim(e); return ray.intersectObject(card, true).length > 0 }
    const setTarget = (e) => { aim(e); ray.ray.intersectPlane(plane, target) }
    const down = (e) => {
      if (e.button > 0 || !onCard(e)) return
      drag = true; swallow = performance.now(); setTarget(e); e.preventDefault(); e.stopPropagation()
      document.body.style.cursor = 'grabbing'; document.body.style.userSelect = 'none'
    }
    const move = (e) => { if (drag) { setTarget(e); e.preventDefault() } else if (e.pointerType === 'mouse') document.body.style.cursor = onCard(e) ? 'grab' : '' }
    const up = () => { if (!drag) return; drag = false; document.body.style.cursor = ''; document.body.style.userSelect = '' }
    const noClick = (e) => { if (performance.now() - swallow < 400 && onCard(e)) { e.stopPropagation(); e.preventDefault() } } // pegar o crachá não clica no que está embaixo
    const tstart = (e) => { const t = e.touches[0]; if (t && onCard(t)) e.preventDefault() } // não rola a página ao pegar o crachá
    const tmove = (e) => { if (drag) e.preventDefault() }
    addEventListener('pointerdown', down, true); addEventListener('pointermove', move, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up)
    addEventListener('click', noClick, true); addEventListener('touchstart', tstart, { passive: false }); addEventListener('touchmove', tmove, { passive: false })

    const layout = (init) => {
      const w = innerWidth, h = innerHeight; U = w < 820 ? 0.0125 : Math.max(0.0084, 7.4 / h) // em telas baixas o crachá diminui para caber pendurado
      renderer.setSize(w, h); cam.aspect = w / h
      cam.position.z = (h * U) / (2 * Math.tan(THREE.MathUtils.degToRad(17.5))); cam.updateProjectionMatrix()
      const r = el.getBoundingClientRect(), pageTop = r.top + scrollY // posição do local original na página
      home.x = (r.left + r.width / 2 - w / 2) * U; home.y = (h * U) / 2 - pageTop * U + 2.4
      lim.x = Math.max(0.4, (w * U) / 2 - 1.3); lim.xw = (w * U) / 2 - 0.5
      if (init) { anc.x = home.x; anc.y = home.y; pts.forEach((p, i) => { p.x = p.px = home.x + 0.0001 * i; p.y = p.py = home.y - i * SEG }) }
    }
    layout(true); const ro = new ResizeObserver(() => layout(false)); ro.observe(el); addEventListener('resize', () => layout(false))

    // física: a última partícula é a base do crachá (mais pesada), a anterior é a argola
    const step = (dt) => {
      for (let i = 1; i <= N + 1; i++) {
        const p = pts[i], heavy = i === N + 1
        const vx = (p.x - p.px) * (heavy ? 0.992 : 0.985), vy = (p.y - p.py) * (heavy ? 0.992 : 0.985)
        p.px = p.x; p.py = p.y; p.x += vx; p.y += vy - (heavy ? 34 : 12) * dt * dt
      }
      if (drag) { // arrasta o crachá pelo centro, sempre dentro dos limites
        const a = pts[N], b = pts[N + 1], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
        const dx = THREE.MathUtils.clamp(target.x, -lim.x, lim.x) - mx, dy = THREE.MathUtils.clamp(target.y, lim.yMin, lim.yMax) - my
        a.x += dx * 0.35; a.y += dy * 0.35; b.x += dx * 0.35; b.y += dy * 0.35
      }
      for (let k = 0; k < 16; k++) {
        pts[0].x = anc.x; pts[0].y = anc.y
        for (let i = 0; i <= N; i++) {
          const a = pts[i], b = pts[i + 1], L = i === N ? CL : SEG
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6, f = (d - L) / d
          const wa = i === 0 ? 0 : (i === N ? 0.4 : 0.5), wb = i === N ? 0.6 : 0.5
          a.x += dx * f * wa; a.y += dy * f * wa; b.x -= dx * f * wb; b.y -= dy * f * wb
        }
      }
      // o crachá pode ir a qualquer lugar visível da tela, mas não sai dela
      for (let i = N; i <= N + 1; i++) {
        const p = pts[i]
        if (p.x > lim.xw) { p.x = lim.xw; p.px = lim.xw } else if (p.x < -lim.xw) { p.x = -lim.xw; p.px = -lim.xw }
      }
    }
    let raf, last = performance.now(), t = 0, visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(el) // pausa quando o local original está fora da tela
    const loop = (now) => {
      const on = visible || drag; cv.style.visibility = on ? 'visible' : 'hidden'
      if (!on) { last = now; raf = requestAnimationFrame(loop); return }
      cam.position.y = 0.1 - scrollY * U // o crachá rola junto com a página (não fica grudado na tela)
      const camY = cam.position.y, hh = (innerHeight * U) / 2
      lim.yMin = camY - hh + 1.7; lim.yMax = camY + hh - 1.7; lim.floor = camY - hh + 0.15
      const dt = Math.min(0.033, (now - last) / 1000); last = now; t += dt
      const rest = home.y - N * SEG - CL * 0.5
      const wx = drag ? home.x + (THREE.MathUtils.clamp(target.x, -lim.x, lim.x) - home.x) * 0.85 : home.x
      const wy = drag ? Math.max(home.y + (THREE.MathUtils.clamp(target.y, lim.yMin, lim.yMax) - rest) * 0.85, camY + hh + 0.4) : home.y
      anc.x += (wx - anc.x) * 0.12; anc.y += (wy - anc.y) * 0.12
      for (let s = 0; s < 3; s++) step(dt / 3)
      const pos = rib.attributes.position, uv = rib.attributes.uv; let len = 0
      for (let i = 0; i <= N; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)]
        let nx = -(b.y - a.y), ny = b.x - a.x; const m = Math.hypot(nx, ny) || 1; nx = (nx / m) * 0.16; ny = (ny / m) * 0.16
        if (i > 0) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
        pos.setXYZ(i * 2, pts[i].x - nx, pts[i].y - ny, 0); pos.setXYZ(i * 2 + 1, pts[i].x + nx, pts[i].y + ny, 0)
        uv.setXY(i * 2, 1, len * 0.5); uv.setXY(i * 2 + 1, 0, len * 0.5)
      }
      pos.needsUpdate = true; uv.needsUpdate = true
      const A = pts[N], B = pts[N + 1], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d
      card.rotation.z = Math.atan2(ux, -uy)
      card.rotation.y = Math.sin(t * 0.9) * 0.22 + THREE.MathUtils.clamp((B.x - B.px) * 6, -0.5, 0.5)
      card.position.set(A.x + ux * (CH / 2 + CLIP * 0.55), A.y + uy * (CH / 2 + CLIP * 0.55), 0)
      renderer.render(scene, cam); raf = requestAnimationFrame(loop)
    }
    pts[N + 1].x += 0.4; raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); up()
      removeEventListener('pointerdown', down, true); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up)
      removeEventListener('click', noClick, true); removeEventListener('touchstart', tstart); removeEventListener('touchmove', tmove)
      scene.traverse((o) => { o.geometry?.dispose(); const mt = o.material; mt && [].concat(mt).forEach((mm) => { mm.map?.dispose(); mm.bumpMap?.dispose(); mm.dispose() }) })
      pm.dispose(); renderer.dispose(); cv.remove()
    }
  }, [])
  return <div className="lan3d" ref={box} aria-label="Crachá interativo: arraste para balançar" role="img" />
}
