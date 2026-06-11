// State Management
let isLoggedIn = false;
let userPoints = 0;
let activeCattleId = 'gauri';
let realBackendUrl = ''; // Configured dynamically via UI API guide

// Mobile menu controller
function toggleMobileMenu() {
    const mainNav = document.getElementById('main-nav-bar');
    const headerActions = document.getElementById('header-right-actions');
    mainNav.classList.toggle('show-nav');
    headerActions.classList.toggle('show-nav');
}

// Cattle Rich Data Model
const cattleData = {
    gauri: {
        id: '#GIR-0752',
        name: 'Gauri',
        breed: 'Gir Cow',
        avatar: 'assets/cow_gauri.png',
        status: 'Healthy',
        verified: true,
        tags: ['Healthy', 'Vet Verified', 'A2 Certified'],
        trustScore: '98%',
        metaPashuScore: '94/100',
        geneticPurity: '95.8%',
        metrics: {
            todayMilk: '24.2 Liters',
            peakYield: '28.0 Liters',
            lactationNo: '3rd Lactation',
            daysInMilk: '142 Days',
            lastCalving: 'Jan 20, 2026',
            nextPrediction: 'July 2 (Heat)',
            reproStatus: 'AI Confirmed'
        },
        milkPerformance: [
            { label: 'Fat content', value: '4.5%' },
            { label: 'SNF content', value: '8.8%' },
            { label: 'Somatic Cell Count (SCC)', value: '120k / mL' },
            { label: 'Mastitis check', value: 'Clear', color: 'var(--secondary-green)' }
        ],
        healthRecords: [
            { label: 'FMD vaccine', value: 'Completed (Feb 12)' },
            { label: 'HS vaccine', value: 'Completed (Mar 20)' },
            { label: 'Deworming status', value: '100% Up to Date' },
            { label: 'Udder Health index', value: 'EXC (Excellent)' }
        ],
        reproduction: [
            { label: 'Last Insemination Date', value: 'April 15, 2026' },
            { label: 'Semen ID / Bull', value: 'Vishal-99 (Gir)' },
            { label: 'Pregnancy Test status', value: 'Confirmed (2 Mos)', color: 'var(--secondary-green)' },
            { label: 'Expected Calving Date', value: 'Jan 25, 2027' }
        ],
        genetics: [
            { label: 'Sire (Father)', value: 'Vishal-99 (Gir Bull)' },
            { label: 'Dam (Mother)', value: 'Radha-II (Gir Cow)' },
            { label: 'Casein allele', value: 'A2/A2 Certified' },
            { label: 'Breed Purity index', value: '95.8% Gir Purity' }
        ],
        iotLogs: [
            { label: 'Rumen Temperature', value: '38.7°C (Normal)' },
            { label: 'Rumination time', value: '420 mins/day' },
            { label: 'Active hours', value: '8.5 hours' },
            { label: 'Vet Remarks', value: 'Healthy udder, ideal condition.' }
        ]
    },
    ganga: {
        id: '#SHW-0941',
        name: 'Ganga',
        breed: 'Sahiwal Cow',
        avatar: 'assets/cattle1.jpg',
        status: 'Healthy',
        verified: true,
        tags: ['Healthy', 'Vet Verified', 'Elite Yield'],
        trustScore: '99%',
        metaPashuScore: '97/100',
        geneticPurity: '98.2%',
        metrics: {
            todayMilk: '28.5 Liters',
            peakYield: '32.0 Liters',
            lactationNo: '2nd Lactation',
            daysInMilk: '98 Days',
            lastCalving: 'Feb 15, 2026',
            nextPrediction: 'July 15 (Vet Review)',
            reproStatus: 'Healthy Cycling'
        },
        milkPerformance: [
            { label: 'Fat content', value: '4.8%' },
            { label: 'SNF content', value: '9.0%' },
            { label: 'Somatic Cell Count (SCC)', value: '95k / mL' },
            { label: 'Mastitis check', value: 'Clear', color: 'var(--secondary-green)' }
        ],
        healthRecords: [
            { label: 'FMD vaccine', value: 'Completed (Jan 28)' },
            { label: 'HS vaccine', value: 'Completed (Mar 10)' },
            { label: 'Deworming status', value: '100% Up to Date' },
            { label: 'Udder Health index', value: 'EXC (Excellent)' }
        ],
        reproduction: [
            { label: 'Last Insemination Date', value: 'N/A' },
            { label: 'Semen ID / Bull', value: 'None' },
            { label: 'Pregnancy Test status', value: 'Not Inseminated' },
            { label: 'Expected Calving Date', value: 'N/A' }
        ],
        genetics: [
            { label: 'Sire (Father)', value: 'Karan-05 (Sahiwal Bull)' },
            { label: 'Dam (Mother)', value: 'Gauri-I (Sahiwal Cow)' },
            { label: 'Casein allele', value: 'A2/A2 Certified' },
            { label: 'Breed Purity index', value: '98.2% Sahiwal Purity' }
        ],
        iotLogs: [
            { label: 'Rumen Temperature', value: '38.5°C (Normal)' },
            { label: 'Rumination time', value: '450 mins/day' },
            { label: 'Active hours', value: '9.0 hours' },
            { label: 'Vet Remarks', value: 'Highly active rumination, excellent yield.' }
        ]
    },
    mohini: {
        id: '#MRH-0104',
        name: 'Mohini',
        breed: 'Murrah Buffalo',
        avatar: '', // Fallback styling
        status: 'Alert',
        verified: true,
        tags: ['Alert', 'Vet Verified', 'High Fat'],
        trustScore: '91%',
        metaPashuScore: '89/100',
        geneticPurity: '94.0%',
        metrics: {
            todayMilk: '18.0 Liters',
            peakYield: '22.0 Liters',
            lactationNo: '4th Lactation',
            daysInMilk: '180 Days',
            lastCalving: 'Nov 10, 2025',
            nextPrediction: 'June 18 (Checkup)',
            reproStatus: 'Insemination Due'
        },
        milkPerformance: [
            { label: 'Fat content', value: '7.8%' },
            { label: 'SNF content', value: '9.5%' },
            { label: 'Somatic Cell Count (SCC)', value: '210k / mL' },
            { label: 'Mastitis check', value: 'Borderline SCC', color: 'var(--accent-orange)' }
        ],
        healthRecords: [
            { label: 'FMD vaccine', value: 'Completed (Feb 12)' },
            { label: 'HS vaccine', value: 'Completed (Mar 20)' },
            { label: 'Deworming status', value: 'Due in 5 days', color: 'var(--accent-orange)' },
            { label: 'Udder Health index', value: 'GD (Good)' }
        ],
        reproduction: [
            { label: 'Last Insemination Date', value: 'Dec 05, 2025' },
            { label: 'Semen ID / Bull', value: 'Arjun-07 (Murrah)' },
            { label: 'Pregnancy Test status', value: 'Negative', color: 'var(--alert-danger-text)' },
            { label: 'Expected Calving Date', value: 'N/A' }
        ],
        genetics: [
            { label: 'Sire (Father)', value: 'Bheem-22 (Murrah Bull)' },
            { label: 'Dam (Mother)', value: 'Rani-V (Murrah Buffalo)' },
            { label: 'Casein allele', value: 'N/A (Buffalo)' },
            { label: 'Breed Purity index', value: '94.0% Murrah Purity' }
        ],
        iotLogs: [
            { label: 'Rumen Temperature', value: '39.1°C (Slightly High)', color: 'var(--accent-orange)' },
            { label: 'Rumination time', value: '380 mins/day' },
            { label: 'Active hours', value: '6.5 hours (Lethargic)' },
            { label: 'Vet Remarks', value: 'Monitor udder temperature and SCC levels.' }
        ]
    }
};

// Tab-based navigation controller
function switchScreen(screenId, linkElement) {
    // Hide all screen views
    document.querySelectorAll('.screen-view').forEach(screen => {
        screen.classList.remove('active');
    });

    // Reset success popup state if entering registration tab afresh
    if (screenId === 'register') {
        const wizardBody = document.querySelector('.wizard-body');
        const successView = document.getElementById('registration-success-view');
        if (wizardBody) wizardBody.style.display = 'grid';
        if (successView) successView.style.display = 'none';
        
        // Populate registration inputs with defaults if logged in
        if (isLoggedIn) {
            document.getElementById('reg-input-name').value = 'Yamuna';
            document.getElementById('reg-input-breed').selectedIndex = 2; // Sahiwal
        } else {
            document.getElementById('reg-input-name').value = '';
            document.getElementById('reg-input-breed').selectedIndex = 0;
        }
    }

    // Show selected screen
    const targetScreen = document.getElementById(`screen-${screenId}`);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }

    // Handle link activation highlights
    if (linkElement) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        linkElement.classList.add('active');
    } else {
        // Sync header links if triggered programmatically
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.textContent.toLowerCase().includes(screenId)) {
                link.classList.add('active');
            }
        });
    }

    // Hide mobile menu after selecting a page
    const mainNav = document.getElementById('main-nav-bar');
    const headerActions = document.getElementById('header-right-actions');
    if (mainNav) mainNav.classList.remove('show-nav');
    if (headerActions) headerActions.classList.remove('show-nav');

    // Scroll to top of window
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Function to dynamically load detailed data into the cattle profile
function loadCattleProfile(cowId) {
    const data = cattleData[cowId];
    if (!data) return;

    activeCattleId = cowId;

    // Update basic bio info
    document.getElementById('prof-name').textContent = data.name;
    document.getElementById('prof-id').textContent = data.id;
    
    const imgEl = document.getElementById('prof-img');
    if (data.avatar) {
        imgEl.src = data.avatar;
        imgEl.style.display = 'block';
    } else {
        // Fallback for avatarless cows
        imgEl.src = '';
        imgEl.style.backgroundColor = '#e6f4ea';
    }

    // Update tags
    const badgeContainer = document.getElementById('prof-badges');
    badgeContainer.innerHTML = '';
    data.tags.forEach(tag => {
        let tagClass = 'healthy';
        if (tag.toLowerCase() === 'alert') tagClass = 'warning';
        if (tag.toLowerCase().includes('verified')) tagClass = 'verified';
        if (tag.toLowerCase().includes('certified') || tag.toLowerCase().includes('yield')) tagClass = 'alert-pills';
        
        const badge = document.createElement('span');
        badge.className = `badge-tag ${tagClass}`;
        badge.textContent = tag;
        badgeContainer.appendChild(badge);
    });

    // Update trust scores
    document.getElementById('prof-trust-score').textContent = data.trustScore;
    document.getElementById('prof-metapashu-score').textContent = data.metaPashuScore;
    document.getElementById('prof-genetic-purity').textContent = data.geneticPurity;

    // Update metrics strip
    document.getElementById('prof-metric-today-milk').textContent = data.metrics.todayMilk;
    document.getElementById('prof-metric-peak-yield').textContent = data.metrics.peakYield;
    document.getElementById('prof-metric-lactation-no').textContent = data.metrics.lactationNo;
    document.getElementById('prof-metric-days-milk').textContent = data.metrics.daysInMilk;
    document.getElementById('prof-metric-last-calving').textContent = data.metrics.lastCalving;
    document.getElementById('prof-metric-next-pred').textContent = data.metrics.nextPrediction;
    document.getElementById('prof-metric-repro-status').textContent = data.metrics.reproStatus;

    // Helper function to build lists inside detail cards
    const buildList = (containerId, rowsArray) => {
        const listContainer = document.getElementById(containerId);
        listContainer.innerHTML = '';
        rowsArray.forEach(item => {
            const row = document.createElement('div');
            row.className = 'detail-data-row';
            
            const nameSpan = document.createElement('span');
            nameSpan.textContent = item.label;
            
            const valStrong = document.createElement('strong');
            valStrong.textContent = item.value;
            if (item.color) {
                valStrong.style.color = item.color;
            }
            
            row.appendChild(nameSpan);
            row.appendChild(valStrong);
            listContainer.appendChild(row);
        });
    };

    // Populate the 5 detail cards
    buildList('prof-card-milk', data.milkPerformance);
    buildList('prof-card-health', data.healthRecords);
    buildList('prof-card-repro', data.reproduction);
    buildList('prof-card-genetics', data.genetics);
    buildList('prof-card-iot', data.iotLogs);

    // Sync card headers
    document.getElementById('prof-header-milk-avg').textContent = `Daily Avg: ${data.metrics.todayMilk}`;
    
    const healthHeader = document.getElementById('prof-header-health-status');
    healthHeader.className = `badge-tag ${data.status.toLowerCase() === 'alert' ? 'warning' : 'healthy'}`;
    healthHeader.textContent = data.status === 'Alert' ? 'Needs Attention' : 'Healthy';

    const reproHeader = document.getElementById('prof-header-repro-status');
    reproHeader.textContent = data.metrics.reproStatus;
    reproHeader.style.color = data.metrics.reproStatus.includes('Due') ? 'var(--accent-orange)' : 'var(--primary-green)';

    const iotHeader = document.getElementById('prof-header-iot-status');
    iotHeader.textContent = data.status === 'Alert' ? 'Check Sensors' : 'Online';
    iotHeader.style.color = data.status === 'Alert' ? 'var(--accent-orange)' : 'var(--secondary-green)';
}

// Switch Profile Detail Sub-Tabs (Interactive Card Filtering)
function switchProfileTab(tabId, tabButton) {
    // Toggle active state on buttons
    const profileTabs = document.querySelector('.profile-nav-tabs');
    if (profileTabs) {
        profileTabs.querySelectorAll('.tab-link').forEach(btn => {
            btn.classList.remove('active');
        });
    }
    if (tabButton) tabButton.classList.add('active');

    // Show/Hide cards inside the details grid
    document.querySelectorAll('.profile-details-grid .detail-card').forEach(card => {
        const cardTab = card.getAttribute('data-tab');
        if (tabId === 'overview') {
            card.classList.remove('hidden');
        } else if (cardTab === tabId) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Redirect quick action to registration wizard
function goToRegister() {
    const regLink = Array.from(document.querySelectorAll('.nav-link')).find(link => 
        link.textContent.toLowerCase().includes('registration')
    );
    switchScreen('register', regLink);
}

// Trigger registration success screen
function triggerRegistrationSuccess() {
    const wizardBody = document.querySelector('.wizard-body');
    const successView = document.getElementById('registration-success-view');
    
    // Read input values
    const nameVal = document.getElementById('reg-input-name').value || 'Gauri';
    const breedVal = document.getElementById('reg-input-breed').value || 'Gir Cow';
    const generatedId = `#${breedVal.substring(0,3).toUpperCase()}-0${Math.floor(100+Math.random()*900)}`;
    
    document.getElementById('reg-success-name').textContent = nameVal;
    document.getElementById('reg-success-breed').textContent = breedVal;
    document.getElementById('reg-success-id').textContent = `MetaPashu ID: ${generatedId}`;

    // Dynamically insert registered cow to local cattle state list
    const lowerKey = nameVal.toLowerCase();
    cattleData[lowerKey] = {
        id: generatedId,
        name: nameVal,
        breed: breedVal,
        avatar: 'assets/cow_gauri.png',
        status: 'Healthy',
        verified: false,
        tags: ['Healthy', 'Pending Vet'],
        trustScore: '85%',
        metaPashuScore: '70/100',
        geneticPurity: '90.0%',
        metrics: {
            todayMilk: '12.0 Liters',
            peakYield: '15.0 Liters',
            lactationNo: '1st Lactation',
            daysInMilk: '10 Days',
            lastCalving: 'June 01, 2026',
            nextPrediction: 'June 25 (Check)',
            reproStatus: 'Pending Review'
        },
        milkPerformance: [
            { label: 'Fat content', value: '4.0%' },
            { label: 'SNF content', value: '8.2%' },
            { label: 'Somatic Cell Count (SCC)', value: '180k / mL' },
            { label: 'Mastitis check', value: 'Clear' }
        ],
        healthRecords: [
            { label: 'FMD vaccine', value: 'Pending' },
            { label: 'HS vaccine', value: 'Completed' },
            { label: 'Deworming status', value: 'Up to Date' },
            { label: 'Udder Health index', value: 'GD (Good)' }
        ],
        reproduction: [
            { label: 'Last Insemination Date', value: 'N/A' },
            { label: 'Semen ID / Bull', value: 'None' },
            { label: 'Pregnancy Test status', value: 'N/A' },
            { label: 'Expected Calving Date', value: 'N/A' }
        ],
        genetics: [
            { label: 'Sire (Father)', value: 'Unknown' },
            { label: 'Dam (Mother)', value: 'Unknown' },
            { label: 'Casein allele', value: 'A2/A2' },
            { label: 'Breed Purity index', value: '90.0% Purity' }
        ],
        iotLogs: [
            { label: 'Rumen Temperature', value: '38.8°C' },
            { label: 'Rumination time', value: '360 mins/day' },
            { label: 'Active hours', value: '7.0 hours' },
            { label: 'Vet Remarks', value: 'New registration pending checkup.' }
        ]
    };

    // If connected to a real backend, submit POST request
    if (realBackendUrl) {
        fetch(`${realBackendUrl}/api/cows/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: lowerKey, name: nameVal, breed: breedVal, yield: 12.0 })
        })
        .then(res => res.json())
        .then(data => console.log('Successfully posted new cattle to backend API:', data))
        .catch(err => console.error('Failed to post to backend:', err));
    }

    if (wizardBody) wizardBody.style.display = 'none';
    if (successView) successView.style.display = 'flex';
}

// Login Modal Handlers
function openLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
}

// Close login
function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
}

// Submit mock sign in
function submitLogin() {
    isLoggedIn = true;
    userPoints = 4850;
    closeLoginModal();
    updateUIForLoggedInState();
}

function updateUIForLoggedInState() {
    // 1. Swap Sign-in button with Profile chip
    document.getElementById('header-login-btn').style.display = 'none';
    document.getElementById('header-profile-chip').style.display = 'flex';

    // 2. Welcome message update
    document.getElementById('dashboard-welcome-msg').textContent = 'Welcome back, Rameshbhai!';
    const welcomeSub = document.querySelector('#screen-dashboard .hero-banner .hero-text p');
    if (welcomeSub) welcomeSub.textContent = 'Welcome back to Raman Dairy Farms • Karnal District, Haryana • Weather: 32°C, Sunny';
    
    // Remove avatar grey filter
    const avatar = document.getElementById('farmer-avatar-img');
    if (avatar) avatar.style.filter = 'none';

    // 3. Update dashboard summary stats
    document.getElementById('metric-animals-val').textContent = '25 Animals';
    document.getElementById('metric-verified-val').textContent = '24 Active';
    document.getElementById('metric-milk-val').textContent = '482.5 Liters';
    document.getElementById('metric-points-val').textContent = '4,850 pts';
    
    // 4. Load roster cards with dynamic click loading
    const rosterGrid = document.getElementById('herd-roster-grid');
    rosterGrid.innerHTML = `
        <div class="animal-simple-card" onclick="loadCattleProfile('gauri'); switchScreen('profile')">
            <img src="assets/cow_gauri.png" alt="Gauri" class="animal-card-img">
            <div class="animal-card-info">
                <div>
                    <div class="animal-name-title">Gauri (GIR)</div>
                    <div class="animal-breed-lbl">MetaPashu ID: #GIR-0752</div>
                </div>
                <div class="animal-yield-lbl">24.2 L/day</div>
                <div class="status-row">
                    <span class="badge-tag healthy">Healthy</span>
                    <span class="badge-tag verified">Verified</span>
                </div>
            </div>
        </div>

        <div class="animal-simple-card" onclick="loadCattleProfile('ganga'); switchScreen('profile')">
            <img src="assets/cattle1.jpg" alt="Ganga" class="animal-card-img">
            <div class="animal-card-info">
                <div>
                    <div class="animal-name-title">Ganga (SAHIWAL)</div>
                    <div class="animal-breed-lbl">MetaPashu ID: #SHW-0941</div>
                </div>
                <div class="animal-yield-lbl">28.5 L/day</div>
                <div class="status-row">
                    <span class="badge-tag healthy">Healthy</span>
                    <span class="badge-tag verified">Verified</span>
                </div>
            </div>
        </div>

        <div class="animal-simple-card" onclick="loadCattleProfile('mohini'); switchScreen('profile')">
            <div class="animal-card-img" style="background-color: #e6f4ea; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: var(--primary-green); font-family: var(--font-heading); font-weight: 800;">M</div>
            <div class="animal-card-info">
                <div>
                    <div class="animal-name-title">Mohini (MURRAH)</div>
                    <div class="animal-breed-lbl">MetaPashu ID: #MRH-0104</div>
                </div>
                <div class="animal-yield-lbl">18.0 L/day</div>
                <div class="status-row">
                    <span class="badge-tag warning">Alert</span>
                    <span class="badge-tag verified">Verified</span>
                </div>
            </div>
        </div>
    `;

    // 5. Populate Due Tasks
    document.getElementById('dashboard-tasks-list').innerHTML = `
        <div class="task-item">
            <span>Ganga - Heat check</span>
            <button class="task-action-btn" onclick="alert('Heat cycle logged successfully.')">Log</button>
        </div>
        <div class="task-item" style="background-color: #f0fdf4; border-color: rgba(16, 185, 129, 0.15)">
            <span>Calf Gouri - Deworming</span>
            <span style="color: var(--secondary-green); font-size: 0.7rem;"><i class="fa-solid fa-check"></i> Done</span>
        </div>
        <div class="task-item">
            <span>Mohini - Udder check</span>
            <button class="task-action-btn" style="background-color: var(--accent-orange);" onclick="alert('Vet checkup scheduled for Mohini.')">Call Vet</button>
        </div>
    `;

    // 6. Populate Recent Activity
    document.getElementById('dashboard-activity-list').innerHTML = `
        <div class="activity-item">
            <i class="fa-solid fa-tint"></i>
            <div>
                <strong>Milk yield updated</strong>
                <div style="font-size: 0.7rem; color: var(--text-muted);">Ganga milked: 14.2 Liters • 2 hours ago</div>
            </div>
        </div>
        <div class="activity-item">
            <i class="fa-solid fa-syringe"></i>
            <div>
                <strong>FMD Vaccine uploaded</strong>
                <div style="font-size: 0.7rem; color: var(--text-muted);">Uploaded verification for Radha • Yesterday</div>
            </div>
        </div>
        <div class="activity-item">
            <i class="fa-solid fa-user-doctor"></i>
            <div>
                <strong>Vet visit complete</strong>
                <div style="font-size: 0.7rem; color: var(--text-muted);">Dr. Verma inspected udder health • June 10</div>
            </div>
        </div>
    `;

    // 7. Show rewards preview card
    document.getElementById('reward-preview-card').style.display = 'flex';

    // 8. Update points inside Rewards screen
    document.getElementById('rewards-points-total').textContent = userPoints.toLocaleString();
    document.getElementById('rewards-badges-box').innerHTML = `
        <span class="badge-tag verified" style="padding: 0.35rem 0.6rem;"><i class="fa-solid fa-droplet"></i> Clean Milk</span>
        <span class="badge-tag healthy" style="padding: 0.35rem 0.6rem;"><i class="fa-solid fa-heart"></i> Healthy Udder</span>
        <span class="badge-tag alert-pills" style="padding: 0.35rem 0.6rem;"><i class="fa-solid fa-certificate"></i> Vaccine Champ</span>
    `;

    // Try fetching from real API backend if URL is specified
    if (realBackendUrl) {
        fetchCattleDataFromBackend();
    }
}

// Points Redemption logic
function redeemReward(rewardName, cost) {
    if (!isLoggedIn) {
        alert("Please Sign In first to redeem rewards points.");
        openLoginModal();
        return;
    }
    if (userPoints < cost) {
        alert("Insufficient point balance.");
        return;
    }
    userPoints -= cost;
    document.getElementById('rewards-points-total').textContent = userPoints.toLocaleString();
    document.getElementById('metric-points-val').textContent = `${userPoints.toLocaleString()} pts`;
    
    // Update next level bar
    const nextLevelMsg = document.querySelector('#reward-preview-card p');
    if (nextLevelMsg) {
        nextLevelMsg.textContent = `Next level: **Platinum Farmer** (${userPoints} / 5,000 pts). Earn points by verifying documents.`;
    }

    // Submit redemption request if API is live
    if (realBackendUrl) {
        fetch(`${realBackendUrl}/api/rewards/redeem`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reward: rewardName, cost: cost })
        }).catch(err => console.error(err));
    }

    alert(`Successfully redeemed points for: ${rewardName}!`);
}

// BACKEND API CONNECT INTEGRATION HELPERS
function toggleBackendGuide() {
    document.getElementById('backend-guide-modal').classList.toggle('hidden');
}

function switchGuideTab(lang, btn) {
    const tabs = document.querySelectorAll('.guide-tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    btn.classList.add('active');

    if (lang === 'node') {
        document.getElementById('guide-code-node').classList.remove('hidden');
        document.getElementById('guide-code-python').classList.add('hidden');
    } else {
        document.getElementById('guide-code-node').classList.add('hidden');
        document.getElementById('guide-code-python').classList.remove('hidden');
    }
}

function connectToRealBackend() {
    const inputVal = document.getElementById('api-base-url-input').value.trim();
    if (!inputVal) {
        alert("Please specify a valid API URL.");
        return;
    }

    realBackendUrl = inputVal;
    document.getElementById('backend-status-text').innerHTML = `<span style="color: var(--secondary-green);"><i class="fa-solid fa-spinner fa-spin"></i> Connecting API...</span>`;
    
    // Test the API with a fetch GET request
    fetch(`${realBackendUrl}/api/cows`)
    .then(res => res.json())
    .then(json => {
        document.getElementById('backend-status-text').innerHTML = `Server: Connected to API`;
        alert(`Successfully connected to real backend API: ${realBackendUrl}`);
        toggleBackendGuide();
        if (isLoggedIn) {
            fetchCattleDataFromBackend();
        }
    })
    .catch(err => {
        console.error(err);
        document.getElementById('backend-status-text').innerHTML = `<span style="color: var(--accent-orange);">Connection Failed</span>`;
        alert(`Could not connect to ${realBackendUrl}. Falling back to high-fidelity simulation API.`);
        realBackendUrl = '';
    });
}

function fetchCattleDataFromBackend() {
    fetch(`${realBackendUrl}/api/cows`)
    .then(res => res.json())
    .then(json => {
        if (json.success && json.data.length > 0) {
            console.log('Successfully loaded cows from API database:', json.data);
            // Dynamically add API fetched data into local models
            json.data.forEach(cow => {
                const key = cow.name.toLowerCase();
                if (cattleData[key]) {
                    cattleData[key].metrics.todayMilk = `${cow.yield} Liters`;
                }
            });
            // Re-render Gauri profile as default
            loadCattleProfile(activeCattleId);
        }
    })
    .catch(err => console.error('Error fetching cows from backend API:', err));
}

// Automatically sync indicators on load
window.addEventListener('DOMContentLoaded', () => {
    // Language Swapper buttons active states
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Populate Gauri's profile details initially
    loadCattleProfile('gauri');
    switchProfileTab('overview', null);
});
