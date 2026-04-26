// --- Data Models ---

const educationData = {
    earthquake: {
        title: 'Earthquake Preparedness',
        icon: 'ph-waves',
        phases: {
            before: [
                'Secure heavy furniture and appliances to the wall.',
                'Identify safe spots in each room (e.g., under sturdy tables).',
                'Practice Drop, Cover, and Hold On.',
                'Create a family emergency communication plan.'
            ],
            during: [
                'Drop to your hands and knees.',
                'Cover your head and neck with your arms.',
                'Hold on to any sturdy furniture until the shaking stops.',
                'If outdoors, move away from buildings, streetlights, and utility wires.'
            ],
            after: [
                'Expect aftershocks.',
                'Check yourself and others for injuries.',
                'Listen to a battery-operated radio for emergency information.',
                'Do not enter damaged buildings.'
            ]
        }
    },
    fire: {
        title: 'Fire Safety',
        icon: 'ph-fire',
        phases: {
            before: [
                'Install smoke alarms on every level of your home.',
                'Test smoke alarms monthly.',
                'Create and practice a fire escape plan with two ways out of every room.',
                'Keep fire extinguishers in the kitchen and garage.'
            ],
            during: [
                'Get out, stay out, and call 911.',
                'Yell "Fire!" to alert others.',
                'If there is smoke, get low and crawl under it.',
                'If your clothes catch fire: Stop, Drop, and Roll.'
            ],
            after: [
                'Do not re-enter the building until the fire department says it is safe.',
                'Check with the fire department before using utilities.',
                'Document damage with photos for insurance purposes.'
            ]
        }
    },
    flood: {
        title: 'Flood Readiness',
        icon: 'ph-cloud-rain',
        phases: {
            before: [
                'Know your area\'s flood risk.',
                'Elevate the furnace, water heater, and electric panel if susceptible.',
                'Install check valves in sewer traps to prevent water from backing up.',
                'Construct barriers (levees, beams, sandbags) to stop floodwater.'
            ],
            during: [
                'Move to higher ground immediately.',
                'Do not walk, swim, or drive through flood waters (Turn Around, Don\'t Drown).',
                'Stay off bridges over fast-moving water.',
                'Evacuate if told to do so.'
            ],
            after: [
                'Listen to authorities for information and instructions.',
                'Avoid driving except in emergencies.',
                'Wear heavy work gloves, protective clothing, and boots during cleanup.',
                'Be aware of the risk of electrocution. Do not touch electrical equipment if it is wet.'
            ]
        }
    },
    hurricane: {
        title: 'Hurricane Survival',
        icon: 'ph-wind',
        phases: {
            before: [
                'Know your evacuation zone and route.',
                'Protect windows with permanent storm shutters or exterior grade plywood.',
                'Bring in outside furniture and secure loose objects.',
                'Ensure your emergency kit is fully stocked.'
            ],
            during: [
                'Stay indoors and away from windows and glass doors.',
                'Close all interior doors and secure and brace external doors.',
                'Take refuge in a small interior room, closet, or hallway on the lowest level.',
                'Do not go outside until official word is given that the storm has passed.'
            ],
            after: [
                'Listen to local officials for updates.',
                'Return home only when authorities declare it safe.',
                'Avoid walking or driving through flood waters.',
                'Beware of downed power lines and report them immediately.'
            ]
        }
    }
};

const defaultChecklist = [
    { id: 'item-1', text: 'Water (1 gallon per person per day for 3 days)', checked: false },
    { id: 'item-2', text: 'Non-perishable food (3-day supply)', checked: false },
    { id: 'item-3', text: 'Battery-powered or hand crank radio', checked: false },
    { id: 'item-4', text: 'Flashlight and extra batteries', checked: false },
    { id: 'item-5', text: 'First aid kit', checked: false },
    { id: 'item-6', text: 'Whistle to signal for help', checked: false },
    { id: 'item-7', text: 'Dust mask to help filter contaminated air', checked: false },
    { id: 'item-8', text: 'Moist towelettes, garbage bags and plastic ties', checked: false },
    { id: 'item-9', text: 'Wrench or pliers to turn off utilities', checked: false },
    { id: 'item-10', text: 'Manual can opener for food', checked: false },
    { id: 'item-11', text: 'Local maps', checked: false },
    { id: 'item-12', text: 'Cell phone with chargers and a backup battery', checked: false }
];

const quizQuestions = [
    {
        question: "What is the recommended amount of water per person per day in an emergency kit?",
        options: [
            { text: "1 liter", isCorrect: false },
            { text: "1 gallon", isCorrect: true },
            { text: "2 gallons", isCorrect: false },
            { text: "Just a reusable water bottle", isCorrect: false }
        ]
    },
    {
        question: "During an earthquake, you should:",
        options: [
            { text: "Run outside immediately", isCorrect: false },
            { text: "Stand in a doorway", isCorrect: false },
            { text: "Drop, Cover, and Hold On", isCorrect: true },
            { text: "Get near a window to see what is happening", isCorrect: false }
        ]
    },
    {
        question: "If your clothes catch on fire, the best action is to:",
        options: [
            { text: "Run around to blow the fire out", isCorrect: false },
            { text: "Stop, Drop, and Roll", isCorrect: true },
            { text: "Look for water", isCorrect: false },
            { text: "Take the clothes off as fast as possible", isCorrect: false }
        ]
    },
    {
        question: "What does 'Turn Around, Don't Drown' refer to?",
        options: [
            { text: "Swimming in the ocean during a storm", isCorrect: false },
            { text: "Walking or driving through flooded areas", isCorrect: true },
            { text: "Drinking contaminated water", isCorrect: false },
            { text: "Using plumbing during a flood", isCorrect: false }
        ]
    },
    {
        question: "How often should you test your smoke alarms?",
        options: [
            { text: "Once a year", isCorrect: false },
            { text: "Only when they beep", isCorrect: false },
            { text: "Every month", isCorrect: true },
            { text: "Every 6 months", isCorrect: false }
        ]
    }
];

// --- App State ---
let checklist = JSON.parse(localStorage.getItem('resilience_checklist')) || defaultChecklist;
let contacts = JSON.parse(localStorage.getItem('resilience_contacts')) || [
    { id: Date.now().toString(), name: 'Emergency Services (Police, Fire, Ambulance)', phone: '911' }
];

let currentQuizQuestion = 0;
let quizScore = 0;

// --- DOM Elements ---
const navBtns = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view-section');
const startBtn = document.getElementById('start-btn');
const dashboardCards = document.querySelectorAll('.card');

// Education DOM
const disasterTabs = document.querySelectorAll('.tab-btn');
const disasterContent = document.querySelector('.disaster-content');

// Checklist DOM
const checklistContainer = document.querySelector('.checklist-container');
const progressBar = document.getElementById('checklist-progress');
const completedCountEl = document.getElementById('completed-count');
const totalCountEl = document.getElementById('total-count');

// Contacts DOM
const contactForm = document.getElementById('contact-form');
const contactsList = document.getElementById('contacts-list');
const contactNameInput = document.getElementById('contact-name');
const contactPhoneInput = document.getElementById('contact-phone');

// Quiz DOM
const startQuizBtn = document.getElementById('start-quiz-btn');
const restartQuizBtn = document.getElementById('restart-quiz-btn');
const quizIntro = document.getElementById('quiz-intro');
const quizActive = document.getElementById('quiz-active');
const quizResults = document.getElementById('quiz-results');
const questionText = document.getElementById('question-text');
const quizOptions = document.getElementById('quiz-options');
const currentQuestionNumEl = document.getElementById('current-question-num');
const totalQuestionsEl = document.getElementById('total-questions');
const scoreText = document.getElementById('score-text');
const totalScoreEl = document.getElementById('total-score');
const scoreMessage = document.getElementById('score-message');

// --- Initialization ---
function init() {
    setupNavigation();
    renderEducation('earthquake');
    renderChecklist();
    renderContacts();
    totalQuestionsEl.textContent = quizQuestions.length;
    totalScoreEl.textContent = quizQuestions.length;
}

// --- Navigation Logic ---
function setupNavigation() {
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            switchView(targetId);
        });
    });

    startBtn.addEventListener('click', () => switchView('education'));

    dashboardCards.forEach(card => {
        card.addEventListener('click', () => {
            const targetId = card.getAttribute('data-link');
            switchView(targetId);
        });
    });

    disasterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            disasterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderEducation(tab.getAttribute('data-disaster'));
        });
    });
}

function switchView(viewId) {
    views.forEach(view => view.classList.add('hidden'));
    navBtns.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(viewId).classList.remove('hidden');
    document.querySelector(`[data-target="${viewId}"]`).classList.add('active');
}

// --- Education Logic ---
function renderEducation(disasterType) {
    const data = educationData[disasterType];
    disasterContent.innerHTML = `
        <div class="disaster-info-card">
            <h3><i class="ph-duotone ${data.icon}"></i> ${data.title}</h3>
            <div class="phases">
                <div class="phase-box">
                    <h4>Before</h4>
                    <ul>${data.phases.before.map(item => `<li>${item}</li>`).join('')}</ul>
                </div>
                <div class="phase-box">
                    <h4>During</h4>
                    <ul>${data.phases.during.map(item => `<li>${item}</li>`).join('')}</ul>
                </div>
                <div class="phase-box">
                    <h4>After</h4>
                    <ul>${data.phases.after.map(item => `<li>${item}</li>`).join('')}</ul>
                </div>
            </div>
        </div>
    `;
}

// --- Checklist Logic ---
function renderChecklist() {
    checklistContainer.innerHTML = '';
    let completedCount = 0;

    checklist.forEach(item => {
        if(item.checked) completedCount++;

        const div = document.createElement('div');
        div.className = `checklist-item ${item.checked ? 'checked' : ''}`;
        div.innerHTML = `
            <input type="checkbox" id="${item.id}" ${item.checked ? 'checked' : ''}>
            <span>${item.text}</span>
        `;
        
        div.addEventListener('click', (e) => {
            if(e.target.tagName !== 'INPUT') {
                const checkbox = div.querySelector('input');
                checkbox.checked = !checkbox.checked;
                toggleChecklistItem(item.id, checkbox.checked);
            }
        });

        div.querySelector('input').addEventListener('change', (e) => {
            toggleChecklistItem(item.id, e.target.checked);
        });

        checklistContainer.appendChild(div);
    });

    updateProgress(completedCount, checklist.length);
}

function toggleChecklistItem(id, isChecked) {
    const item = checklist.find(i => i.id === id);
    if(item) {
        item.checked = isChecked;
        saveChecklist();
        renderChecklist();
    }
}

function saveChecklist() {
    localStorage.setItem('resilience_checklist', JSON.stringify(checklist));
}

function updateProgress(completed, total) {
    completedCountEl.textContent = completed;
    totalCountEl.textContent = total;
    const percentage = total === 0 ? 0 : (completed / total) * 100;
    progressBar.style.width = `${percentage}%`;
}

// --- Contacts Logic ---
function renderContacts() {
    contactsList.innerHTML = '';
    contacts.forEach(contact => {
        const div = document.createElement('div');
        div.className = 'contact-card';
        div.innerHTML = `
            <div class="contact-info">
                <h4>${contact.name}</h4>
                <p><i class="ph-fill ph-phone"></i> ${contact.phone}</p>
            </div>
            <button class="delete-btn" onclick="deleteContact('${contact.id}')" title="Delete Contact">
                <i class="ph ph-trash"></i>
            </button>
        `;
        contactsList.appendChild(div);
    });
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactNameInput.value.trim();
    const phone = contactPhoneInput.value.trim();

    if(name && phone) {
        contacts.push({ id: Date.now().toString(), name, phone });
        saveContacts();
        renderContacts();
        contactForm.reset();
    }
});

window.deleteContact = function(id) {
    contacts = contacts.filter(c => c.id !== id);
    saveContacts();
    renderContacts();
};

function saveContacts() {
    localStorage.setItem('resilience_contacts', JSON.stringify(contacts));
}

// --- Quiz Logic ---
startQuizBtn.addEventListener('click', startQuiz);
restartQuizBtn.addEventListener('click', startQuiz);

function startQuiz() {
    currentQuizQuestion = 0;
    quizScore = 0;
    quizIntro.classList.add('hidden');
    quizResults.classList.add('hidden');
    quizActive.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    const q = quizQuestions[currentQuizQuestion];
    currentQuestionNumEl.textContent = currentQuizQuestion + 1;
    questionText.textContent = q.question;
    
    quizOptions.innerHTML = '';
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.onclick = () => handleAnswer(opt.isCorrect, btn);
        quizOptions.appendChild(btn);
    });
}

function handleAnswer(isCorrect, selectedBtn) {
    // Disable all buttons
    const buttons = quizOptions.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'default';
    });

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        quizScore++;
    } else {
        selectedBtn.classList.add('wrong');
        // Highlight the correct one
        const correctIndex = quizQuestions[currentQuizQuestion].options.findIndex(o => o.isCorrect);
        buttons[correctIndex].classList.add('correct');
    }

    setTimeout(() => {
        currentQuizQuestion++;
        if (currentQuizQuestion < quizQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    quizActive.classList.add('hidden');
    quizResults.classList.remove('hidden');
    
    scoreText.textContent = quizScore;
    
    if(quizScore === quizQuestions.length) {
        scoreMessage.textContent = "Excellent! You are fully prepared.";
        scoreMessage.style.color = "var(--success)";
    } else if (quizScore >= quizQuestions.length / 2) {
        scoreMessage.textContent = "Good job! But there's still room to learn more.";
        scoreMessage.style.color = "var(--primary)";
    } else {
        scoreMessage.textContent = "You should review the Education section to improve your readiness.";
        scoreMessage.style.color = "var(--danger)";
    }
}

// Boot up
document.addEventListener('DOMContentLoaded', init);
