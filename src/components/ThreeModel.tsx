"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Procedural 3D massing model — drag to rotate, scroll/pinch to zoom. */
export default function ThreeModel({ kind }: { kind: "residence" | "plot" }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b2e25);
    scene.fog = new THREE.Fog(0x0b2e25, 60, 160);
    const camera = new THREE.PerspectiveCamera(
      45,
      el.clientWidth / Math.max(el.clientHeight, 1),
      0.1,
      400
    );
    camera.position.set(26, 18, 34);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff2d9, 0.55));
    const sun = new THREE.DirectionalLight(0xffdf9e, 1.6);
    sun.position.set(30, 42, 18);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x9fd8c0, 0.5);
    rim.position.set(-24, 14, -30);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);
    const gold = new THREE.MeshStandardMaterial({
      color: 0xc6a15b,
      metalness: 0.85,
      roughness: 0.32,
    });
    const glass = new THREE.MeshStandardMaterial({
      color: 0x1d4a3c,
      metalness: 0.35,
      roughness: 0.18,
    });
    const cream = new THREE.MeshStandardMaterial({ color: 0xf0e6cf, roughness: 0.8 });

    // Ground / plaza
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(30, 48),
      new THREE.MeshStandardMaterial({ color: 0x103a2f, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    group.add(ground);
    const ring = new THREE.Mesh(new THREE.RingGeometry(15.6, 16, 64), gold);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    group.add(ring);

    if (kind === "residence") {
      const tower = (x: number, hgt: number) => {
        const t = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(7, hgt, 7), glass);
        body.position.y = hgt / 2;
        t.add(body);
        // lit windows
        const winGeo = new THREE.PlaneGeometry(0.55, 0.4);
        for (let f = 2; f < hgt - 1; f += 1.5) {
          for (let cix = -2; cix <= 2; cix++) {
            if (Math.random() < 0.42) continue;
            const m = new THREE.MeshStandardMaterial({
              color: 0xffd98a,
              emissive: 0xffbe55,
              emissiveIntensity: 0.9,
            });
            const win = new THREE.Mesh(winGeo, m);
            win.position.set(cix * 1.25, f, 3.53);
            t.add(win);
          }
        }
        const crown = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.7, 7.6), gold);
        crown.position.y = hgt + 0.35;
        t.add(crown);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3.4, 4), gold);
        spire.position.y = hgt + 2.4;
        t.add(spire);
        t.position.x = x;
        return t;
      };
      group.add(tower(-5.4, 26));
      group.add(tower(5.4, 21));
      const podium = new THREE.Mesh(new THREE.BoxGeometry(19, 2.2, 11), cream);
      podium.position.y = 1.1;
      group.add(podium);
    } else {
      const plot = new THREE.Mesh(new THREE.BoxGeometry(15, 0.5, 11), cream);
      plot.position.y = 0.25;
      group.add(plot);
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(15.05, 0.55, 11.05)),
        new THREE.LineBasicMaterial({ color: 0xe6c98a })
      );
      edge.position.y = 0.27;
      group.add(edge);
      // house massing
      const house = new THREE.Mesh(new THREE.BoxGeometry(7, 3.6, 5.4), glass);
      house.position.set(-1.5, 2.3, 0);
      group.add(house);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(5.4, 2.2, 4), gold);
      roof.rotation.y = Math.PI / 4;
      roof.scale.z = 0.78;
      roof.position.set(-1.5, 5.2, 0);
      group.add(roof);
      // trees
      for (const [tx, tz] of [
        [5.4, -3.6],
        [5.8, 3.2],
        [-6, 3.8],
        [2.6, 4],
      ] as const) {
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.16, 1.2),
          new THREE.MeshStandardMaterial({ color: 0x6b4a2f })
        );
        trunk.position.set(tx, 1.1, tz);
        group.add(trunk);
        const crown = new THREE.Mesh(
          new THREE.SphereGeometry(1.05, 14, 12),
          new THREE.MeshStandardMaterial({ color: 0x1e6b4a, roughness: 0.9 })
        );
        crown.position.set(tx, 2.5, tz);
        group.add(crown);
      }
    }

    let dragging = false;
    let px = 0;
    let py = 0;
    let ry = 0.5;
    let rx = 0.32;
    let dist = 46;
    const apply = () => {
      camera.position.set(
        Math.sin(ry) * Math.cos(rx) * dist,
        Math.sin(rx) * dist + 4,
        Math.cos(ry) * Math.cos(rx) * dist
      );
      camera.lookAt(0, kind === "residence" ? 10 : 2, 0);
    };
    apply();
    const dom = renderer.domElement;
    dom.style.touchAction = "none";
    dom.style.cursor = "grab";
    const down = (e: PointerEvent) => {
      dragging = true;
      px = e.clientX;
      py = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      ry -= (e.clientX - px) * 0.008;
      rx = Math.min(1.2, Math.max(0.06, rx + (e.clientY - py) * 0.005));
      px = e.clientX;
      py = e.clientY;
      apply();
    };
    const up = () => (dragging = false);
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      dist = Math.min(90, Math.max(22, dist + e.deltaY * 0.04));
      apply();
    };
    dom.addEventListener("pointerdown", down);
    dom.addEventListener("pointermove", move);
    dom.addEventListener("pointerup", up);
    dom.addEventListener("wheel", wheel, { passive: false });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      if (!dragging && !reduced) {
        ry += 0.0016;
        apply();
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onResize = () => {
      camera.aspect = el.clientWidth / Math.max(el.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      dom.removeEventListener("pointerdown", down);
      dom.removeEventListener("pointermove", move);
      dom.removeEventListener("pointerup", up);
      dom.removeEventListener("wheel", wheel);
      renderer.dispose();
      el.removeChild(dom);
    };
  }, [kind]);

  return (
    <div className="relative">
      <div ref={mount} className="h-[340px] w-full overflow-hidden sm:h-[420px]" />
      <p className="pointer-events-none absolute bottom-3 left-0 right-0 text-center text-[11px] uppercase tracking-[0.3em] text-cream-200/70">
        Drag to walk around · Conceptual massing model
      </p>
    </div>
  );
}
