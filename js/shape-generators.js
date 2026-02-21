// BigBoltNut 3D Shape Generators — Full Catalogue: 11 Shape Types
// Uses real HDR environment map + PBR metal textures

const ShapeGenerators = (() => {
  // Material color tints per coating type
  const COATING_TINTS = {
    HDG:   { color: 0xa8adb2, metalness: 0.85, roughnessScale: 1.0 },
    Zinc:  { color: 0xbcc1c7, metalness: 0.80, roughnessScale: 0.85 },
    Plain: { color: 0x6a6e72, metalness: 0.92, roughnessScale: 1.15 }
  };

  // Asset state
  let _envMap = null;
  let _textures = null;
  let _envLoading = false;
  let _texLoading = false;
  const _envCallbacks = [];
  const _texCallbacks = [];

  const TEX_PATH = 'assets/textures/';
  const ENV_PATH = 'assets/env/studio_small_03_1k.hdr';

  // Load HDR environment map
  function loadEnvMap(renderer, callback) {
    if (_envMap) { callback(_envMap); return; }
    _envCallbacks.push(callback);
    if (_envLoading) return;
    _envLoading = true;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    new THREE.RGBELoader()
      .setDataType(THREE.UnsignedByteType)
      .load(ENV_PATH, (hdrTexture) => {
        _envMap = pmremGenerator.fromEquirectangular(hdrTexture).texture;
        hdrTexture.dispose();
        pmremGenerator.dispose();
        _envCallbacks.forEach(cb => cb(_envMap));
        _envCallbacks.length = 0;
      }, undefined, () => {
        _envMap = createProceduralEnv(renderer);
        _envCallbacks.forEach(cb => cb(_envMap));
        _envCallbacks.length = 0;
      });
  }

  // Fallback procedural environment if HDR fails to load
  function createProceduralEnv(renderer) {
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x808890);

    const panels = [
      { pos: [0,5,0], rot: [Math.PI/2,0,0], color: 0xffffff, size: [10,10] },
      { pos: [0,0,5], rot: [0,0,0], color: 0xd0d4d8, size: [8,6] },
      { pos: [-5,0,0], rot: [0,Math.PI/2,0], color: 0xc8ccd0, size: [6,6] },
      { pos: [5,0,0], rot: [0,-Math.PI/2,0], color: 0x606870, size: [6,6] },
      { pos: [0,-5,0], rot: [-Math.PI/2,0,0], color: 0x404448, size: [10,10] },
      { pos: [0,0,-5], rot: [0,Math.PI,0], color: 0x909498, size: [8,6] }
    ];
    panels.forEach(p => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      mesh.position.set(...p.pos);
      mesh.rotation.set(...p.rot);
      envScene.add(mesh);
    });

    const tex = pmremGenerator.fromScene(envScene, 0.04).texture;
    pmremGenerator.dispose();
    envScene.traverse(c => { if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); });
    return tex;
  }

  // Load PBR texture maps
  function loadTextures(callback) {
    if (_textures) { callback(_textures); return; }
    _texCallbacks.push(callback);
    if (_texLoading) return;
    _texLoading = true;

    const loader = new THREE.TextureLoader();
    const names = ['color', 'normal', 'roughness', 'metalness'];
    const files = {
      color: TEX_PATH + 'metal_color.jpg',
      normal: TEX_PATH + 'metal_normal.jpg',
      roughness: TEX_PATH + 'metal_roughness.jpg',
      metalness: TEX_PATH + 'metal_metalness.jpg'
    };

    let loaded = 0;
    const result = {};

    names.forEach(name => {
      loader.load(files[name], (tex) => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(2, 2);
        if (name === 'color') tex.encoding = THREE.sRGBEncoding;
        result[name] = tex;
        loaded++;
        if (loaded === names.length) {
          _textures = result;
          _texCallbacks.forEach(cb => cb(_textures));
          _texCallbacks.length = 0;
        }
      }, undefined, () => {
        loaded++;
        if (loaded === names.length) {
          _textures = result;
          _texCallbacks.forEach(cb => cb(_textures));
          _texCallbacks.length = 0;
        }
      });
    });
  }

  function getMaterial(coating, textures) {
    const preset = COATING_TINTS[coating] || COATING_TINTS.Plain;

    const matProps = {
      color: preset.color,
      metalness: preset.metalness,
      roughness: 0.35,
      envMapIntensity: 1.2
    };

    if (textures) {
      if (textures.color) matProps.map = textures.color;
      if (textures.normal) {
        matProps.normalMap = textures.normal;
        matProps.normalScale = new THREE.Vector2(0.6, 0.6);
      }
      if (textures.roughness) {
        matProps.roughnessMap = textures.roughness;
        matProps.roughness = preset.roughnessScale;
      }
      if (textures.metalness) {
        matProps.metalnessMap = textures.metalness;
      }
    }

    return new THREE.MeshStandardMaterial(matProps);
  }

  // Helper: get scale factor from diameter string
  function getScale(product) {
    const diam = parseInt(product.diameter.slice(1));
    return 0.6 + (Math.min(diam, 56) - 16) / (48 - 16) * 0.4;
  }

  // ---- THREAD SECTION (shared) ----
  function createThreadSection(radius, length, material) {
    const group = new THREE.Group();

    const coreGeo = new THREE.CylinderGeometry(radius * 0.92, radius * 0.92, length, 24);
    const core = new THREE.Mesh(coreGeo, material);
    group.add(core);

    const threadPitch = 0.08;
    const ridgeCount = Math.floor(length / threadPitch);
    const ridgeGeo = new THREE.TorusGeometry(radius, radius * 0.08, 8, 24);

    for (let i = 0; i < ridgeCount; i++) {
      const ridge = new THREE.Mesh(ridgeGeo, material);
      ridge.position.y = -length / 2 + i * threadPitch + threadPitch / 2;
      ridge.rotation.x = Math.PI / 2;
      group.add(ridge);
    }

    return group;
  }

  // ======================================================================
  // 1. HEX BOLT
  // ======================================================================
  function createHexBolt(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    // Hex Head
    const headRadius = 0.45 * scale;
    const headHeight = 0.3 * scale;
    const headGeo = new THREE.CylinderGeometry(headRadius, headRadius, headHeight, 6);
    const head = new THREE.Mesh(headGeo, mat);
    head.position.y = headHeight / 2;
    head.rotation.y = Math.PI / 6;
    group.add(head);

    // Chamfer
    const chamferGeo = new THREE.CylinderGeometry(headRadius * 0.88, headRadius, headHeight * 0.15, 6);
    const chamfer = new THREE.Mesh(chamferGeo, mat);
    chamfer.position.y = headHeight * 0.92;
    chamfer.rotation.y = Math.PI / 6;
    group.add(chamfer);

    // Shank
    const shankRadius = 0.18 * scale;
    const isFullThread = product.threadType === "Full";
    const totalShankLength = 1.6;
    const smoothLength = isFullThread ? 0 : totalShankLength * 0.45;
    const threadLength = isFullThread ? totalShankLength : totalShankLength * 0.55;

    if (smoothLength > 0) {
      const smoothGeo = new THREE.CylinderGeometry(shankRadius, shankRadius, smoothLength, 24);
      const smooth = new THREE.Mesh(smoothGeo, mat);
      smooth.position.y = -smoothLength / 2;
      group.add(smooth);
    }

    const threadGroup = createThreadSection(shankRadius, threadLength, mat);
    threadGroup.position.y = -smoothLength - threadLength / 2;
    group.add(threadGroup);

    const totalHeight = headHeight + totalShankLength;
    group.position.y = totalHeight / 2 - headHeight;

    return group;
  }

  // ======================================================================
  // 2. SOCKET HEAD CAP SCREW
  // ======================================================================
  function createSocketHead(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    // Round head
    const headRadius = 0.35 * scale;
    const headHeight = 0.35 * scale;
    const headGeo = new THREE.CylinderGeometry(headRadius, headRadius, headHeight, 32);
    const head = new THREE.Mesh(headGeo, mat);
    head.position.y = headHeight / 2;
    group.add(head);

    // Hex socket recess (darker inset)
    const socketMat = getMaterial(product.coating, textures);
    socketMat.color.multiplyScalar(0.4);
    const socketRadius = headRadius * 0.55;
    const socketDepth = headHeight * 0.5;
    const socketGeo = new THREE.CylinderGeometry(socketRadius, socketRadius, socketDepth, 6);
    const socket = new THREE.Mesh(socketGeo, socketMat);
    socket.position.y = headHeight - socketDepth / 2 + 0.01;
    socket.rotation.y = Math.PI / 6;
    group.add(socket);

    // Shank
    const shankRadius = 0.16 * scale;
    const totalShankLength = 1.5;
    const smoothLength = totalShankLength * 0.4;
    const threadLength = totalShankLength * 0.6;

    const smoothGeo = new THREE.CylinderGeometry(shankRadius, shankRadius, smoothLength, 24);
    const smooth = new THREE.Mesh(smoothGeo, mat);
    smooth.position.y = -smoothLength / 2;
    group.add(smooth);

    const threadGroup = createThreadSection(shankRadius, threadLength, mat);
    threadGroup.position.y = -smoothLength - threadLength / 2;
    group.add(threadGroup);

    const totalHeight = headHeight + totalShankLength;
    group.position.y = totalHeight / 2 - headHeight;

    return group;
  }

  // ======================================================================
  // 3. STUD BOLT
  // ======================================================================
  function createStudBolt(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    const shankRadius = 0.18 * scale;
    const totalLength = 2.0;

    if (product.threadType === "Full") {
      // Full thread stud — entire length is threaded
      const threadGroup = createThreadSection(shankRadius, totalLength, mat);
      group.add(threadGroup);
    } else {
      // Double-end stud — thread + smooth + thread
      const threadLen = totalLength * 0.3;
      const smoothLen = totalLength * 0.4;

      // Top thread
      const topThread = createThreadSection(shankRadius, threadLen, mat);
      topThread.position.y = smoothLen / 2 + threadLen / 2;
      group.add(topThread);

      // Smooth middle
      const smoothGeo = new THREE.CylinderGeometry(shankRadius, shankRadius, smoothLen, 24);
      const smooth = new THREE.Mesh(smoothGeo, mat);
      group.add(smooth);

      // Bottom thread
      const botThread = createThreadSection(shankRadius, threadLen, mat);
      botThread.position.y = -(smoothLen / 2 + threadLen / 2);
      group.add(botThread);
    }

    return group;
  }

  // ======================================================================
  // 4. HEX NUT
  // ======================================================================
  function createHexNut(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    const outerRadius = 0.45 * scale;
    const height = 0.35 * scale;
    const boreRadius = 0.18 * scale;

    // Outer hex body
    const hexGeo = new THREE.CylinderGeometry(outerRadius, outerRadius, height, 6);
    const hex = new THREE.Mesh(hexGeo, mat);
    hex.rotation.y = Math.PI / 6;
    group.add(hex);

    // Top chamfer
    const chamferGeo = new THREE.CylinderGeometry(outerRadius * 0.88, outerRadius, height * 0.12, 6);
    const chamferTop = new THREE.Mesh(chamferGeo, mat);
    chamferTop.position.y = height * 0.44;
    chamferTop.rotation.y = Math.PI / 6;
    group.add(chamferTop);

    // Bottom chamfer
    const chamferBot = new THREE.Mesh(chamferGeo, mat);
    chamferBot.position.y = -height * 0.44;
    chamferBot.rotation.x = Math.PI;
    chamferBot.rotation.y = Math.PI / 6;
    group.add(chamferBot);

    // Central bore (dark cylinder to simulate hole)
    const boreMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.3, roughness: 0.8 });
    const boreGeo = new THREE.CylinderGeometry(boreRadius, boreRadius, height + 0.02, 24);
    const bore = new THREE.Mesh(boreGeo, boreMat);
    group.add(bore);

    // Thread ridges inside bore (visual only)
    const threadPitch = 0.06;
    const ridgeCount = Math.floor(height / threadPitch);
    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, metalness: 0.4, roughness: 0.7 });
    const ridgeGeo = new THREE.TorusGeometry(boreRadius, boreRadius * 0.06, 6, 24);
    for (let i = 0; i < ridgeCount; i++) {
      const ridge = new THREE.Mesh(ridgeGeo, ridgeMat);
      ridge.position.y = -height / 2 + i * threadPitch + threadPitch / 2;
      ridge.rotation.x = Math.PI / 2;
      group.add(ridge);
    }

    return group;
  }

  // ======================================================================
  // 5. HEAVY HEX NUT
  // ======================================================================
  function createHeavyHexNut(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    // Wider and taller than standard hex nut
    const outerRadius = 0.52 * scale;
    const height = 0.42 * scale;
    const boreRadius = 0.18 * scale;

    const hexGeo = new THREE.CylinderGeometry(outerRadius, outerRadius, height, 6);
    const hex = new THREE.Mesh(hexGeo, mat);
    hex.rotation.y = Math.PI / 6;
    group.add(hex);

    // Chamfers
    const chamferGeo = new THREE.CylinderGeometry(outerRadius * 0.88, outerRadius, height * 0.1, 6);
    const chamferTop = new THREE.Mesh(chamferGeo, mat);
    chamferTop.position.y = height * 0.45;
    chamferTop.rotation.y = Math.PI / 6;
    group.add(chamferTop);

    const chamferBot = new THREE.Mesh(chamferGeo, mat);
    chamferBot.position.y = -height * 0.45;
    chamferBot.rotation.x = Math.PI;
    chamferBot.rotation.y = Math.PI / 6;
    group.add(chamferBot);

    // Central bore
    const boreMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.3, roughness: 0.8 });
    const boreGeo = new THREE.CylinderGeometry(boreRadius, boreRadius, height + 0.02, 24);
    const bore = new THREE.Mesh(boreGeo, boreMat);
    group.add(bore);

    // Thread ridges inside bore
    const threadPitch = 0.06;
    const ridgeCount = Math.floor(height / threadPitch);
    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, metalness: 0.4, roughness: 0.7 });
    const ridgeGeo = new THREE.TorusGeometry(boreRadius, boreRadius * 0.06, 6, 24);
    for (let i = 0; i < ridgeCount; i++) {
      const ridge = new THREE.Mesh(ridgeGeo, ridgeMat);
      ridge.position.y = -height / 2 + i * threadPitch + threadPitch / 2;
      ridge.rotation.x = Math.PI / 2;
      group.add(ridge);
    }

    return group;
  }

  // ======================================================================
  // 6. FLAT WASHER
  // ======================================================================
  function createWasher(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    const outerRadius = 0.5 * scale;
    const innerRadius = 0.2 * scale;
    const thickness = 0.08 * scale;

    // Create washer ring using LatheGeometry
    const points = [
      new THREE.Vector2(innerRadius, -thickness / 2),
      new THREE.Vector2(outerRadius, -thickness / 2),
      new THREE.Vector2(outerRadius, thickness / 2),
      new THREE.Vector2(innerRadius, thickness / 2)
    ];
    const latheGeo = new THREE.LatheGeometry(points, 48);
    const washer = new THREE.Mesh(latheGeo, mat);
    group.add(washer);

    // Central hole (dark disc)
    const boreMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.3, roughness: 0.8 });
    const boreGeo = new THREE.CylinderGeometry(innerRadius - 0.005, innerRadius - 0.005, thickness + 0.01, 24);
    const bore = new THREE.Mesh(boreGeo, boreMat);
    group.add(bore);

    return group;
  }

  // ======================================================================
  // 7. SPRING WASHER
  // ======================================================================
  function createSpringWasher(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    const ringRadius = 0.35 * scale;
    const wireRadius = 0.045 * scale;

    // Create helical path (~350 degrees)
    class HelicalCurve extends THREE.Curve {
      getPoint(t) {
        const angle = t * Math.PI * 1.94; // ~350 degrees
        const x = ringRadius * Math.cos(angle);
        const z = ringRadius * Math.sin(angle);
        const y = (t - 0.5) * wireRadius * 3; // slight height offset for split
        return new THREE.Vector3(x, y, z);
      }
    }

    const path = new HelicalCurve();
    const tubeGeo = new THREE.TubeGeometry(path, 64, wireRadius, 12, false);
    const spring = new THREE.Mesh(tubeGeo, mat);
    group.add(spring);

    return group;
  }

  // ======================================================================
  // 8. FOUNDATION BOLT (L-shape)
  // ======================================================================
  function createFoundationBolt(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    const shankRadius = 0.16 * scale;
    const verticalLength = 1.6;
    const horizontalLength = 0.6;
    const bendRadius = 0.2;

    // Threaded top section
    const threadLen = verticalLength * 0.35;
    const topThread = createThreadSection(shankRadius, threadLen, mat);
    topThread.position.y = verticalLength / 2 - threadLen / 2;
    group.add(topThread);

    // Smooth vertical shank
    const smoothLen = verticalLength - threadLen;
    const smoothGeo = new THREE.CylinderGeometry(shankRadius, shankRadius, smoothLen, 24);
    const smooth = new THREE.Mesh(smoothGeo, mat);
    smooth.position.y = -threadLen / 2;
    group.add(smooth);

    // Quarter bend at bottom
    class QuarterBendCurve extends THREE.Curve {
      getPoint(t) {
        const angle = t * Math.PI / 2;
        const x = bendRadius * Math.sin(angle);
        const y = -bendRadius * (1 - Math.cos(angle));
        return new THREE.Vector3(x, y, 0);
      }
    }
    const bendPath = new QuarterBendCurve();
    const bendGeo = new THREE.TubeGeometry(bendPath, 16, shankRadius, 12, false);
    const bend = new THREE.Mesh(bendGeo, mat);
    bend.position.y = -(verticalLength / 2);
    group.add(bend);

    // Horizontal foot
    const footGeo = new THREE.CylinderGeometry(shankRadius, shankRadius, horizontalLength, 24);
    const foot = new THREE.Mesh(footGeo, mat);
    foot.rotation.z = Math.PI / 2;
    foot.position.set(bendRadius + horizontalLength / 2, -(verticalLength / 2) - bendRadius, 0);
    group.add(foot);

    // Center the group
    group.position.y = 0.3;

    return group;
  }

  // ======================================================================
  // 9. T-BOLT
  // ======================================================================
  function createTBolt(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    // Rectangular head (T-shape)
    const headWidth = 0.6 * scale;
    const headDepth = 0.2 * scale;
    const headHeight = 0.18 * scale;
    const headGeo = new THREE.BoxGeometry(headWidth, headHeight, headDepth);
    const head = new THREE.Mesh(headGeo, mat);
    head.position.y = headHeight / 2;
    group.add(head);

    // Rounded edges on head (small cylinders at edges)
    const edgeRadius = headHeight * 0.4;
    const edgeGeo = new THREE.CylinderGeometry(edgeRadius, edgeRadius, headDepth, 12);
    [-1, 1].forEach(side => {
      const edge = new THREE.Mesh(edgeGeo, mat);
      edge.rotation.x = Math.PI / 2;
      edge.position.set(side * headWidth / 2, headHeight / 2, 0);
      group.add(edge);
    });

    // Threaded shank
    const shankRadius = 0.16 * scale;
    const shankLength = 1.6;

    const threadGroup = createThreadSection(shankRadius, shankLength, mat);
    threadGroup.position.y = -shankLength / 2;
    group.add(threadGroup);

    const totalHeight = headHeight + shankLength;
    group.position.y = totalHeight / 2 - headHeight;

    return group;
  }

  // ======================================================================
  // 10. 12-POINT BOLT
  // ======================================================================
  function createTwelvePointBolt(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    // 12-point head: two overlapping hexagons at 30-degree offset
    const headRadius = 0.42 * scale;
    const headHeight = 0.3 * scale;

    // Create 12-point shape by merging two hex shapes
    const shape = new THREE.Shape();
    const points12 = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI * 2) / 12 - Math.PI / 12;
      // Alternate between outer and inner radius for 12-point star effect
      const r = (i % 2 === 0) ? headRadius : headRadius * 0.92;
      points12.push(new THREE.Vector2(Math.cos(angle) * r, Math.sin(angle) * r));
    }
    shape.moveTo(points12[0].x, points12[0].y);
    for (let i = 1; i < 12; i++) {
      shape.lineTo(points12[i].x, points12[i].y);
    }
    shape.closePath();

    const extrudeSettings = { depth: headHeight, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 };
    const headGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    headGeo.center();
    const head = new THREE.Mesh(headGeo, mat);
    head.rotation.x = -Math.PI / 2;
    head.position.y = headHeight / 2;
    group.add(head);

    // Shank
    const shankRadius = 0.16 * scale;
    const totalShankLength = 1.5;
    const smoothLength = totalShankLength * 0.4;
    const threadLength = totalShankLength * 0.6;

    const smoothGeo = new THREE.CylinderGeometry(shankRadius, shankRadius, smoothLength, 24);
    const smooth = new THREE.Mesh(smoothGeo, mat);
    smooth.position.y = -smoothLength / 2;
    group.add(smooth);

    const threadGroup = createThreadSection(shankRadius, threadLength, mat);
    threadGroup.position.y = -smoothLength - threadLength / 2;
    group.add(threadGroup);

    const totalHeight = headHeight + totalShankLength;
    group.position.y = totalHeight / 2 - headHeight;

    return group;
  }

  // ======================================================================
  // 11. THREADED ROD
  // ======================================================================
  function createThreadedRod(product, textures) {
    const group = new THREE.Group();
    const mat = getMaterial(product.coating, textures);
    const scale = getScale(product);

    const shankRadius = 0.15 * scale;
    const totalLength = 2.4;

    // Full-length threaded rod
    const threadGroup = createThreadSection(shankRadius, totalLength, mat);
    group.add(threadGroup);

    // Chamfered ends (small cones)
    const chamferGeo = new THREE.ConeGeometry(shankRadius * 0.9, 0.06, 24);
    const topChamfer = new THREE.Mesh(chamferGeo, mat);
    topChamfer.position.y = totalLength / 2 + 0.03;
    group.add(topChamfer);

    const botChamfer = new THREE.Mesh(chamferGeo, mat);
    botChamfer.position.y = -(totalLength / 2 + 0.03);
    botChamfer.rotation.x = Math.PI;
    group.add(botChamfer);

    return group;
  }

  // ======================================================================
  // PUBLIC API
  // ======================================================================
  return {
    generate(product, textures) {
      switch (product.shapeType) {
        case "hex-bolt":          return createHexBolt(product, textures);
        case "socket-head":       return createSocketHead(product, textures);
        case "stud-bolt":         return createStudBolt(product, textures);
        case "hex-nut":           return createHexNut(product, textures);
        case "heavy-hex-nut":     return createHeavyHexNut(product, textures);
        case "washer":            return createWasher(product, textures);
        case "spring-washer":     return createSpringWasher(product, textures);
        case "foundation-bolt":   return createFoundationBolt(product, textures);
        case "t-bolt":            return createTBolt(product, textures);
        case "twelve-point-bolt": return createTwelvePointBolt(product, textures);
        case "threaded-rod":      return createThreadedRod(product, textures);
        default:                  return createHexBolt(product, textures);
      }
    },
    loadEnvMap,
    loadTextures
  };
})();
