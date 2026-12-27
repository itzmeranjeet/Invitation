/**
 * THE ROYAL WEDDING OF KANARAM (KRISHNA) & RINKU KUMARI — INTERACTIVE EXPERIENCE
 * Features:
 *  - 3D Realistic Velvet & Gold Envelope with Wax Seal
 *  - Interactive Gold Foil Scratch Card with Sparkle Particle Physics
 *  - Web Audio API Sound Synthesizer (Zero-latency sound effects)
 *  - Parallax 3D Card Tilt & Holographic Sheen
 *  - Dynamic Countdown & Google/Apple Calendar Integration
 *  - Interactive Royal Shubhkaamnayein (Blessings Wall)
 *  - Personalized Shahi Entry Pass Generator Modal
 */

// ==========================================
// 1. ROYAL AUDIO ENGINE (Sound Effects Disabled as per User Request)
// Only Authentic Shehnai Background Music is enabled
// ==========================================
class RoyalAudioEngine {
    constructor() { }
    init() { }
    // All synthetic sound effects removed as per user request: only Shehnai music plays
    playSealBreak() { }
    playSparkleChime() { }
    playFanfare() { }
}

const royalAudio = new RoyalAudioEngine();

// ==========================================
// 2. LOADER & INITIALIZATION
// ==========================================
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) { loader.style.display = 'none'; loader.style.pointerEvents = 'none'; }
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.visibility = 'hidden';
            }, 700);
        }, 400);
    }

    // Initialize all modules
    initScratchCard();
    initCountdown();
    initPetals();
    initCard3DTilt();
    initSparkleEffect();
});

// ==========================================
// 3. 3D ROYAL ENVELOPE OPENING CHOREOGRAPHY
// ==========================================
let isEnvelopeOpened = false;

function openInvitation() {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    if (typeof royalAudio !== 'undefined' && royalAudio.playSealBreak) {
        royalAudio.playSealBreak();
    }

    const stage = document.getElementById('envelope-stage');
    const seal = document.getElementById('royal-wax-seal');

    // 1. Break wax seal with crack & golden sparkle blast (0ms - 350ms)
    if (seal) {
        seal.classList.add('breaking');
    }

    // 2. Unfold top triangular flap upwards in 3D perspective (starts at 350ms, finishes at 1250ms)
    setTimeout(() => {
        if (stage) {
            stage.classList.add('flapped');
        }
    }, 350);

    // 3. Invitation card physically slides UPWARDS out of the envelope pocket (starts at 1300ms, finishes at 2300ms)
    setTimeout(() => {
        if (stage) {
            stage.classList.add('card-emerging');
        }
    }, 1300);

    // 4. Smoothly fade envelope stage and reveal the royal Shree Ganesh card (starts at 2550ms)
    setTimeout(() => {
        if (stage) {
            stage.classList.add('opened');
        }
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        // Start background music
        playBackgroundMusic();
        setTimeout(updateCarPosition, 400);
        setTimeout(initHeartScratchCards, 450);
    }, 2550);

    // 5. Cleanly hide envelope stage after fade completion
    setTimeout(() => {
        if (stage) {
            stage.style.display = 'none';
        }
    }, 3450);
}

function reopenEnvelope() {
    const stage = document.getElementById('envelope-stage');
    const seal = document.getElementById('royal-wax-seal');
    if (!stage) return;

    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
        isEnvelopeOpened = false;
        stage.style.display = 'flex';
        stage.classList.remove('opened', 'card-emerging', 'flapped');
        if (seal) {
            seal.classList.remove('breaking');
        }
    }, 400);
}

// Background Music Toggle
let isMusicPlaying = false;
function toggleMusic() {
    const music = document.getElementById('bg-music');
    const dockBtn = document.getElementById('music-dock-btn');
    const icon = document.getElementById('music-icon');
    if (!music) return;

    if (music.paused) {
        music.play().then(() => {
            isMusicPlaying = true;
            if (dockBtn) dockBtn.classList.add('active');
            if (icon) {
                icon.classList.remove('fa-music', 'fa-volume-mute');
                icon.classList.add('fa-volume-up');
            }
        }).catch(err => {
            console.log('Audio autoplay prevented:', err);
        });
    } else {
        music.pause();
        isMusicPlaying = false;
        if (dockBtn) dockBtn.classList.remove('active');
        if (icon) {
            icon.classList.remove('fa-volume-up');
            icon.classList.add('fa-volume-mute');
        }
    }
}

function playBackgroundMusic() {
    const music = document.getElementById('bg-music');
    const dockBtn = document.getElementById('music-dock-btn');
    const icon = document.getElementById('music-icon');
    if (!music) return;

    music.play().then(() => {
        isMusicPlaying = true;
        if (dockBtn) dockBtn.classList.add('active');
        if (icon) {
            icon.classList.remove('fa-music', 'fa-volume-mute');
            icon.classList.add('fa-volume-up');
        }
    }).catch(() => {
        // Autoplay may need user gesture
    });
}

// ==========================================================================
// 4. INTERACTIVE 3-HEART SCRATCH CARD (16 • 02 • 27) & BOOM OF FLOWERS
// ==============================================================================
let heartCanvases = [];
let heartStates = [false, false, false]; // revealed status of hearts 0, 1, 2
let isScratchingHeart = false;
let currentScratchingIdx = -1;

function initHeartScratchCards() {
    heartCanvases = [];
    heartStates = [false, false, false];

    for (let i = 0; i < 3; i++) {
        const canvas = document.getElementById(`heart-canvas-${i}`);
        if (!canvas) continue;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        heartCanvases[i] = { canvas, ctx, checked: 0 };

        setupHeartCanvas(i);
    }
}

function setupHeartCanvas(idx) {
    const item = heartCanvases[idx];
    if (!item) return;
    const { canvas, ctx } = item;
    const parent = canvas.parentElement;
    const rect = parent ? parent.getBoundingClientRect() : { width: 148, height: 138 };
    const w = Math.round(rect.width || (parent ? parent.offsetWidth : 148) || 148);
    const h = Math.round(rect.height || (parent ? parent.offsetHeight : 138) || 138);
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    if (ctx.resetTransform) {
        ctx.resetTransform();
    } else {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    ctx.scale(dpr, dpr);
    drawHeartFoil(idx, w, h);

    // Scratch interaction listeners
    canvas.onmousedown = (e) => startScratchHeart(idx, e);
    canvas.ontouchstart = (e) => startScratchHeartTouch(idx, e);
    canvas.ondblclick = () => revealHeart(idx);
}

function drawHeartFoil(idx, widthOverride, heightOverride) {
    const item = heartCanvases[idx];
    if (!item) return;
    const { canvas, ctx } = item;
    const w = widthOverride || canvas.offsetWidth || 148;
    const h = heightOverride || canvas.offsetHeight || 138;

    ctx.globalCompositeOperation = 'source-over';

    // Rich metallic gold gradient covering the entire heart canvas
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#916315');
    grad.addColorStop(0.2, '#fae78b');
    grad.addColorStop(0.45, '#c59e32');
    grad.addColorStop(0.7, '#fae78b');
    grad.addColorStop(0.85, '#a57a1d');
    grad.addColorStop(1, '#664205');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Gold foil sparkle dust flecks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    for (let i = 0; i < 300; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
    ctx.fillStyle = 'rgba(70, 35, 5, 0.28)';
    for (let i = 0; i < 200; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
    }

    // Embossed prompt
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#5c0911';
    ctx.font = 'bold 13px Cinzel, serif';
    ctx.fillText('SCRATCH', w / 2, h / 2 - 7);
    ctx.font = '15px serif';
    ctx.fillText('✨', w / 2, h / 2 + 13);
}

function getHeartPos(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

function startScratchHeart(idx, e) {
    if (heartStates[idx]) return;
    isScratchingHeart = true;
    currentScratchingIdx = idx;
    const pos = getHeartPos(heartCanvases[idx].canvas, e.clientX, e.clientY);
    scratchHeartAt(idx, pos.x, pos.y);

    window.addEventListener('mousemove', onHeartMouseMove);
    window.addEventListener('mouseup', onHeartMouseUp);
}

function onHeartMouseMove(e) {
    if (!isScratchingHeart || currentScratchingIdx === -1) return;
    const idx = currentScratchingIdx;
    const item = heartCanvases[idx];
    if (!item) return;
    const pos = getHeartPos(item.canvas, e.clientX, e.clientY);
    scratchHeartAt(idx, pos.x, pos.y);
}

function onHeartMouseUp() {
    isScratchingHeart = false;
    currentScratchingIdx = -1;
    window.removeEventListener('mousemove', onHeartMouseMove);
    window.removeEventListener('mouseup', onHeartMouseUp);
}

function startScratchHeartTouch(idx, e) {
    if (heartStates[idx] || e.touches.length === 0) return;
    e.preventDefault();
    isScratchingHeart = true;
    currentScratchingIdx = idx;
    const touch = e.touches[0];
    const pos = getHeartPos(heartCanvases[idx].canvas, touch.clientX, touch.clientY);
    scratchHeartAt(idx, pos.x, pos.y);

    window.addEventListener('touchmove', onHeartTouchMove, { passive: false });
    window.addEventListener('touchend', onHeartTouchEnd);
}

function onHeartTouchMove(e) {
    if (!isScratchingHeart || currentScratchingIdx === -1 || e.touches.length === 0) return;
    e.preventDefault();
    const idx = currentScratchingIdx;
    const item = heartCanvases[idx];
    if (!item) return;
    const touch = e.touches[0];
    const pos = getHeartPos(item.canvas, touch.clientX, touch.clientY);
    scratchHeartAt(idx, pos.x, pos.y);
}

function onHeartTouchEnd() {
    isScratchingHeart = false;
    currentScratchingIdx = -1;
    window.removeEventListener('touchmove', onHeartTouchMove);
    window.removeEventListener('touchend', onHeartTouchEnd);
}

function scratchHeartAt(idx, x, y) {
    const item = heartCanvases[idx];
    if (!item || heartStates[idx]) return;
    const { canvas, ctx } = item;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();

    item.checked++;
    if (item.checked % 7 === 0) {
        checkHeartCompletion(idx);
    }
}

function checkHeartCompletion(idx) {
    const item = heartCanvases[idx];
    if (!item || heartStates[idx]) return;
    const { canvas, ctx } = item;
    const w = canvas.width;
    const h = canvas.height;

    try {
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        let cleared = 0;
        const total = data.length / 4;

        for (let i = 3; i < data.length; i += 32) {
            if (data[i] === 0) cleared++;
        }

        const ratio = cleared / (total / 8);
        if (ratio > 0.35) {
            revealHeart(idx);
        }
    } catch (e) {
        // Fallback for security contexts
    }
}

function revealHeart(idx) {
    if (heartStates[idx]) return;
    heartStates[idx] = true;

    const pod = document.getElementById(`heart-pod-${idx}`);
    const canvas = document.getElementById(`heart-canvas-${idx}`);
    if (pod) pod.classList.add('revealed');
    if (canvas) canvas.classList.add('fade-out');

    // Trigger mini floral puff
    triggerFlowerBoom(pod, 45);

    // Check if all 3 hearts are revealed
    if (heartStates[0] && heartStates[1] && heartStates[2]) {
        completeAllHearts();
    }
}

function completeAllHearts() {
    const ann = document.getElementById('scratchAnnouncement');
    if (ann) ann.classList.add('illuminated');

    if (typeof royalAudio !== 'undefined' && royalAudio.playFanfare) {
        royalAudio.playFanfare();
    }

    // Trigger GRAND BOOM OF FLOWERS
    const cardWrap = document.querySelector('.scratch-card-wrapper');
    setTimeout(() => {
        triggerFlowerBoom(cardWrap, 160);
    }, 200);
}

function revealAllHearts() {
    for (let i = 0; i < 3; i++) {
        const pod = document.getElementById(`heart-pod-${i}`);
        const canvas = document.getElementById(`heart-canvas-${i}`);
        heartStates[i] = true;
        if (pod) pod.classList.add('revealed');
        if (canvas) canvas.classList.add('fade-out');
    }
    completeAllHearts();
}

function resetAllHearts() {
    heartStates = [false, false, false];
    const ann = document.getElementById('scratchAnnouncement');
    if (ann) ann.classList.remove('illuminated');

    for (let i = 0; i < 3; i++) {
        const pod = document.getElementById(`heart-pod-${i}`);
        const canvas = document.getElementById(`heart-canvas-${i}`);
        if (pod) pod.classList.remove('revealed');
        if (canvas) {
            canvas.classList.remove('fade-out');
            drawHeartFoil(i);
        }
    }
}

// ==============================================================================
// 4B. SPECTACULAR BOOM OF FLOWERS SIMULATION ENGINE
// ==============================================================================
let activeFlowerBoomAnimation = null;

function triggerFlowerBoom(sourceElement, count = 140) {
    const canvas = document.getElementById('flower-boom-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const sec = document.getElementById('scratch-card');
    const secRect = sec ? sec.getBoundingClientRect() : { width: window.innerWidth, height: 600 };

    const dpr = window.devicePixelRatio || 1;
    canvas.width = secRect.width * dpr;
    canvas.height = secRect.height * dpr;
    canvas.style.width = `${secRect.width}px`;
    canvas.style.height = `${secRect.height}px`;
    ctx.scale(dpr, dpr);

    let originX = secRect.width / 2;
    let originY = secRect.height / 2;
    if (sourceElement && sec) {
        const sRect = sourceElement.getBoundingClientRect();
        originX = (sRect.left + sRect.width / 2) - sec.getBoundingClientRect().left;
        originY = (sRect.top + sRect.height / 2) - sec.getBoundingClientRect().top;
    }

    const palettes = [
        { type: 'rose', outer: '#b21e35', inner: '#5c0911', lip: '#e63946' },      // Royal Velvet Rose
        { type: 'lotus', outer: '#ff758f', inner: '#ffb3c1', lip: '#fff0f3' },     // Sacred Pink Lotus
        { type: 'marigold', outer: '#f77f00', inner: '#fcbf49', lip: '#eae2b7' },  // Saffron Genda Phool
        { type: 'jasmine', outer: '#fdf0d5', inner: '#ffffff', lip: '#fff9ec' },   // White Mogra / Jasmine
        { type: 'gold', outer: '#fae78b', inner: '#c99e32', lip: '#ffffff' }       // Shimmer Gold Flakes
    ];

    const petals = [];
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 6 + Math.random() * 18;
        const pal = palettes[Math.floor(Math.random() * palettes.length)];

        petals.push({
            x: originX + (Math.random() - 0.5) * 30,
            y: originY + (Math.random() - 0.5) * 30,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - (3.5 + Math.random() * 4.5),
            gravity: 0.16 + Math.random() * 0.08,
            friction: 0.958,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.16,
            tilt: Math.random() * Math.PI,
            tiltSpeed: 0.05 + Math.random() * 0.08,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.05 + Math.random() * 0.06,
            width: 14 + Math.random() * 16,
            height: 18 + Math.random() * 20,
            palette: pal,
            opacity: 1,
            life: 0,
            maxLife: 150 + Math.random() * 60
        });
    }

    if (activeFlowerBoomAnimation) {
        cancelAnimationFrame(activeFlowerBoomAnimation);
    }

    function drawSinglePetal(p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        const scaleY = Math.cos(p.tilt);
        ctx.scale(1, scaleY);
        ctx.globalAlpha = Math.max(0, p.opacity);

        const w = p.width;
        const h = p.height;

        // Elegant curved organic flower petal
        ctx.beginPath();
        ctx.moveTo(0, h * 0.5);
        ctx.bezierCurveTo(-w * 0.55, h * 0.15, -w * 0.45, -h * 0.45, 0, -h * 0.5);
        ctx.bezierCurveTo(w * 0.45, -h * 0.45, w * 0.55, h * 0.15, 0, h * 0.5);
        ctx.closePath();

        const grad = ctx.createRadialGradient(0, -h * 0.1, 2, 0, 0, h * 0.6);
        grad.addColorStop(0, p.palette.inner);
        grad.addColorStop(0.7, p.palette.outer);
        grad.addColorStop(1, p.palette.lip);

        ctx.fillStyle = grad;
        ctx.fill();

        // Central vein
        ctx.beginPath();
        ctx.moveTo(0, h * 0.35);
        ctx.lineTo(0, -h * 0.28);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
    }

    function renderLoop() {
        ctx.clearRect(0, 0, secRect.width, secRect.height);
        let alive = 0;

        for (let i = 0; i < petals.length; i++) {
            const p = petals[i];
            p.life++;

            p.vx *= p.friction;
            p.vy *= p.friction;
            p.vy += p.gravity;

            p.wobble += p.wobbleSpeed;
            p.x += p.vx + Math.sin(p.wobble) * 1.2;
            p.y += p.vy;

            p.rotation += p.rotationSpeed;
            p.tilt += p.tiltSpeed;

            if (p.life > p.maxLife * 0.65) {
                p.opacity = 1 - (p.life - p.maxLife * 0.65) / (p.maxLife * 0.35);
            }

            if (p.opacity > 0 && p.y < secRect.height + 60) {
                drawSinglePetal(p);
                alive++;
            }
        }

        if (alive > 0) {
            activeFlowerBoomAnimation = requestAnimationFrame(renderLoop);
        } else {
            ctx.clearRect(0, 0, secRect.width, secRect.height);
            activeFlowerBoomAnimation = null;
        }
    }

    renderLoop();
}

// Backward-compatibility aliases
function initScratchCard() { initHeartScratchCards(); }
function revealScratchCard() { revealAllHearts(); }
function resetScratchCard() { resetAllHearts(); }

// 5. PARALLAX 3D CARD TILT ON DESKTOP
// ==========================================
function initCard3DTilt() {
    // Disabled: 3D perspective rotation on the full page container (#main-card) causes
    // the card to tilt off-screen and disappear, and makes the screen wobble along with the cursor.
}

// ==========================================
// 6. ENCHANTED COUNTDOWN TIMER
// ==========================================
function initCountdown() {
    // Royal Celebrations begin: 14th February 2027, 09:00:00 IST (Vinayak Pujan)
    const weddingDate = new Date('February 14, 2027 09:00:00 GMT+0530').getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.innerText = days < 10 ? '0' + days : days;
        if (hoursEl) hoursEl.innerText = hours < 10 ? '0' + hours : hours;
        if (minutesEl) minutesEl.innerText = minutes < 10 ? '0' + minutes : minutes;
        if (secondsEl) secondsEl.innerText = seconds < 10 ? '0' + seconds : seconds;

        if (distance < 0) {
            const timerContainer = document.getElementById('timer');
            if (timerContainer) {
                timerContainer.innerHTML = '<h3 style="color:var(--gold-bright); font-size:1.8rem; font-family:\'Cinzel Decorative\', cursive;">The Royal Wedding Celebrations Have Begun!</h3>';
            }
        }
    };

    setInterval(updateTimer, 1000);
    updateTimer();
}

// ==========================================
// 7. CALENDAR INTEGRATION (GOOGLE & ICAL)
// ==========================================
const weddingEvents = {
    vinayak: {
        title: "Kanaram (Krishna) & Rinku Kumari — Vinayak Pujan",
        start: "20270214T090000",
        end: "20270214T110000",
        location: "Opp. Medi Hospital, M.P. Road, Bhinmal, Dist. Jalore, Rajasthan",
        description: "Auspicious Vinayak Pujan of Kanaram (Krishna) s/o Smt. Gudiya Devi & Shree Parasmal ji Goyal."
    },
    haldi: {
        title: "Kanaram (Krishna) & Rinku Kumari — Haldi Rasam",
        start: "20270214T160000",
        end: "20270214T183000",
        location: "Opp. Medi Hospital, M.P. Road, Bhinmal, Dist. Jalore, Rajasthan",
        description: "Haldi Rasam celebrations at Goyal Residence, Bhinmal."
    },
    bandauli: {
        title: "Kanaram (Krishna) & Rinku Kumari — Bandauli",
        start: "20270215T200000",
        end: "20270215T230000",
        location: "Opp. Medi Hospital, M.P. Road, Bhinmal, Dist. Jalore, Rajasthan",
        description: "Bandauli ceremony of Kanaram (Krishna) with music, joy & family blessings."
    },
    baraat: {
        title: "Kanaram (Krishna) & Rinku Kumari — Baraat Prasthan",
        start: "20270216T120000",
        end: "20270216T150000",
        location: "Opp. Medi Hospital, M.P. Road, Bhinmal to Ummedabad, Rajasthan",
        description: "Baraat departs by bus to Ummedabad (Shreeman Suresh ji s/o Late Shree Basnaram ji Dhelariya-Chauhan)."
    },
    hastamilap: {
        title: "Kanaram (Krishna) with Rinku Kumari — Hastamilap (Shubh Vivah)",
        start: "20270216T173000",
        end: "20270216T213000",
        location: "Ummedabad, Rajasthan (Res. of Shreeman Suresh ji Dhelariya-Chauhan)",
        description: "Auspicious Hastamilap ceremony (Vikram Samvat 2083, Miti Magh Sudi 10, Godhuli Bela)."
    },
    reception: {
        title: "Kanaram (Krishna) & Rinku Kumari — Aashirwad Samaroh & Pratibhoj",
        start: "20270217T200000",
        end: "20270217T235900",
        location: "Jeenagar Nyati Nohra, Fafariya Hanumanji, M.P. Road, Bhinmal, Dist. Jalore, Rajasthan",
        description: "Aashirwad Samaroh & Pratibhoj — 8:00 PM onwards till your arrival."
    }
};

function addEventToGoogleCalendar(eventKey) {
    const ev = weddingEvents[eventKey] || weddingEvents.hastamilap;
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${ev.start}/${ev.end}&details=${encodeURIComponent(ev.description)}&location=${encodeURIComponent(ev.location)}`;
    window.open(url, '_blank');
}

function downloadICalFile(eventKey) {
    const ev = weddingEvents[eventKey] || weddingEvents.hastamilap;
    const icsContent =
        `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Kanaram and Rinku Royal Wedding//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
SUMMARY:${ev.title}
DTSTART:${ev.start}
DTEND:${ev.end}
LOCATION:${ev.location}
DESCRIPTION:${ev.description}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${eventKey}_invite.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==========================================
// 8. INTERACTIVE BLESSINGS & ROYAL PASS
// ==========================================
function selectBlessingPill(pill, text) {
    document.querySelectorAll('.blessing-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    const input = document.getElementById('guest-blessing-text');
    if (input) {
        input.value = text;
    }
}

function submitRoyalBlessing(e) {
    if (e) e.preventDefault();
    const nameInput = document.getElementById('guest-name-input');
    const blessingInput = document.getElementById('guest-blessing-text');

    const name = (nameInput && nameInput.value.trim()) || "Honoured Well-Wisher";
    const text = (blessingInput && blessingInput.value.trim()) || "May your bond be forever blessed with divine joy and prosperity!";

    // Add to stream
    const stream = document.getElementById('sent-blessings-stream');
    if (stream) {
        const card = document.createElement('div');
        card.className = 'sent-blessing-card';
        card.innerHTML = `
            <div class="sent-blessing-author">${escapeHtml(name)}</div>
            <div class="sent-blessing-text">"${escapeHtml(text)}"</div>
        `;
        stream.prepend(card);
    }

    // Trigger golden heart burst
    triggerHeartBurst();
    royalAudio.playFanfare();

    alert(`Thank you, ${name}! Your royal blessing has been lovingly recorded for Kanaram (Krishna) & Rinku Kumari.`);
    if (blessingInput) blessingInput.value = '';
}

function openRoyalPassModal(e) {
    if (e) e.preventDefault();
    const nameInput = document.getElementById('guest-name-input');
    const guestCount = document.getElementById('guest-count-select');

    const name = (nameInput && nameInput.value.trim()) || "Honoured Royal Guest";
    const count = (guestCount && guestCount.value) || "2 Guests";

    const modal = document.getElementById('royal-pass-modal');
    const passName = document.getElementById('pass-guest-name');
    const passMeta = document.getElementById('pass-guest-meta');

    if (passName) passName.innerText = name;
    if (passMeta) passMeta.innerText = `Reserved Entry: ${count} • Bhinmal, Dist. Jalore (Raj.)`;

    if (modal) {
        modal.classList.add('active');
        royalAudio.playFanfare();
        triggerRoyalConfetti();
    }
}

function closeRoyalPassModal() {
    const modal = document.getElementById('royal-pass-modal');
    if (modal) modal.classList.remove('active');
}

function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
}

// ==========================================
// 9. FAIRYTALE PETALS & STARDUST ENGINE
// ==========================================
function initPetals() {
    const container = document.getElementById('petals-container');
    if (!container) return;

    const types = ['rose', 'pink', 'jasmine', 'gold-spark'];

    setInterval(() => {
        if (document.hidden) return;
        const petal = document.createElement('div');
        const type = types[Math.floor(Math.random() * types.length)];
        petal.className = `petal ${type}`;

        petal.style.left = Math.random() * 98 + 'vw';
        petal.style.animationDuration = Math.random() * 4 + 6 + 's';
        petal.style.opacity = Math.random() * 0.4 + 0.6;

        container.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 10000);
    }, 700);
}

// Gold Text Sparkles
function initSparkleEffect() {
    setInterval(() => {
        if (document.hidden) return;
        const titles = document.querySelectorAll('.main-title, .section-title, .venue-info h3');
        if (!titles.length) return;

        const target = titles[Math.floor(Math.random() * titles.length)];
        const rect = target.getBoundingClientRect();
        if (rect.top > window.innerHeight || rect.bottom < 0) return;

        const sparkle = document.createElement('span');
        sparkle.className = 'sparkle';
        sparkle.style.top = Math.random() * rect.height + 'px';
        sparkle.style.left = Math.random() * rect.width + 'px';

        target.style.position = 'relative';
        target.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 900);
    }, 380);
}

// Pure JS Celebratory Confetti & Fireworks Shower
function triggerRoyalConfetti() {
    const canvas = document.getElementById('confetti-canvas') || createConfettiCanvas();
    const ctx = canvas.getContext('2d');
    const particles = [];
    const colors = ['#d4af37', '#fae78b', '#ffffff', '#8a1322', '#1b4d3e', '#e7525b'];

    for (let i = 0; i < 110; i++) {
        particles.push({
            x: canvas.width / 2 + (Math.random() - 0.5) * 200,
            y: canvas.height * 0.4,
            vx: (Math.random() - 0.5) * 14,
            vy: (Math.random() - 0.8) * 16,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
            life: 100,
            shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
    }

    function render() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = 0;

        particles.forEach(p => {
            if (p.life > 0) {
                active++;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.35; // gravity
                p.vx *= 0.98;
                p.rotation += p.rotationSpeed;
                p.life--;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = Math.max(0, p.life / 100);

                if (p.shape === 'rect') {
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
        });

        if (active > 0) {
            requestAnimationFrame(render);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    render();
}

function createConfettiCanvas() {
    let c = document.getElementById('confetti-canvas');
    if (!c) {
        c = document.createElement('canvas');
        c.id = 'confetti-canvas';
        document.body.appendChild(c);
    }
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    return c;
}

function triggerHeartBurst() {
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = '50%';
        heart.style.bottom = '30%';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '100000';
        heart.style.transition = 'all 1.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
        document.body.appendChild(heart);

        const targetX = (Math.random() - 0.5) * 350;
        const targetY = -(Math.random() * 300 + 150);

        setTimeout(() => {
            heart.style.transform = `translate(${targetX}px, ${targetY}px) scale(1.4)`;
            heart.style.opacity = '0';
        }, 20);

        setTimeout(() => {
            heart.remove();
        }, 1600);
    }
}

// ==========================================
// 10. ANIMATED VERTICAL WEDDING CAR ITINERARY CONTROLLER
// ==========================================
let currentCarStop = 0;
let autoTourTimer = null;

function updateCarPosition() {
    const car = document.getElementById('weddingConvoyCar');
    const wrapper = document.getElementById('itineraryTimelineWrapper');
    const targetNode = document.getElementById(`timeline-node-${currentCarStop}`);
    if (!car || !wrapper || !targetNode) return;

    const wrapperRect = wrapper.getBoundingClientRect();
    const marker = targetNode.querySelector('.marker-dot') || targetNode;
    const markerRect = marker.getBoundingClientRect();

    const targetY = (markerRect.top + markerRect.height / 2) - wrapperRect.top;
    car.style.top = `${targetY}px`;
}

function driveCarToStop(stopIdx, smoothScroll = false) {
    if (stopIdx < 0 || stopIdx >= 6) return;
    currentCarStop = stopIdx;

    const car = document.getElementById('weddingConvoyCar');
    const targetNode = document.getElementById(`timeline-node-${currentCarStop}`);

    if (car) {
        car.classList.remove('parked');
        car.classList.add('driving');
        updateCarPosition();

        if (typeof royalAudio !== 'undefined' && royalAudio.playSparkleChime) {
            royalAudio.playSparkleChime();
        }

        setTimeout(() => {
            car.classList.remove('driving');
            car.classList.add('parked');
            setTimeout(() => car.classList.remove('parked'), 600);
        }, 1150);
    }

    // Toggle active class on all 6 timeline nodes
    for (let i = 0; i < 6; i++) {
        const node = document.getElementById(`timeline-node-${i}`);
        if (node) {
            node.classList.toggle('active', i === currentCarStop);
        }
    }

    if (smoothScroll && targetNode) {
        targetNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function driveCarNext() {
    driveCarToStop((currentCarStop + 1) % 6, true);
}

function driveCarPrev() {
    driveCarToStop((currentCarStop + 5) % 6, true);
}

function toggleAutoTour() {
    const btn = document.getElementById('btnTourMode');
    const icon = document.getElementById('tourIcon');
    const text = document.getElementById('tourText');

    if (autoTourTimer) {
        clearInterval(autoTourTimer);
        autoTourTimer = null;
        if (icon) icon.className = 'fas fa-play';
        if (text) text.innerText = 'Play Journey';
        if (btn) btn.classList.remove('playing');
    } else {
        if (icon) icon.className = 'fas fa-pause';
        if (text) text.innerText = 'Pause Tour';
        if (btn) btn.classList.add('playing');
        driveCarNext();
        autoTourTimer = setInterval(() => {
            driveCarNext();
        }, 4200);
    }
}

// Recalculate car position on window resize
window.addEventListener('resize', () => {
    updateCarPosition();
});

// Initial positioning on load
window.addEventListener('load', () => {
    setTimeout(updateCarPosition, 800);
});


// Ensure car is correctly placed whenever itinerary becomes visible
if ('IntersectionObserver' in window) {
    const itineraryObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateCarPosition();
            }
        });
    }, { threshold: 0.1 });
    window.addEventListener('DOMContentLoaded', () => {
        const wrap = document.getElementById('itineraryTimelineWrapper');
        if (wrap) itineraryObs.observe(wrap);
    });
}


// ==========================================
// ROYAL BILINGUAL TRANSLATION ENGINE (ENGLISH / हिन्दी)
// ==========================================
const ROYAL_TRANSLATIONS = {
    "en": {
        "peeking_invocation": "|| SHREE GANESHAYA NAMAH ||",
        "peeking_couple": "KANARAM &amp; RINKU",
        "peeking_tag": "The Royal Wedding Invitation",
        "flap_calligraphy": "You are invited!",
        "seal_tap_badge": "TAP TO OPEN",
        "open_prompt_text": "Click Here to Open...",
        "shree_ganesh": "|| SHREE SUNDHA MATAJI NAMAH || • || SHREE GANESHAYA NAMAH ||<br>|| SHREE UJJAINI VEER BHOMAJI || • || SHREE KSHETRAPAL NAMAH ||",
        "hero_subtitle": "Vakratunda Mahakaya Suryakoti Samaprabha<br>Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||",
        "bride_name": "KANARAM (KRISHNA)",
        "couple_connector": "with",
        "groom_name": "RINKU KUMARI",
        "hero_tag": "Mangal Parinayotsav Bandhan<br>Tuesday, 16 February 2027<br>Bhinmal, Jalore (Raj.)",
        "blessing_lead": "By the Infinite Grace of Kuldevi Shree Sundha Mataji",
        "grandparents_names": "Smt. Bhamri Devi (w/o Late Shree Tilaram ji Goyal)",
        "grandparents_request": "Cordially invite you with family to grace the auspicious wedding ceremony (Mangal Parinayotsav Bandhan) of their beloved grandson on Vikram Samvat 2083, Miti Magh Sudi 10, Tuesday, 16 February 2027, and bless the newlyweds.",
        "cand_groom": "Kanaram (Krishna)",
        "cand_bride": "Rinku Kumari",
        "groom_relation": "Beloved Son of",
        "groom_parents": "Smt. GUDIYA DEVI &amp;<br>Shree PARASMAL JI GOYAL",
        "bride_relation": "Beloved Daughter of",
        "bride_parents": "Smt. JASWANTI DEVI &amp;<br>Shree SURESH JI DHELARIYA-CHAUHAN",
        "romantic_quote": "<span class=\"drop-cap\">T</span>wo hearts, two families, one beautiful fairytale destiny. We warmly invite you to share our joy, shower your heartfelt blessings, and be an unforgettable part of our most sacred celebration.",
        "scratch_title": "The Royal Shubh Muhurat",
        "scratch_instructions": "<span>✨</span> Scratch each golden heart to unveil our auspicious wedding date <span>✨</span>",
        "heart_lbl_0": "DAY",
        "heart_lbl_1": "FEB",
        "heart_lbl_2": "2027",
        "scratch_reveal_all": "Reveal All",
        "scratch_again": "Scratch Again",
        "countdown_title": "Until the Royal Celebrations Begin",
        "countdown_days": "Days",
        "countdown_hours": "Hours",
        "countdown_minutes": "Minutes",
        "countdown_seconds": "Seconds",
        "itinerary_title": "The Wedding Itinerary",
        "itinerary_tagline": "A Fairytale Journey Across Auspicious Celebrations",
        "tour_play": "Play Journey",
        "tour_pause": "Pause Journey",
        "event_1_badge": "STOP 1 • SUNDAY, 14 FEB 2027",
        "event_1_title": "Vinayak Pujan",
        "event_1_time": "<i class=\"far fa-clock\"></i> 9:00 AM",
        "event_1_venue": "<i class=\"fas fa-map-marker-alt\"></i> Opp. Medi Hospital, M.P. Road, Bhinmal",
        "event_2_badge": "STOP 2 • SUNDAY, 14 FEB 2027",
        "event_2_title": "Haldi Rasam",
        "event_2_time": "<i class=\"far fa-clock\"></i> 4:00 PM",
        "event_2_venue": "<i class=\"fas fa-map-marker-alt\"></i> Opp. Medi Hospital, M.P. Road, Bhinmal",
        "event_3_badge": "STOP 3 • MONDAY, 15 FEB 2027",
        "event_3_title": "Bandauli",
        "event_3_time": "<i class=\"far fa-clock\"></i> 8:00 PM",
        "event_3_venue": "<i class=\"fas fa-map-marker-alt\"></i> Opp. Medi Hospital, M.P. Road, Bhinmal",
        "event_4_badge": "STOP 4 • TUESDAY, 16 FEB 2027",
        "event_4_title": "Baraat Prasthan",
        "event_4_time": "<i class=\"far fa-clock\"></i> 12:00 PM",
        "event_4_venue": "<i class=\"fas fa-map-marker-alt\"></i> By Bus to Ummedabad (Shreeman Suresh ji Dhelariya-Chauhan)",
        "event_5_badge": "STOP 5 • TUESDAY, 16 FEB 2027 • SHUBH VIVAH",
        "event_5_title": "Hastamilap",
        "event_5_time": "<i class=\"far fa-clock\"></i> Evening – Godhuli Bela",
        "event_5_venue": "<i class=\"fas fa-map-marker-alt\"></i> Ummedabad (Res. of Shreeman Suresh ji s/o Late Shree Basnaram ji Dhelariya-Chauhan)",
        "event_6_badge": "STOP 6 • WEDNESDAY, 17 FEB 2027 • RECEPTION",
        "event_6_title": "Aashirwad Samaroh &amp; Pratibhoj",
        "event_6_time": "<i class=\"far fa-clock\"></i> 8:00 PM onwards (till your arrival)",
        "event_6_venue": "<i class=\"fas fa-map-marker-alt\"></i> Jeenagar Nyati Nohra, Fafariya Hanumanji, M.P. Road, Bhinmal",
        "cal_google": "<i class=\"fab fa-google\"></i> Google Calendar",
        "cal_apple": "<i class=\"fas fa-calendar-plus\"></i> Apple / Outlook",
        "family_title": "Goyal Family",
        "family_sub": "WITH BLESSINGS AND LOVE",
        "pill_swagatkarta": "SWAGATKARTA",
        "swagat_1": "Smt. Geeta Devi – Shree Madanlal ji",
        "swagat_2": "Smt. Gudiya Devi – Shree Parasmal ji",
        "swagat_3": "Smt. Geeta Devi – Shree Natwarlal ji",
        "swagat_4": "Smt. Suki Devi – Shree Ramesh Kumar ji",
        "pill_jamai": "JAMAI PAKSH",
        "jamai_1": "Smt. Purki Devi – Hansaram Parmar",
        "jamai_2": "Smt. Badami Devi – Late Bhairaram ji Chitara",
        "jamai_3": "Smt. Meena Devi – Champalal ji Solanki",
        "jamai_4": "Smt. Dimple Kumari – Arvind Kumar ji Solanki",
        "pill_nanihal": "NANIHAL PAKSH",
        "nanihal_text": "Late Parasmal ji, Bhanwarlal ji, Ganpat ji, Kaluram ji, Mularam ji, Lalaram ji, Mukesh Kumar ji, Arvind Kumar ji, Mahendra Kumar, Ashok Kumar, Raju, Rajkamal, Jitu, Rakesh, Ranjeet, Sunil, Manish, Hitesh, Chintu, Satish, Bharat",
        "pill_sadu": "SADU PAKSH",
        "sadu_1": "Dariya Devi – Ghanshyam ji Nadola, Sayla",
        "sadu_2": "Kamiya Devi – Jagdish ji Solanki, Balwara",
        "sadu_3": "Vimla Devi – Champalal ji Parmar, Bhinmal",
        "pill_bhanej": "BHANEJ PAKSH",
        "bhanej_1": "Sanjay Parmar",
        "bhanej_2": "Jitendra Chitara",
        "bhanej_3": "Kamlesh Parmar",
        "bhanej_4": "Mukesh Chitara",
        "pill_vishesh_aagrah": "VISHESH AAGRAH",
        "aagrah_1": "Pradeep Goyal",
        "aagrah_2": "Montu Goyal",
        "aagrah_3": "Neelam (Nilu)",
        "aagrah_4": "Pooja Kumari",
        "pill_vishesh_prarthi": "VISHESH PRARTHI",
        "prarthi_1": "1. Pooja Devi – Rajesh Kumar",
        "prarthi_2": "2. Vikram Kumar Goyal",
        "prarthi_3": "3. Pradeep Kumar Goyal",
        "prarthi_4": "4. Ravi Kumar Goyal",
        "prarthi_5": "5. Kailash Kumar Goyal",
        "prarthi_6": "6. Montu Kumar Goyal",
        "prarthi_7": "7. Pramod Kumar Goyal",
        "pill_sweet_req": "MEETHI MANUHAR",
        "sweet_req_quote": "\"Haldi hai chandan hai, rishton ka bandhan hai, mere bhai ki shaadi mein aapka abhinandan hai:\"",
        "sweet_req_text": "Neelam (Nilu), Pooja, Prince, Kartik, Virat, Dolly, Rahul, Himanshu, Khushi, Vansh, Divyansh, Lakshita, Piyu, Prakshi",
        "pill_darshan": "DARSHANABHILASHI",
        "darshan_text": "Babulal ji, Shantilal ji, Kantilal ji, Madanlal, Suresh Kumar, Parasmal, Maganlal, Jagdish Kumar, Natwarlal, Dharmendra Kumar, Ramesh Kumar, Vinod Kumar, Jitendra Kumar, Ambalal, Vishnu Kumar, Ratanlal, Mukesh, Krishna, Pradeep Kumar, Manoj, Arvind, Naveen, Mahaveer, Rajesh Kumar, Vikram Kumar, Pradeep Kumar, Ravi Kumar, Kailash Kumar, Montu, Pramod Kumar, Prince, Kartik &amp; the entire Goyal Family.",
        "baraat_note": "Note: Baraat will depart by bus to Ummedabad at the residence of Shreeman Suresh ji s/o Late Shree Basnaram ji Dhelariya-Chauhan.",
        "venue_section_title": "Shubh Vivah Sthal &amp; Reception",
        "venue_name": "Goyal Residence &amp; Jeenagar Nyati Nohra",
        "venue_location": "<i class=\"fas fa-map-marker-alt\" style=\"color: var(--secondary-color);\"></i> Opp. Medi Hospital, M.P. Road, Bhinmal, Dist. Jalore (Raj.)",
        "venue_desc": "<strong>Shubh Vivah Sthal / Nimantrak:</strong> Shree Parasmal s/o Late Shree Tilaram ji Goyal, Opp. Medi Hospital, M.P. Road, Bhinmal, Dist. Jalore (Raj.).<br><br><strong>Aashirwad Samaroh &amp; Pratibhoj (17 Feb 2027, 8:00 PM):</strong> Jeenagar Nyati Nohra, Fafariya Hanumanji, M.P. Road, Bhinmal.<br><br><strong>Mob:</strong> 9413746898, 9887251453, 9462329335",
        "venue_map_btn": "<i class=\"fas fa-location-arrow\"></i> Navigate on Google Maps",
        "nimantrak_label": "NIMANTRAK",
        "nimantrak_name": "Shree Parasmal s/o Late Shree Tilaram ji Goyal",
        "nimantrak_address": "Opp. Medi Hospital, M.P. Road, Bhinmal, Dist. Jalore (Raj.)",
        "blessing_author": "The Goyal &amp; Dhelariya-Chauhan Families",
        "blessing_text": "\"Goyal Parivar heartily welcomes you! With humble hearts, we eagerly await your gracious presence to bless the couple.\"",
        "footer_text": "Made with eternal love for Kanaram (Krishna) &amp; Rinku Kumari",
        "footer_tagline": "#KanaramWedsRinku",
        "royal_pass_header": "Royal Shahi Entry Pass",
        "royal_pass_sub": "KANARAM &amp; RINKU ROYAL WEDDING",
        "pass_guest_name": "Honoured Royal Guest",
        "pass_guest_meta": "Reserved Entry: 2 Guests • Bhinmal, Dist. Jalore (Raj.)",
        "pass_quote": "\"Your presence is the most auspicious gift on our sacred union.\"",
        "pass_print_btn": "<i class=\"fas fa-print\"></i> Print / Save Royal Pass",
        "reopen_btn_title": "Re-open Royal Envelope",
        "music_btn_title": "Royal Sitar & Shehnai Music",
        "lang_btn_title": "हिन्दी में अनुवाद करें"
    },
    "hi": {
        "peeking_invocation": "|| श्री गणेशाय नमः ||",
        "peeking_couple": "कानाराम एवं रिंकु",
        "peeking_tag": "शुभ विवाह निमंत्रण",
        "flap_calligraphy": "सादर आमंत्रण",
        "seal_tap_badge": "खोलने के लिए स्पर्श करें",
        "open_prompt_text": "खोलने के लिए यहाँ स्पर्श करें...",
        "shree_ganesh": "|| श्री सुन्धा माताजी नमः || • || श्री गणेशाय नमः ||<br>|| श्री उज्जैनी वीर भोमाजी || • || श्री क्षेत्रपाल नमः ||",
        "hero_subtitle": "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।<br>निर्विघ्नं कुरु मे देवः सर्वकार्येषु सर्वदा॥",
        "bride_name": "कानाराम (कृष्णा)",
        "couple_connector": "संग",
        "groom_name": "रिंकु कुमारी",
        "hero_tag": "मंगल परिणयोत्सव बंधन<br>मंगलवार, १६ फरवरी २०२७<br>भीनमाल, जालोर (राज.)",
        "blessing_lead": "श्री कुलदेवी सुन्धा माताजी की असीम कृपा से",
        "grandparents_names": "श्रीमती भमरी देवी धर्मपत्नी स्व. श्री टीलारामजी गोयल",
        "grandparents_request": "अपने सुपौत्र के मंगल परिणयोत्सव बंधन (विक्रम संवत २०८३ मिति माघ सुदी १०, दिनांक १६ फरवरी २०२७, मंगलवार) के इस शुभ मांगलिक अवसर पर आप सपरिवार पधारकर वर-वधु को शुभ आशीर्वाद प्रदान कर हमें अनुग्रहित करें।",
        "cand_groom": "कानाराम (कृष्णा)",
        "cand_bride": "रिंकु कुमारी",
        "groom_relation": "सुपुत्र",
        "groom_parents": "श्रीमती गुड़िया देवी एवं<br>श्री पारसमलजी गोयल",
        "bride_relation": "सुपुत्री",
        "bride_parents": "श्रीमती जसवंती देवी एवं<br>श्री सुरेशजी ढेलरिया-चौहान",
        "romantic_quote": "<span class=\"drop-cap\">दो</span> हृदय, दो परिवार, एक सुंदर मंगलमय परिणय। हमारे इस पावन उत्सव में सम्मिलित होकर नवयुगल को अपना स्नेहाशीर्वाद प्रदान करें एवं इस पावन प्रसंग को अविस्मरणीय बनाएं।",
        "scratch_title": "शाही शुभ मुहूर्त",
        "scratch_instructions": "<span>✨</span> शुभ विवाह तिथि देखने के लिए प्रत्येक स्वर्णिम हृदय को स्क्रैच करें <span>✨</span>",
        "heart_lbl_0": "दिन",
        "heart_lbl_1": "फरवरी",
        "heart_lbl_2": "२०२७",
        "scratch_reveal_all": "सब दिखाएं",
        "scratch_again": "पुनः स्क्रैच करें",
        "countdown_title": "मांगलिक कार्यक्रम प्रारम्भ होने में शेष समय",
        "countdown_days": "दिन",
        "countdown_hours": "घंटे",
        "countdown_minutes": "मिनट",
        "countdown_seconds": "सेकंड",
        "itinerary_title": "मांगलिक कार्यक्रम",
        "itinerary_tagline": "विवाह उत्सव के पावन एवं मंगलमय प्रसंग",
        "tour_play": "यात्रा देखें",
        "tour_pause": "विराम",
        "event_1_badge": "प्रसंग १ • रविवार, १४ फरवरी २०२७",
        "event_1_title": "विनायक पूजन",
        "event_1_time": "<i class=\"far fa-clock\"></i> प्रातः ९:०० बजे",
        "event_1_venue": "<i class=\"fas fa-map-marker-alt\"></i> मेडी हॉस्पीटल के सामने, M.P. रोड, भीनमाल",
        "event_2_badge": "प्रसंग २ • रविवार, १४ फरवरी २०२७",
        "event_2_title": "हल्दी रस्म",
        "event_2_time": "<i class=\"far fa-clock\"></i> सायं ४:०० बजे",
        "event_2_venue": "<i class=\"fas fa-map-marker-alt\"></i> मेडी हॉस्पीटल के सामने, M.P. रोड, भीनमाल",
        "event_3_badge": "प्रसंग ३ • सोमवार, १५ फरवरी २०२७",
        "event_3_title": "बन्दौली",
        "event_3_time": "<i class=\"far fa-clock\"></i> रात्रि ८:०० बजे",
        "event_3_venue": "<i class=\"fas fa-map-marker-alt\"></i> मेडी हॉस्पीटल के सामने, M.P. रोड, भीनमाल",
        "event_4_badge": "प्रसंग ४ • मंगलवार, १६ फरवरी २०२७",
        "event_4_title": "बारात प्रस्थान",
        "event_4_time": "<i class=\"far fa-clock\"></i> दोपहर १२:०० बजे",
        "event_4_venue": "<i class=\"fas fa-map-marker-alt\"></i> बस द्वारा उम्मेदाबाद (श्रीमान् सुरेशजी ढेलरिया-चौहान)",
        "event_5_badge": "प्रसंग ५ • मंगलवार, १६ फरवरी २०२७ • शुभ विवाह",
        "event_5_title": "हस्तमिलाप",
        "event_5_time": "<i class=\"far fa-clock\"></i> सायं - गोधुलिक वेला",
        "event_5_venue": "<i class=\"fas fa-map-marker-alt\"></i> उम्मेदाबाद (श्रीमान् सुरेशजी पुत्र स्व. श्री बसनारामजी ढेलरिया-चौहान के निवास)",
        "event_6_badge": "प्रसंग ६ • बुधवार, १७ फरवरी २०२७ • प्रीतिभोज",
        "event_6_title": "आशीर्वाद समारोह एवं प्रतिभोज",
        "event_6_time": "<i class=\"far fa-clock\"></i> शाम ०८:०० बजे से आपके आगमन तक",
        "event_6_venue": "<i class=\"fas fa-map-marker-alt\"></i> जीनगर न्याति नोहरा, फाफरियाँ हनुमानजी, M.P. रोड, भीनमाल",
        "cal_google": "<i class=\"fab fa-google\"></i> गूगल कैलेंडर",
        "cal_apple": "<i class=\"fas fa-calendar-plus\"></i> एप्पल / आउटलुक",
        "family_title": "गोयल परिवार",
        "family_sub": "स्नेह एवं शुभाशीर्वाद सहित",
        "pill_swagatkarta": "स्वागतकर्ता",
        "swagat_1": "श्रीमती गीता देवी – श्री मदनलालजी",
        "swagat_2": "श्रीमती गुड़िया देवी – श्री पारसमलजी",
        "swagat_3": "श्रीमती गीता देवी – श्री नटवरलालजी",
        "swagat_4": "श्रीमती सुकी देवी – श्री रमेश कुमारजी",
        "pill_jamai": "जमाई पक्ष",
        "jamai_1": "श्रीमती पुरकी देवी – हंसाराम परमार",
        "jamai_2": "श्रीमती दाड़मी देवी – स्व. भैरारामजी चितारा",
        "jamai_3": "श्रीमती मीना देवी – चम्पालालजी सोलंकी",
        "jamai_4": "श्रीमती डिम्पल कुमारी – अरविन्द कुमारजी सोलंकी",
        "pill_nanihal": "ननिहाल पक्ष",
        "nanihal_text": "स्व. पारसमलजी, भंवरलाल जी, गणपत जी, कालुराम जी, मुलाराम जी, लालाराम जी, मुकेश कुमारजी, अरविन्द कुमारजी, महेन्द्र कुमार, अशोक कुमार, राजु, राजकमल, जितु, राकेश, रणजीत, सुनिल, मनिष, हितेश, चिन्टू, सतीश, भरत",
        "pill_sadu": "साडू पक्ष",
        "sadu_1": "दरिया देवी – घनश्याम जी नाडोला, सायला",
        "sadu_2": "कमिया देवी – जगदीश जी सोलंकी, बालवाड़ा",
        "sadu_3": "विमला देवी – चम्पालालजी परमार, भीनमाल",
        "pill_bhanej": "भाणेज पक्ष",
        "bhanej_1": "संजय परमार",
        "bhanej_2": "जितेन्द्र चितारा",
        "bhanej_3": "कमलेश परमार",
        "bhanej_4": "मुकेश चितारा",
        "pill_vishesh_aagrah": "विशेष आग्रह",
        "aagrah_1": "प्रदीप गोयल",
        "aagrah_2": "मोन्टू गोयल",
        "aagrah_3": "निलम (निलू)",
        "aagrah_4": "पूजा कुमारी",
        "pill_vishesh_prarthi": "विशेष प्रार्थी",
        "prarthi_1": "१. पूजा देवी – राजेश कुमार",
        "prarthi_2": "२. विक्रम कुमार गोयल",
        "prarthi_3": "३. प्रदीप कुमार गोयल",
        "prarthi_4": "४. रवि कुमार गोयल",
        "prarthi_5": "५. कैलाश कुमार गोयल",
        "prarthi_6": "६. मोन्टू कुमार गोयल",
        "prarthi_7": "७. प्रमोद कुमार गोयल",
        "pill_sweet_req": "मीठी मनुहार",
        "sweet_req_quote": "\"हल्दी है चंदन है, रिश्तों का बंधन है, मेरे भाई की शादी में आपका अभिनंदन है :-\"",
        "sweet_req_text": "निलम (निलू), पूजा, प्रिंस, कार्तिक, विराट, डोली, राहुल, हिमांशु, खुशी, वंश, दिव्यांश, लक्षिता, पियु, प्राक्षी",
        "pill_darshan": "दर्शनाभिलाषी",
        "darshan_text": "बाबुलालजी, शांतिलाल जी, कांतिलालजी, मदनलाल, सुरेश कुमार, पारसमल, मगन लाल, जगदीश कुमार, नटवरलाल, धर्मेन्द्र कुमार, रमेश कुमार, विनोद कुमार, जितेन्द्र कुमार, अम्बालाल, विष्णु कुमार, रतनलाल, मुकेश, कृष्ण, प्रदीप कुमार, मनोज, अरविन्द, नवीन, महावीर, राजेश कुमार, विक्रम कुमार, प्रदीप कुमार, रवि कुमार, कैलाश कुमार, मोन्टू, प्रमोद कुमार, प्रिंस, कार्तिक एवं समस्त गोयल परिवार।",
        "baraat_note": "नोट :- बारात उम्मेदाबाद निवासी श्रीमान् सुरेशजी पुत्र स्व. श्री बसनारामजी ढेलरिया-चौहान के यहां बस द्वारा जायेगी।",
        "venue_section_title": "शुभ विवाह स्थल एवं प्रतिभोज",
        "venue_name": "गोयल निवास एवं जीनगर न्याति नोहरा",
        "venue_location": "<i class=\"fas fa-map-marker-alt\" style=\"color: var(--secondary-color);\"></i> मेडी हॉस्पीटल के सामने, M.P. रोड, भीनमाल, जिला - जालोर (राज.)",
        "venue_desc": "<strong>शुभ विवाह स्थल / निमंत्रक:</strong> श्री पारसमल पुत्र स्व. श्री टीलारामजी गोयल, मेडी हॉस्पीटल के सामने, M.P. रोड, भीनमाल, जिला - जालोर (राज.)।<br><br><strong>आशीर्वाद समारोह एवं प्रतिभोज (१७ फरवरी २०२७, शाम ०८:०० बजे):</strong> जीनगर न्याति नोहरा, फाफरियाँ हनुमानजी, M.P. रोड, भीनमाल।<br><br><strong>मो.:</strong> 9413746898, 9887251453, 9462329335",
        "venue_map_btn": "<i class=\"fas fa-location-arrow\"></i> गूगल मैप्स पर रास्ता देखें",
        "nimantrak_label": "निमंत्रक",
        "nimantrak_name": "श्री पारसमल पुत्र स्व. श्री टीलारामजी गोयल",
        "nimantrak_address": "मेडी हॉस्पीटल के सामने, M.P. रोड, भीनमाल, जिला - जालोर (राज.)",
        "blessing_author": "गोयल एवं ढेलरिया-चौहान परिवार",
        "blessing_text": "\"गोयल परिवार आपका हार्दिक स्वागत करता है! विनीत भाव से, हम अपने परिवार के इस पावन उत्सव में आपका स्वागत करने हेतु प्रतीक्षारत हैं।\"",
        "footer_text": "कानाराम (कृष्णा) एवं रिंकु कुमारी के लिए अनंत प्रेम से समर्पित",
        "footer_tagline": "#कानारामसंगरिंकु",
        "royal_pass_header": "शाही प्रवेश पत्र (पास)",
        "royal_pass_sub": "कानाराम एवं रिंकु शाही विवाह",
        "pass_guest_name": "सम्मानित अतिथि",
        "pass_guest_meta": "आरक्षित प्रवेश: २ अतिथि • भीनमाल, जिला - जालोर (राज.)",
        "pass_quote": "\"इस पावन परिणय पर आपकी गरिमामयी उपस्थिति ही हमारे लिए सबसे अनमोल उपहार है।\"",
        "pass_print_btn": "<i class=\"fas fa-print\"></i> शाही पास प्रिंट / सेव करें",
        "reopen_btn_title": "शाही लिफाफा पुनः खोलें",
        "music_btn_title": "शहनाई संगीत चालू / बंद",
        "lang_btn_title": "Switch to English"
    }
};

let currentLanguage = 'en';

function setLanguage(lang, smooth = true) {
    if (!ROYAL_TRANSLATIONS[lang]) return;
    currentLanguage = lang;

    document.documentElement.lang = lang;

    if (lang === 'hi') {
        document.body.classList.add('lang-hindi');
    } else {
        document.body.classList.remove('lang-hindi');
    }

    // Update Top Language Switcher Pill
    const btnEn = document.getElementById('lang-pill-en');
    const btnHi = document.getElementById('lang-pill-hi');
    if (btnEn && btnHi) {
        if (lang === 'hi') {
            btnEn.classList.remove('active');
            btnHi.classList.add('active');
        } else {
            btnEn.classList.add('active');
            btnHi.classList.remove('active');
        }
    }

    // Update Floating Dock Button
    const dockLangIcon = document.getElementById('dockLangIcon');
    const dockLangBtn = document.getElementById('lang-dock-btn');
    if (dockLangIcon) {
        dockLangIcon.textContent = lang === 'hi' ? 'EN' : 'अ';
    }
    if (dockLangBtn) {
        dockLangBtn.title = lang === 'hi' ? 'Switch to English' : 'हिन्दी में अनुवाद करें';
    }

    // Update all elements with data-i18n
    const transElements = document.querySelectorAll('[data-i18n]');
    transElements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (ROYAL_TRANSLATIONS[lang] && ROYAL_TRANSLATIONS[lang][key]) {
            el.innerHTML = ROYAL_TRANSLATIONS[lang][key];
        }
    });

    // Update button tooltips & attributes
    const reopenBtn = document.getElementById('reopen-envelope-btn');
    if (reopenBtn && ROYAL_TRANSLATIONS[lang]['reopen_btn_title']) {
        reopenBtn.title = ROYAL_TRANSLATIONS[lang]['reopen_btn_title'];
    }
    const musicBtn = document.getElementById('music-dock-btn');
    if (musicBtn && ROYAL_TRANSLATIONS[lang]['music_btn_title']) {
        musicBtn.title = ROYAL_TRANSLATIONS[lang]['music_btn_title'];
    }

    // Save language preference in LocalStorage
    try {
        localStorage.setItem('goyal_invitation_lang', lang);
    } catch (e) { }
}

function toggleLanguage() {
    const nextLang = currentLanguage === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
}

// Initialize language from URL (?lang=hi) or LocalStorage
(function initRoyalLanguage() {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        const savedLang = localStorage.getItem('goyal_invitation_lang');
        const initialLang = (langParam === 'hi' || (!langParam && savedLang === 'hi')) ? 'hi' : 'en';
        if (initialLang === 'hi') {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => setLanguage('hi', false));
            } else {
                setLanguage('hi', false);
            }
        }
    } catch (e) { }
})();
