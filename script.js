// Configuration
const PARTICLE_COUNT = 5000;
const PARTICLE_SIZE = 0.15;
const TEXT_MESSAGE = "I Love You"; 
const FONT_URL = 'https://unpkg.com/three@0.128.0/examples/fonts/helvetiker_regular.typeface.json';

// Global Variables
let scene, camera, renderer, composer, particles, geometry, material;
let targetPositions = []; // Float32Array
let currentPositions = []; // Float32Array
let initialPositions = []; // Float32Array for 'cloud' state
let heartPositions = [];
let textPositions = [];
let cakePositions = [];
let flowerPositions = [];
let bearPositions = [];
let starPositions = [];
let diamondPositions = [];
let butterflyPositions = [];
let phoenixPositions = [];
let galaxyPositions = [];
let treePositions = [];
let dolphinPositions = [];
let crownPositions = [];
let mandalaPositions = [];
let spiralPositions = [];
let currentShape = 'cloud'; // 'cloud', 'heart', 'text', 'cake', 'flower', 'bear', 'star', 'diamond', 'butterfly', 'phoenix', 'galaxy', 'tree', 'dolphin', 'crown', 'mandala', 'spiral'
let particleColor = new THREE.Color(0x00ffff);
let expansionFactor = 1.0;
let targetRotation = { x: 0, y: 0, z: 0 };
let time = 0; // For noise/movement

// MediaPipe & Gesture Variables
const videoElement = document.getElementById('input_video');
const gestureStatusElement = document.getElementById('gesture-status');
let hands;
let cameraUtils;

// Initialization
init();
initMediaPipe();
animate();

function init() {
    // Scene Setup
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // Cap pixel ratio for performance
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ReinhardToneMapping;
    document.getElementById('container').appendChild(renderer.domElement);

    // Post-Processing (Bloom)
    const renderScene = new THREE.RenderPass(scene, camera);
    const bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
    bloomPass.threshold = 0;
    bloomPass.strength = 2.0; // High glow
    bloomPass.radius = 0.5;

    composer = new THREE.EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    // Particles Setup
    geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const x = (Math.random() - 0.5) * 50;
        const y = (Math.random() - 0.5) * 50;
        const z = (Math.random() - 0.5) * 50;
        
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Store initial positions
    initialPositions = new Float32Array(positions);
    currentPositions = new Float32Array(positions);
    targetPositions = new Float32Array(positions);

    // Create Custom Texture
    const sprite = createParticleTexture();

    material = new THREE.PointsMaterial({ 
        color: particleColor, 
        size: PARTICLE_SIZE * 2, // Increase size slightly for texture
        map: sprite,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Pre-calculate Shapes
    calculateHeartShape();
    calculateCakeShape();
    calculateFlowerShape();
    calculateBearShape();
    calculateStarShape();
    calculateDiamondShape();
    calculateButterflyShape();
    calculatePhoenixShape();
    calculateGalaxyShape();
    calculateTreeShape();
    calculateDolphinShape();
    calculateCrownShape();
    calculateMandalaShape();
    calculateSpiralShape();
    loadFontAndCalculateText();

    // UI Event Listeners
    document.getElementById('colorPicker').addEventListener('input', (e) => {
        particleColor.set(e.target.value);
        material.color = particleColor;
    });

    document.getElementById('patternSelect').addEventListener('change', (e) => {
        currentShape = e.target.value;
        expansionFactor = 1.0;
    });

    document.getElementById('fullscreenBtn').addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    });

    // Guide Button
    const guideBtn = document.getElementById('guideBtn');
    const modal = document.getElementById('guideModal');
    const closeBtn = document.querySelector('.close');

    guideBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
}

function createParticleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const context = canvas.getContext('2d');
    
    // Draw glowing circle
    const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    
    context.fillStyle = gradient;
    context.fillRect(0, 0, 32, 32);
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}

// Shape Calculations
function calculateHeartShape() {
    heartPositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const t = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI; // For some volume
        
        // Heart formula (approximate 3D heart)
        // x = 16sin^3(t)
        // y = 13cos(t) - 5cos(2t) - 2cos(3t) - cos(4t)
        // We add some z-depth
        
        // Let's use a simpler parametric approach or distribution
        // Using a distribution rejection sampling for better volume or just surface
        
        // Surface heart
        let x, y, z;
        // Random point in a box, check if inside heart equation? Too slow.
        // Parametric surface:
        // x = 16 * sin(u)^3 * sin(v)^2
        // y = (13 * cos(u) - 5 * cos(2*u) - 2 * cos(3*u) - cos(4*u))
        // z = ...
        
        // Let's stick to a 2D heart extruded or slightly randomized in Z
        const r = (Math.sqrt(Math.random())); // Uniform distribution in circle
        const theta = Math.random() * Math.PI * 2;
        
        // 2D Heart curve
        const hx = 16 * Math.pow(Math.sin(theta), 3);
        const hy = 13 * Math.cos(theta) - 5 * Math.cos(2*theta) - 2 * Math.cos(3*theta) - Math.cos(4*theta);
        
        // Scale down
        x = hx * 0.5;
        y = hy * 0.5;
        z = (Math.random() - 0.5) * 5; // Thickness
        
        // Randomize slightly to fill volume
        x += (Math.random() - 0.5) * 1;
        y += (Math.random() - 0.5) * 1;

        heartPositions[i * 3] = x;
        heartPositions[i * 3 + 1] = y;
        heartPositions[i * 3 + 2] = z;
    }
}

function calculateCakeShape() {
    cakePositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        let x, y, z;
        const section = Math.random();
        
        if (section < 0.6) {
            // Base Tier (Cylinder)
            const theta = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * 10;
            const h = (Math.random() - 0.5) * 6; // Height -3 to 3
            x = r * Math.cos(theta);
            z = r * Math.sin(theta);
            y = h - 5;
        } else if (section < 0.9) {
            // Top Tier
            const theta = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * 7;
            const h = (Math.random() - 0.5) * 6;
            x = r * Math.cos(theta);
            z = r * Math.sin(theta);
            y = h + 2;
        } else {
            // Candles / Flames
            const candleIdx = Math.floor(Math.random() * 5);
            const angle = (candleIdx / 5) * Math.PI * 2;
            const r = 4;
            x = r * Math.cos(angle);
            z = r * Math.sin(angle);
            y = 6 + Math.random() * 4; // Candle height
            
            // Jitter for flame effect
            x += (Math.random() - 0.5) * 0.5;
            z += (Math.random() - 0.5) * 0.5;
        }
        
        cakePositions[i * 3] = x;
        cakePositions[i * 3 + 1] = y;
        cakePositions[i * 3 + 2] = z;
    }
}

function calculateFlowerShape() {
    flowerPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    // Define bouquet structure: 3 main flowers
    const flowers = [
        { x: -4, y: 4, z: 2, tiltX: 0.3, tiltZ: -0.3 },
        { x: 4, y: 3, z: 2, tiltX: 0.3, tiltZ: 0.3 },
        { x: 0, y: 6, z: -2, tiltX: -0.2, tiltZ: 0 }
    ];
    
    let pIndex = 0;
    const particlesPerFlower = 1200;
    
    flowers.forEach(flower => {
        for(let i=0; i<particlesPerFlower; i++) {
            // Phyllotaxis (Golden Angle) for organic spiral
            const angle = i * 2.39996; // Golden angle in radians
            const r = 0.15 * Math.sqrt(i);
            
            // Cup shape for rose
            let px = r * Math.cos(angle);
            let pz = r * Math.sin(angle);
            let py = r * r * 0.15; // Parabolic cup shape
            
            // Petal modulation (waviness) to look like rose petals
            // 5 lobes/petals per layer
            const petal = Math.sin(r * 1.5 - angle * 5); 
            py += petal * 0.5;
            
            // Invert Y so it opens upwards (cup)
            // Actually, let's keep it as is, but maybe shift Y down so 0 is center
            
            // Rotate/Tilt the flower head to face outward
            // Rotate around X
            let ty = py * Math.cos(flower.tiltX) - pz * Math.sin(flower.tiltX);
            let tz = py * Math.sin(flower.tiltX) + pz * Math.cos(flower.tiltX);
            let tx = px;
            
            // Rotate around Z
            let tx2 = tx * Math.cos(flower.tiltZ) - ty * Math.sin(flower.tiltZ);
            let ty2 = tx * Math.sin(flower.tiltZ) + ty * Math.cos(flower.tiltZ);
            
            // Apply position
            flowerPositions[pIndex * 3] = tx2 + flower.x;
            flowerPositions[pIndex * 3 + 1] = ty2 + flower.y;
            flowerPositions[pIndex * 3 + 2] = tz + flower.z;
            pIndex++;
        }
    });
    
    // Stems and Leaves (Remaining particles)
    const stemBase = { x: 0, y: -12, z: 0 };
    
    while(pIndex < PARTICLE_COUNT) {
        // Randomly choose a flower to support
        const flower = flowers[Math.floor(Math.random() * flowers.length)];
        const t = Math.random(); // 0 (flower) to 1 (base)
        
        // Stem curve
        let sx = flower.x * (1-t) + stemBase.x * t;
        let sy = flower.y * (1-t) + stemBase.y * t;
        let sz = flower.z * (1-t) + stemBase.z * t;
        
        // Bundle effect (pinch in middle to look like a tied bouquet)
        const pinch = Math.sin(t * Math.PI);
        sx *= (1 - pinch * 0.6);
        sz *= (1 - pinch * 0.6);
        
        // Add leaves
        if (Math.random() < 0.15 && t > 0.2 && t < 0.6) {
            // Leaf sticking out
            const leafAngle = Math.random() * Math.PI * 2;
            const leafLen = Math.random() * 4 * Math.sin(Math.random() * Math.PI); // Leaf shape
            sx += Math.cos(leafAngle) * leafLen;
            sz += Math.sin(leafAngle) * leafLen;
            sy += (Math.random() - 0.5) * 1.5; // Thickness
        } else {
            // Stem thickness
            sx += (Math.random() - 0.5) * 0.3;
            sz += (Math.random() - 0.5) * 0.3;
        }
        
        flowerPositions[pIndex * 3] = sx;
        flowerPositions[pIndex * 3 + 1] = sy;
        flowerPositions[pIndex * 3 + 2] = sz;
        pIndex++;
    }
}

function calculateBearShape() {
    bearPositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        let x, y, z;
        const section = Math.random();
        
        // Helper for sphere
        const randomSphere = (rad, ox, oy, oz) => {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = Math.cbrt(Math.random()) * rad;
            return [
                ox + r * Math.sin(phi) * Math.cos(theta),
                oy + r * Math.sin(phi) * Math.sin(theta),
                oz + r * Math.cos(phi)
            ];
        };

        if (section < 0.4) {
            // Head
            [x, y, z] = randomSphere(6, 0, 4, 0);
        } else if (section < 0.7) {
            // Body
            [x, y, z] = randomSphere(7, 0, -6, 0);
        } else if (section < 0.85) {
            // Ears
            if (Math.random() > 0.5) [x, y, z] = randomSphere(2.5, -5, 9, 0); // Left
            else [x, y, z] = randomSphere(2.5, 5, 9, 0); // Right
        } else {
            // Arms/Legs
            const limb = Math.floor(Math.random() * 4);
            if (limb === 0) [x, y, z] = randomSphere(2, -6, -2, 2); // Arm L
            else if (limb === 1) [x, y, z] = randomSphere(2, 6, -2, 2); // Arm R
            else if (limb === 2) [x, y, z] = randomSphere(2.5, -4, -11, 2); // Leg L
            else [x, y, z] = randomSphere(2.5, 4, -11, 2); // Leg R
        }
        
        bearPositions[i * 3] = x;
        bearPositions[i * 3 + 1] = y;
        bearPositions[i * 3 + 2] = z;
    }
}

function calculateStarShape() {
    starPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const points = 5;
        const angle = Math.random() * Math.PI * 2;
        const pointIndex = Math.floor((angle / (Math.PI * 2)) * points);
        const pointAngle = (pointIndex / points) * Math.PI * 2;
        const nextPointAngle = ((pointIndex + 1) / points) * Math.PI * 2;
        
        // Alternate between outer and inner radius
        const isOuter = (Math.floor((angle - pointAngle) / (Math.PI * 2 / points / 2)) % 2) === 0;
        const maxR = isOuter ? 16 : 8;
        
        const r = Math.sqrt(Math.random()) * maxR;
        let x = r * Math.cos(angle);
        let y = r * Math.sin(angle);
        let z = (Math.random() - 0.5) * 3;
        
        // Add detail rays
        const rayDistance = Math.abs(angle - pointAngle);
        if (rayDistance < 0.15) {
            x += Math.cos(pointAngle) * 3;
            y += Math.sin(pointAngle) * 3;
        }
        
        starPositions[i * 3] = x;
        starPositions[i * 3 + 1] = y;
        starPositions[i * 3 + 2] = z;
    }
}

function calculateDiamondShape() {
    diamondPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const t = Math.cbrt(Math.random());
        
        // Create faceted diamond structure
        const facets = 8;
        const facetAngle = Math.floor((theta / (Math.PI * 2)) * facets) * (Math.PI * 2 / facets);
        const distToFacet = Math.min(Math.abs(theta - facetAngle), Math.abs(theta - facetAngle - Math.PI * 2 / facets));
        
        let r = t * (8 + Math.sin(distToFacet * 10) * 2); // Faceted edges
        
        let x = r * Math.sin(phi) * Math.cos(theta);
        let y = Math.cos(phi) * r * 1.8; // Elongated height
        let z = r * Math.sin(phi) * Math.sin(theta);
        
        // Sharpen and refine
        x = Math.sign(x) * Math.pow(Math.abs(x), 1.3);
        z = Math.sign(z) * Math.pow(Math.abs(z), 1.3);
        y = Math.sign(y) * Math.pow(Math.abs(y), 1.2);
        
        diamondPositions[i * 3] = x;
        diamondPositions[i * 3 + 1] = y;
        diamondPositions[i * 3 + 2] = z;
    }
}

function calculateButterflyShape() {
    butterflyPositions = new Float32Array(PARTICLE_COUNT * 3);
    let pIndex = 0;
    const halfCount = Math.floor(PARTICLE_COUNT * 0.5);
    
    // Left wing with detail
    for (let i = 0; i < halfCount; i++) {
        const t = i / halfCount;
        const theta = Math.random() * Math.PI * 2;
        
        // Wing curve (figure-8 like)
        const wingY = Math.sin(theta * 3) * (8 - t * 4);
        const wingX = -12 + t * 8 + Math.random() * 2;
        const wingZ = Math.cos(theta * 2) * 6;
        
        // Wing patterns (spots)
        const spotInfluence = Math.sin(theta * 8) * Math.cos(t * Math.PI);
        const finalX = wingX + spotInfluence * 1;
        const finalY = wingY + (Math.random() - 0.5) * 1.5;
        const finalZ = wingZ + (Math.random() - 0.5) * 1.5;
        
        butterflyPositions[pIndex * 3] = finalX;
        butterflyPositions[pIndex * 3 + 1] = finalY;
        butterflyPositions[pIndex * 3 + 2] = finalZ;
        pIndex++;
    }
    
    // Right wing with detail
    for (let i = 0; i < halfCount; i++) {
        const t = i / halfCount;
        const theta = Math.random() * Math.PI * 2;
        
        // Mirror left wing
        const wingY = Math.sin(theta * 3) * (8 - t * 4);
        const wingX = 12 - t * 8 - Math.random() * 2;
        const wingZ = Math.cos(theta * 2) * 6;
        
        // Wing patterns
        const spotInfluence = Math.sin(theta * 8) * Math.cos(t * Math.PI);
        const finalX = wingX - spotInfluence * 1;
        const finalY = wingY + (Math.random() - 0.5) * 1.5;
        const finalZ = wingZ + (Math.random() - 0.5) * 1.5;
        
        butterflyPositions[pIndex * 3] = finalX;
        butterflyPositions[pIndex * 3 + 1] = finalY;
        butterflyPositions[pIndex * 3 + 2] = finalZ;
        pIndex++;
    }
}

function calculatePhoenixShape() {
    phoenixPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    const randomSphere = (rad, ox, oy, oz, density = 1) => {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = Math.cbrt(Math.random()) * rad;
        return [
            ox + r * Math.sin(phi) * Math.cos(theta),
            oy + r * Math.sin(phi) * Math.sin(theta),
            oz + r * Math.cos(phi)
        ];
    };
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        let x, y, z;
        const section = Math.random();
        
        if (section < 0.3) {
            // Detailed head
            [x, y, z] = randomSphere(5, 0, 10, 0);
        } else if (section < 0.5) {
            // Main body
            [x, y, z] = randomSphere(7.5, 0, 2, 0);
        } else if (section < 0.65) {
            // Detailed wings (spread wide)
            const wingSide = Math.random() > 0.5 ? 1 : -1;
            [x, y, z] = randomSphere(4.5, wingSide * 14, 4, wingSide * 4);
        } else if (section < 0.8) {
            // Wing details and feathers
            [x, y, z] = randomSphere(2.5, (Math.random() > 0.5 ? -1 : 1) * 10, 2, (Math.random() - 0.5) * 6);
        } else {
            // Tail flames (dramatic)
            const theta = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * 6;
            x = (Math.random() - 0.5) * 5;
            y = -8 - Math.random() * 10;
            z = Math.sin(theta) * r;
        }
        
        phoenixPositions[i * 3] = x;
        phoenixPositions[i * 3 + 1] = y;
        phoenixPositions[i * 3 + 2] = z;
    }
}

function calculateGalaxyShape() {
    galaxyPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const t = i / PARTICLE_COUNT;
        const angle = t * Math.PI * 8; // Tighter spirals
        const r = Math.pow(t, 0.6) * 18; // Non-linear spiral growth
        
        // Logarithmic spiral
        const x = r * Math.cos(angle);
        const y = r * Math.sin(angle);
        const z = Math.sin(angle * 0.5) * 1.5; // Slight height variation
        
        // Add dust particles
        const dustAmount = Math.sin(angle * 5) * 0.5 + 0.5;
        const dx = x + (Math.random() - 0.5) * dustAmount * 1.5;
        const dy = y + (Math.random() - 0.5) * dustAmount * 1.5;
        const dz = z + (Math.random() - 0.5) * 1;
        
        galaxyPositions[i * 3] = dx;
        galaxyPositions[i * 3 + 1] = dy;
        galaxyPositions[i * 3 + 2] = dz;
    }
}

function calculateTreeShape() {
    treePositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        let x, y, z;
        const section = Math.random();
        
        if (section < 0.15) {
            // Trunk with rings
            const theta = Math.random() * Math.PI * 2;
            const r = Math.random() * 2;
            x = r * Math.cos(theta);
            z = r * Math.sin(theta);
            y = (Math.random() - 1.2) * 10;
        } else {
            // Detailed foliage in layers
            const layers = 4;
            const layer = Math.floor(Math.random() * layers);
            const layerH = 2 + layer * 4;
            const layerRad = Math.max(1, 8 - layer * 1.5);
            
            const theta = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * layerRad;
            
            x = r * Math.cos(theta);
            z = r * Math.sin(theta);
            y = layerH + (Math.random() - 0.5) * 2;
            
            // Add pine needle details
            if (Math.random() < 0.1) {
                const needleAngle = Math.random() * Math.PI * 2;
                x += Math.cos(needleAngle) * 1.5;
                z += Math.sin(needleAngle) * 1.5;
            }
        }
        
        treePositions[i * 3] = x;
        treePositions[i * 3 + 1] = y;
        treePositions[i * 3 + 2] = z;
    }
}

function calculateDolphinShape() {
    dolphinPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const t = i / PARTICLE_COUNT;
        const theta = Math.random() * Math.PI * 2;
        
        // Smooth sinusoidal body curve
        const bodyX = (t - 0.5) * 24;
        const bodyY = Math.sin(t * Math.PI * 1.5) * 5;
        const bodyZ = Math.cos(t * Math.PI) * 4;
        
        const section = Math.random();
        let x, y, z;
        
        if (section < 0.45) {
            // Main body with bulge
            const bulge = Math.sin(t * Math.PI) * 2;
            x = bodyX + (Math.random() - 0.5) * (3 + bulge);
            y = bodyY + (Math.random() - 0.5) * 2.5;
            z = bodyZ + (Math.random() - 0.5) * 2;
        } else if (section < 0.7) {
            // Dorsal fin
            x = bodyX + (Math.random() - 0.5) * 1.5;
            y = bodyY + 3.5 + Math.random() * 2;
            z = bodyZ + (Math.random() - 0.5) * 2;
        } else if (section < 0.85) {
            // Flippers
            const flipperSide = Math.random() > 0.5 ? 1 : -1;
            x = bodyX + (Math.random() - 0.5) * 2;
            y = bodyY + (Math.random() - 0.5) * 2;
            z = bodyZ + flipperSide * (3 + Math.random() * 2);
        } else {
            // Detailed tail flukes
            x = bodyX + 10 + (Math.random() - 0.5) * 4;
            y = bodyY + Math.sin(theta) * 4;
            z = bodyZ + Math.cos(theta) * 6;
        }
        
        dolphinPositions[i * 3] = x;
        dolphinPositions[i * 3 + 1] = y;
        dolphinPositions[i * 3 + 2] = z;
    }
}

function calculateCrownShape() {
    crownPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        let x, y, z;
        const theta = Math.random() * Math.PI * 2;
        const section = Math.random();
        
        if (section < 0.4) {
            // Detailed band base
            const r = Math.random() * 1 + 8;
            x = r * Math.cos(theta);
            z = r * Math.sin(theta);
            y = (Math.random() - 0.5) * 2.5;
        } else if (section < 0.6) {
            // Ornate band patterns
            const r = 7.5 + Math.sin(theta * 8) * 1;
            x = r * Math.cos(theta);
            z = r * Math.sin(theta);
            y = (Math.random() - 0.5) * 3;
        } else {
            // Detailed gem points (5 points)
            const points = 5;
            const pointIdx = Math.floor((theta / (Math.PI * 2)) * points);
            const pointAngle = (pointIdx / points) * Math.PI * 2;
            
            const distToPoint = Math.min(
                Math.abs(theta - pointAngle),
                Math.abs(theta - pointAngle - Math.PI * 2)
            );
            
            if (distToPoint < 0.4) {
                // Gem facets
                const facets = 4;
                const facetAngle = Math.floor(distToPoint / (Math.PI * 2 / 5) * facets) * (Math.PI * 2 / facets / 5);
                const gemR = 3 + Math.sin(facetAngle * 10) * 1.5;
                
                x = gemR * Math.cos(pointAngle) + (Math.random() - 0.5) * 1.5;
                z = gemR * Math.sin(pointAngle) + (Math.random() - 0.5) * 1.5;
                y = 5 + Math.random() * 4;
            } else {
                // Support structure
                x = 7.5 * Math.cos(theta);
                z = 7.5 * Math.sin(theta);
                y = 2 + Math.random() * 3;
            }
        }
        
        crownPositions[i * 3] = x;
        crownPositions[i * 3 + 1] = y;
        crownPositions[i * 3 + 2] = z;
    }
}

function calculateMandalaShape() {
    mandalaPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const layers = 6;
        const layer = Math.floor(Math.random() * layers);
        const theta = Math.random() * Math.PI * 2;
        
        // Multiple petals per layer
        const petalCount = (layer + 1) * 6;
        const petals = (theta / (Math.PI * 2)) * petalCount;
        const petalInfluence = Math.sin(petals * Math.PI) * 0.4 + 0.6;
        
        const baseR = (layer + 1) * 2.5;
        const finalR = baseR * petalInfluence;
        
        let x = finalR * Math.cos(theta);
        let y = finalR * Math.sin(theta);
        let z = (Math.random() - 0.5) * 1.5;
        
        // Add intricate center details
        if (layer === 0) {
            x *= 0.3 + Math.sin(theta * 12) * 0.2;
            y *= 0.3 + Math.cos(theta * 12) * 0.2;
            z += Math.sin(theta * 6) * 0.5;
        }
        
        mandalaPositions[i * 3] = x;
        mandalaPositions[i * 3 + 1] = y;
        mandalaPositions[i * 3 + 2] = z;
    }
}

function calculateSpiralShape() {
    spiralPositions = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const t = i / PARTICLE_COUNT;
        const rotations = 4; // More rotations
        const angle = t * Math.PI * rotations * 2;
        const r = t * 16;
        
        // Double helix style
        const helix = Math.sin(angle * 2) * 2;
        let x = r * Math.cos(angle) + helix;
        let z = r * Math.sin(angle);
        let y = (t - 0.5) * 24;
        
        // Add spiral thickness/width
        x += (Math.random() - 0.5) * 1.5;
        z += (Math.random() - 0.5) * 1.5;
        y += (Math.random() - 0.5) * 0.5;
        
        // Add vortex effect details
        const vortexInfluence = Math.sin(t * Math.PI * 4) * 0.5;
        x *= (1 + vortexInfluence * 0.2);
        z *= (1 + vortexInfluence * 0.2);
        
        spiralPositions[i * 3] = x;
        spiralPositions[i * 3 + 1] = y;
        spiralPositions[i * 3 + 2] = z;
    }
}

function loadFontAndCalculateText() {
    const loader = new THREE.FontLoader();
    loader.load(FONT_URL, function (font) {
        const shapes = font.generateShapes(TEXT_MESSAGE, 3); // Size 3
        
        // Get points from shapes (outline)
        let points = [];
        const holeShapes = [];
        
        shapes.forEach(shape => {
            const shapePoints = shape.getPoints(Math.ceil(PARTICLE_COUNT / shapes.length / 2));
            points.push(...shapePoints);
            
            if (shape.holes && shape.holes.length > 0) {
                shape.holes.forEach(hole => {
                    const holePoints = hole.getPoints(Math.ceil(PARTICLE_COUNT / shapes.length / 4));
                    points.push(...holePoints);
                });
            }
        });

        // Center the text
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        geometry.center();
        const centeredPoints = geometry.attributes.position.array;
        
        textPositions = new Float32Array(PARTICLE_COUNT * 3);
        
        // Fill particle array by cycling through the outline points
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const index = i % (centeredPoints.length / 3);
            
            textPositions[i * 3] = centeredPoints[index * 3];
            textPositions[i * 3 + 1] = centeredPoints[index * 3 + 1];
            textPositions[i * 3 + 2] = centeredPoints[index * 3 + 2]; // Z is 0 for 2D text
            
            // Add some Z depth and jitter to make it 3D and glowing
            textPositions[i * 3] += (Math.random() - 0.5) * 0.1;
            textPositions[i * 3 + 1] += (Math.random() - 0.5) * 0.1;
            textPositions[i * 3 + 2] += (Math.random() - 0.5) * 2.0; // Thickness
        }
    });
}

// MediaPipe Setup
function initMediaPipe() {
    hands = new Hands({locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
    }});

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1, // Reverted to 1 for better accuracy
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    });

    hands.onResults(onResults);

    const camera = new Camera(videoElement, {
        onFrame: async () => {
            await hands.send({image: videoElement});
        },
        width: 640,
        height: 480
    });
    camera.start();
}

function onResults(results) {
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const landmarks = results.multiHandLandmarks[0];
        detectGesture(landmarks);
        calculateRotation(landmarks);
    } else {
        // No hand detected
        gestureStatusElement.innerText = "None";
        // Slowly return to default rotation
        targetRotation = { x: 0, y: 0, z: 0 };
    }
}

function calculateRotation(landmarks) {
    // Improved Rotation Logic: Map Hand Orientation to Object Rotation
    
    // 1. Yaw (Y-axis): Controlled by Hand Position (Left/Right)
    // Moving hand left/right rotates the object
    targetRotation.y = (landmarks[0].x - 0.5) * 3; 

    // 2. Pitch (X-axis): Controlled by Hand Tilt (Forward/Backward)
    // We use the angle between Wrist (0) and Middle Finger MCP (9)
    const wrist = landmarks[0];
    const middleMCP = landmarks[9];
    
    // Calculate vertical tilt
    // In screen space, y increases downwards.
    // If middleMCP.y < wrist.y, hand is pointing up.
    // We want to map this "pointing" angle to X rotation.
    const dy = middleMCP.y - wrist.y;
    const dx = middleMCP.x - wrist.x;
    
    // Angle relative to vertical up (-PI/2)
    // atan2(dy, dx) -> -PI/2 is up.
    const angle = Math.atan2(dy, dx);
    
    // Normalize: Up (-1.57) -> 0 rotation. Down (1.57) -> PI rotation.
    // Let's just map it directly with an offset.
    targetRotation.x = (angle + Math.PI / 2) * 1.5;

    // 3. Roll (Z-axis): Controlled by Hand Roll (Side to Side)
    // Index MCP (5) to Pinky MCP (17)
    const p5 = landmarks[5];
    const p17 = landmarks[17];
    
    const dx2 = p17.x - p5.x;
    const dy2 = p17.y - p5.y;
    
    targetRotation.z = -Math.atan2(dy2, dx2);
}

function detectGesture(landmarks) {
    // Robust Finger Detection (Rotation Invariant)
    // Check if distance(Wrist, Tip) > distance(Wrist, PIP) * 1.2
    const wrist = landmarks[0];
    
    const isFingerUp = (tipId, pipId) => {
        const dTip = Math.hypot(landmarks[tipId].x - wrist.x, landmarks[tipId].y - wrist.y);
        const dPip = Math.hypot(landmarks[pipId].x - wrist.x, landmarks[pipId].y - wrist.y);
        return dTip > dPip * 1.1; // 10% margin
    };

    const thumbUp = isFingerUp(4, 2); // Thumb is tricky, compare to MCP (2)
    const indexUp = isFingerUp(8, 6);
    const middleUp = isFingerUp(12, 10);
    const ringUp = isFingerUp(16, 14);
    const pinkyUp = isFingerUp(20, 18);

    // Count extended fingers (excluding thumb for some logic)
    const fingersUpCount = [indexUp, middleUp, ringUp, pinkyUp].filter(Boolean).length;
    
    // Thumb State
    // Check if thumb is crossing palm (for Heart)
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const thumbIndexDist = Math.hypot(thumbTip.x - indexTip.x, thumbTip.y - indexTip.y);
    
    // Logic Priority (Check stricter gestures first)
    
    // 1. Korean Heart (Thumb & Index crossed/touching)
    // Strict: Middle, Ring, Pinky must be down/curled
    if (thumbIndexDist < 0.05 && !middleUp && !ringUp && !pinkyUp) {
        setGesture('Korean Heart');
        return;
    }

    // 6. Open Hand (All 5 fingers) -> Cloud Expand (CHECK BEFORE 4-FINGER CAKE)
    if (thumbUp && indexUp && middleUp && ringUp && pinkyUp) {
        setGesture('Open');
        return;
    }

    // 2. Victory (Index & Middle Up) -> Text
    // Strict: Ring & Pinky must be DOWN
    if (indexUp && middleUp && !ringUp && !pinkyUp) {
        setGesture('Victory');
        return;
    }
    
    // 3. Flower Bouquet (3 Fingers: Index, Middle, Ring)
    if (indexUp && middleUp && ringUp && !pinkyUp) {
        setGesture('Flower');
        return;
    }
    
    // 4. Birthday Cake (4 Fingers: Index, Middle, Ring, Pinky)
    // Thumb can be anywhere, usually tucked or out
    if (indexUp && middleUp && ringUp && pinkyUp) {
        setGesture('Cake');
        return;
    }
    
    // 5. Teddy Bear (Shaka: Thumb & Pinky Up)
    // Index, Middle, Ring must be DOWN
    if (thumbUp && pinkyUp && !indexUp && !middleUp && !ringUp) {
        setGesture('Bear');
        return;
    }
    
    // 7. Closed Hand (Fist) -> Contract
    if (fingersUpCount === 0 && !thumbUp) {
        setGesture('Closed');
        return;
    }
}

function setGesture(gesture) {
    if (gestureStatusElement.innerText === gesture) return; // Debounce UI update
    gestureStatusElement.innerText = gesture;
    
    switch(gesture) {
        case 'Victory':
            currentShape = 'text';
            expansionFactor = 1.0;
            document.getElementById('patternSelect').value = 'text';
            break;
        case 'Korean Heart':
            currentShape = 'heart';
            expansionFactor = 1.0;
            document.getElementById('patternSelect').value = 'heart';
            break;
        case 'Flower':
            currentShape = 'flower';
            expansionFactor = 1.0;
            document.getElementById('patternSelect').value = 'flower';
            break;
        case 'Cake':
            currentShape = 'cake';
            expansionFactor = 1.0;
            document.getElementById('patternSelect').value = 'cake';
            break;
        case 'Bear':
            currentShape = 'bear';
            expansionFactor = 1.0;
            document.getElementById('patternSelect').value = 'bear';
            break;
        case 'Open':
            currentShape = 'cloud';
            expansionFactor = 2.0; // Expand
            document.getElementById('patternSelect').value = 'cloud';
            break;
        case 'Closed':
            // Keep current shape, just shrink
            expansionFactor = 0.2; // Contract
            break;
        default:
            // Neutral
            expansionFactor = 1.0;
            break;
    }
}

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    
    time += 0.01;

    const positions = particles.geometry.attributes.position.array;
    
    // Determine target based on state
    let targetArr;
    if (currentShape === 'heart' && heartPositions.length > 0) {
        targetArr = heartPositions;
    } else if (currentShape === 'text' && textPositions && textPositions.length > 0) {
        targetArr = textPositions;
    } else if (currentShape === 'cake' && cakePositions.length > 0) {
        targetArr = cakePositions;
    } else if (currentShape === 'flower' && flowerPositions.length > 0) {
        targetArr = flowerPositions;
    } else if (currentShape === 'bear' && bearPositions.length > 0) {
        targetArr = bearPositions;
    } else if (currentShape === 'star' && starPositions.length > 0) {
        targetArr = starPositions;
    } else if (currentShape === 'diamond' && diamondPositions.length > 0) {
        targetArr = diamondPositions;
    } else if (currentShape === 'butterfly' && butterflyPositions.length > 0) {
        targetArr = butterflyPositions;
    } else if (currentShape === 'phoenix' && phoenixPositions.length > 0) {
        targetArr = phoenixPositions;
    } else if (currentShape === 'galaxy' && galaxyPositions.length > 0) {
        targetArr = galaxyPositions;
    } else if (currentShape === 'tree' && treePositions.length > 0) {
        targetArr = treePositions;
    } else if (currentShape === 'dolphin' && dolphinPositions.length > 0) {
        targetArr = dolphinPositions;
    } else if (currentShape === 'crown' && crownPositions.length > 0) {
        targetArr = crownPositions;
    } else if (currentShape === 'mandala' && mandalaPositions.length > 0) {
        targetArr = mandalaPositions;
    } else if (currentShape === 'spiral' && spiralPositions.length > 0) {
        targetArr = spiralPositions;
    } else {
        targetArr = initialPositions;
    }

    // Lerp particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3;
        const iy = i * 3 + 1;
        const iz = i * 3 + 2;

        let tx = targetArr[ix];
        let ty = targetArr[iy];
        let tz = targetArr[iz];

        // Apply expansion factor if in cloud mode
        if (currentShape === 'cloud') {
            tx *= expansionFactor;
            ty *= expansionFactor;
            tz *= expansionFactor;
            
            // Add ambient noise movement
            tx += Math.sin(time + i * 0.1) * 0.2;
            ty += Math.cos(time + i * 0.1) * 0.2;
            tz += Math.sin(time + i * 0.2) * 0.2;
        } else {
            // Subtle breathing for shapes
            const breathe = 1 + Math.sin(time * 2) * 0.02;
            tx *= breathe;
            ty *= breathe;
            tz *= breathe;
        }

        // Smooth transition
        positions[ix] += (tx - positions[ix]) * 0.05;
        positions[iy] += (ty - positions[iy]) * 0.05;
        positions[iz] += (tz - positions[iz]) * 0.05;
    }

    particles.geometry.attributes.position.needsUpdate = true;
    
    // Update Rotation
    particles.rotation.x += (targetRotation.x - particles.rotation.x) * 0.1;
    particles.rotation.y += (targetRotation.y - particles.rotation.y) * 0.1;
    particles.rotation.z += (targetRotation.z - particles.rotation.z) * 0.1;

    composer.render();
}
