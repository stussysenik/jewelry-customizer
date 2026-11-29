import { useEffect, useRef, useState } from 'react';
import { PanResponder, StyleSheet, View, type GestureResponderHandlers } from 'react-native';
import { GLView } from 'expo-gl';
import { Renderer } from 'expo-three';
import * as THREE from 'three';
import { GEM_COLOR, METAL_COLOR, type Configuration } from '../domain/config';
import { createCrossGeometry, gemPositions } from '../three/crossGeometry';
import type { Palette } from '../theme/tokens';

type GLContext = WebGLRenderingContext & { endFrameEXP?: () => void };

type SceneRefs = {
  renderer: Renderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  group: THREE.Group;
  cross: THREE.Mesh;
  gems: THREE.Group;
  frame: number;
};

const GEM_SETTINGS = [
  { metalness: 0.9, roughness: 0.16 },
  { metalness: 0.55, roughness: 0.52 },
];

export function JewelryViewer({ config, palette }: { config: Configuration; palette: Palette }) {
  const refs = useRef<SceneRefs | null>(null);
  const angle = useRef(0);
  const dragStart = useRef(0);
  const configRef = useRef(config);
  const paletteRef = useRef(palette);

  const [panHandlers, setPanHandlers] = useState<GestureResponderHandlers>();

  useEffect(() => {
    const pan = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        dragStart.current = angle.current;
      },
      onPanResponderMove: (_event, gesture) => {
        angle.current = dragStart.current + gesture.dx * 0.012;
      },
    });
    setPanHandlers(pan.panHandlers);
  }, []);

  useEffect(() => {
    configRef.current = config;
    paletteRef.current = palette;
  }, [config, palette]);

  useEffect(() => {
    const current = refs.current;
    if (!current) {
      return;
    }

    const { cross, gems } = current;
    const settings = GEM_SETTINGS[config.finish === 'polished' ? 0 : 1];

    cross.geometry.dispose();
    cross.geometry = createCrossGeometry(config.size);

    const material = cross.material as THREE.MeshStandardMaterial;
    material.color.set(METAL_COLOR[config.metal]);
    material.metalness = settings.metalness;
    material.roughness = settings.roughness;

    while (gems.children.length > 0) {
      const child = gems.children[0] as THREE.Mesh;
      gems.remove(child);
      child.geometry.dispose();
      (child.material as THREE.Material).dispose();
    }

    if (config.gem !== 'none') {
      const gemGeometry = new THREE.OctahedronGeometry(0.13, 0);
      const gemMaterial = new THREE.MeshPhysicalMaterial({
        color: GEM_COLOR[config.gem],
        metalness: 0.15,
        roughness: 0.12,
        clearcoat: 1,
      });
      for (const position of gemPositions(config.size)) {
        const gem = new THREE.Mesh(gemGeometry.clone(), gemMaterial.clone());
        gem.position.copy(position);
        gems.add(gem);
      }
      gemGeometry.dispose();
      gemMaterial.dispose();
    }

    current.renderer.setClearColor(palette.surfaceAlt);
  }, [config, palette]);

  useEffect(() => {
    return () => {
      const current = refs.current;
      if (!current) {
        return;
      }
      cancelAnimationFrame(current.frame);
      current.cross.geometry.dispose();
      (current.cross.material as THREE.Material).dispose();
      current.gems.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      });
      current.renderer.dispose();
      refs.current = null;
    };
  }, []);

  const onContextCreate = (gl: GLContext) => {
    // The GL context already owns the device-scaled drawing buffer. Keep the
    // renderer at ratio 1 and leave the canvas CSS size to GLView, or the
    // buffer is applied twice and the piece is cropped on high-DPI screens.
    const renderer = new Renderer({
      gl,
      pixelRatio: 1,
      clearColor: paletteRef.current.surfaceAlt,
    });
    renderer.setSize(gl.drawingBufferWidth, gl.drawingBufferHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      gl.drawingBufferWidth / gl.drawingBufferHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 7.6);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(2.5, 3.5, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xa9c4ff, 1.8);
    rim.position.set(-3, 1, -3);
    scene.add(rim);

    const group = new THREE.Group();
    const cross = new THREE.Mesh(
      createCrossGeometry(configRef.current.size),
      new THREE.MeshStandardMaterial(),
    );
    group.add(cross);
    const gems = new THREE.Group();
    group.add(gems);
    scene.add(group);

    refs.current = { renderer, scene, camera, group, cross, gems, frame: 0 };

    const render = () => {
      const current = refs.current;
      if (!current) {
        return;
      }
      current.group.rotation.y = angle.current;
      current.group.rotation.x = Math.sin(angle.current) * 0.06;
      current.renderer.render(current.scene, current.camera);
      gl.endFrameEXP?.();
      current.frame = requestAnimationFrame(render);
    };
    render();
  };

  return (
    <View style={styles.frame} {...panHandlers} testID="jewelry-viewer">
      <GLView style={StyleSheet.absoluteFill} onContextCreate={onContextCreate} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: 320,
    borderRadius: 6,
    overflow: 'hidden',
  },
});
