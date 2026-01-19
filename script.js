// --- CONFIG ---
const startDate = new Date('2025-11-05T00:00:00');
let hasSeenLetter = false;

// --- TIME & CLOCK ---
function updateTime() {
    const now = new Date();
    
    // 1. Clock (iPhone Style)
    document.getElementById('iphone-clock').innerText = now.toLocaleTimeString('th-TH', {hour: '2-digit', minute:'2-digit'});
    
    // 2. Date
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    document.getElementById('iphone-date').innerText = now.toLocaleDateString('en-US', options);

    // 3. Timer (Relationship)
    const diff = now - startDate;
    if (diff >= 0) {
        document.getElementById('d').innerText = Math.floor(diff / 86400000);
        document.getElementById('h').innerText = Math.floor((diff % 86400000) / 3600000).toString().padStart(2, '0');
        document.getElementById('m').innerText = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
        document.getElementById('s').innerText = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
    }
}
setInterval(updateTime, 1000);
updateTime();

// --- UNLOCK ---
function unlockApp() {
    const bgm = document.getElementById('bgm');
    if(bgm.paused) { bgm.play().catch(()=>{}); document.querySelector('.music-fab').innerHTML = '<i class="fas fa-volume-up"></i>'; }
    
    document.getElementById('lock-screen').classList.add('unlocked');
    navTo('story');
}

function lockApp() {
    document.getElementById('lock-screen').classList.remove('unlocked');
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active-link'));
}

// --- NAV ---
function navTo(pageId) {
    // Update Icon
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active-link'));
    const btn = document.getElementById(`nav-${pageId}`);
    if(btn) btn.classList.add('active-link');

    // Switch Page
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.remove('active');
        sec.style.opacity = '0';
        sec.style.transform = 'scale(0.95)';
    });

    const target = document.getElementById(pageId);
    setTimeout(() => {
        target.classList.add('active');
        target.style.opacity = '1';
        target.style.transform = 'scale(1)';
        if(pageId === 'story') handleStoryPage();
        if(pageId === 'gallery') updateCarousel();
    }, 300);
}

// --- STORY ---
function handleStoryPage() {
    const overlay = document.getElementById('letter-overlay');
    const content = document.getElementById('story-content');

    if (!hasSeenLetter) {
        content.classList.remove('reveal');
        overlay.classList.add('show');
    } else {
        overlay.classList.remove('show');
        content.classList.add('reveal');
    }
}

function closeLetter() {
    document.getElementById('letter-overlay').classList.remove('show');
    hasSeenLetter = true;
    setTimeout(() => document.getElementById('story-content').classList.add('reveal'), 400);
}

// --- GALLERY ---
let carouselIndex = 2; const totalItems = 5;
function updateCarousel() {
    const items = document.querySelectorAll('.c-item');
    items.forEach((item, i) => {
        let offset = i - carouselIndex;
        let zIndex = 10 - Math.abs(offset);
        let opacity = Math.abs(offset) > 2 ? 0 : (offset === 0 ? 1 : 0.6);
        let scale = offset === 0 ? 1 : 0.8;
        let rotateY = offset * -25;
        let translateX = offset * 130;

        item.style.transform = `translateX(${translateX}px) translateZ(${offset === 0 ? 0 : -100}px) rotateY(${rotateY}deg) scale(${scale})`;
        item.style.zIndex = zIndex;
        item.style.opacity = opacity;
    });
}
function nextItem() { if(carouselIndex < totalItems-1) { carouselIndex++; updateCarousel(); } }
function prevItem() { if(carouselIndex > 0) { carouselIndex--; updateCarousel(); } }
function selectItem(i) { carouselIndex = i; updateCarousel(); }

// --- GAME ---
function checkPass() {
    const p = document.getElementById('passcode').value;
    if(p === '051168') {
        document.getElementById('game-level-1').style.display = 'none';
        document.getElementById('game-reward').style.display = 'block';
    } else {
        document.getElementById('game-msg-1').innerText = "Wrong Passcode!";
    }
}

function toggleMusic() {
    const bgm = document.getElementById('bgm');
    const fab = document.querySelector('.music-fab');
    if(bgm.paused) { bgm.play(); fab.innerHTML = '<i class="fas fa-volume-up"></i>'; }
    else { bgm.pause(); fab.innerHTML = '<i class="fas fa-volume-mute"></i>'; }
}