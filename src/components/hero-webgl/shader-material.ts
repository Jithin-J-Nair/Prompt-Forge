import * as THREE from "three";

/** Custom GLSL material: forged ember field over Prussian blueprint void. */
export function createForgeShaderMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uReduced: { value: 0 },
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
      uniform float uTime;
      uniform float uProgress;
      uniform vec2 uPointer;
      uniform float uReduced;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }

      void main() {
        vec2 uv = vUv;
        float t = uTime * (1.0 - uReduced * 0.85);
        float p = uProgress;

        // Blueprint grid
        vec2 grid = abs(fract(uv * 18.0) - 0.5);
        float line = 1.0 - smoothstep(0.0, 0.04, min(grid.x, grid.y));
        float major = 1.0 - smoothstep(0.0, 0.03, min(
          abs(fract(uv.x * 4.5) - 0.5),
          abs(fract(uv.y * 4.5) - 0.5)
        ));

        // Ember ribbon driven by scroll + pointer
        vec2 center = mix(vec2(0.5, 0.42), uPointer, 0.18);
        float d = length((uv - center) * vec2(1.15, 1.45));
        float field = noise(uv * 3.2 + vec2(t * 0.07, -t * 0.05 + p));
        float ribbon = smoothstep(0.55, 0.12, d - field * 0.22 - p * 0.08);

        vec3 voidBlue = vec3(0.06, 0.11, 0.22);
        vec3 prussian = vec3(0.12, 0.22, 0.42);
        vec3 ember = vec3(0.95, 0.42, 0.12);
        vec3 emberHot = vec3(1.0, 0.72, 0.28);

        vec3 col = mix(voidBlue, prussian, uv.y * 0.65 + field * 0.15);
        col += vec3(0.18, 0.28, 0.45) * line * 0.22;
        col += vec3(0.35, 0.55, 0.85) * major * 0.12;
        col = mix(col, mix(ember, emberHot, field), ribbon * 0.72);

        // Soft vignette
        float vig = smoothstep(1.15, 0.25, length(uv - 0.5));
        col *= mix(0.55, 1.0, vig);

        float alpha = mix(0.92, 1.0, ribbon);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}
