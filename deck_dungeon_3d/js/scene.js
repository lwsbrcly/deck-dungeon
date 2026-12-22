export const ROOM_W = 6.4;
export const ROOM_H = 4.0;
export const ROOM_L = 18.0;
const halfW = ROOM_W / 2;

// ---------------------------------------------------------
// 1. PROCEDURAL PIXEL-ART TEXTURE GENERATORS
// ---------------------------------------------------------

function createBrickTexture(repeatX, repeatY) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#202228';
    ctx.fillRect(0, 0, 64, 64);

    const rows = 4;
    const cols = 2;
    const brickH = 64 / rows;
    const brickW = 64 / cols;

    for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * (brickW / 2);
        for (let c = -1; c <= cols; c++) {
            const x = c * brickW + offset;
            const y = r * brickH;
            const shade = 68 + Math.floor(Math.random() * 18);
            ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 7})`;
            ctx.fillRect(x + 2, y + 2, brickW - 4, brickH - 4);
            ctx.fillStyle = `rgb(${shade + 12}, ${shade + 14}, ${shade + 18})`;
            ctx.fillRect(x + 2, y + 2, brickW - 4, 2);
            ctx.fillStyle = `rgb(${shade - 16}, ${shade - 16}, ${shade - 12})`;
            ctx.fillRect(x + 2, y + brickH - 4, brickW - 4, 2);
        }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

function createFloorTexture(repeatX, repeatY) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#181a20';
    ctx.fillRect(0, 0, 64, 64);

    const tiles = 2;
    const size = 64 / tiles;
    for (let r = 0; r < tiles; r++) {
        for (let c = 0; c < tiles; c++) {
            const shade = 52 + Math.floor(Math.random() * 14);
            ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 6})`;
            ctx.fillRect(c * size + 2, r * size + 2, size - 4, size - 4);
            ctx.fillStyle = `rgb(${shade + 8}, ${shade + 10}, ${shade + 14})`;
            ctx.fillRect(c * size + 2, r * size + 2, size - 4, 2);
        }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

// ---------------------------------------------------------
// 2. SCENE BUILDER
// ---------------------------------------------------------

export function createDungeonScene(canvas) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0c10);
    scene.fog = new THREE.FogExp2(0x0b0c10, 0.045);

    const camera = new THREE.PerspectiveCamera(
        68,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );
    camera.position.set(0, 1.7, 0);

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.localClippingEnabled = true;

    // Shared materials
    const wallMat = new THREE.MeshStandardMaterial({
        map: createBrickTexture(3, 2),
        roughness: 0.95,
        metalness: 0.05
    });
    const sideWallMat = new THREE.MeshStandardMaterial({
        map: createBrickTexture(8, 2),
        roughness: 0.95,
        metalness: 0.05
    });
    const floorMat = new THREE.MeshStandardMaterial({
        map: createFloorTexture(4, 11),
        roughness: 0.9,
        metalness: 0.08
    });
    const ceilingMat = new THREE.MeshStandardMaterial({
        map: createBrickTexture(4, 10),
        color: 0x6b707c,
        roughness: 0.95,
        metalness: 0.05
    });
    const doorwayBlackMat = new THREE.MeshBasicMaterial({ color: 0x050507 });
    // A luminous exterior gradient replaces the black doorway surface during
    // the final escape, rather than relying on light cast onto a dark panel.
    const escapeDoorwayCanvas = document.createElement('canvas');
    escapeDoorwayCanvas.width = 128;
    escapeDoorwayCanvas.height = 256;
    const escapeDoorwayContext = escapeDoorwayCanvas.getContext('2d');
    const escapeGradient = escapeDoorwayContext.createLinearGradient(0, 0, 0, 256);
    escapeGradient.addColorStop(0, '#fffef4');
    escapeGradient.addColorStop(0.42, '#fff2c7');
    escapeGradient.addColorStop(0.78, '#f8d88e');
    escapeGradient.addColorStop(1, '#e8ad58');
    escapeDoorwayContext.fillStyle = escapeGradient;
    escapeDoorwayContext.fillRect(0, 0, 128, 256);
    const exteriorBloom = escapeDoorwayContext.createRadialGradient(64, 92, 8, 64, 110, 112);
    exteriorBloom.addColorStop(0, 'rgba(255,255,255,0.82)');
    exteriorBloom.addColorStop(1, 'rgba(255,255,255,0)');
    escapeDoorwayContext.fillStyle = exteriorBloom;
    escapeDoorwayContext.fillRect(0, 0, 128, 256);
    const escapeDoorwayTexture = new THREE.CanvasTexture(escapeDoorwayCanvas);
    escapeDoorwayTexture.magFilter = THREE.LinearFilter;
    escapeDoorwayTexture.minFilter = THREE.LinearFilter;
    const escapeDoorwayMaterial = new THREE.MeshBasicMaterial({
        map: escapeDoorwayTexture,
        color: 0xffffff,
        side: THREE.DoubleSide,
        toneMapped: false
    });
    const ironMat = new THREE.MeshStandardMaterial({
        color: 0x6b7280,
        roughness: 0.45,
        metalness: 0.78
    });

    // Torch & ember state
    const allTorches = [];
    const northTorches = [];
    const southTorches = [];
    const embers = [];
    const emberGeo = new THREE.BoxGeometry(0.035, 0.035, 0.035);
    const emberColors = [0xffd166, 0xff9f1c, 0xff6b1a];

    function spawnEmber(torch) {
        const mat = new THREE.MeshBasicMaterial({
            color: emberColors[Math.floor(Math.random() * emberColors.length)],
            transparent: true,
            opacity: 1
        });
        const mesh = new THREE.Mesh(emberGeo, mat);

        torch.core.getWorldPosition(mesh.position);
        mesh.position.x += (Math.random() - 0.5) * 0.08;
        mesh.position.y += (Math.random() - 0.5) * 0.06;
        mesh.position.z += (Math.random() - 0.5) * 0.08;

        const vx = (Math.random() - 0.5) * 0.65;
        const vy = 0.5 + Math.random() * 0.7;
        const vz = (Math.random() - 0.5) * 0.65;

        scene.add(mesh);
        embers.push({
            mesh,
            vx,
            vy,
            vz,
            life: 1.0,
            decay: 0.45 + Math.random() * 0.45
        });
    }

    function createTorch(parent, x, y, z, rotY, bucket) {
        const holder = new THREE.Group();
        holder.position.set(x, y, z);
        holder.rotation.y = rotY;

        const bracketMat = new THREE.MeshStandardMaterial({
            color: 0x2f333a,
            roughness: 0.6,
            metalness: 0.7
        });
        const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.36, 0.14), bracketMat);
        bracket.position.set(0, -0.1, 0.07);
        holder.add(bracket);

        const handleMat = new THREE.MeshStandardMaterial({
            color: 0x5c3a21,
            roughness: 0.9
        });
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 0.08), handleMat);
        handle.position.set(0, 0.08, 0.18);
        handle.rotation.x = 0.2;
        holder.add(handle);

        const flameMat = new THREE.MeshBasicMaterial({
            color: 0xff6b1a,
            transparent: true,
            opacity: 0.55,
            depthWrite: false
        });
        const flame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.16), flameMat);
        flame.position.set(0, 0.42, 0.23);
        holder.add(flame);

        const coreMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
        const core = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.09), coreMat);
        core.position.set(0, 0.39, 0.23);
        holder.add(core);

        const spentTipMat = new THREE.MeshStandardMaterial({
            color: 0x111214,
            roughness: 0.98,
            metalness: 0.02
        });
        const spentTip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 0.1), spentTipMat);
        spentTip.position.set(0, 0.34, 0.23);
        holder.add(spentTip);

        const baseIntensity = 1.35;
        const light = new THREE.PointLight(0xff8c2b, baseIntensity, 9.5, 1.8);
        light.position.set(0, 0.45, 0.45);
        holder.add(light);

        parent.add(holder);

        const torchObj = {
            flame,
            core,
            spentTip,
            light,
            baseIntensity,
            phase: Math.random() * Math.PI * 2,
            isLit: false
        };

        allTorches.push(torchObj);
        if (bucket) bucket.push(torchObj);
        return torchObj;
    }

    function setTorchLit(torch, lit) {
        torch.isLit = lit;
        torch.flame.visible = lit;
        torch.core.visible = lit;
        torch.spentTip.visible = !lit;
        torch.light.intensity = lit ? torch.baseIntensity : 0;
    }

    function turnOffTorches(torchList) {
        for (let i = 0; i < torchList.length; i++) {
            setTorchLit(torchList[i], false);
        }
    }

    function randomizeTorches(torchList) {
        let count = 0;
        for (let i = 0; i < torchList.length; i++) {
            const isLit = Math.random() < 0.40;
            setTorchLit(torchList[i], isLit);
            if (isLit) count++;
        }
        return count;
    }

    function createHangingLantern(x, z) {
        const pivot = new THREE.Group();
        pivot.position.set(x, ROOM_H, z);

        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.18), ironMat);
        plate.position.set(0, -0.025, 0);
        pivot.add(plate);

        const chainGeo = new THREE.BoxGeometry(0.045, 0.11, 0.045);
        for (let i = 0; i < 4; i++) {
            const link = new THREE.Mesh(chainGeo, ironMat);
            link.position.set(0, -0.1 - i * 0.11, 0);
            link.rotation.y = (i % 2) * (Math.PI / 2);
            pivot.add(link);
        }

        const body = new THREE.Group();
        body.position.set(0, -0.58, 0);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.28), ironMat);
        cap.position.set(0, 0.16, 0);
        body.add(cap);

        const topRim = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.16), ironMat);
        topRim.position.set(0, 0.22, 0);
        body.add(topRim);

        const base = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.24), ironMat);
        base.position.set(0, -0.16, 0);
        body.add(base);

        const strutGeo = new THREE.BoxGeometry(0.035, 0.30, 0.035);
        [
            [-0.1, -0.1],
            [0.1, -0.1],
            [-0.1, 0.1],
            [0.1, 0.1]
        ].forEach(([ox, oz]) => {
            const strut = new THREE.Mesh(strutGeo, ironMat);
            strut.position.set(ox, 0, oz);
            body.add(strut);
        });

        const flameMat = new THREE.MeshBasicMaterial({
            color: 0xff6b1a,
            transparent: true,
            opacity: 0.55,
            depthWrite: false
        });
        const flame = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.19, 0.13), flameMat);
        body.add(flame);

        const coreMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
        const core = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.12, 0.075), coreMat);
        core.position.set(0, -0.02, 0);
        body.add(core);

        const baseIntensity = 1.15;
        const light = new THREE.PointLight(0xff9c38, baseIntensity, 9.0, 1.8);
        body.add(light);

        pivot.add(body);
        scene.add(pivot);

        return {
            pivot,
            flame,
            core,
            light,
            baseIntensity,
            phase: Math.random() * Math.PI * 2,
            isPresent: false
        };
    }

    function setLanternPresent(lantern, present) {
        if (!lantern) return;
        lantern.isPresent = present;
        lantern.pivot.visible = present;
        lantern.light.intensity = present ? lantern.baseIntensity : 0;
    }

    // Floor, Ceiling, Side Walls
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, ROOM_L), floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, ROOM_L), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = ROOM_H;
    scene.add(ceiling);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_L, ROOM_H), sideWallMat);
    leftWall.position.set(-halfW, ROOM_H / 2, 0);
    leftWall.rotation.y = Math.PI / 2;
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_L, ROOM_H), sideWallMat);
    rightWall.position.set(halfW, ROOM_H / 2, 0);
    rightWall.rotation.y = -Math.PI / 2;
    scene.add(rightWall);

    function createEndWallWithDoorway(zPosition, facingRotationY, torchBucket) {
        const group = new THREE.Group();
        group.position.set(0, 0, zPosition);
        group.rotation.y = facingRotationY;

        const wall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, ROOM_H), wallMat);
        wall.position.set(0, ROOM_H / 2, 0);
        group.add(wall);

        const doorW = 2.0;
        const doorH = 2.7;

        const doorwayVoid = new THREE.Mesh(new THREE.PlaneGeometry(doorW, doorH), doorwayBlackMat);
        doorwayVoid.position.set(0, doorH / 2, 0.02);
        group.add(doorwayVoid);
        // Keep a direct reference so the final escape can swap the actual
        // doorway surface while ordinary room changes remain pitch black.

        const frameMat = new THREE.MeshStandardMaterial({
            color: 0x3f434d,
            roughness: 0.9,
            metalness: 0.1
        });
        const pillarW = 0.28;
        const frameDepth = 0.28;

        const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(pillarW, doorH, frameDepth), frameMat);
        leftPillar.position.set(-doorW / 2 - pillarW / 2, doorH / 2, frameDepth / 2);
        group.add(leftPillar);

        const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(pillarW, doorH, frameDepth), frameMat);
        rightPillar.position.set(doorW / 2 + pillarW / 2, doorH / 2, frameDepth / 2);
        group.add(rightPillar);

        const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW + pillarW * 2, 0.34, frameDepth + 0.04), frameMat);
        lintel.position.set(0, doorH + 0.17, frameDepth / 2);
        group.add(lintel);

        const portcullisGroup = new THREE.Group();
        portcullisGroup.position.set(0, 0, 0.14);

        const portcullisClipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), doorH);
        const portcullisMat = ironMat.clone();
        portcullisMat.clippingPlanes = [portcullisClipPlane];

        const numBars = 7;
        const barSpacing = doorW / (numBars + 1);
        for (let i = 1; i <= numBars; i++) {
            const bx = -doorW / 2 + i * barSpacing;
            const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, doorH, 0.08), portcullisMat);
            bar.position.set(bx, doorH / 2, 0);
            portcullisGroup.add(bar);
        }

        [0.45, 1.15, 1.85, 2.5].forEach((hy) => {
            const crossbar = new THREE.Mesh(new THREE.BoxGeometry(doorW, 0.09, 0.11), portcullisMat);
            crossbar.position.set(0, hy, 0.01);
            portcullisGroup.add(crossbar);
        });

        group.add(portcullisGroup);
        portcullisGroup.userData.doorwayVoid = doorwayVoid;
        portcullisGroup.userData.closedDoorwayMaterial = doorwayBlackMat;

        createTorch(group, -1.95, 2.05, 0.02, 0, torchBucket);
        createTorch(group, 1.95, 2.05, 0.02, 0, torchBucket);

        scene.add(group);
        return portcullisGroup;
    }

    const northPortcullis = createEndWallWithDoorway(-ROOM_L / 2, 0, northTorches);
    const southPortcullis = createEndWallWithDoorway(ROOM_L / 2, Math.PI, southTorches);

    createTorch(scene, -halfW + 0.02, 2.05, -6.9, Math.PI / 2, northTorches);
    createTorch(scene, halfW - 0.02, 2.05, -6.9, -Math.PI / 2, northTorches);
    createTorch(scene, -halfW + 0.02, 2.05, 6.9, Math.PI / 2, southTorches);
    createTorch(scene, halfW - 0.02, 2.05, 6.9, -Math.PI / 2, southTorches);

    const northLantern = createHangingLantern(0, -ROOM_L / 2 + 1.05);
    const southLantern = createHangingLantern(0, ROOM_L / 2 - 1.05);

    // Ambient, overhead fill, and player-front light
    scene.add(new THREE.AmbientLight(0x525866, 0.72));

    const centerFill = new THREE.PointLight(0x7c8496, 0.45, 18);
    centerFill.position.set(0, 3.2, 0);
    scene.add(centerFill);

    function setCenterFillEnabled(enabled) {
        centerFill.intensity = enabled ? 0.45 : 0;
    }

    function setCenterFillIntensity(intensity) {
        centerFill.intensity = Math.max(0, Math.min(0.45, intensity));
    }

    const playerFrontLight = new THREE.PointLight(0xc8d4e8, 0.85, 14, 1.5);
    playerFrontLight.position.set(0, 1.0, 0);
    scene.add(playerFrontLight);

    /**
     * Per-frame update for torches, lanterns, and falling embers.
     */
    function updateLightsAndEmbers(now, dt) {
        const t = now * 0.005;

        for (let i = 0; i < allTorches.length; i++) {
            const torch = allTorches[i];
            if (!torch.isLit) {
                torch.light.intensity = 0;
                continue;
            }

            const flicker =
                Math.sin(t * 2.3 + torch.phase) * 0.14 +
                Math.sin(t * 5.7 + torch.phase * 1.7) * 0.08 +
                Math.cos(t * 9.1 + torch.phase * 0.5) * 0.05;

            torch.light.intensity = torch.baseIntensity + flicker;
            const scaleY = 1 + flicker * 0.45;
            torch.flame.scale.set(1, scaleY, 1);

            const wobbleX = Math.sin(t * 7.5 + torch.phase * 1.3) * 0.018;
            const wobbleZ = Math.cos(t * 6.2 + torch.phase * 2.1) * 0.018;
            const wobbleY = Math.sin(t * 9.8 + torch.phase) * 0.016;
            torch.core.position.set(wobbleX, 0.39 + wobbleY, 0.23 + wobbleZ);
            torch.core.rotation.set(
                Math.sin(t * 5.1 + torch.phase) * 0.18,
                t * 1.6 + torch.phase,
                Math.cos(t * 4.7 + torch.phase) * 0.18
            );
            torch.core.scale.set(
                0.92 + Math.sin(t * 8.4 + torch.phase) * 0.12,
                scaleY * 0.95,
                0.92 + Math.cos(t * 8.4 + torch.phase) * 0.12
            );

            if (Math.random() < 0.018) {
                spawnEmber(torch);
            }
        }

        const lanterns = [northLantern, southLantern];
        for (let i = 0; i < lanterns.length; i++) {
            const l = lanterns[i];
            if (!l || !l.isPresent) continue;

            l.pivot.rotation.z = Math.sin(now * 0.0014 + l.phase) * 0.065;
            l.pivot.rotation.x = Math.cos(now * 0.0011 + l.phase * 1.3) * 0.035;

            const flicker =
                Math.sin(t * 2.1 + l.phase) * 0.12 +
                Math.sin(t * 5.3 + l.phase * 1.5) * 0.07;

            l.light.intensity = l.baseIntensity + flicker;
            l.flame.scale.set(1, 1 + flicker * 0.4, 1);

            l.core.position.set(
                Math.sin(t * 7.1 + l.phase) * 0.014,
                -0.02 + Math.sin(t * 9.2 + l.phase) * 0.012,
                Math.cos(t * 6.0 + l.phase) * 0.014
            );
            l.core.rotation.set(
                Math.sin(t * 4.8 + l.phase) * 0.16,
                t * 1.4 + l.phase,
                Math.cos(t * 4.5 + l.phase) * 0.16
            );
        }

        for (let i = embers.length - 1; i >= 0; i--) {
            const e = embers[i];
            e.vy -= 2.4 * dt;
            e.mesh.position.x += e.vx * dt;
            e.mesh.position.y += e.vy * dt;
            e.mesh.position.z += e.vz * dt;
            e.mesh.rotation.x += 4 * dt;
            e.mesh.rotation.y += 3 * dt;

            if (e.mesh.position.y <= 0.02) {
                e.mesh.position.y = 0.02;
                e.vy *= -0.25;
                e.vx *= 0.6;
                e.vz *= 0.6;
            }

            e.life -= e.decay * dt;
            e.mesh.material.opacity = Math.max(e.life, 0);

            if (e.life <= 0) {
                scene.remove(e.mesh);
                e.mesh.material.dispose();
                embers.splice(i, 1);
            }
        }
    }

    return {
        scene,
        camera,
        renderer,
        northTorches,
        southTorches,
        northLantern,
        southLantern,
        northPortcullis,
        southPortcullis,
        escapeDoorwayMaterial,
        turnOffTorches,
        randomizeTorches,
        setLanternPresent,
        setCenterFillEnabled,
        setCenterFillIntensity,
        updateLightsAndEmbers
    };
}