import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { SKILLS } from '../skills'
import { ICONS } from '../icons'

const COLS = 4, PITCH = 1.24, H = 0.95, TAPER = 0.8, DISH = 0.05, FLOOR = -H / 2 - 0.02

// ---- texturas procedurais ----
function iconTexture(key) {
  const c = document.createElement('canvas'); c.width = c.height = 512
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'
  const icon = ICONS[key]
  if (key === 'JS' || key === 'TS') { x.font = '900 330px Inter, Arial Black, sans-serif'; x.fillText(key, 256, 270) }
  else if (icon) { x.save(); x.translate(30, 30); x.scale(19.3, 19.3); x.fill(new Path2D(icon.path)); x.restore() }
  else if (key === 'AW') { x.font = '800 210px Inter, Arial, sans-serif'; x.fillText('aws', 256, 220); x.lineWidth = 18; x.lineCap = 'round'; x.beginPath(); x.moveTo(110, 335); x.quadraticCurveTo(256, 430, 402, 320); x.stroke() }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t
}
function grainTexture() { // microtextura do plástico ABS
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256)
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (Math.random() - 0.5) * 70; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 }
  x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t
}
function radial(inner, outer) { // máscara circular (sombra de contato / reflexo)
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')
  const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, inner); g.addColorStop(0.55, outer); g.addColorStop(1, outer)
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
}

// ---- tecla: afunilada, bordas chanfradas, topo côncavo, AO no pé ----
function keycapGeometry() {
  // caixa densa -> arredondada -> afunilada -> topo côncavo (malha própria: o RoundedBox não tem vértices no centro do topo)
  let g = new THREE.BoxGeometry(1, H, 1, 36, 14, 36); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g, 1e-4)
  const p = g.attributes.position, col = new Float32Array(p.count * 3), R = 0.2, hx = 0.5 - R, hy = H / 2 - R, v = new THREE.Vector3(), c = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); c.set(THREE.MathUtils.clamp(v.x, -hx, hx), THREE.MathUtils.clamp(v.y, -hy, hy), THREE.MathUtils.clamp(v.z, -hx, hx))
    const d = v.clone().sub(c); if (d.lengthSq() > 0) v.copy(c).add(d.normalize().multiplyScalar(R))
    const u = (v.y + H / 2) / H, k = THREE.MathUtils.lerp(1, TAPER, u); v.x *= k; v.z *= k
    if (v.y > H / 2 - 1e-4) { const r = Math.min(1, Math.hypot(v.x, v.z) / 0.34); v.y -= DISH * (1 - r * r) }
    p.setXYZ(i, v.x, v.y, v.z)
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = THREE.MathUtils.lerp(0.4, 1, THREE.MathUtils.smoothstep(u, 0, 0.55))
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g
}
function skinGeometry() { // decalque que acompanha o côncavo
  const g = new THREE.PlaneGeometry(0.6, 0.6, 14, 14); g.rotateX(-Math.PI / 2); const p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const r = Math.min(1, Math.hypot(p.getX(i), p.getZ(i)) / 0.34); p.setY(i, H / 2 - DISH * (1 - r * r) + 0.004) }
  g.computeVertexNormals(); return g
}

export default function Skills() {
  const box = useRef(null)
  const [cur, setCur] = useState(null)

  useEffect(() => {
    const el = box.current
    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.toneMapping = THREE.NoToneMapping
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene(); scene.background = new THREE.Color('#ffffff')
    const pm = new THREE.PMREMGenerator(renderer)
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.35
    RectAreaLightUniformsLib.init()
    const soft = new THREE.RectAreaLight(0xffffff, 2.4, 9, 6); soft.position.set(-5, 8, 4); soft.lookAt(0, 0, 0); scene.add(soft)
    const strip = new THREE.RectAreaLight(0xffe3e3, 1.2, 10, 1.4); strip.position.set(6, 3.5, -5); strip.lookAt(0, 0, 0); scene.add(strip)
    const sun = new THREE.DirectionalLight(0xffffff, 0.7); sun.position.set(-4, 10, 5); sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 10; sun.shadow.blurSamples = 20; sun.shadow.bias = -0.0005
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 }); scene.add(sun)

    // chão espelhado: reflexo visível só perto das teclas
    const mirror = new Reflector(new THREE.PlaneGeometry(16, 16), { color: 0xaaaaaa, textureWidth: 1024, textureHeight: 1024 })
    mirror.rotation.x = -Math.PI / 2; mirror.position.y = FLOOR; scene.add(mirror)
    const veil = new THREE.Mesh(new THREE.PlaneGeometry(16.4, 16.4), new THREE.MeshBasicMaterial({ map: radial('rgba(255,255,255,0.62)', 'rgba(255,255,255,1)'), transparent: true, toneMapped: false }))
    veil.rotation.x = -Math.PI / 2; veil.position.y = FLOOR + 0.004; scene.add(veil)
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.26 }))
    shade.rotation.x = -Math.PI / 2; shade.position.y = FLOOR + 0.008; shade.receiveShadow = true; scene.add(shade)

    const cap = keycapGeometry(), skin = skinGeometry(), grain = grainTexture(), blob = radial('rgba(0,0,0,0.38)', 'rgba(0,0,0,0)')
    const blobGeo = new THREE.PlaneGeometry(3.0, 3.0)
    const rows = Math.ceil(SKILLS.length / COLS), group = new THREE.Group(); scene.add(group)
    const keys = SKILLS.map((k, i) => {
      const g = new THREE.Group()
      const body = new THREE.Mesh(cap, new THREE.MeshPhysicalMaterial({ color: k[2], vertexColors: true, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.14, bumpMap: grain, bumpScale: 0.3 }))
      body.castShadow = true; body.receiveShadow = true; body.userData.i = i
      const tex = iconTexture(k[0])
      const top = new THREE.Mesh(skin, new THREE.MeshPhysicalMaterial({ map: tex, transparent: true, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.22, polygonOffset: true, polygonOffsetFactor: -2 }))
      const ao = new THREE.Mesh(blobGeo, new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, toneMapped: false }))
      ao.rotation.x = -Math.PI / 2; ao.position.set(0, FLOOR + 0.012, 0)
      g.add(body, top)
      const x = (i % COLS - (COLS - 1) / 2) * PITCH, z = (Math.floor(i / COLS) - (rows - 1) / 2) * PITCH
      g.position.set(x, 0, z); ao.position.set(x, FLOOR + 0.012, z); group.add(g, ao)
      return { g, body, y: 0, v: 0 }
    })

    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 80)
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })
    const comp = new EffectComposer(renderer, rt); comp.addPass(new RenderPass(scene, cam))
    comp.addPass(new OutputPass())

    const ray = new THREE.Raycaster(), m = new THREE.Vector2()
    let hover = -1, pressed = -1, timer, px = 0
    const press = (i) => { pressed = i; setCur(i); clearTimeout(timer); timer = setTimeout(() => { pressed = -1 }, 280) }
    const pick = (e) => {
      const r = renderer.domElement.getBoundingClientRect()
      m.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); px = m.x; ray.setFromCamera(m, cam)
      const h = ray.intersectObjects(keys.map((k) => k.body))[0]; return h ? h.object.userData.i : -1
    }
    const mv = (e) => { const i = pick(e); if (i !== hover) { hover = i; if (i >= 0) press(i) } renderer.domElement.style.cursor = i >= 0 ? 'pointer' : 'default' }
    const dn = (e) => { const i = pick(e); if (i >= 0) press(i) }
    const cv = renderer.domElement; cv.addEventListener('pointermove', mv); cv.addEventListener('pointerdown', dn)

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight, pr = renderer.getPixelRatio()
      renderer.setSize(w, h); comp.setSize(w, h); comp.setPixelRatio(pr); rt.setSize(w * pr, h * pr); cam.aspect = w / h
      const d = w / h < 1 ? 11 : 8.4; cam.position.set(-d * 0.62, d * 0.62, d * 0.62); cam.lookAt(0, -0.5, 0)
      cam.setViewOffset(w, h, w < 820 ? 0 : -w * 0.1, -h * 0.02, w, h); cam.updateProjectionMatrix()
    }
    resize(); const ro = new ResizeObserver(resize); ro.observe(el)

    let raf, last = performance.now()
    const loop = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000); last = now
      keys.forEach((k, i) => { // mola amortecida: afunda e volta com leve repique
        const target = i === pressed ? -0.34 : i === hover ? -0.1 : 0
        k.v += ((target - k.y) * 320 - k.v * 20) * dt; k.y += k.v * dt; k.g.position.y = k.y
      })
      group.rotation.y += (px * 0.05 - group.rotation.y) * 0.05
      comp.render(); raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onKey = (e) => { if (['INPUT', 'TEXTAREA'].includes(e.target.tagName) || !/^[a-z]$/i.test(e.key)) return; press(Math.floor(Math.random() * SKILLS.length)) }
    addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf); clearTimeout(timer); ro.disconnect(); removeEventListener('keydown', onKey)
      cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerdown', dn)
      scene.traverse((o) => { const mt = o.material; mt && [].concat(mt).forEach((x) => { x.map?.dispose(); x.dispose() }) })
      cap.dispose(); skin.dispose(); blobGeo.dispose(); mirror.dispose(); comp.dispose(); rt.dispose(); pm.dispose(); renderer.dispose(); el.removeChild(cv)
    }
  }, [])

  const s = cur !== null ? SKILLS[cur] : null
  return (
    <div className="sk3d">
      <h3 className="sk-title">SKILLS</h3>
      <p className="hint">(dica: pressione uma tecla!)</p>
      <div className="sk-stage" ref={box} role="img" aria-label="Teclado 3D com tecnologias" />
      <div className="sk-float" aria-live="polite"><strong>{s ? s[1] : ''}</strong><span>{s ? s[3] : ''}</span></div>
    </div>
  )
}
