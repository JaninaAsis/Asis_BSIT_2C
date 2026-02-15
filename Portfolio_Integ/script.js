/*
    === Portfolio Project Requirements Highlight ===
    1. API Integrations (3 required):
       - GitHub API: Loads repositories dynamically
       - Formspree API: Handles contact form submissions
       - Leaflet Map API: Displays your location on a map

    2. Transaction Features (2 required):
       - Project Inquiry: User submits project requests via form
       - Feedback: User submits feedback/testimonials
*/

//////////////////////////////////////////////////////////
// Leaflet Map Initialization (API Integration #1)
//////////////////////////////////////////////////////////
(function() {
    'use strict';
    
    function initMap() {
        const mapElement = document.getElementById('leaflet-map');
        if (!mapElement) return;

        // Initialize map centered on exact location (Leaflet API)
        const map = L.map('leaflet-map').setView([14.17174098627696, 122.91506436720012], 16);

        // Tile layer from OpenStreetMap (part of Leaflet API)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        // Add marker at exact location
        L.marker([14.17174098627696, 122.91506436720012]).addTo(map)
            .bindPopup('<b>Janna Marie</b><br>Ecology Subdivision<br>Vinzons, Camarines Norte, PH')
            .openPopup();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMap);
    } else {
        initMap();
    }
})();

//////////////////////////////////////////////////////////
// Hamburger Menu Toggle
//////////////////////////////////////////////////////////
(function() {
    'use strict';
    
    function initHamburger() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.querySelector('.nav-menu');

        if (!hamburger || !navMenu) {
            console.warn('Hamburger or nav-menu element not found');
            return;
        }

        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('header')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHamburger);
    } else {
        initHamburger();
    }
})();

//////////////////////////////////////////////////////////
// Skills Tab Switching & Progress Animation
//////////////////////////////////////////////////////////
document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".skills-tabs button");
    const tabContents = document.querySelectorAll(".tab-content");

    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener("click", () => {
    
                tabButtons.forEach(btn => btn.classList.remove("active"));
                tabContents.forEach(content => content.classList.remove("active"));

                button.classList.add("active");

                const targetTab = button.getAttribute("data-tab");
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add("active");
                    triggerProgressAnimation();
                }
            });
        });
    }

    function triggerProgressAnimation() {
        const progressCircles = document.querySelectorAll('.progress-circle');
        progressCircles.forEach(circle => {
            // Reset animation
            circle.style.animation = 'none';
            void circle.offsetWidth;
            circle.style.animation = '';
        });
    }

    triggerProgressAnimation();
});

//////////////////////////////////////////////////////////
// Contact Form Handling (API Integration #2 & Transaction Feature #1 & #2)
//////////////////////////////////////////////////////////
(function() {
    'use strict';

    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        const feedbackEl = document.getElementById('formFeedback');
        const submitBtn = document.getElementById('contactSubmit');
        const feedbackFields = document.getElementById('feedbackFields');
        const projectFields = document.getElementById('projectFields');

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Determine if user is submitting Feedback or Project Inquiry
            const isFeedbackSubmit = feedbackFields && feedbackFields.classList.contains('active');
            const projectTypeInput = form.querySelector('[name="project_type"]');
            const descriptionInput = form.querySelector('[name="description"]');
            const feedbackMessageInput = form.querySelector('[name="feedback_message"]');

            // Form validation
            if (isFeedbackSubmit) {
                if (!feedbackMessageInput || !feedbackMessageInput.value.trim()) {
                    alert('Please enter your feedback');
                    feedbackMessageInput.focus();
                    return;
                }
            } else {
                if (!projectTypeInput || !projectTypeInput.value.trim()) {
                    alert('Please select a project type');
                    projectTypeInput.focus();
                    return;
                }
                if (!descriptionInput || !descriptionInput.value.trim()) {
                    alert('Please enter a description');
                    descriptionInput.focus();
                    return;
                }
            }

            // Show loading spinner
            submitBtn.disabled = true;
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner"></span> Sending...';

            const overlay = document.getElementById('formOverlay');
            const toast = document.getElementById('submitToast');
            const toastMsg = toast ? toast.querySelector('.toast-message') : null;
            if (overlay) { overlay.style.display = 'flex'; overlay.setAttribute('aria-hidden','false'); }

            // ===============================
            // API Integration: Formspree (#2)
            // ===============================
            const action = form.getAttribute('action') || window.location.href;
            const method = (form.getAttribute('method') || 'POST').toUpperCase();
            const formData = new FormData(form);

            fetch(action, {
                method: method,
                body: formData,
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    // ===============================
                    // Transaction Feature #2: Feedback
                    // ===============================
                    if (isFeedbackSubmit) {
                        const feedbackList = JSON.parse(localStorage.getItem('feedbackList') || '[]');
                        
                        const newFeedback = {
                            name: form.name.value,
                            message: form.feedback_message.value,
                            rating: form.rating.value || 'Not rated',
                            ip: form.user_ip.value,
                            date: new Date().toISOString()
                        };

                        feedbackList.push(newFeedback);

                        // Save feedback to localStorage (simulated database)
                        localStorage.setItem('feedbackList', JSON.stringify(feedbackList));

                        // Display feedback immediately
                        setTimeout(() => {
                            const feedbackSection = document.getElementById('feedbackSection');
                            if (feedbackSection) {
                                feedbackSection.style.display = 'block';
                                displayFeedback();
                                feedbackSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                        }, 1000);
                    }

                    form.reset();
                    if (toastMsg) toastMsg.textContent = 'Message sent';
                    if (toast) { toast.style.display = 'flex'; toast.setAttribute('aria-hidden','false'); }
                } else {
                    if (toastMsg) toastMsg.textContent = 'Failed to send';
                    if (toast) { toast.style.display = 'flex'; toast.setAttribute('aria-hidden','false'); }
                }
            }).catch(() => {
                if (toastMsg) toastMsg.textContent = 'Network error';
                if (toast) { toast.style.display = 'flex'; toast.setAttribute('aria-hidden','false'); }
            }).finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                if (overlay) { overlay.style.display = 'none'; overlay.setAttribute('aria-hidden','true'); }
                if (toast) {
                    setTimeout(() => { toast.style.display = 'none'; toast.setAttribute('aria-hidden','true'); }, 5000);
                }
            });
        });

        // Toast close button handler
        const toast = document.getElementById('submitToast');
        if (toast) {
            const toastClose = document.getElementById('toastClose');
            const toastMsg = toast.querySelector('.toast-message');
            if (toastClose) toastClose.addEventListener('click', () => { toast.style.display = 'none'; toast.setAttribute('aria-hidden','true'); });
        }

        function showFeedback(message, type) {
            if (!feedbackEl) return;
            feedbackEl.className = 'form-feedback ' + (type === 'success' ? 'success' : 'error');
            feedbackEl.textContent = message;
            feedbackEl.style.display = 'block';
            setTimeout(() => { feedbackEl.style.display = 'none'; }, 5000);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initContactForm);
    } else {
        initContactForm();
    }
})();

//////////////////////////////////////////////////////////
// Form Toggle: Project Inquiry vs Feedback (Transaction Feature #1 & #2)
//////////////////////////////////////////////////////////
(function() {
    'use strict';

    function initFormToggle() {
        const toggleButtons = document.querySelectorAll('.form-toggle .toggle-btn');
        const projectFields = document.getElementById('projectFields');
        const feedbackFields = document.getElementById('feedbackFields');
        const contactForm = document.getElementById('contactForm');

        if (!toggleButtons || !projectFields || !feedbackFields) return;

        toggleButtons.forEach(button => {
            button.addEventListener('click', function() {
                const formType = this.getAttribute('data-form');
                const formAction = this.getAttribute('data-action');

                toggleButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                if (contactForm && formAction) {
                    // ===============================
                    // Transaction Feature #1: Project Inquiry
                    // ===============================
                    // Sets form action to the project Formspree endpoint
                    contactForm.setAttribute('action', formAction);
                }
       
                projectFields.classList.remove('active');
                feedbackFields.classList.remove('active');

                if (formType === 'project') {
                    projectFields.classList.add('active');
                } else if (formType === 'feedback') {
                    feedbackFields.classList.add('active');
                }
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFormToggle);
    } else {
        initFormToggle();
    }
})();

//////////////////////////////////////////////////////////
// GitHub API Integration (API Integration #3)
//////////////////////////////////////////////////////////
(function() {
    'use strict';

    const btn = document.getElementById('loadGithub');
    const container = document.getElementById('github-projects');

    if (!btn || !container) return;

    btn.addEventListener('click', function(e) {
        e.preventDefault();

        container.style.display = 'block';
        container.innerHTML = "<p>Loading GitHub projects...</p>";

        setTimeout(() => {
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);

        // ===============================
        // API Integration #3: GitHub API
        // Fetches user repositories and displays them dynamically
        // ===============================
        fetch("https://api.github.com/users/JaninaAsis/repos")
            .then(response => response.json())
            .then(repos => {

                container.innerHTML = `
                    <div class="projects-header" style="margin-bottom: 50px;">
                        <div>
                            <h1>My <span>GitHub</span></h1>
                            <p>Exploring my open source repositories and code</p>
                        </div>
                    </div>
                `;

                repos.forEach(repo => {
                    const card = document.createElement("div");
                    card.className = "project-card";
                    card.style.marginBottom = "20px";

                    card.innerHTML = `
                        <span class="project-type"><i class="fab fa-github"></i> GitHub Repository</span>
                        <h3>${repo.name}</h3>
                        <p>${repo.description || "No description provided."}</p>

                        <div class="project-links">
                            <a href="${repo.html_url}" target="_blank" class="repo-btn">View Repository →</a>
                        </div>
                    `;

                    container.appendChild(card);
                });
            })
            .catch(error => {
                container.innerHTML = "<p>Failed to load GitHub projects.</p>";
                console.error(error);
            });
    });
})();

//////////////////////////////////////////////////////////
// IP Integration & Feedback Display (Support for Feedback Transaction)
//////////////////////////////////////////////////////////
(function() {
    'use strict';

    function captureIpAddress() {
        fetch('https://api.ipify.org')
            .then(response => response.text())
            .then(ip => {
                const ipInput = document.getElementById('userIp');
                if (ipInput) ipInput.value = ip;
            })
            .catch(error => console.log('IP fetch failed:', error));
    }

    function convertRatingToStars(rating) {
        if (!rating) return '';
        let starCount = 0;
        if (rating.includes('5')) starCount = 5;
        else if (rating.includes('4')) starCount = 4;
        else if (rating.includes('3')) starCount = 3;
        else if (rating.includes('2')) starCount = 2;
        else if (rating.includes('1')) starCount = 1;
        return '❤️'.repeat(starCount);
    }

    function displayFeedback() {
        const feedbackDisplay = document.getElementById('feedbackDisplay');
        if (!feedbackDisplay) return;

        const feedbackList = JSON.parse(localStorage.getItem('feedbackList') || '[]');

        if (feedbackList.length === 0) {
            feedbackDisplay.innerHTML = '<p style="text-align: center; color: #999; grid-column: 1/-1;">No feedback yet. Be the first to share!</p>';
            return;
        }

        feedbackDisplay.innerHTML = '';
        feedbackList.sort((a, b) => new Date(b.date) - new Date(a.date));

        feedbackList.slice(0, 6).forEach(feedback => {
            const card = document.createElement('div');
            card.className = 'feedback-card';

            const date = new Date(feedback.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });

            const stars = convertRatingToStars(feedback.rating);

            card.innerHTML = `
                <div class="feedback-header">
                    <div class="feedback-name">${feedback.name}</div>
                    ${stars ? `<div class="feedback-rating">${stars}</div>` : ''}
                </div>
                <p class="feedback-message">${feedback.message}</p>
                <div class="feedback-meta">
                    <div>${date}</div>
                </div>
            `;

            feedbackDisplay.appendChild(card);
        });
    }

    function initViewFeedbackBtn() {
        const viewFeedbackBtn = document.getElementById('viewFeedbackBtn');
        const feedbackSection = document.getElementById('feedbackSection');
        if (!viewFeedbackBtn || !feedbackSection) return;

        viewFeedbackBtn.addEventListener('click', function(e) {
            e.preventDefault();
            feedbackSection.style.display = 'block';
            setTimeout(() => {
                feedbackSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        });
    }

    function initFeedbackSave() {
        displayFeedback();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            captureIpAddress();
            displayFeedback();
            initFeedbackSave();
            initViewFeedbackBtn();
        });
    } else {
        captureIpAddress();
        displayFeedback();
        initFeedbackSave();
        initViewFeedbackBtn();
    }
})();
