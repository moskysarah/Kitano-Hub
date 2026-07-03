// --- CONFIGURATION ---
const USER_NAME = "Sarah"; // Ton prénom personnalisé

// Liste de tes fichiers dans le dossier assets/ avec leur libellé correspondant
const mangaImages = [
    { name: "Demon slider", file: "assets/raf.jpg" },
    { name: "Hisaka", file: "assets/hisaka.jpg" },
    { name: "Geto Suguru", file: "assets/geto.jpg" },
    { name: "Jujunsu", file: "assets/.sangoku" },
    { name: "Isabella", file: "assets/isabella.jpg" }


   // { name: "Konan", file: "assets/konan.jpg" },
    //{ name: "Gara", file: "assets/gara.jpg" },
    //{ name: "Gojo", file: "assets/gojo.jpg" }
    
    
    // Tu peux rajouter tes autres images ici au même format
];

let currentImageIndex = 0;

const encouragements = {
    matin: [
        "Le monde appartient à ceux qui codent tôt. Force à toi !",
        "Une nouvelle journée pour concevoir quelque chose d'incroyable.",
        "Reste focus. Ta discipline d'aujourd'hui construit ton succès de demain."
    ],
    apresmidi: [
        "Garde le cap, la session est productive !",
        "Un problème de code ? Respire, décompose, résous.",
        "Tu avances bien. N'oublie pas de t'hydrater."
    ],
    soir: [
        "Belle journée. Pense à documenter tes victoires.",
        "Le repos fait aussi partie du travail de l'ingénieur.",
        "Prends du recul sur ce que tu as accompli aujourd'hui."
    ]
};

const questionsRituelles = {
    matin: "Quel est ton objectif majeur et prioritaire ce matin ?",
    apresmidi: "Qu'as-tu mangé de bon et sain pour ce midi ? Apporte de l'énergie !",
    soir: "Qu'as-tu accompli de beau aujourd'hui dont tu es fier ?"
};

const cyberDevAlerts = [
    { type: "cyber", text: "Faille Zero-Day détectée sur un package NPM majeur. Mettez à jour vos dépendances !" },
    { type: "dev", text: "CSS Masonry arrive nativement dans les navigateurs. Plus besoin de JS !" },
    { type: "cyber", text: "Campagne de Phishing ciblant les développeurs via de fausses offres de job sur GitHub." },
    { type: "dev", text: "Sortie de la nouvelle version majeure de ton framework favori. Performances x2." }
];

let timerInterval = null;
let timeLeft = 25 * 60; 
let isTimerRunning = false;

const mangaTracks = {
    naruto: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    onepiece: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    ghibli: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    dbz: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    snk: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
};

// --- ROTATION DYNAMIQUE DES IMAGES (MOMENTUM STYLE) ---
function updateDynamicBackground() {
    if (mangaImages.length === 0) return;

    const currentManga = mangaImages[currentImageIndex];
    
    const sliderImg = document.getElementById("manga-slide-img");
    const sliderLabel = document.getElementById("manga-slide-label");

    // Étape 1 : Pré-chargement propre de l'image en mémoire pour éviter le flash
    const imgPreloader = new Image();
    imgPreloader.src = currentManga.file;
    
    imgPreloader.onload = function() {
        // Appliquer au fond d'écran du body
        document.body.style.backgroundImage = `url('${currentManga.file}')`;
        
        // Mettre à jour l'image du slider au centre et son texte
        if (sliderImg) sliderImg.src = currentManga.file;
        if (sliderLabel) sliderLabel.innerText = currentManga.name;
        
        // Passer à l'index suivant pour les prochaines 5 minutes
        currentImageIndex = (currentImageIndex + 1) % mangaImages.length;
    };
}

// --- INITIALISATION GENERALE ---
document.addEventListener("DOMContentLoaded", () => {
    // Premier lancement de l'image de fond
    updateDynamicBackground();
    
    // Changement de l'image AUTOMATIQUE TOUTES LES 5 MINUTES (5 * 60 * 1000 ms)
    setInterval(updateDynamicBackground, 5 * 60 * 1000);

    updateClockAndGreeting();
    setInterval(updateClockAndGreeting, 1000);
    
    setupRituals();
    loadTodos();
    loadProjects();
    loadTechFeed();

    // Event Listeners
    const btnTodo = document.getElementById("btn-add-todo");
    if (btnTodo) btnTodo.addEventListener("click", addTodo);

    const btnProject = document.getElementById("btn-add-project");
    if (btnProject) btnProject.addEventListener("click", addProject);

    const btnRitual = document.getElementById("btn-save-ritual");
    if (btnRitual) btnRitual.addEventListener("click", saveRitualResponse);

    const durationSelect = document.getElementById("timer-duration");
    const startBtn = document.getElementById("btn-start-timer");
    const resetBtn = document.getElementById("btn-reset-timer");

    if (durationSelect) {
        durationSelect.addEventListener("change", () => {
            if (!isTimerRunning) {
                timeLeft = parseInt(durationSelect.value) * 60;
                updateTimerDisplay();
            }
        });
    }

    if (startBtn) {
        startBtn.addEventListener("click", () => {
            if (isTimerRunning) {
                pauseTimer();
            } else {
                startTimer();
            }
        });
    }

    if (resetBtn) resetBtn.addEventListener("click", resetTimer);

    const sidePanel = document.getElementById("side-panel");
    const openBtn = document.getElementById("toggle-panel-btn");
    const closeBtn = document.getElementById("close-panel-btn");
    const container = document.querySelector(".container");

    if (openBtn && sidePanel) {
        openBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            sidePanel.classList.add("open");
        });
    }

    if (closeBtn && sidePanel) {
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            sidePanel.classList.remove("open");
        });
    }

    if (container && sidePanel) {
        container.addEventListener("click", (e) => {
            if (sidePanel.classList.contains("open") && !sidePanel.contains(e.target)) {
                sidePanel.classList.remove("open");
            }
        });
    }
});

// --- LOGIQUE DU CHRONOMETRE ---
function updateTimerDisplay() {
    const timerTime = document.getElementById("timer-time");
    if (!timerTime) return;
    const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const seconds = (timeLeft % 60).toString().padStart(2, '0');
    timerTime.innerText = `${minutes}:${seconds}`;
}

function startTimer() {
    const startBtn = document.getElementById("btn-start-timer");
    const soundSelect = document.getElementById("manga-sound") ? document.getElementById("manga-sound").value : "none";
    const audioPlayer = document.getElementById("audio-player");

    isTimerRunning = true;
    if (startBtn) {
        startBtn.innerText = "Pause";
        startBtn.style.background = "#ef4444";
    }

    if (soundSelect !== "none" && audioPlayer && audioPlayer.paused) {
        audioPlayer.src = mangaTracks[soundSelect];
        audioPlayer.play().catch(err => console.log("L'audio n'a pas pu se lancer :", err));
    }

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            endTimerSession();
        }
    }, 1000);
}

function pauseTimer() {
    const startBtn = document.getElementById("btn-start-timer");
    const audioPlayer = document.getElementById("audio-player");

    isTimerRunning = false;
    if (startBtn) {
        startBtn.innerText = "Reprendre";
        startBtn.style.background = "var(--accent)";
    }
    
    clearInterval(timerInterval);
    if (audioPlayer) audioPlayer.pause();
}

function resetTimer() {
    const durationSelect = document.getElementById("timer-duration");
    const audioPlayer = document.getElementById("audio-player");
    
    pauseTimer();
    const startBtn = document.getElementById("btn-start-timer");
    if (startBtn) startBtn.innerText = "Démarrer";
    
    timeLeft = durationSelect ? parseInt(durationSelect.value) * 60 : 25 * 60;
    updateTimerDisplay();
    if (audioPlayer) audioPlayer.currentTime = 0;
}

function endTimerSession() {
    const audioPlayer = document.getElementById("audio-player");
    resetTimer();
    if (audioPlayer) audioPlayer.pause();

    if (Notification.permission === "granted") {
        showChromeNotification();
    } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                showChromeNotification();
            }
        });
    }
}

function showChromeNotification() {
    new Notification("Session Focus Terminée ! 🎉", {
        body: "Félicitations Sarah, ton temps de travail est écoulé. Prends une pause bien méritée !",
        icon: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100"
    });
}

// --- HORLOGE, DATE & SALUTATIONS ---
function updateClockAndGreeting() {
    const clockEl = document.getElementById("clock");
    const dateEl = document.getElementById("date-string");
    const greetingElement = document.getElementById("greeting");
    
    if (!clockEl || !dateEl || !greetingElement) return;

    const now = new Date();
    let hours = now.getHours().toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    clockEl.innerText = `${hours}:${minutes}`;

    clockEl.classList.remove("manga-tick");
    void clockEl.offsetWidth;
    clockEl.classList.add("manga-tick");

    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    dateEl.innerText = now.toLocaleDateString('fr-FR', options);

    let currentHour = now.getHours();
    let period = "soir";
    let greetText = `Bonsoir ${USER_NAME}`;

    if (currentHour >= 5 && currentHour < 12) {
        period = "matin";
        greetText = `Bonjour ${USER_NAME}`;
    } else if (currentHour >= 12 && currentHour < 18) {
        period = "apresmidi";
        greetText = `Bon après-midi ${USER_NAME}`;
    }

    if (!greetingElement.innerText || (minutes === "00" && now.getSeconds() === 0)) {
        const randomIndex = Math.floor(Math.random() * encouragements[period].length);
        const randomEncouragement = encouragements[period][randomIndex];
        greetingElement.innerText = `${greetText}. ${randomEncouragement}`;
    } else {
        const currentMessage = greetingElement.innerText.split(". ")[1] || "";
        greetingElement.innerText = `${greetText}. ${currentMessage}`;
    }
}

// --- QUESTIONS RITUELLES ---
function setupRituals() {
    const qBox = document.getElementById("ritual-box");
    const qText = document.getElementById("ritual-question");
    if (!qBox || !qText) return;

    const now = new Date();
    const hour = now.getHours();
    let currentPeriod = "soir";

    if (hour >= 5 && hour < 12) currentPeriod = "matin";
    else if (hour >= 12 && hour < 18) currentPeriod = "apresmidi";
    
    qText.innerText = questionsRituelles[currentPeriod];
    qBox.classList.remove("hidden");
}

function saveRitualResponse() {
    const input = document.getElementById("ritual-input");
    if(!input || !input.value.trim()) return;
    
    input.style.borderColor = "#10b981";
    setTimeout(() => {
        input.value = "";
        input.style.borderColor = "rgba(255, 255, 255, 0.15)";
    }, 800);
}

// --- TO-DO LIST ---
function addTodo() {
    const input = document.getElementById("todo-input");
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    let todos = JSON.parse(localStorage.getItem("zen_todos")) || [];
    todos.push(text);
    localStorage.setItem("zen_todos", JSON.stringify(todos));
    
    input.value = "";
    loadTodos();
}

function loadTodos() {
    const list = document.getElementById("todo-list");
    if (!list) return;
    list.innerHTML = "";
    let todos = JSON.parse(localStorage.getItem("zen_todos")) || [];
    
    todos.forEach((todo, idx) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${todo}</span>
            <span class="delete-btn" onclick="deleteTodo(${idx})">×</span>
        `;
        list.appendChild(li);
    });
}

window.deleteTodo = function(idx) {
    let todos = JSON.parse(localStorage.getItem("zen_todos")) || [];
    todos.splice(idx, 1);
    localStorage.setItem("zen_todos", JSON.stringify(todos));
    loadTodos();
};

// --- PROJETS ---
function addProject() {
    const titleEl = document.getElementById("proj-title");
    const yearEl = document.getElementById("proj-year");
    const monthEl = document.getElementById("proj-month");

    if (!titleEl || !yearEl || !monthEl) return;

    const title = titleEl.value.trim();
    const year = yearEl.value.trim();
    const month = monthEl.value.trim();

    if(!title || !year || !month) return;

    let projects = JSON.parse(localStorage.getItem("zen_projects")) || [];
    projects.push({ title, year, month });
    projects.sort((a,b) => b.year - a.year);
    
    localStorage.setItem("zen_projects", JSON.stringify(projects));
    
    titleEl.value = "";
    monthEl.value = "";
    loadProjects();
}

function loadProjects() {
    const timeline = document.getElementById("projects-timeline");
    if (!timeline) return;
    timeline.innerHTML = "";
    let projects = JSON.parse(localStorage.getItem("zen_projects")) || [];

    projects.forEach(p => {
        const div = document.createElement("div");
        div.className = "project-item";
        div.innerHTML = `
            <h4>${p.title}</h4>
            <span>${p.month} ${p.year}</span>
        `;
        timeline.appendChild(div);
    });
}

// --- VEILLE FEED ---
function loadTechFeed() {
    const container = document.getElementById("tech-feed");
    if (!container) return;
    container.innerHTML = "";
    
    cyberDevAlerts.forEach(alert => {
        const item = document.createElement("div");
        item.className = "feed-item";
        
        const tagClass = alert.type === "cyber" ? "tag-cyber" : "tag-dev";
        const tagText = alert.type === "cyber" ? "CYBER" : "DEV WEB";

        item.innerHTML = `
            <span class="tag ${tagClass}">${tagText}</span>
            <span>${alert.text}</span>
        `;
        container.appendChild(item);
    });
}