import * as THREE from 'three';

// Shared uniforms synced across meadow, sky, and glow materials (matches Meadow.shader globals)
export interface MeadowUniforms {
  uTime: { value: number };
  uEvening: { value: number };
  uAltitude: { value: number };
  uRiverVisible: { value: number };
  uFlowerSun: { value: THREE.Vector3 };
  uRiverMirror: { value: THREE.Texture };
  uResolution: { value: THREE.Vector2 };
  uShadowMap: { value: THREE.Texture };
  uShadowMatrix: { value: THREE.Matrix4 };
  uShadowAvailable: { value: number };
  uShadowBias: { value: number };
  uCameraPosU: { value: THREE.Vector3 };
}

const VERT_HEADER = /* glsl */ `
attribute vec4 color;
varying vec3 vWorldU;
varying vec4 vColor;
varying vec3 vNormalU;
varying vec2 vUv;

uniform float uTime;

vec3 bendUnity(vec3 w, vec2 uv) {
  float t = uTime;
  float wind = sin(dot(w.xz, vec2(0.74, 0.37)) - t * 1.82) + 0.34 * sin(dot(w.xz, vec2(2.1, 1.1)) - t * 3.1);
  float gust = 0.6 + 0.4 * sin(0.33 * w.x + 0.45 * w.z - t * 0.97);
  w.xz += vec2(0.079, 0.032) * wind * gust * uv.x;
  if (uv.y < -3.5) {
    w.y += 0.14 * sin(w.z * 4.0 + w.x * 5.0 + t * 6.0) + 0.12;
  } else if (uv.y < -2.5) {
    w.z += wind * 0.095;
  }
  return w;
}
`;

const MEADOW_VERT = /* glsl */ `
${VERT_HEADER}
varying vec4 vShadowCoord;
uniform mat4 uShadowMatrix;

void main() {
  vec4 wThree = modelMatrix * vec4(position, 1.0);
  // Convert to Unity left-handed coords so wind/noise/river formulas match verbatim
  vec3 wU = vec3(wThree.x, wThree.y, -wThree.z);
  wU = bendUnity(wU, uv);
  vec3 bentThree = vec3(wU.x, wU.y, -wU.z);
  vWorldU = wU;
  vec3 nThree = normalize(mat3(modelMatrix) * normal);
  vNormalU = vec3(nThree.x, nThree.y, -nThree.z);
  vColor = color;
  vUv = uv;
  vShadowCoord = uShadowMatrix * vec4(bentThree, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(bentThree, 1.0);
}
`;

const MEADOW_FRAG = /* glsl */ `
precision highp float;

uniform float uSky;
uniform float uTime;
uniform float uEvening;
uniform float uAltitude;
uniform float uRiverVisible;
uniform vec3 uFlowerSun;
uniform sampler2D uRiverMirror;
uniform vec2 uResolution;
uniform sampler2D uShadowMap;
uniform float uShadowAvailable;
uniform float uShadowBias;
uniform vec3 uCameraPosU;

varying vec3 vWorldU;
varying vec4 vColor;
varying vec3 vNormalU;
varying vec2 vUv;
varying vec4 vShadowCoord;

float hash21(vec2 p) {
  vec3 a = fract(p.xyx * 0.1031);
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}

float fieldNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float packDepthDummy(float v) { return v; }
float unpackDepth(vec4 rgba) {
  const vec4 bitShift = vec4(1.0 / (256.0 * 256.0 * 256.0), 1.0 / (256.0 * 256.0), 1.0 / 256.0, 1.0);
  return dot(rgba, bitShift);
}

float sampleShadow(vec4 sc, float dist) {
  if (uShadowAvailable < 0.5 || dist >= 52.0) return 1.0;
  vec3 proj = sc.xyz / sc.w;
  proj = proj * 0.5 + 0.5;
  if (proj.x < 0.0 || proj.x > 1.0 || proj.y < 0.0 || proj.y > 1.0 || proj.z < 0.0 || proj.z > 1.0) {
    return 1.0;
  }
  float current = proj.z - uShadowBias;
  float texel = 1.0 / 2048.0;
  float lit = 0.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      float d = unpackDepth(texture2D(uShadowMap, proj.xy + vec2(float(x), float(y)) * texel));
      lit += (current <= d) ? 1.0 : 0.04;
    }
  }
  lit /= 9.0;
  float fade = smoothstep(38.0, 52.0, dist);
  return mix(lit, 1.0, fade);
}

vec3 skyLight(vec3 ray, vec3 horizon, float sunDot) {
  float y = max(0.0, ray.y);
  float h = pow(clamp(y * 1.42, 0.0, 1.0), 0.63);
  vec3 zenith = mix(vec3(0.041, 0.245, 0.52), vec3(0.12, 0.106, 0.32), uEvening);
  vec3 sky = mix(horizon, zenith, h);
  vec2 q = ray.xz / (y + 0.075) * 1.26;
  q.x -= uTime * 0.010;
  float coarse = fieldNoise(q);
  float cloud = coarse * 0.53
    + fieldNoise(q * 2.11) * 0.26
    + fieldNoise(q * 4.62) * 0.125
    + fieldNoise(q * 9.2 + uTime * 0.01) * 0.058
    + fieldNoise(q * 19.0) * 0.027;
  float density = smoothstep(0.46, 0.61, cloud) * smoothstep(0.019, 0.185, y);
  float ridge = clamp(0.48 + 4.8 * (coarse - fieldNoise(q + uFlowerSun.xz * 0.18)), 0.0, 1.0);
  vec3 silver = mix(vec3(1.24, 1.15, 0.98), vec3(1.38, 0.62, 0.32), uEvening);
  vec3 cloudCol = mix(vec3(0.39, 0.51, 0.68) * (1.0 - 0.53 * uEvening), silver, ridge * 0.7 + 0.19);
  cloudCol += silver * pow(max(sunDot, 0.0), 10.0) * (0.5 + 0.7 * (1.0 - density));
  vec3 scatter = vec3(1.0, 0.71, 0.35) * (
    pow(max(sunDot, 0.0), 50.0) * 0.47
    + pow(max(sunDot, 0.0), 640.0) * 1.16
    + smoothstep(0.99953, 0.99979, sunDot) * 8.0
  );
  return mix(sky, cloudCol, density) + scatter * (1.0 - density * 0.91);
}

vec3 riverColor(vec3 ray, vec3 albedo, vec3 horizon, float visible) {
  float t = uTime;
  vec2 uv = vWorldU.xz;
  float a = fieldNoise(uv * vec2(1.45, 4.4) + t * vec2(1.0, 0.39));
  float c = fieldNoise(uv * vec2(3.35, 8.1) - t * vec2(0.34, 0.68));
  float fizz = fieldNoise(uv * vec2(6.0, 16.0) + t * 1.1);
  vec2 slope = vec2(a - 0.5, c - 0.5) * vec2(0.37, 0.25) + (fizz - 0.5) * 0.068;
  vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
  float fresnel = pow(1.0 - clamp(dot(-ray, n), 0.0, 1.0), 3.0);
  vec3 r = reflect(ray, n);
  float glint = pow(clamp(dot(r, uFlowerSun), 0.0, 1.0), 215.0);
  vec3 mirror = horizon;
  if (uRiverVisible > 0.5) {
    vec2 screen = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    screen.y = 1.0 - screen.y;
    screen += slope * vec2(0.023, 0.065);
    mirror = texture2D(uRiverMirror, clamp(screen, vec2(0.003), vec2(0.997))).rgb;
  }
  float shallows = vColor.a;
  float foam = smoothstep(0.69, 0.99, shallows + 0.32 * (fizz - 0.5));
  vec3 water = albedo * (0.8 + 0.41 * a) * (0.52 + 0.48 * visible);
  water += vec3(0.025, 0.13, 0.12) * pow(clamp(1.0 - abs(a - c) * 5.0, 0.0, 1.0), 3.0);
  water = mix(water, mirror, 0.16 + 0.68 * fresnel);
  water += vec3(1.0, 0.85, 0.6) * glint * 3.2 * visible;
  return mix(water, vec3(0.77, 0.93, 0.91), foam * 0.82);
}

void main() {
  vec3 ray = vWorldU - uCameraPosU;
  float d = max(length(ray), 0.0001);
  ray /= d;
  float b = clamp(dot(ray, uFlowerSun), 0.0, 1.0);
  vec3 haze = mix(vec3(1.0, 0.79, 0.49), vec3(1.0, 0.38, 0.19), uEvening);
  vec3 light = haze * pow(max(b, 0.0), 9.0) * 0.56;
  vec3 horizon = mix(vec3(0.60, 0.779, 0.91), haze, clamp(0.16 + pow(max(b, 0.0), 6.0), 0.0, 1.0)) + light;

  if (uSky > 0.5) {
    gl_FragColor = vec4(skyLight(ray, horizon, b), 1.0);
    return;
  }
  if (uCameraPosU.y < -1.19 && vWorldU.y + 1.19 < 0.0) {
    discard;
  }

  vec3 albedo = vColor.rgb * vColor.rgb;
  vec3 n = normalize(vNormalU);
  float sunlit = clamp(dot(n, uFlowerSun), 0.0, 1.0);
  float leaf = clamp(vUv.x, 0.0, 1.0);
  float visibility = sampleShadow(vShadowCoord, d);
  float drift = fieldNoise(vWorldU.xz * 0.027 - uTime * vec2(0.033, 0.012));
  float sun = visibility * (0.72 + 0.28 * smoothstep(0.28, 0.66, drift));
  vec3 indirect = mix(vec3(0.135, 0.145, 0.148), vec3(0.38, 0.47, 0.56), clamp(n.y * 0.75 + 0.46, 0.0, 1.0));
  vec3 beam = mix(vec3(1.33, 1.16, 0.87), vec3(1.65, 0.8, 0.49), uEvening);
  vec3 col = albedo * (indirect + beam * sun * (sunlit + 0.09));
  // Thin blades and petals transmit warm backlight.
  col += albedo * leaf * (0.25 + sun * (0.46 * (1.0 - sunlit) + 0.43 * pow(max(b, 0.0), 4.0))) * vec3(1.12, 1.0, 0.73);

  if (vUv.y > 0.5) {
    col = albedo * vUv.y;
  } else if (vUv.y < -3.5) {
    col = mix(vec3(0.21, 0.57, 0.69), vec3(1.17, 1.32, 1.37), 0.61 + 0.39 * sin(vWorldU.x * 16.0 + uTime * 6.0));
  } else if (vUv.y < -2.5) {
    vec2 uv = vec2(vWorldU.x * 3.3 + vWorldU.z * 0.48, vWorldU.y * 0.43 + uTime * 5.8);
    float streak = fieldNoise(uv) * 0.49 + fieldNoise(uv * 2.9) * 0.30 + fieldNoise(uv * 6.1) * 0.21;
    float froth = clamp(smoothstep(0.31, 0.75, streak) + 0.29 * (1.0 - smoothstep(-1.0, 5.0, vWorldU.y)), 0.0, 1.0);
    col = mix(vec3(0.057, 0.31, 0.39), vec3(1.16, 1.32, 1.43), froth) * (0.78 + 0.22 * visibility);
  } else if (vUv.y < -1.5) {
    col = riverColor(ray, albedo, horizon, visibility);
  } else if (vUv.y < -0.5) {
    vec2 uv = vWorldU.xz;
    float flecks = fieldNoise(uv * 2.36) * 0.51 + fieldNoise(uv * 11.0) * 0.3 + fieldNoise(uv * 41.0) * 0.19;
    col *= 0.68 + 0.56 * flecks + 0.17 * fieldNoise(uv * 0.36);
  }

  col += light * (0.02 + 0.12 * leaf);
  float fog = 1.0 - exp(-max(0.0, d - 5.0) * mix(0.0029 + 0.0013 * uEvening, 0.00108, uAltitude));
  fog = mix(fog, 1.0, smoothstep(730.0, 970.0, d));
  if (vUv.y > 2.9) fog *= mix(0.32, 1.0, smoothstep(510.0, 910.0, d));
  gl_FragColor = vec4(mix(col, horizon, fog), 1.0);
}
`;

// Shadow pass material — uses exact same wind Bend displacement as visible meshes
const SHADOW_VERT = /* glsl */ `
${VERT_HEADER}
void main() {
  vec4 wThree = modelMatrix * vec4(position, 1.0);
  vec3 wU = vec3(wThree.x, wThree.y, -wThree.z);
  wU = bendUnity(wU, uv);
  vec3 bentThree = vec3(wU.x, wU.y, -wU.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(bentThree, 1.0);
}
`;

const SHADOW_FRAG = /* glsl */ `
precision highp float;
void main() {
  const vec4 bitSh = vec4(256.0 * 256.0 * 256.0, 256.0 * 256.0, 256.0, 1.0);
  const vec4 bitMsk = vec4(0.0, 1.0 / 256.0, 1.0 / 256.0, 1.0 / 256.0);
  vec4 comp = fract(gl_FragCoord.z * bitSh);
  comp -= comp.xxyz * bitMsk;
  gl_FragColor = comp;
}
`;

// Final post-processing pass matching Unity URP Neutral Tonemapping + Vignette + Linear->sRGB
export const FinalCompositeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uVignetteIntensity: { value: 0.225 },
    uVignetteSmoothness: { value: 0.46 },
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
    uniform sampler2D tDiffuse;
    uniform float uVignetteIntensity;
    uniform float uVignetteSmoothness;
    varying vec2 vUv;

    // Unity URP Neutral Tonemapping (Hejl/Hable-derived curve matching NeutralTonemap)
    vec3 neutralCurve(vec3 x, float a, float b, float c, float d, float e, float f) {
      return ((x * (a * x + c * b) + d * e) / (x * (a * x + b) + d * f)) - e / f;
    }
    vec3 neutralTonemap(vec3 x) {
      x = max(x, vec3(0.0));
      float a = 0.2;
      float b = 0.29;
      float c = 0.24;
      float d = 0.272;
      float e = 0.02;
      float f = 0.3;
      float whiteLevel = 5.3;
      float whiteClip = 1.0;
      vec3 whiteScale = vec3(1.0) / neutralCurve(vec3(whiteLevel), a, b, c, d, e, f);
      vec3 r = neutralCurve(x * whiteScale, a, b, c, d, e, f);
      r *= whiteScale;
      // Normalize slightly so HDR bright skies stay airy like URP Neutral
      vec3 clip = vec3(1.0 / max(whiteClip, 0.0001));
      return clamp(r * clip, 0.0, 1.0);
    }
    vec3 linearToSrgb(vec3 c) {
      vec3 lo = c * 12.92;
      vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
      return mix(lo, hi, step(vec3(0.0031308), c));
    }

    void main() {
      vec3 col = max(texture2D(tDiffuse, vUv).rgb, vec3(0.0));
      // Khronos-aligned gentle shoulder to match Unity's NeutralTonemap visual balance
      float startCompression = 0.8 - 0.04;
      float desaturation = 0.15;
      float peak = max(col.r, max(col.g, col.b));
      if (peak > 0.0) {
        float x = min(col.r, min(col.g, col.b));
        float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
        col -= offset;
        float p2 = max(col.r, max(col.g, col.b));
        if (p2 >= startCompression) {
          float d = 1.0 - startCompression;
          float newPeak = 1.0 - d * d / (p2 + d - startCompression);
          col *= newPeak / max(p2, 0.0001);
          float g = 1.0 - 1.0 / (desaturation * (p2 - newPeak) + 1.0);
          col = mix(col, vec3(newPeak), g);
        }
      }
      // Vignette matching Unity Volume Vignette(intensity=0.225, smoothness=0.46)
      vec2 dist = abs(vUv - 0.5) * uVignetteIntensity * 2.0;
      float v = clamp(1.0 - pow(clamp(length(dist), 0.0, 1.0), 1.0 / max(uVignetteSmoothness, 0.01)), 0.0, 1.0);
      col *= mix(0.76, 1.0, v);
      gl_FragColor = vec4(linearToSrgb(clamp(col, 0.0, 1.0)), 1.0);
    }
  `,
};

export function createSharedUniforms(): MeadowUniforms {
  const dummyTex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  dummyTex.needsUpdate = true;
  return {
    uTime: { value: 0 },
    uEvening: { value: 0.18 },
    uAltitude: { value: 0 },
    uRiverVisible: { value: 0 },
    uFlowerSun: { value: new THREE.Vector3(0.55, 0.64, 1).normalize() },
    uRiverMirror: { value: dummyTex },
    uResolution: { value: new THREE.Vector2(1280, 720) },
    uShadowMap: { value: dummyTex },
    uShadowMatrix: { value: new THREE.Matrix4() },
    uShadowAvailable: { value: 0 },
    uShadowBias: { value: 0.0022 },
    uCameraPosU: { value: new THREE.Vector3(0, 1.6, -9) },
  };
}

export function createMeadowMaterial(shared: MeadowUniforms, isSky = false): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSky: { value: isSky ? 1 : 0 },
      uTime: shared.uTime,
      uEvening: shared.uEvening,
      uAltitude: shared.uAltitude,
      uRiverVisible: shared.uRiverVisible,
      uFlowerSun: shared.uFlowerSun,
      uRiverMirror: shared.uRiverMirror,
      uResolution: shared.uResolution,
      uShadowMap: shared.uShadowMap,
      uShadowMatrix: shared.uShadowMatrix,
      uShadowAvailable: shared.uShadowAvailable,
      uShadowBias: shared.uShadowBias,
      uCameraPosU: shared.uCameraPosU,
    },
    vertexShader: MEADOW_VERT,
    fragmentShader: MEADOW_FRAG,
    side: THREE.DoubleSide,
    depthWrite: !isSky,
    depthTest: true,
    transparent: false,
  });
}

export function createShadowMaterial(shared: MeadowUniforms): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: shared.uTime,
    },
    vertexShader: SHADOW_VERT,
    fragmentShader: SHADOW_FRAG,
    side: THREE.DoubleSide,
    depthWrite: true,
    depthTest: true,
  });
}
