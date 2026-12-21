/**
 * Converts one pixel-art PNG, or multiple back-to-front PNG layers, into
 * a voxel group. The group is returned immediately and populated on load.
 * Transparent pixels are ignored; each source pixel becomes one voxel.
 */
export function createVoxelFromImage(urls, pixelSize = 0.045, depth = 1) {
    const group = new THREE.Group();
    const layerUrls = Array.isArray(urls) ? urls : [urls];
    const layerCount = layerUrls.length;
    const offsetZ = -(layerCount - 1) / 2;
    const geometry = new THREE.BoxGeometry(pixelSize, pixelSize, pixelSize * depth);
    const materials = new Map();

    layerUrls.forEach((url, zIndex) => {
        const image = new Image();
        image.onload = () => {
            const width = image.width;
            const height = image.height;
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext('2d', { willReadFrequently: true });
            context.drawImage(image, 0, 0);
            const pixels = context.getImageData(0, 0, width, height).data;
            const offsetX = -(width - 1) / 2;
            const offsetY = (height - 1) / 2;
            const z = (zIndex + offsetZ) * pixelSize * depth;

            for (let row = 0; row < height; row++) {
                for (let column = 0; column < width; column++) {
                    const index = (row * width + column) * 4;
                    const alpha = pixels[index + 3];
                    if (alpha < 128) continue;

                    const hex = (pixels[index] << 16)
                        | (pixels[index + 1] << 8)
                        | pixels[index + 2];
                    let material = materials.get(hex);
                    if (!material) {
                        material = new THREE.MeshStandardMaterial({
                            color: hex,
                            roughness: 0.55,
                            metalness: 0.25
                        });
                        materials.set(hex, material);
                    }

                    const voxel = new THREE.Mesh(geometry, material);
                    voxel.position.set(
                        (column + offsetX) * pixelSize,
                        (offsetY - row) * pixelSize,
                        z
                    );
                    group.add(voxel);
                }
            }
        };
        image.onerror = () => console.warn(`Unable to load voxel image: ${url}`);
        image.src = url;
    });

    return group;
}

/**
 * Converts a 2D ASCII pixel map into a 3D extruded voxel group (depth = 1 voxel).
 */
export function createVoxelSprite(pattern, palette, pixelSize = 0.08) {
    const group = new THREE.Group();
    const materialByChar = new Map();
    const materialList = [];
    const occupied = new Map();
    const rows = pattern.length;
    const cols = pattern[0].length;
    const offsetX = -(cols - 1) / 2;
    const offsetY = (rows - 1) / 2;

    const getMaterialIndex = (ch) => {
        if (materialByChar.has(ch)) return materialByChar.get(ch);
        const entry = palette[ch];
        let material;
        if (typeof entry === 'number') {
            material = new THREE.MeshStandardMaterial({
                color: entry,
                roughness: 0.55,
                metalness: 0.25
            });
        } else if (entry && typeof entry.glow === 'number') {
            material = new THREE.MeshBasicMaterial({ color: entry.glow });
        } else if (entry && typeof entry.color === 'number') {
            const opacity = typeof entry.opacity === 'number' ? entry.opacity : 1;
            material = new THREE.MeshStandardMaterial({
                color: entry.color,
                roughness: 0.55,
                metalness: 0.25,
                transparent: opacity < 1,
                opacity,
                depthWrite: opacity >= 1
            });
        } else {
            material = entry;
        }
        const index = materialList.length;
        materialList.push(material);
        materialByChar.set(ch, index);
        return index;
    };

    // Record occupied cells first so adjoining pixels can share one continuous surface.
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < pattern[r].length; c++) {
            const ch = pattern[r][c];
            if (ch === '.' || ch === ' ' || !palette[ch]) continue;
            occupied.set(`${c},${r}`, { ch, materialIndex: getMaterialIndex(ch) });
        }
    }

    const positions = [];
    const normals = [];
    const indices = [];
    const geometryGroups = [];
    const faceDefs = [
        { neighbor: [0, 0, 1], normal: [0, 0, 1], corners: [[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]] },
        { neighbor: [0, 0, -1], normal: [0, 0, -1], corners: [[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]] },
        { neighbor: [1, 0, 0], normal: [1, 0, 0], corners: [[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]] },
        { neighbor: [-1, 0, 0], normal: [-1, 0, 0], corners: [[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]] },
        { neighbor: [0, 1, 0], normal: [0, 1, 0], corners: [[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]] },
        { neighbor: [0, -1, 0], normal: [0, -1, 0], corners: [[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]] }
    ];

    for (const [cell, data] of occupied) {
        const [c, r] = cell.split(',').map(Number);
        const center = [(c + offsetX) * pixelSize, (offsetY - r) * pixelSize, 0];
        for (const face of faceDefs) {
            const [dx, dy, dz] = face.neighbor;
            const neighborKey = `${c + dx},${r - dy}`;
            if (dz === 0 && occupied.has(neighborKey)) continue;

            const vertexStart = positions.length / 3;
            for (const corner of face.corners) {
                positions.push(
                    center[0] + corner[0] * pixelSize / 2,
                    center[1] + corner[1] * pixelSize / 2,
                    center[2] + corner[2] * pixelSize / 2
                );
                normals.push(...face.normal);
            }
            indices.push(vertexStart, vertexStart + 1, vertexStart + 2,
                vertexStart, vertexStart + 2, vertexStart + 3);
            const materialIndex = data.materialIndex;
            const indexStart = indices.length - 6;
            const previousGroup = geometryGroups[geometryGroups.length - 1];
            if (previousGroup && previousGroup.materialIndex === materialIndex
                && previousGroup.start + previousGroup.count === indexStart) {
                previousGroup.count += 6;
            } else {
                geometryGroups.push({ start: indexStart, count: 6, materialIndex });
            }
        }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geometry.setIndex(indices);
    for (const item of geometryGroups) {
        geometry.addGroup(item.start, item.count, item.materialIndex);
    }
    if (materialList.length) {
        const mesh = new THREE.Mesh(geometry, materialList);
        group.add(mesh);
    }
    return group;
}

/**
 * Procedural vertical alpha gradient texture for pickup light columns.
 */
function createBeamGradientTexture() {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 64;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 64);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.0)');   // top: fades to nothing
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.18)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.65)');  // bottom: brightest near floor
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearFilter;
    return tex;
}

const beamGradientTex = createBeamGradientTexture();

/**
 * Creates a glowing halo ring on the floor with a soft vertical light column.
 */
export function createPickupBeacon(scene, x, z, colorHex, radius = 0.48, height = 1.0) {
    const group = new THREE.Group();
    group.position.set(x, 0.015, z);

    // Floor halo ring
    const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(radius * 0.88, radius, 24), ringMat);
    ring.rotation.x = -Math.PI / 2;
    group.add(ring);

    // Soft fading vertical column
    const beamMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        map: beamGradientTex,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.88, radius * 0.96, height, 20, 1, true),
        beamMat
    );
    beam.position.y = height / 2;
    group.add(beam);

    scene.add(group);
    return { group, ring, beam, phase: Math.random() * Math.PI * 2 };
}

/**
 * Builds first-person 3D voxel arms (left clenched fist + right arm holding a dagger).
 */
export function createFirstPersonArms() {
    const armsGroup = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0x8d5524, roughness: 0.85 });
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
    const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45, metalness: 0.65 });
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.8 });

    // Left arm with clenched fist
    const leftArm = new THREE.Group();
    const leftSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.16), sleeveMat);
    leftSleeve.position.set(0, -0.14, 0);
    leftArm.add(leftSleeve);

    const leftCuff = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.18), goldTrimMat);
    leftCuff.position.set(0, 0.02, 0);
    leftArm.add(leftCuff);

    const leftFist = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.16, 0.16), skinMat);
    leftFist.position.set(0, 0.12, -0.02);
    leftArm.add(leftFist);

    leftArm.position.set(-0.34, -0.52, -0.62);
    leftArm.rotation.set(0.15, 0.18, -0.1);
    armsGroup.add(leftArm);

    // Right arm holding the 3D dagger
    const rightArm = new THREE.Group();
    const rightSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.16), sleeveMat);
    rightSleeve.position.set(0, -0.14, 0);
    rightArm.add(rightSleeve);

    const rightCuff = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.18), goldTrimMat);
    rightCuff.position.set(0, 0.02, 0);
    rightArm.add(rightCuff);

    const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.15, 0.15), skinMat);
    rightHand.position.set(0, 0.11, -0.02);
    rightArm.add(rightHand);

    // Mount for the currently equipped voxel weapon. Keep the original
    // dagger grip transform so the starting weapon retains its current pose.
    const weaponMount = new THREE.Group();
    weaponMount.position.set(-0.02, 0.34, -0.08);
    weaponMount.rotation.y = (2 * Math.PI) / 3;
    rightArm.add(weaponMount);

    rightArm.position.set(0.34, -0.58, -0.62);
    rightArm.rotation.set(-0.82, -0.18, 0.1);
    armsGroup.add(rightArm);

    return { armsGroup, leftArm, rightArm, weaponMount };
}