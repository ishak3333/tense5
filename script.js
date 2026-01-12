// Main JavaScript for Mobile Tense & Verb Master App

// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const menuBtn = document.getElementById('menuBtn');
const closeNav = document.getElementById('closeNav');
const mobileNav = document.getElementById('mobileNav');
const overlay = document.getElementById('overlay');
const langToggleBtn = document.getElementById('langToggleBtn');
const themeToggle = document.getElementById('themeToggle');
const mainContent = document.getElementById('mainContent');
const progressBar = document.getElementById('progressBar');
const contentModal = document.getElementById('contentModal');
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const fileUpload = document.getElementById('fileUpload');
const demoUpload = document.getElementById('demoUpload');
const uploadPreview = document.getElementById('uploadPreview');

// State Variables
let currentLanguage = 'en';
let currentTheme = 'light';
let currentSection = 'home';
let activeFilter = 'all';

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    // Simulate loading
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        initApp();
    }, 1500);
});

// Initialize Application
function initApp() {
    // Set initial language
    setLanguage(currentLanguage);
    
    // Set initial theme
    setTheme(currentTheme);
    
    // Initialize event listeners
    initEventListeners();
    
    // Load initial content
    loadSection('home');
    
    // Initialize animations
    initAnimations();
    
    // Update progress bar on scroll
    window.addEventListener('scroll', updateProgressBar);
}

// Initialize Event Listeners
function initEventListeners() {
    // Menu toggle
    menuBtn.addEventListener('click', toggleMenu);
    closeNav.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);
    
    // Language toggle
    langToggleBtn.addEventListener('click', toggleLanguage);
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Bottom navigation
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href').substring(1);
            navigateTo(target);
        });
    });
    
    // Mobile navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href').substring(1);
            navigateTo(target);
            toggleMenu();
        });
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
        contentModal.classList.remove('active');
    });
    
    // File upload
    fileUpload.addEventListener('change', handleFileUpload);
    demoUpload.addEventListener('click', showDemoUpload);
    
    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active tab
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Get filter type
            activeFilter = this.dataset.filter;
            
            // Reload content based on current section
            if (currentSection === 'tenses') {
                loadTenses();
            } else if (currentSection === 'verbs') {
                loadVerbRules();
            }
        });
    });
    
    // Search functionality
    const tenseSearch = document.getElementById('tenseSearch');
    if (tenseSearch) {
        tenseSearch.addEventListener('input', filterTenses);
    }
    
    const verbSearch = document.getElementById('verbSearch');
    if (verbSearch) {
        verbSearch.addEventListener('input', filterVerbRules);
    }
}

// Toggle Mobile Menu
function toggleMenu() {
    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
}

// Toggle Language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'bn' : 'en';
    setLanguage(currentLanguage);
    
    // Update language button text
    langToggleBtn.querySelector('.en-text').textContent = currentLanguage === 'en' ? 'EN' : 'বাং';
    langToggleBtn.querySelector('.bn-text').textContent = currentLanguage === 'en' ? 'EN' : 'বাং';
    
    // Show toast notification
    showToast(currentLanguage === 'en' ? 'Language changed to English' : 'ভাষা বাংলায় পরিবর্তিত হয়েছে');
}

// Set Language
function setLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.setAttribute('data-language', lang);
    
    // Update all dynamic content
    updateContentForLanguage();
}

// Update content based on language
function updateContentForLanguage() {
    // Reload current section with new language
    if (currentSection) {
        loadSection(currentSection);
    }
}

// Toggle Theme
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(currentTheme);
    
    // Update theme button
    const themeIcon = themeToggle.querySelector('i');
    themeIcon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    // Show toast notification
    showToast(currentLanguage === 'en' ? `Switched to ${currentTheme} mode` : `${currentTheme === 'dark' ? 'ডার্ক' : 'লাইট'} মোড সক্রিয় হয়েছে`);
}

// Set Theme
function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    
    // Save theme preference
    localStorage.setItem('theme', theme);
}

// Navigate to Section
function navigateTo(sectionId) {
    loadSection(sectionId);
    
    // Update active navigation items
    updateActiveNav(sectionId);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load Section Content
function loadSection(sectionId) {
    currentSection = sectionId;
    
    // Hide all sections
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Load specific content
        switch(sectionId) {
            case 'home':
                // Home is already loaded
                break;
            case 'tenses':
                loadTenses();
                break;
            case 'passive':
                loadPassiveVoice();
                break;
            case 'verbs':
                loadVerbRules();
                break;
            case 'practice':
                // Practice section is already loaded
                break;
            case 'future':
                // Future section is already loaded
                break;
        }
    }
}

// Update Active Navigation
function updateActiveNav(sectionId) {
    // Update bottom navigation
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
        }
    });
    
    // Update mobile navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
        }
    });
}

// Load Tenses Content
function loadTenses() {
    const tensesList = document.getElementById('tensesList');
    if (!tensesList) return;
    
    // Clear existing content
    tensesList.innerHTML = '';
    
    // Filter tenses based on active filter
    let filteredTenses = tenseData.tenses;
    if (activeFilter !== 'all') {
        filteredTenses = tenseData.tenses.filter(tense => tense.category === activeFilter);
    }
    
    // Create tense items
    filteredTenses.forEach(tense => {
        const tenseItem = document.createElement('div');
        tenseItem.className = 'tense-item';
        tenseItem.dataset.id = tense.id;
        tenseItem.dataset.category = tense.category;
        
        tenseItem.innerHTML = `
            <div class="tense-header">
                <div class="tense-title">
                    ${currentLanguage === 'en' ? tense.name : tense.bengaliName}
                </div>
                <div class="tense-category ${tense.category}">
                    ${tense.category.toUpperCase()}
                </div>
            </div>
            <div class="tense-structure">
                ${currentLanguage === 'en' ? tense.structure.en : tense.structure.bn}
            </div>
            <div class="tense-usage">
                <div class="tense-example">
                    <i class="fas fa-comment-alt"></i>
                    ${currentLanguage === 'en' ? tense.usage.en[0] : tense.usage.bn[0]}
                </div>
            </div>
        `;
        
        // Add click event
        tenseItem.addEventListener('click', () => showTenseDetails(tense));
        
        tensesList.appendChild(tenseItem);
    });
    
    // Add animation
    gsap.from('.tense-item', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.1
    });
}

// Filter Tenses
function filterTenses() {
    const searchTerm = document.getElementById('tenseSearch').value.toLowerCase();
    const tenseItems = document.querySelectorAll('.tense-item');
    
    tenseItems.forEach(item => {
        const title = item.querySelector('.tense-title').textContent.toLowerCase();
        const structure = item.querySelector('.tense-structure').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || structure.includes(searchTerm)) {
            item.style.display = 'block';
            gsap.to(item, { opacity: 1, y: 0, duration: 0.3 });
        } else {
            gsap.to(item, {
                opacity: 0,
                y: 20,
                duration: 0.3,
                onComplete: () => {
                    item.style.display = 'none';
                }
            });
        }
    });
}

// Show Tense Details in Modal
function showTenseDetails(tense) {
    // Set modal title
    modalTitle.textContent = currentLanguage === 'en' ? tense.name : tense.bengaliName;
    
    // Build modal content
    modalBody.innerHTML = `
        <div class="modal-structure">
            <strong>${currentLanguage === 'en' ? 'Structure:' : 'গঠন:'}</strong><br>
            ${currentLanguage === 'en' ? tense.structure.en : tense.structure.bn}
        </div>
        
        <div class="modal-section">
            <h4>${currentLanguage === 'en' ? 'Usage:' : 'ব্যবহার:'}</h4>
            <ul>
                ${(currentLanguage === 'en' ? tense.usage.en : tense.usage.bn)
                    .map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h4>${currentLanguage === 'en' ? 'Examples:' : 'উদাহরণ:'}</h4>
            <div class="modal-examples">
                ${tense.examples.map(example => `
                    <div class="modal-example">
                        <div class="example-en"><strong>EN:</strong> ${example.en}</div>
                        <div class="example-bn"><strong>BN:</strong> ${example.bn}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h4>${currentLanguage === 'en' ? 'Passive Form:' : 'প্যাসিভ রূপ:'}</h4>
            <div class="modal-structure">
                ${currentLanguage === 'en' ? tense.passive.en : tense.passive.bn}
            </div>
        </div>
        
        <div class="modal-section">
            <h4>${currentLanguage === 'en' ? 'Notes:' : 'নোট:'}</h4>
            <p>${currentLanguage === 'en' ? tense.notes.en : tense.notes.bn}</p>
        </div>
    `;
    
    // Show modal
    contentModal.classList.add('active');
}

// Load Passive Voice Content
function loadPassiveVoice() {
    const passiveRules = document.getElementById('passiveRules');
    if (!passiveRules) return;
    
    // Clear existing content
    passiveRules.innerHTML = '';
    
    // Create rule items
    tenseData.passiveRules.forEach(rule => {
        const ruleItem = document.createElement('div');
        ruleItem.className = 'rule-item';
        
        ruleItem.innerHTML = `
            <h4>${currentLanguage === 'en' ? rule.title.en : rule.title.bn}</h4>
            <p>${currentLanguage === 'en' ? rule.description.en : rule.description.bn}</p>
            
            <div class="structure-box">
                ${currentLanguage === 'en' ? rule.structure.en : rule.structure.bn}
            </div>
            
            <div class="rule-examples">
                <h5>${currentLanguage === 'en' ? 'Examples:' : 'উদাহরণ:'}</h5>
                ${rule.examples.map(example => `
                    <div class="example-item">
                        <div class="example-en">${example.en}</div>
                        <div class="example-bn">${example.bn}</div>
                    </div>
                `).join('')}
            </div>
        `;
        
        passiveRules.appendChild(ruleItem);
    });
    
    // Add animation
    gsap.from('.rule-item', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.1
    });
}

// Load Verb Rules
function loadVerbRules() {
    const verbsContainer = document.getElementById('verbsContainer');
    if (!verbsContainer) return;
    
    // Clear existing content
    verbsContainer.innerHTML = '';
    
    // Create verb rule cards
    verbRulesData.rules.forEach(rule => {
        const ruleCard = document.createElement('div');
        ruleCard.className = 'verb-rule-card';
        ruleCard.dataset.id = rule.id;
        
        ruleCard.innerHTML = `
            <div class="rule-number">${rule.number}</div>
            <h3>${currentLanguage === 'en' ? rule.title.en : rule.title.bn}</h3>
            <p>${currentLanguage === 'en' ? rule.description.en : rule.description.bn}</p>
            
            <div class="rule-details">
                <h4>${currentLanguage === 'en' ? 'Key Points:' : 'মূল বিষয়:'}</h4>
                <ul>
                    ${(currentLanguage === 'en' ? rule.details.en : rule.details.bn)
                        .map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            
            <div class="verb-examples">
                <h4>${currentLanguage === 'en' ? 'Examples:' : 'উদাহরণ:'}</h4>
                ${rule.examples.map(example => `
                    <div class="example-item">
                        <div class="example-en">${example.en}</div>
                        <div class="example-bn">${example.bn}</div>
                    </div>
                `).join('')}
            </div>
        `;
        
        // Add click event to show details
        ruleCard.addEventListener('click', () => showVerbRuleDetails(rule));
        
        verbsContainer.appendChild(ruleCard);
    });
    
    // Add animation
    gsap.from('.verb-rule-card', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.1
    });
}

// Filter Verb Rules
function filterVerbRules() {
    const searchTerm = document.getElementById('verbSearch').value.toLowerCase();
    const verbCards = document.querySelectorAll('.verb-rule-card');
    
    verbCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
            gsap.to(card, { opacity: 1, y: 0, duration: 0.3 });
        } else {
            gsap.to(card, {
                opacity: 0,
                y: 20,
                duration: 0.3,
                onComplete: () => {
                    card.style.display = 'none';
                }
            });
        }
    });
}

// Show Verb Rule Details
function showVerbRuleDetails(rule) {
    // Set modal title
    modalTitle.textContent = currentLanguage === 'en' ? rule.title.en : rule.title.bn;
    
    // Build modal content
    modalBody.innerHTML = `
        <div class="modal-section">
            <h4>${currentLanguage === 'en' ? 'Description:' : 'বর্ণনা:'}</h4>
            <p>${currentLanguage === 'en' ? rule.description.en : rule.description.bn}</p>
        </div>
        
        <div class="modal-section">
            <h4>${currentLanguage === 'en' ? 'Key Points:' : 'মূল বিষয়:'}</h4>
            <ul>
                ${(currentLanguage === 'en' ? rule.details.en : rule.details.bn)
                    .map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h4>${currentLanguage === 'en' ? 'Examples:' : 'উদাহরণ:'}</h4>
            <div class="modal-examples">
                ${rule.examples.map(example => `
                    <div class="modal-example">
                        <div class="example-en"><strong>EN:</strong> ${example.en}</div>
                        <div class="example-bn"><strong>BN:</strong> ${example.bn}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Show modal
    contentModal.classList.add('active');
}

// Start Practice Exercise
function startExercise(type) {
    let message = '';
    
    if (currentLanguage === 'en') {
        switch(type) {
            case 'fill':
                message = 'Fill in the blanks exercise will be available in the next update.';
                break;
            case 'tense':
                message = 'Tense identification exercise coming soon!';
                break;
            case 'passive':
                message = 'Active-Passive conversion exercise is under development.';
                break;
        }
    } else {
        switch(type) {
            case 'fill':
                message = 'শূন্যস্থান পূরণের অনুশীলনী পরবর্তী আপডেটে উপলব্ধ হবে।';
                break;
            case 'tense':
                message = 'টেন্স চিহ্নিতকরণ অনুশীলনী শীঘ্রই আসছে!';
                break;
            case 'passive':
                message = 'এক্টিভ-প্যাসিভ রূপান্তর অনুশীলনী উন্নয়নাধীন।';
                break;
        }
    }
    
    showToast(message);
}

// Handle File Upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    
    if (file && file.name.endsWith('.html')) {
        // Show success message
        showToast(currentLanguage === 'en' 
            ? `File "${file.name}" uploaded successfully!` 
            : `"${file.name}" ফাইল সফলভাবে আপলোড হয়েছে!`);
        
        // Show preview
        uploadPreview.innerHTML = `
            <div>
                <i class="fas fa-file-code" style="font-size: 2rem; color: var(--primary-color); margin-bottom: 10px;"></i>
                <h4>${file.name}</h4>
                <p>${currentLanguage === 'en' ? 'HTML file ready for processing' : 'প্রক্রিয়াকরণের জন্য HTML ফাইল প্রস্তুত'}</p>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 10px;">
                    ${currentLanguage === 'en' ? 'New grammar content will be added soon.' : 'নতুন ব্যাকরণ বিষয়বস্তু শীঘ্রই যুক্ত করা হবে।'}
                </p>
            </div>
        `;
        
        // Reset file input
        event.target.value = '';
    } else {
        showToast(currentLanguage === 'en' 
            ? 'Please select an HTML file.' 
            : 'দয়া করে একটি HTML ফাইল নির্বাচন করুন।');
    }
}

// Show Demo Upload
function showDemoUpload() {
    uploadPreview.innerHTML = `
        <div>
            <i class="fas fa-file-alt" style="font-size: 2rem; color: var(--success-color); margin-bottom: 10px;"></i>
            <h4>connectors.html</h4>
            <p>${currentLanguage === 'en' ? 'Demo: Connectors Rules' : 'ডেমো: সংযোজক নিয়ম'}</p>
            <div style="text-align: left; margin-top: 15px;">
                <h5>${currentLanguage === 'en' ? 'Content Preview:' : 'বিষয়বস্তু প্রিভিউ:'}</h5>
                <ul style="font-size: 0.9rem;">
                    <li>${currentLanguage === 'en' ? 'Types of connectors' : 'সংযোজকের প্রকারভেদ'}</li>
                    <li>${currentLanguage === 'en' ? 'Usage rules with examples' : 'উদাহরণ সহ ব্যবহার নিয়ম'}</li>
                    <li>${currentLanguage === 'en' ? 'Practice exercises' : 'অনুশীলনী'}</li>
                </ul>
            </div>
        </div>
    `;
    
    showToast(currentLanguage === 'en' 
        ? 'Demo file preview loaded' 
        : 'ডেমো ফাইল প্রিভিউ লোড করা হয়েছে');
}

// Show Toast Notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Update Progress Bar
function updateProgressBar() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    
    const progress = (scrolled / documentHeight) * 100;
    progressBar.style.width = `${progress}%`;
}

// Initialize Animations
function initAnimations() {
    // Animate floating elements
    gsap.to('.float-el', {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        stagger: 0.5
    });
    
    // Animate stats on home page
    const stats = document.querySelectorAll('.stat-info h3');
    if (stats.length > 0) {
        stats.forEach(stat => {
            const finalValue = parseInt(stat.textContent);
            let currentValue = 0;
            
            const counter = setInterval(() => {
                if (currentValue >= finalValue) {
                    clearInterval(counter);
                    return;
                }
                currentValue++;
                stat.textContent = currentValue + (stat.textContent.includes('+') ? '+' : '');
            }, 50);
        });
    }
}

// Back button functionality (for Android/iOS)
window.addEventListener('popstate', function() {
    // Handle back navigation if needed
});

// PWA Features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js').then(
            function(registration) {
                console.log('ServiceWorker registration successful');
            },
            function(err) {
                console.log('ServiceWorker registration failed: ', err);
            }
        );
    });
}

// Add to Home Screen prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later
    deferredPrompt = e;
    // Show custom install button if needed
});

// Export functions for global access
window.navigateTo = navigateTo;
window.startExercise = startExercise;