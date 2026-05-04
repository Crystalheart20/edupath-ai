document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeSwitch = document.getElementById('checkbox');
    const root = document.documentElement;
    const themeLabel = document.querySelector('.theme-switch-wrapper em');

    themeSwitch.addEventListener('change', (e) => {
        if (e.target.checked) {
            root.setAttribute('data-theme', 'light');
            themeLabel.textContent = 'Enable Dark Mode';
        } else {
            root.setAttribute('data-theme', 'dark');
            themeLabel.textContent = 'Enable Light Mode';
        }
    });

    // Form Wizard Logic
    let currentStep = 1;
    const totalSteps = 4;
    
    const btnNext = document.getElementById('btn-next');
    const btnPrev = document.getElementById('btn-prev');
    const btnSubmit = document.getElementById('btn-submit');
    const progressBar = document.querySelector('.progress-bar');
    
    function updateWizard() {
        // Update Form Steps
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });
        document.getElementById(`step-${currentStep}`).classList.add('active');

        // Update Progress Bar
        const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
        progressBar.style.setProperty('--progress', `${progressPercentage}%`);

        // Update Progress Labels
        document.querySelectorAll('.progress-steps .step').forEach((el, index) => {
            if (index < currentStep) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        });

        // Update Buttons
        if (currentStep === 1) {
            btnPrev.style.display = 'none';
        } else {
            btnPrev.style.display = 'block';
        }

        if (currentStep === totalSteps) {
            btnNext.style.display = 'none';
            btnSubmit.style.display = 'block';
        } else {
            btnNext.style.display = 'block';
            btnSubmit.style.display = 'none';
        }
    }

    btnNext.addEventListener('click', () => {
        // Basic validation check (just checking if required fields are filled)
        const currentFormStep = document.getElementById(`step-${currentStep}`);
        const inputs = currentFormStep.querySelectorAll('input[required], select[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value) valid = false;
        });

        if (!valid) {
            alert('Please fill out all required fields.');
            return;
        }

        if (currentStep < totalSteps) {
            currentStep++;
            updateWizard();
        }
    });

    btnPrev.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateWizard();
        }
    });

    // Form Submit -> Simulate AI
    const profileForm = document.getElementById('profile-form');
    const profileView = document.getElementById('profile-view');
    const dashboardView = document.getElementById('dashboard-view');
    const aiLoading = document.getElementById('ai-loading');
    const aiResults = document.getElementById('ai-results');
    const pageTitle = document.getElementById('page-title');
    
    const navProfile = document.getElementById('nav-profile');
    const navDashboard = document.getElementById('nav-dashboard');

    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Switch Views
        profileView.style.display = 'none';
        dashboardView.style.display = 'block';
        pageTitle.textContent = "Your Personalized Path";
        
        // Update Nav
        navProfile.classList.remove('active');
        navDashboard.classList.add('active');
        navDashboard.style.display = 'flex';

        // Extract Form Data
        const major = document.getElementById('input-major').value || 'Computer Science';
        const experience = document.getElementById('input-experience').value || '2';
        const degree = document.getElementById('input-degree').value || 'bachelors';

        // Simulate Network Request / AI Generation
        setTimeout(() => {
            generateAIResults(major, experience, degree);
        }, 2500);
    });

    // Simulated AI Response based on dynamic inputs
    function generateAIResults(major, experience, degree) {
        aiLoading.style.display = 'none';
        aiResults.style.display = 'block';

        // Determine Target Degree Level
        let targetDegree = "Master's";
        let targetBadge = "MSc";
        if (degree === 'masters') {
            targetDegree = "PhD/Doctoral";
            targetBadge = "PhD";
        } else if (degree === 'highschool') {
            targetDegree = "Bachelor's";
            targetBadge = "BSc";
        }

        // 1. Profile Summary
        document.getElementById('res-summary').innerHTML = `
            Your background in <strong>${major}</strong> combined with your <strong>${experience} years of experience</strong> makes you highly competitive for <strong>${targetDegree}</strong> programs. Your desire for tuition-free or full-funding options aligns perfectly with several top-tier global university ecosystems.
        `;

        // 2. Recommendations
        const opportunities = [
            {
                badge: "Tuition-Free", title: `${targetBadge} in Advanced ${major}`,
                uni: "Technical University of Munich (TUM)", loc: "Germany",
                match: `Excellent alignment with your ${major} background.`,
                funding: "No tuition fee; ~€900/month living cost.",
                applyUrl: "https://www.tum.de/en/studies/degree-programs"
            },
            {
                badge: "Fully Funded", title: `Research Assistantship (${targetBadge})`,
                uni: "University of Toronto", loc: "Canada",
                match: `Strong match for your research interest in ${major}.`,
                funding: "Full tuition coverage + $25k CAD stipend.",
                applyUrl: "https://sgs.calendar.utoronto.ca/"
            },
            {
                badge: "High-Value Scholarship", title: `Erasmus Mundus Joint ${targetBadge}`,
                uni: "Various European Varsities", loc: "Europe",
                match: `Perfect for global exposure in applied ${major}.`,
                funding: "Full tuition + €1,400/month stipend.",
                applyUrl: "https://erasmus-plus.ec.europa.eu/opportunities"
            }
        ];

        const oppHtml = opportunities.map(opp => `
            <div class="opp-card">
                <span class="opp-badge">${opp.badge}</span>
                <div class="opp-title">${opp.title}</div>
                <div class="opp-detail"><i class='bx bxs-institution'></i> ${opp.uni}</div>
                <div class="opp-detail"><i class='bx bx-map'></i> ${opp.loc}</div>
                <div class="opp-detail"><i class='bx bx-check-shield'></i> ${opp.match}</div>
                <div class="opp-detail"><i class='bx bx-wallet'></i> ${opp.funding}</div>
                <a href="javascript:void(0)" class="opp-link view-details-btn" data-title="${opp.title}" data-uni="${opp.uni}" data-apply="${opp.applyUrl}">View Details <i class='bx bx-right-arrow-alt'></i></a>
            </div>
        `).join('');
        document.getElementById('res-opportunities').innerHTML = oppHtml;

        // 3. Application Guide
        document.getElementById('res-guide').innerHTML = `
            <li>
                <strong>Update CV / Resume</strong>
                <span>Highlight your recent React/Python project.</span>
            </li>
            <li>
                <strong>Draft Statement of Purpose (SOP)</strong>
                <span>Emphasize your ${experience} years of experience and how it prepares you for advanced research.</span>
            </li>
            <li>
                <strong>Gather Recommendation Letters</strong>
                <span>Contact your former manager and a ${major} professor by next week.</span>
            </li>
            <li>
                <strong>Take Language Test</strong>
                <span>Ensure your IELTS is valid or book a new slot before October.</span>
            </li>
        `;

        // 4. PR / Settlement
        document.getElementById('res-pr').innerHTML = `
            <div class="accordion-item">
                <div class="accordion-header">Germany (TUM)</div>
                <div class="accordion-content">18-month post-study work visa. Pathway to PR (Niederlassungserlaubnis) typically available after 2 years of working in a field related to your degree. Tech jobs are in high demand.</div>
            </div>
            <div class="accordion-item">
                <div class="accordion-header">Canada (UofT)</div>
                <div class="accordion-content">Up to 3-year Post-Graduation Work Permit (PGWP). Exceptional pathway to PR via Express Entry (Canadian Experience Class), heavily favoring Canadian degree holders.</div>
            </div>
        `;

        // 5. Actions
        document.getElementById('res-actions').innerHTML = `
            <li><i class='bx bx-calendar-check'></i> <span>Mark application deadlines for TUM (May 31st).</span></li>
            <li><i class='bx bx-file-find'></i> <span>Review our SOP Templates in the App Tracker.</span></li>
            <li><i class='bx bx-book-reader'></i> <span>Would you like me to help you build a 6-month application calendar?</span></li>
        `;
    }

    const navProfile = document.getElementById('nav-profile');
    const navDashboard = document.getElementById('nav-dashboard');
    const navTracker = document.getElementById('nav-tracker');
    const trackerView = document.getElementById('tracker-view');

    // Navigation logic
    navProfile.addEventListener('click', (e) => {
        e.preventDefault();
        profileView.style.display = 'block';
        dashboardView.style.display = 'none';
        trackerView.style.display = 'none';
        navProfile.classList.add('active');
        navDashboard.classList.remove('active');
        navTracker.classList.remove('active');
        pageTitle.textContent = "Build Your Profile";
    });

    navDashboard.addEventListener('click', (e) => {
        e.preventDefault();
        profileView.style.display = 'none';
        dashboardView.style.display = 'block';
        trackerView.style.display = 'none';
        navDashboard.classList.add('active');
        navProfile.classList.remove('active');
        navTracker.classList.remove('active');
        pageTitle.textContent = "Your Personalized Path";
    });

    navTracker.addEventListener('click', (e) => {
        if(navTracker.classList.contains('disabled')) return;
        e.preventDefault();
        profileView.style.display = 'none';
        dashboardView.style.display = 'none';
        trackerView.style.display = 'block';
        navTracker.classList.add('active');
        navProfile.classList.remove('active');
        navDashboard.classList.remove('active');
        pageTitle.textContent = "Application Tracker";
    });

    // Modal Logic
    const modal = document.getElementById('details-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    // Attach event listeners dynamically since buttons are generated later
    document.addEventListener('click', function(e) {
        if(e.target && e.target.closest('.view-details-btn')) {
            const btn = e.target.closest('.view-details-btn');
            const title = btn.getAttribute('data-title');
            const uni = btn.getAttribute('data-uni');
            const applyUrl = btn.getAttribute('data-apply');
            
            modalTitle.textContent = `${title} at ${uni}`;
            modalBody.innerHTML = `
                <p><strong>Program Overview:</strong> This highly competitive program offers an incredible opportunity to advance your studies abroad.</p>
                <p><strong>Application Requirements:</strong></p>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>Updated CV & Statement of Purpose</li>
                    <li>2 Letters of Recommendation</li>
                    <li>Official Academic Transcripts</li>
                </ul>
                <div style="margin-top: 20px; text-align: right;">
                    <button class="btn btn-primary" onclick="window.open('${applyUrl}', '_blank')">Apply Now</button>
                </div>
            `;
            modal.style.display = "block";
        }
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });

    // Copy to Clipboard Logic
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.currentTarget.getAttribute('data-target');
            const textToCopy = document.getElementById(targetId).innerText;
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalHtml = e.currentTarget.innerHTML;
                e.currentTarget.innerHTML = "<i class='bx bx-check'></i> Copied!";
                setTimeout(() => { e.currentTarget.innerHTML = originalHtml; }, 2000);
            });
        });
    });
});
