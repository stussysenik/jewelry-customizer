import * as THREE from 'three';
import type { Size } from '../domain/config';

/** Original gothic cross outline: flared crown, tapered arms, split foot. */
export function createCrossGeometry(size: Size): THREE.ExtrudeGeometry {
  const halfArm = 0.32;
  const armEnd = 1.34;
  const flare = 1.64;
  const crown = 2.18;

  const outline = new THREE.Shape();
  outline.moveTo(0, crown);
  outline.lineTo(0.26, 1.78);
  outline.lineTo(halfArm, 0.74);
  outline.lineTo(armEnd, 0.74);
  outline.lineTo(flare, 0.44);
  outline.lineTo(armEnd, 0.12);
  outline.lineTo(halfArm, 0.12);
  outline.lineTo(halfArm, -1.58);
  outline.lineTo(0.58, -1.94);
  outline.lineTo(0, -2.06);
  outline.lineTo(-0.58, -1.94);
  outline.lineTo(-halfArm, -1.58);
  outline.lineTo(-halfArm, 0.12);
  outline.lineTo(-armEnd, 0.12);
  outline.lineTo(-flare, 0.44);
  outline.lineTo(-armEnd, 0.74);
  outline.lineTo(-halfArm, 0.74);
  outline.lineTo(-0.26, 1.78);
  outline.closePath();

  const geometry = new THREE.ExtrudeGeometry(outline, {
    depth: 0.26,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.055,
    bevelSegments: 2,
    curveSegments: 4,
  });
  geometry.center();
  geometry.scale(scaleFor(size), scaleFor(size), scaleFor(size));
  geometry.computeVertexNormals();
  return geometry;
}

export function gemPositions(size: Size): THREE.Vector3[] {
  const scale = scaleFor(size);
  return [
    new THREE.Vector3(0, 1.72, 0.18),
    new THREE.Vector3(1.32, 0.44, 0.18),
    new THREE.Vector3(-1.32, 0.44, 0.18),
  ].map((point) => point.multiplyScalar(scale));
}

function scaleFor(size: Size): number {
  return 0.82 + (size - 18) * 0.055;
}
