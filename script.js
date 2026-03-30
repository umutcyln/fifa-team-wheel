const teams = [
    // --- GÜÇLÜ KULÜPLER (isNational: false, isHardcore: false) ---
    { name: "Manchester City", logo: "takim/mcity.png", isNational: false, isHardcore: false },
    { name: "Arsenal", logo: "takim/arsenal.png", isNational: false, isHardcore: false },
    { name: "Liverpool", logo: "takim/liverpool.png", isNational: false, isHardcore: false },
    { name: "Manchester United", logo: "takim/menu.png", isNational: false, isHardcore: false },
    { name: "Chelsea", logo: "takim/chelsea.png", isNational: false, isHardcore: false },
    { name: "Tottenham", logo: "takim/tottenham.png", isNational: false, isHardcore: false },
    { name: "Newcastle Utd", logo: "takim/newcastle.png", isNational: false, isHardcore: false },
    { name: "Real Madrid", logo: "takim/realm.png", isNational: false, isHardcore: false },
    { name: "Barcelona", logo: "takim/barca.png", isNational: false, isHardcore: false },
    { name: "Atletico Madrid", logo: "takim/atletico.png", scale: 1.6, isNational: false, isHardcore: false },
    { name: "Inter", logo: "takim/inter.png", isNational: false, isHardcore: false },
    { name: "Juventus", logo: "takim/juventus.png", scale: 1.6, isNational: false, isHardcore: false },
    { name: "AC Milan", logo: "takim/milan.png", isNational: false, isHardcore: false },
    { name: "Napoli", logo: "takim/napoli.png", isNational: false, isHardcore: false },
    { name: "Bayern Munich", logo: "takim/bayern.png", isNational: false, isHardcore: false },
    { name: "Borussia Dortmund", logo: "takim/dortmund.png", isNational: false, isHardcore: false },
    { name: "Bayer Leverkusen", logo: "takim/leverkusen.png", isNational: false, isHardcore: false },
    { name: "Paris SG", logo: "takim/psg.png", isNational: false, isHardcore: false },

    // --- HARDCORE KULÜPLER (isNational: false, isHardcore: true) ---
    { name: "Roma", logo: "takim/roma.png", isNational: false, isHardcore: true },
    { name: "Benfica", logo: "takim/benfica.png", isNational: false, isHardcore: true },
    { name: "Sporting", logo: "takim/sporting.png", scale: 1.2, isNational: false, isHardcore: true },
    { name: "Inter Miami", logo: "takim/Inter_Miami.png", isNational: false, isHardcore: true },
    { name: "Al Nassr", logo: "takim/Al-Nassr.png", scale: 1.2, isNational: false, isHardcore: true },
    { name: "Al Hilal", logo: "takim/Al_Hilal.png", isNational: false, isHardcore: true },
    { name: "Galatasaray", logo: "takim/gala.png", isNational: false, isHardcore: true },
    { name: "Fenerbahçe", logo: "takim/fener.png", isNational: false, isHardcore: true },
    { name: "Beşiktaş", logo: "takim/besiktas.png", scale: 1.1, isNational: false, isHardcore: true },
    { name: "Sevilla", logo: "takim/sevilla.png", isNational: false, isHardcore: true },
    { name: "Aston Villa", logo: "takim/Aston_Villa.png", isNational: false, isHardcore: true },
    { name: "RB Leipzig", logo: "takim/leipzig.png", scale: 1.5, isNational: false, isHardcore: true },

    // --- MİLLİ TAKIMLAR (isNational: true, isHardcore: false) ---
    { name: "İngiltere", logo: "ulke/eng.png", scale: 1.3, isNational: true, isHardcore: false },
    { name: "Fransa", logo: "ulke/fransa.webp", scale: 1.3, isNational: true, isHardcore: false },
    { name: "Arjantin", logo: "ulke/arjantin.png", scale: 1.3, isNational: true, isHardcore: false },
    { name: "Portekiz", logo: "ulke/portekiz.png", scale: 1.3, isNational: true, isHardcore: false },
    { name: "İtalya", logo: "ulke/ıtaly.svg", scale: 1.3, isNational: true, isHardcore: false },
    { name: "İspanya", logo: "ulke/spain.webp",scale: 1.3, isNational: true, isHardcore: false },
    { name: "Almanya", logo: "ulke/almanya.png", scale: 1.3, isNational: true, isHardcore: false },
    { name: "Belçika", logo: "ulke/belgium.png", scale: 1.1, isNational: true, isHardcore: false },
    { name: "Hollanda", logo: "ulke/hollanda.webp", scale: 1.3, isNational: true, isHardcore: false },
    { name: "Hırvatistan", logo: "ulke/hırvat.png",scale: 1.5, isNational: true, isHardcore: false },
    { name: "Norveç", logo: "ulke/norway.png", scale: 1.3, isNational: true, isHardcore: false },
    { name: "İsveç", logo: "ulke/sweden.png", scale: 1.3, isNational: true, isHardcore: false },
    { name: "Polonya", logo: "ulke/poland.svg", scale: 1.5, isNational: true, isHardcore: false },
    { name: "Fas", logo: "ulke/fas.png", scale: 1.3, isNational: true, isHardcore: false },
    { name: "Danimarka", logo: "ulke/danimarka.png", scale: 1.3, isNational: true, isHardcore: false }
];

// Uygulama Durumu
let isNationalMode = false;
let recentTeams = []; // Seçilen takımların hafızası (2 Tur Boşluk Kuralı)

// HTML Elementleri
const btn = document.getElementById('spinButton');
const slot1 = document.getElementById('slot1');
const slot2 = document.getElementById('slot2');
const hc1Toggle = document.getElementById('hcSlot1');
const hc2Toggle = document.getElementById('hcSlot2');
const modeClubsBtn = document.getElementById('modeClubs');
const modeNationalBtn = document.getElementById('modeNational');
const mainTitle = document.getElementById('mainTitle');
const hcToggles = document.querySelectorAll('.hc-toggle');

// Sesler
const spinSound = new Audio('spin.mp3'); 
const resultSound = new Audio('result.mp3'); 
spinSound.loop = true; 

function switchMode(national) {
    isNationalMode = national;
    recentTeams = []; // Mod değişince hafızayı sıfırla
    
    if (national) {
        modeNationalBtn.classList.add('active');
        modeClubsBtn.classList.remove('active');
        mainTitle.textContent = "MİLLİ TAKIMLAR EŞLEŞTİRMESİ";
        hcToggles.forEach(toggle => toggle.classList.add('hidden'));
    } else {
        modeClubsBtn.classList.add('active');
        modeNationalBtn.classList.remove('active');
        mainTitle.textContent = "KULÜPLER EŞLEŞTİRMESİ";
        hcToggles.forEach(toggle => toggle.classList.remove('hidden'));
    }

    hc1Toggle.checked = false;
    hc2Toggle.checked = false;
    slot1.classList.remove('finalized');
    slot2.classList.remove('finalized');
    slot1.innerHTML = "?";
    slot2.innerHTML = "?";
}

modeClubsBtn.addEventListener('click', () => switchMode(false));
modeNationalBtn.addEventListener('click', () => switchMode(true));

function getFilteredPool(wantsNational, isThisHC, isOtherHC) {
    let basePool = teams.filter(t => t.isNational === wantsNational);
    
    if (wantsNational) return basePool;
    
    if (isThisHC) {
        return basePool.filter(t => t.isHardcore === true);
    } else {
        return isOtherHC ? basePool.filter(t => t.isHardcore === false) : basePool;
    }
}

// Çarkı Çevir
btn.addEventListener('click', () => {
    btn.disabled = true;
    slot1.classList.remove('finalized');
    slot2.classList.remove('finalized');
    spinSound.currentTime = 0; 
    spinSound.play().catch(e => console.log("Ses hatası")); 

    const hc1 = hc1Toggle.checked;
    const hc2 = hc2Toggle.checked;

    const pool1 = getFilteredPool(isNationalMode, hc1, hc2);
    const pool2 = getFilteredPool(isNationalMode, hc2, hc1);

    let spinCount = 0;
    const maxSpins = 20; 
    const spinSpeed = 100; 

    const spinInterval = setInterval(() => {
        let random1 = pool1[Math.floor(Math.random() * pool1.length)];
        let random2 = pool2[Math.floor(Math.random() * pool2.length)];

        slot1.innerHTML = `<img src="${random1.logo}" alt="logo" style="transform: scale(${random1.scale || 1});"><span>${random1.name}</span>`;
        slot2.innerHTML = `<img src="${random2.logo}" alt="logo" style="transform: scale(${random2.scale || 1});"><span>${random2.name}</span>`;
        
        spinCount++;

        if (spinCount >= maxSpins) {
            clearInterval(spinInterval);
            setFinalTeams(pool1, pool2);
            btn.disabled = false;
        }
    }, spinSpeed);
});

// ZEKİ SEÇİM VE HAFIZA FONKSİYONU
function setFinalTeams(pool1, pool2) {
    spinSound.pause();
    resultSound.currentTime = 0; 
    resultSound.play().catch(e => console.log("Ses hatası")); 

    // 1. Yasaklı olmayanları filtrele
    let filteredPool1 = pool1.filter(t => !recentTeams.includes(t.name));
    if (filteredPool1.length === 0) filteredPool1 = pool1; // Koruma

    let t1 = filteredPool1[Math.floor(Math.random() * filteredPool1.length)];
    
    // 2. İkinci takım seçimi (Aynı isim olmasın VE yasaklı olmasın)
    let filteredPool2 = pool2.filter(t => t.name !== t1.name && !recentTeams.includes(t.name));
    if (filteredPool2.length === 0) filteredPool2 = pool2.filter(t => t.name !== t1.name);
    
    let t2 = filteredPool2[Math.floor(Math.random() * filteredPool2.length)];
    
    // 3. Hafızayı güncelle (Son 2 tur = 4 takım)
    recentTeams.push(t1.name, t2.name);
    if (recentTeams.length > 4) {
        recentTeams.splice(0, 2); // En eski 2 takımı (bir önceki turu) sil
    }

    slot1.innerHTML = `<img src="${t1.logo}" alt="logo" style="transform: scale(${t1.scale || 1});"><span>${t1.name}</span>`;
    slot2.innerHTML = `<img src="${t2.logo}" alt="logo" style="transform: scale(${t2.scale || 1});"><span>${t2.name}</span>`;

    slot1.classList.add('finalized');
    slot2.classList.add('finalized');
    
    console.log("Karantinadaki Takımlar:", recentTeams);
}