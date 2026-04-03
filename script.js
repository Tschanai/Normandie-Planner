// Activities Database
const ACTIVITIES = [
    {
        id: 1,
        name: 'Mont-Saint-Michel',
        category: 'Historisch',
        description: 'Berühmte Klosterinsel, UNESCO Weltkulturerbe',
        duration: '3-4 Stunden',
        cost: '11€ (Abtei)',
        tips: 'Früh morgens besuchen um Massen zu vermeiden. Bei Flut besonders beeindruckend!',
        lat: 48.636063,
        lng: -1.511457,
        icon: '🏰',
        bestTime: 'Früh morgens oder Abend',
        accessibility: 'Viele Treppen, nicht barrierefrei'
    },
    {
        id: 2,
        name: 'Omaha Beach',
        category: 'Geschichte',
        description: 'D-Day Landungsstrand und amerikanischer Friedhof',
        duration: '2-3 Stunden',
        cost: 'Kostenlos',
        tips: 'Besuchen Sie auch das Overlord Museum. Sehr bewegend und eindrucksvoll.',
        lat: 49.372284,
        lng: -0.857147,
        icon: '🪖',
        bestTime: 'Ganztägig',
        accessibility: 'Barrierefrei'
    },
    {
        id: 3,
        name: 'Étretat Felsen',
        category: 'Natur',
        description: 'Spektakuläre Kreidefelsen und natürliche Bögen',
        duration: '2-3 Stunden',
        cost: 'Kostenlos',
        tips: 'Wanderung auf den Klippen bei Sonnenuntergang. Festes Schuhwerk empfohlen!',
        lat: 49.707663,
        lng: 0.204309,
        icon: '⛰️',
        bestTime: 'Sonnenaufgang oder -untergang',
        accessibility: 'Steile Wege'
    },
    {
        id: 4,
        name: 'Bayeux Teppich',
        category: 'Kultur',
        description: '70m langes mittelalterliches Meisterwerk',
        duration: '1-2 Stunden',
        cost: '10€',
        tips: 'Audio-Guide ist sehr informativ. Kombinieren Sie mit dem Besuch der Kathedrale.',
        lat: 49.276682,
        lng: -0.702991,
        icon: '🧵',
        bestTime: 'Vormittags',
        accessibility: 'Barrierefrei'
    },
    {
        id: 5,
        name: 'Honfleur Hafen',
        category: 'Malerisch',
        description: 'Charmanter Hafenort mit bunten Häusern',
        duration: '3-4 Stunden',
        cost: 'Kostenlos (Stadt)',
        tips: 'Perfekt zum Bummeln und Essen. Probieren Sie frische Meeresfrüchte in den Restaurants!',
        lat: 49.418462,
        lng: 0.233262,
        icon: '⛵',
        bestTime: 'Nachmittag/Abend',
        accessibility: 'Kopfsteinpflaster'
    },
    {
        id: 6,
        name: 'Giverny - Monets Garten',
        category: 'Kunst',
        description: 'Das Haus und die berühmten Gärten von Claude Monet',
        duration: '2-3 Stunden',
        cost: '12€',
        tips: 'Im Mai/Juni blühen die Seerosen. Fotografieren ohne Blitz erlaubt.',
        lat: 49.075278,
        lng: 1.533611,
        icon: '🌸',
        bestTime: 'April bis Oktober, vormittags',
        accessibility: 'Teilweise barrierefrei'
    },
    {
        id: 7,
        name: 'Deauville Strand',
        category: 'Entspannung',
        description: 'Eleganter Badeort mit berühmter Strandpromenade',
        duration: '2-4 Stunden',
        cost: 'Kostenlos',
        tips: 'Spazieren Sie entlang der Planches (Holzpromenade). Großartiger Strand zum Relaxen.',
        lat: 49.359722,
        lng: 0.075278,
        icon: '🏖️',
        bestTime: 'Nachmittag',
        accessibility: 'Barrierefrei'
    },
    {
        id: 8,
        name: 'Rouen Kathedrale',
        category: 'Historisch',
        description: 'Gotische Kathedrale, von Monet verewigt',
        duration: '1-2 Stunden',
        cost: 'Kostenlos',
        tips: 'Altstadt mit Fachwerkhäusern erkunden. Jeanne d\'Arc Gedenkstätten besuchen.',
        lat: 49.440278,
        lng: 1.093889,
        icon: '⛪',
        bestTime: 'Vormittag',
        accessibility: 'Barrierefrei'
    },
    {
        id: 9,
        name: 'Pointe du Hoc',
        category: 'Geschichte',
        description: 'Dramatischer D-Day Schauplatz auf Klippen',
        duration: '1-2 Stunden',
        cost: 'Kostenlos',
        tips: 'Bombenkrater und Bunker sind noch sichtbar. Sehr eindrucksvoller Ort.',
        lat: 49.395833,
        lng: -0.990556,
        icon: '🎖️',
        bestTime: 'Ganztägig',
        accessibility: 'Unebenes Gelände'
    },
    {
        id: 10,
        name: 'Camembert Käserei',
        category: 'Kulinarisch',
        description: 'Besuch einer traditionellen Käserei',
        duration: '1-2 Stunden',
        cost: '5-8€',
        tips: 'Verkostung nicht vergessen! Mehrere Käsereien bieten Führungen an.',
        lat: 48.889167,
        lng: 0.176944,
        icon: '🧀',
        bestTime: 'Vormittag',
        accessibility: 'Meist barrierefrei'
    },
    {
        id: 11,
        name: 'Utah Beach Museum',
        category: 'Geschichte',
        description: 'D-Day Museum direkt am Landungsstrand',
        duration: '2-3 Stunden',
        cost: '8€',
        tips: 'Sehr gut gemachtes Museum mit original Landungsboot. Planen Sie genug Zeit ein.',
        lat: 49.413056,
        lng: -1.177778,
        icon: '🏛️',
        bestTime: 'Vormittag',
        accessibility: 'Barrierefrei'
    },
    {
        id: 12,
        name: 'Cidre Route',
        category: 'Kulinarisch',
        description: 'Malerische Route durch Apfelplantagen',
        duration: '4-6 Stunden',
        cost: 'Variabel',
        tips: 'Besuchen Sie mehrere Cidre-Produzenten. Verkostungen meist 5-10€.',
        lat: 49.245278,
        lng: 0.321944,
        icon: '🍎',
        bestTime: 'Nachmittag',
        accessibility: 'Mit Auto'
    }
];

const CATEGORIES = ['Alle', 'Historisch', 'Geschichte', 'Natur', 'Kultur', 'Malerisch', 'Kunst', 'Entspannung', 'Kulinarisch'];

// State
let selectedActivities = [];
let selectedCategory = 'Alle';
let viewMode = 'selection'; // 'selection' or 'itinerary'

// DOM Elements
const categoryButtons = document.getElementById('categoryButtons');
const activitiesGrid = document.getElementById('activitiesGrid');
const selectionSummary = document.getElementById('selectionSummary');
const selectedCount = document.getElementById('selectedCount');
const totalCost = document.getElementById('totalCost');
const totalDuration = document.getElementById('totalDuration');
const generateButton = document.getElementById('generateButton');
const selectionView = document.getElementById('selectionView');
const itineraryView = document.getElementById('itineraryView');
const backButton = document.getElementById('backButton');
const mapMarkers = document.getElementById('mapMarkers');
const routeSvg = document.getElementById('routeSvg');
const itineraryList = document.getElementById('itineraryList');
const itinerarySummary = document.getElementById('itinerarySummary');
const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

// Initialize
function init() {
    renderCategoryButtons();
    renderActivities();
    
    // Event Listeners
    generateButton.addEventListener('click', generateItinerary);
    backButton.addEventListener('click', () => switchView('selection'));
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

// Render Category Buttons
function renderCategoryButtons() {
    categoryButtons.innerHTML = CATEGORIES.map(category => `
        <button class="category-btn ${category === selectedCategory ? 'active' : ''}" 
                data-category="${category}">
            ${category}
        </button>
    `).join('');
    
    categoryButtons.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            selectedCategory = e.target.dataset.category;
            renderCategoryButtons();
            renderActivities();
        });
    });
}

// Render Activities
function renderActivities() {
    const filteredActivities = selectedCategory === 'Alle' 
        ? ACTIVITIES 
        : ACTIVITIES.filter(a => a.category === selectedCategory);
    
    activitiesGrid.innerHTML = filteredActivities.map((activity, index) => {
        const isSelected = selectedActivities.find(a => a.id === activity.id);
        return `
            <div class="activity-card ${isSelected ? 'selected' : ''}" 
                 data-id="${activity.id}"
                 style="animation: fadeInUp 0.5s ease-out ${index * 0.05}s both">
                ${isSelected ? '<div class="selected-badge">♥</div>' : ''}
                <span class="activity-icon">${activity.icon}</span>
                <h3 class="activity-name">${activity.name}</h3>
                <p class="activity-description">${activity.description}</p>
                <div class="activity-meta">
                    <span class="meta-item">⏱ ${activity.duration}</span>
                    <span class="meta-item">€ ${activity.cost}</span>
                </div>
                <button class="detail-button" data-id="${activity.id}">Mehr Details</button>
            </div>
        `;
    }).join('');
    
    // Add event listeners
    activitiesGrid.querySelectorAll('.activity-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('detail-button')) {
                toggleActivity(parseInt(card.dataset.id));
            }
        });
    });
    
    activitiesGrid.querySelectorAll('.detail-button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showDetail(parseInt(btn.dataset.id));
        });
    });
}

// Toggle Activity Selection
function toggleActivity(activityId) {
    const activity = ACTIVITIES.find(a => a.id === activityId);
    const index = selectedActivities.findIndex(a => a.id === activityId);
    
    if (index > -1) {
        selectedActivities.splice(index, 1);
    } else {
        selectedActivities.push(activity);
    }
    
    renderActivities();
    updateSummary();
}

// Update Summary
function updateSummary() {
    if (selectedActivities.length === 0) {
        selectionSummary.classList.add('hidden');
        return;
    }
    
    selectionSummary.classList.remove('hidden');
    
    // Calculate totals
    const cost = selectedActivities.reduce((sum, activity) => {
        const match = activity.cost.match(/(\d+)/);
        return sum + (match ? parseInt(match[1]) : 0);
    }, 0);
    
    const duration = selectedActivities.reduce((sum, activity) => {
        const hours = activity.duration.match(/(\d+)/g);
        return sum + (hours ? parseInt(hours[0]) : 0);
    }, 0);
    
    selectedCount.textContent = `${selectedActivities.length} ${selectedActivities.length === 1 ? 'Aktivität' : 'Aktivitäten'}`;
    totalCost.textContent = `~${cost}€`;
    totalDuration.textContent = `~${duration}h`;
}

// Show Detail Modal
function showDetail(activityId) {
    const activity = ACTIVITIES.find(a => a.id === activityId);
    
    modalBody.innerHTML = `
        <div class="modal-icon">${activity.icon}</div>
        <h2 class="modal-title">${activity.name}</h2>
        <div class="modal-category">${activity.category}</div>
        <p class="modal-description">${activity.description}</p>
        
        <div class="modal-details">
            <div class="detail-box">
                <div class="detail-label">⏱ Dauer</div>
                <div class="detail-value">${activity.duration}</div>
            </div>
            <div class="detail-box">
                <div class="detail-label">💰 Kosten</div>
                <div class="detail-value">${activity.cost}</div>
            </div>
            <div class="detail-box">
                <div class="detail-label">🌅 Beste Zeit</div>
                <div class="detail-value">${activity.bestTime}</div>
            </div>
            <div class="detail-box">
                <div class="detail-label">♿ Zugänglichkeit</div>
                <div class="detail-value">${activity.accessibility}</div>
            </div>
        </div>
        
        <div class="modal-tip">
            <div class="tip-label">💡 Insider-Tipp</div>
            <div class="tip-text">${activity.tips}</div>
        </div>
        
        <div class="modal-coordinates">
            <div class="coordinates-label">📍 Koordinaten</div>
            ${activity.lat.toFixed(6)}, ${activity.lng.toFixed(6)}
        </div>
    `;
    
    modalOverlay.classList.remove('hidden');
}

// Close Modal
function closeModal() {
    modalOverlay.classList.add('hidden');
}

// Switch View
function switchView(mode) {
    viewMode = mode;
    
    if (mode === 'selection') {
        selectionView.classList.remove('hidden');
        itineraryView.classList.add('hidden');
        selectionSummary.classList.remove('hidden');
    } else {
        selectionView.classList.add('hidden');
        itineraryView.classList.remove('hidden');
        selectionSummary.classList.add('hidden');
    }
}

// Generate Itinerary
function generateItinerary() {
    if (selectedActivities.length === 0) return;
    
    switchView('itinerary');
    renderMap();
    renderItineraryList();
    renderItinerarySummary();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Map
function renderMap() {
    // Clear previous
    mapMarkers.innerHTML = '';
    routeSvg.innerHTML = '';
    
    // Draw route lines
    selectedActivities.forEach((activity, index) => {
        if (index > 0) {
            const prev = selectedActivities[index - 1];
            
            // Normalize coordinates
            const x1 = ((prev.lng + 2) / 4) * 100;
            const y1 = (1 - (prev.lat - 48) / 2) * 100;
            const x2 = ((activity.lng + 2) / 4) * 100;
            const y2 = (1 - (activity.lat - 48) / 2) * 100;
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', `${x1}%`);
            line.setAttribute('y1', `${y1}%`);
            line.setAttribute('x2', `${x2}%`);
            line.setAttribute('y2', `${y2}%`);
            line.setAttribute('stroke', '#C9A961');
            line.setAttribute('stroke-width', '2');
            line.setAttribute('stroke-dasharray', '8,4');
            line.style.animation = `drawLine 1s ease-out ${index * 0.3}s both`;
            line.style.strokeDashoffset = '1000';
            
            routeSvg.appendChild(line);
        }
    });
    
    // Add markers
    selectedActivities.forEach((activity, index) => {
        const xPercent = ((activity.lng + 2) / 4) * 100;
        const yPercent = (1 - (activity.lat - 48) / 2) * 100;
        
        const marker = document.createElement('div');
        marker.className = 'map-marker';
        marker.style.left = `${xPercent}%`;
        marker.style.top = `${yPercent}%`;
        marker.style.animation = `popIn 0.4s ease-out ${index * 0.3 + 0.5}s both`;
        marker.innerHTML = `
            <div class="marker-number">${index + 1}</div>
            <div class="marker-pin" title="${activity.name}">${activity.icon}</div>
        `;
        
        mapMarkers.appendChild(marker);
    });
}

// Render Itinerary List
function renderItineraryList() {
    itineraryList.innerHTML = selectedActivities.map((activity, index) => `
        <div class="itinerary-item" style="animation: fadeInUp 0.5s ease-out ${index * 0.15}s both">
            <div class="itinerary-item-header">
                <div class="item-number">${index + 1}</div>
                <div class="item-content">
                    <h3 class="item-title">${activity.name}</h3>
                    <p class="item-description">${activity.description}</p>
                    <div class="item-meta">
                        <span class="meta-item">⏱ ${activity.duration}</span>
                        <span class="meta-item">€ ${activity.cost}</span>
                        <span class="meta-item">📍 GPS</span>
                    </div>
                    <div class="item-tip">
                        <div class="tip-label">💡 Tipp</div>
                        <div class="tip-text">${activity.tips}</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Itinerary Summary
function renderItinerarySummary() {
    const cost = selectedActivities.reduce((sum, activity) => {
        const match = activity.cost.match(/(\d+)/);
        return sum + (match ? parseInt(match[1]) : 0);
    }, 0);
    
    const duration = selectedActivities.reduce((sum, activity) => {
        const hours = activity.duration.match(/(\d+)/g);
        return sum + (hours ? parseInt(hours[0]) : 0);
    }, 0);
    
    itinerarySummary.innerHTML = `
        <h3 class="summary-title">Zusammenfassung</h3>
        <div class="summary-grid">
            <div class="summary-item">
                <div class="summary-item-label">Aktivitäten</div>
                <div class="summary-item-value">${selectedActivities.length}</div>
            </div>
            <div class="summary-item">
                <div class="summary-item-label">Gesamt</div>
                <div class="summary-item-value">~${cost}€</div>
            </div>
            <div class="summary-item">
                <div class="summary-item-label">Dauer</div>
                <div class="summary-item-value">~${duration}h</div>
            </div>
        </div>
    `;
}

// Initialize app
init();
