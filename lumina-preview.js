/* Real WebGL2 + CPU Canvas2D fallback port of Projects/lumina SDF scenes (Chrome Orbit & Mandelbulb 8) */
window.createLuminaPreview = function createLuminaPreview(canvas, onStateChange) {
  const VERT_SRC = `#version 300 es
  in vec2 aPos;
  out vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }`;

  const FRAG_SRC = `#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;

  uniform vec2 uRes;
  uniform float uTime;
  uniform int uScene;
  uniform vec2 uCam;

  float clamp01(float x) { return clamp(x, 0.0, 1.0); }
  mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
  vec3 rotX(vec3 p, float a) { p.yz *= rot2(a); return p; }
  vec3 rotY(vec3 p, float a) { p.xz *= rot2(a); return p; }
  float sdSphere(vec3 p, float r) { return length(p) - r; }
  float sdTorus(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }

  vec3 opSmoothUnion(vec3 a, vec3 b, float k) {
    float h = clamp(0.5 + 0.5 * (b.x - a.x) / max(k, 1e-4), 0.0, 1.0);
    float d = mix(b.x, a.x, h) - k * h * (1.0 - h);
    float m = (a.x < b.x) ? a.y : b.y;
    float tr = mix(b.z, a.z, h);
    return vec3(d, m, tr);
  }
  vec3 opUnion3(vec3 a, vec3 b) { return (a.x < b.x) ? a : b; }
  vec3 palette(float t, vec3 a, vec3 b, vec3 c, vec3 d) { return a + b * cos(6.28318 * (c * t + d)); }

  vec3 rayDir(vec3 ro, vec3 target, float fov, vec2 ndc) {
    vec3 fwd = normalize(target - ro);
    vec3 worldUp = abs(fwd.y) > 0.99 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    vec3 right = normalize(cross(fwd, worldUp));
    vec3 up = cross(right, fwd);
    return normalize(fwd * fov + right * ndc.x + up * ndc.y);
  }

  vec3 mapOrbit(vec3 p) {
    vec3 tp = rotY(p - vec3(0.0, 0.9, 0.0), uTime * 0.55);
    tp = rotX(tp, 0.65 + 0.25 * sin(uTime * 0.7));
    vec3 center = vec3(sdTorus(tp, 0.92, 0.24), 1.0, 0.2);
    for (int i = 0; i < 3; i++) {
      float a = uTime * 1.15 + float(i) * 2.0943951;
      vec3 c = vec3(cos(a) * 1.15, 0.9 + 0.42 * sin(uTime * 1.5 + float(i) * 1.7), sin(a) * 1.15);
      center = opSmoothUnion(center, vec3(sdSphere(p - c, 0.34), 2.0, float(i) / 3.0), 0.32);
    }
    vec3 core = vec3(sdSphere(p - vec3(0.0, 0.9, 0.0), 0.32 + 0.05 * sin(uTime * 2.3)), 3.0, 0.0);
    vec3 sc = opUnion3(center, core);
    return opUnion3(sc, vec3(p.y + 0.35, 4.0, 0.0));
  }

  vec3 calcNormalOrbit(vec3 p) {
    vec2 e = vec2(0.002, 0.0);
    return normalize(vec3(
      mapOrbit(p + e.xyy).x - mapOrbit(p - e.xyy).x,
      mapOrbit(p + e.yxy).x - mapOrbit(p - e.yxy).x,
      mapOrbit(p + e.yyx).x - mapOrbit(p - e.yyx).x
    ));
  }

  vec3 orbitSky(vec3 dir) {
    float t = clamp01(0.5 * (dir.y + 1.0));
    return mix(vec3(0.16, 0.11, 0.25), vec3(0.03, 0.02, 0.06), pow(t, 0.75));
  }

  vec3 renderOrbit(vec2 ndc) {
    float dist = 4.6;
    float yaw = uCam.x + uTime * 0.28;
    float pitch = clamp(uCam.y, -0.2, 1.05);
    vec3 ro = vec3(dist * cos(pitch) * sin(yaw), 1.15 + dist * sin(pitch), dist * cos(pitch) * cos(yaw));
    vec3 rd = rayDir(ro, vec3(0.0, 0.58, 0.0), 1.85, ndc);

    float t = 0.0;
    vec3 hit = vec3(0.0);
    bool didHit = false;
    for (int i = 0; i < 72; i++) {
      vec3 h = mapOrbit(ro + rd * t);
      if (h.x < 0.0018) { hit = h; didHit = true; break; }
      t += h.x;
      if (t > 45.0) break;
    }
    if (!didHit) return orbitSky(rd);

    vec3 pos = ro + rd * t;
    vec3 n = calcNormalOrbit(pos);
    vec3 ldir = normalize(vec3(0.65, 0.82, 0.42));

    float shadow = 1.0;
    float st = 0.05;
    for (int i = 0; i < 18; i++) {
      float sd = mapOrbit(pos + n * 0.006 + ldir * st).x;
      shadow = min(shadow, 10.0 * sd / st);
      st += clamp(sd, 0.04, 0.65);
      if (shadow < 0.01 || st > 14.0) break;
    }
    shadow = clamp01(shadow);

    vec3 baseCol = vec3(0.8);
    float metal = 0.0;
    if (hit.y < 2.5) {
      baseCol = palette(hit.z + 0.15 * sin(uTime * 0.4), vec3(0.56, 0.50, 0.68), vec3(0.42, 0.36, 0.45), vec3(1.0), vec3(0.05, 0.18, 0.42));
      metal = 0.78;
    } else if (hit.y < 3.5) {
      baseCol = vec3(0.95, 0.52, 0.88);
      metal = 0.25;
    } else {
      float cx = floor(pos.x * 1.2);
      float cz = floor(pos.z * 1.2);
      baseCol = (mod(cx + cz, 2.0) < 0.5) ? vec3(0.15, 0.13, 0.20) : vec3(0.06, 0.05, 0.08);
      metal = 0.32;
    }

    float diff = max(dot(n, ldir), 0.0) * shadow;
    float spec = pow(max(dot(n, normalize(ldir - rd)), 0.0), 64.0) * shadow;
    float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 4.0);
    vec3 env = orbitSky(reflect(rd, n));
    vec3 col = baseCol * (0.18 + 1.15 * diff) + vec3(1.0, 0.94, 0.98) * spec * (0.5 + 0.8 * metal) + env * (metal * 0.55 + fresnel * 0.45);
    return mix(col, orbitSky(rd), clamp01(1.0 - exp(-0.002 * t * t)));
  }

  vec2 mandelbulbDE(vec3 pos) {
    vec3 q = rotX(pos, 0.35 * sin(uTime * 0.3));
    vec3 z = q;
    float dr = 1.0, r = 0.0, trap = 1e9;
    float power = 8.0;
    for (int i = 0; i < 7; i++) {
      r = length(z);
      trap = min(trap, r);
      if (r > 2.2) break;
      float safeR = max(r, 1e-6);
      float theta = acos(clamp(z.z / safeR, -1.0, 1.0));
      float phi = atan(z.y, z.x);
      dr = pow(safeR, power - 1.0) * power * dr + 1.0;
      float zr = pow(safeR, power);
      theta *= power; phi *= power;
      z = zr * vec3(sin(theta) * cos(phi), sin(phi) * sin(theta), cos(theta)) + q;
    }
    return vec2(0.5 * log(max(r, 1e-6)) * r / max(dr, 1e-6), clamp01(trap * 0.85));
  }

  vec3 calcNormalBulb(vec3 p) {
    vec2 e = vec2(0.002, 0.0);
    return normalize(vec3(
      mandelbulbDE(p + e.xyy).x - mandelbulbDE(p - e.xyy).x,
      mandelbulbDE(p + e.yxy).x - mandelbulbDE(p - e.yxy).x,
      mandelbulbDE(p + e.yyx).x - mandelbulbDE(p - e.yyx).x
    ));
  }

  vec3 renderMandelbulb(vec2 ndc) {
    float dist = 2.65;
    float yaw = uCam.x + uTime * 0.24;
    float pitch = clamp(uCam.y, -1.05, 1.05);
    vec3 ro = vec3(dist * cos(pitch) * sin(yaw), dist * sin(pitch), dist * cos(pitch) * cos(yaw));
    vec3 rd = rayDir(ro, vec3(0.0), 1.85, ndc);
    vec3 bg = mix(vec3(0.03, 0.02, 0.06), vec3(0.11, 0.04, 0.19), clamp01(0.5 * (rd.y + 1.0)));
    float b = dot(ro, rd), c = dot(ro, ro) - 2.35;
    if (b * b - c < 0.0) return bg;

    float t = 0.0, trap = 0.0;
    bool hit = false;
    int steps = 0;
    for (int i = 0; i < 68; i++) {
      steps = i;
      vec2 h = mandelbulbDE(ro + rd * t);
      trap = h.y;
      if (h.x < 0.0018) { hit = true; break; }
      t += h.x;
      if (t > 6.5) break;
    }
    if (!hit) return bg + vec3(0.45, 0.20, 0.65) * pow(float(steps) / 68.0, 2.2);
    vec3 pos = ro + rd * t;
    vec3 n = calcNormalBulb(pos);
    vec3 l1 = normalize(vec3(0.7, 0.8, 0.5));
    vec3 albedo = palette(trap * 1.4 + 0.08 * uTime, vec3(0.52, 0.44, 0.58), vec3(0.48, 0.42, 0.46), vec3(1.0), vec3(0.02, 0.16, 0.42));
    float d1 = max(dot(n, l1), 0.0);
    float rim = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
    float spec = pow(max(dot(n, normalize(l1 - rd)), 0.0), 38.0);
    return albedo * (0.20 + 1.1 * d1) + vec3(0.95, 0.85, 1.0) * (0.42 * spec + 0.52 * rim);
  }

  void main() {
    vec2 ndc = (vUv * 2.0 - 1.0);
    ndc.x *= uRes.x / max(uRes.y, 1.0);
    vec3 col = (uScene == 0) ? renderOrbit(ndc) : renderMandelbulb(ndc);
    col = col / (col + vec3(1.0));
    col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
    fragColor = vec4(col, 1.0);
  }`;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let sceneIndex = 0;
  let camYaw = 0.45;
  let camPitch = 0.22;
  let simTime = 1.6;
  let playing = !prefersReduced;
  let visible = true;
  let rafId = null;
  let lastTs = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  let mode = null;
  let drawImpl = null;

  /* Probe WebGL2 + shader link on a detached canvas so #lumina-canvas stays unbound if WebGL2 fails */
  function canUseWebGL2() {
    try {
      const probe = document.createElement("canvas");
      const pgl = probe.getContext("webgl2", { antialias: false, powerPreference: "low-power" });
      if (!pgl) return false;
      const testCompile = (type, src) => {
        const sh = pgl.createShader(type);
        pgl.shaderSource(sh, src);
        pgl.compileShader(sh);
        const ok = Boolean(pgl.getShaderParameter(sh, pgl.COMPILE_STATUS));
        pgl.deleteShader(sh);
        return ok;
      };
      return testCompile(pgl.VERTEX_SHADER, VERT_SRC) && testCompile(pgl.FRAGMENT_SHADER, FRAG_SRC);
    } catch {
      return false;
    }
  }

  /* Try hardware WebGL2 first only after probe succeeds */
  const gl = canUseWebGL2()
    ? canvas.getContext("webgl2", { antialias: false, powerPreference: "low-power" })
    : null;
  if (gl) {
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    const program = vs && fs ? gl.createProgram() : null;
    if (program) {
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(program, "aPos");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(program, "uRes");
        const uTime = gl.getUniformLocation(program, "uTime");
        const uScene = gl.getUniformLocation(program, "uScene");
        const uCam = gl.getUniformLocation(program, "uCam");

        mode = "webgl2";
        drawImpl = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
          const rect = canvas.getBoundingClientRect();
          const w = Math.max(240, Math.round(rect.width * dpr));
          const h = Math.max(150, Math.round(rect.height * dpr));
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
            gl.viewport(0, 0, w, h);
          }
          gl.useProgram(program);
          gl.uniform2f(uRes, canvas.width, canvas.height);
          gl.uniform1f(uTime, simTime);
          gl.uniform1i(uScene, sceneIndex);
          gl.uniform2f(uCam, camYaw, camPitch);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
      }
    }
  }

  /* Faithful low-res CPU Canvas2D SDF fallback (matches terminal Lumina half-block look) */
  if (!drawImpl) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return { supported: false };

    mode = "canvas2d";
    const W = 128;
    const H = 80;
    canvas.width = W;
    canvas.height = H;
    canvas.style.imageRendering = "pixelated";
    const imgData = ctx.createImageData(W, H);
    const px = imgData.data;

    const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
    const orbitDE = (x, y, z, t) => {
      const cy = Math.cos(t * 0.55), sy = Math.sin(t * 0.55);
      const y0 = y - 0.9;
      const rx = x * cy - z * sy;
      const rz = x * sy + z * cy;
      const qx = Math.hypot(rx, rz) - 0.92;
      let d = Math.hypot(qx, y0) - 0.25;
      let mat = 1;
      for (let i = 0; i < 3; i++) {
        const a = t * 1.15 + i * 2.0943951;
        const ox = Math.cos(a) * 1.15;
        const oy = 0.9 + 0.42 * Math.sin(t * 1.5 + i * 1.7);
        const oz = Math.sin(a) * 1.15;
        const od = Math.hypot(x - ox, y - oy, z - oz) - 0.34;
        const h = clamp(0.5 + (0.5 * (od - d)) / 0.32, 0, 1);
        d = od * (1 - h) + d * h - 0.32 * h * (1 - h);
      }
      const floorD = y + 0.35;
      if (floorD < d) { d = floorD; mat = 2; }
      return [d, mat];
    };

    const bulbDE = (px0, py0, pz0, t) => {
      const ca = Math.cos(0.35 * Math.sin(t * 0.3));
      const sa = Math.sin(0.35 * Math.sin(t * 0.3));
      const qx = px0, qy = py0 * ca - pz0 * sa, qz = py0 * sa + pz0 * ca;
      let zx = qx, zy = qy, zz = qz;
      let dr = 1, r = 0, trap = 9;
      for (let i = 0; i < 5; i++) {
        r = Math.hypot(zx, zy, zz);
        if (r < trap) trap = r;
        if (r > 2.2) break;
        const sr = Math.max(r, 1e-5);
        const th = Math.acos(clamp(zz / sr, -1, 1)) * 8;
        const ph = Math.atan2(zy, zx) * 8;
        dr = Math.pow(sr, 7) * 8 * dr + 1;
        const zr = Math.pow(sr, 8);
        zx = zr * Math.sin(th) * Math.cos(ph) + qx;
        zy = zr * Math.sin(ph) * Math.sin(th) + qy;
        zz = zr * Math.cos(th) + qz;
      }
      return [(0.5 * Math.log(Math.max(r, 1e-5)) * r) / Math.max(dr, 1e-5), clamp(trap * 0.85, 0, 1)];
    };

    drawImpl = () => {
      const dist = sceneIndex === 0 ? 4.5 : 2.65;
      const yaw = camYaw + simTime * 0.26;
      const pitch = clamp(camPitch, -0.2, 0.95);
      const rox = dist * Math.cos(pitch) * Math.sin(yaw);
      const roy = (sceneIndex === 0 ? 1.1 : 0) + dist * Math.sin(pitch);
      const roz = dist * Math.cos(pitch) * Math.cos(yaw);
      const ty = sceneIndex === 0 ? 0.58 : 0;

      let fx = -rox, fy = ty - roy, fz = -roz;
      const fl = Math.hypot(fx, fy, fz) || 1;
      fx /= fl; fy /= fl; fz /= fl;
      let rx = -fz, ry = 0, rz = fx;
      const rl = Math.hypot(rx, rz) || 1;
      rx /= rl; rz /= rl;
      const ux = ry * fz - rz * fy;
      const uy = rz * fx - rx * fz;
      const uz = rx * fy - ry * fx;
      const aspect = W / H;

      let idx = 0;
      for (let y = 0; y < H; y++) {
        const ny = 1 - (2 * (y + 0.5)) / H;
        for (let x = 0; x < W; x++) {
          const nx = ((2 * (x + 0.5)) / W - 1) * aspect;
          let dx = fx * 1.85 + rx * nx + ux * ny;
          let dy = fy * 1.85 + ry * nx + uy * ny;
          let dz = fz * 1.85 + rz * nx + uz * ny;
          const dl = Math.hypot(dx, dy, dz) || 1;
          dx /= dl; dy /= dl; dz /= dl;

          let t = 0;
          let hit = false;
          let extra = 0;
          let steps = 0;
          const maxSteps = sceneIndex === 0 ? 34 : 30;
          for (let s = 0; s < maxSteps; s++) {
            steps = s;
            const res = sceneIndex === 0
              ? orbitDE(rox + dx * t, roy + dy * t, roz + dz * t, simTime)
              : bulbDE(rox + dx * t, roy + dy * t, roz + dz * t, simTime);
            extra = res[1];
            if (res[0] < 0.012) { hit = true; break; }
            t += res[0];
            if (t > (sceneIndex === 0 ? 24 : 6)) break;
          }

          let r = 18, g = 14, b = 30;
          if (hit) {
            const shade = clamp(1 - steps / maxSteps, 0.18, 1);
            if (sceneIndex === 0) {
              if (extra === 2) {
                const cx = Math.floor((rox + dx * t) * 1.2);
                const cz = Math.floor((roz + dz * t) * 1.2);
                const chk = ((cx + cz) & 1) === 0 ? 1 : 0.45;
                r = 46 * chk * shade;
                g = 38 * chk * shade;
                b = 64 * chk * shade;
              } else {
                r = (120 + 115 * shade);
                g = (72 + 100 * shade);
                b = (165 + 85 * shade);
              }
            } else {
              r = 95 + 150 * shade * (0.6 + 0.4 * extra);
              g = 52 + 125 * shade * (1 - 0.35 * extra);
              b = 140 + 110 * shade;
            }
          } else {
            const glow = Math.pow(steps / maxSteps, 1.8);
            const sky = clamp(0.5 * (dy + 1), 0, 1);
            r = 16 + 22 * (1 - sky) + 110 * glow;
            g = 11 + 14 * (1 - sky) + 52 * glow;
            b = 28 + 38 * (1 - sky) + 150 * glow;
          }

          px[idx++] = clamp(r, 0, 255);
          px[idx++] = clamp(g, 0, 255);
          px[idx++] = clamp(b, 0, 255);
          px[idx++] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    };
  }

  function loop(ts) {
    rafId = null;
    if (!playing || !visible) return;
    if (lastTs) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      simTime += dt;
    }
    lastTs = ts;
    drawImpl();
    rafId = requestAnimationFrame(loop);
  }

  function schedule() {
    if (playing && visible && !rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function setPlaying(next) {
    playing = Boolean(next);
    if (!playing && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    drawImpl();
    schedule();
    if (typeof onStateChange === "function") onStateChange({ playing, sceneIndex, mode });
  }

  function setScene(index) {
    sceneIndex = index === 1 ? 1 : 0;
    drawImpl();
    if (typeof onStateChange === "function") onStateChange({ playing, sceneIndex, mode });
  }

  function resetCamera() {
    camYaw = 0.45;
    camPitch = 0.22;
    drawImpl();
  }

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    camYaw -= dx * 0.008;
    camPitch = Math.max(-0.2, Math.min(1.0, camPitch + dy * 0.006));
    drawImpl();
  });

  function stopDrag() { dragging = false; }
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) {
        drawImpl();
        schedule();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  window.addEventListener("resize", drawImpl);
  drawImpl();
  schedule();

  return {
    supported: true,
    mode,
    isPlaying: () => playing,
    getScene: () => sceneIndex,
    setPlaying,
    setScene,
    resetCamera
  };
};
