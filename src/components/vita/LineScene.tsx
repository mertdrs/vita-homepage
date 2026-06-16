import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, Color, FogExp2, MathUtils, Vector2, Vector3 } from "three";
import { useMemo, useRef, type MutableRefObject } from "react";
import type { Group, Mesh, Points } from "three";

const PATH_POINTS = [
  [-2.8, 0.2, 3], [-1.2, 0.8, 0], [1.8, -0.8, -4], [-1.5, 1.2, -8],
  [2.3, 0.4, -12], [0, -1.1, -16], [-2, 0.7, -20], [0.7, 0, -24],
] as const;

function Journey({ progress }: { progress: MutableRefObject<number> }) {
  const group = useRef<Group>(null);
  const particles = useRef<Points>(null);
  const nodes = useRef<(Mesh | null)[]>([]);
  const pointer = useRef(new Vector2());
  const { camera } = useThree();
  const curve = useMemo(() => new CatmullRomCurve3(PATH_POINTS.map((p) => new Vector3(...p))), []);
  const branches = useMemo(() => [
    new CatmullRomCurve3([new Vector3(0.7, 0, -24), new Vector3(3, 2, -27), new Vector3(5, 4, -31)]),
    new CatmullRomCurve3([new Vector3(0.7, 0, -24), new Vector3(-2, -1, -27), new Vector3(-5, -2, -31)]),
    new CatmullRomCurve3([new Vector3(0.7, 0, -24), new Vector3(1, -3, -27), new Vector3(0, -5, -31)]),
  ], []);
  const particlePositions = useMemo(() => {
    const values = new Float32Array(720 * 3);
    for (let i = 0; i < 720; i += 1) {
      values[i * 3] = (Math.random() - 0.5) * 18;
      values[i * 3 + 1] = (Math.random() - 0.5) * 12;
      values[i * 3 + 2] = 5 - Math.random() * 40;
    }
    return values;
  }, []);

  useFrame(({ pointer: p, clock }, delta) => {
    pointer.current.lerp(p, 0.04);
    const t = MathUtils.clamp(progress.current * 0.88, 0, 0.88);
    const point = curve.getPointAt(t);
    const ahead = curve.getPointAt(Math.min(t + 0.045, 1));
    camera.position.lerp(new Vector3(point.x + pointer.current.x * 0.42, point.y + pointer.current.y * 0.3, point.z + 5.5), Math.min(delta * 2.8, 1));
    camera.lookAt(ahead);
    if (group.current) group.current.rotation.z = Math.sin(clock.elapsedTime * 0.14) * 0.025;
    if (particles.current) particles.current.rotation.y += delta * 0.006;
    nodes.current.forEach((node, i) => {
      if (!node) return;
      const threshold = i / (PATH_POINTS.length + 1);
      const target = progress.current > threshold ? 1 + Math.sin(clock.elapsedTime * 2 + i) * 0.12 : 0.28;
      node.scale.lerp(new Vector3(target, target, target), Math.min(delta * 4, 1));
    });
  });

  return <group ref={group}>
    <mesh><tubeGeometry args={[curve, 280, 0.018, 8, false]} /><meshBasicMaterial color="#3A5BFF" toneMapped={false} /></mesh>
    {branches.map((branch, index) => <mesh key={index}><tubeGeometry args={[branch, 100, 0.012, 8, false]} /><meshBasicMaterial color="#3A5BFF" transparent opacity={0.65} toneMapped={false} /></mesh>)}
    {PATH_POINTS.slice(1).map((p, index) => <mesh key={index} position={p} ref={(node) => { nodes.current[index] = node; }}><sphereGeometry args={[0.08, 20, 20]} /><meshBasicMaterial color="#3A5BFF" toneMapped={false} /></mesh>)}
    <points ref={particles}><bufferGeometry><bufferAttribute attach="attributes-position" args={[particlePositions, 3]} /></bufferGeometry><pointsMaterial color="#F4F1EA" size={0.018} transparent opacity={0.25} sizeAttenuation /></points>
  </group>;
}

export default function LineScene({ progress }: { progress: MutableRefObject<number> }) {
  return <div className="webgl-layer" aria-hidden="true"><Canvas dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 52 }} gl={{ antialias: false, powerPreference: "high-performance" }} onCreated={({ scene }) => { scene.background = new Color("#0A0A0B"); scene.fog = new FogExp2("#0A0A0B", 0.06); }}>
    <Journey progress={progress} />
    <EffectComposer multisampling={0}><Bloom intensity={0.78} luminanceThreshold={0.1} mipmapBlur /></EffectComposer>
  </Canvas></div>;
}