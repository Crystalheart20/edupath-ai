document.addEventListener('DOMContentLoaded', () => {
    const profileForm = document.getElementById('profile-form');
    const profileBuilderView = document.getElementById('profile-builder');
    const dashboardView = document.getElementById('dashboard');
    const btnBack = document.getElementById('btn-back');

    const degreeInput = document.getElementById('degree');
    const gpaInput = document.getElementById('gpa');
    const experienceInput = document.getElementById('experience');
    const budgetInput = document.getElementById('budget');
    const goalsInput = document.getElementById('goals');
    
    const greetingText = document.getElementById('user-greeting');
    const strengthsText = document.getElementById('strengths-text');

    // Handle CV Upload Auto-Fill
    const cvUpload = document.getElementById('cv-upload');
    const uploadText = document.getElementById('upload-text');
    
    cvUpload.addEventListener('change', (e) => {
        if(e.target.files.length > 0) {
            const fileName = e.target.files[0].name;
            uploadText.innerHTML = `Parsing <strong>${fileName}</strong>... <span class="spinner">⏳</span>`;
            
            // Simulate AI parsing delay
            setTimeout(() => {
                // Auto-fill the form with mock data
                degreeInput.value = "BSc Computer Science";
                gpaInput.value = "4.5/5.0";
                experienceInput.value = "2 years as Data Analyst at a Fintech Startup. Built automated reporting pipelines.";
                budgetInput.value = "fully-funded";
                goalsInput.value = "MSc Data Science in Canada or Europe";
                
                uploadText.innerHTML = `✅ Successfully extracted data from <strong>${fileName}</strong>!`;
                uploadText.style.color = "#4ade80"; // Success green
            }, 1500);
        }
    });

    // Handle Form Submission
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload

        // Simulate a slight delay for processing animation
        const submitBtn = profileForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Analyzing Profile...';
        
        setTimeout(() => {
            // Personalize Dashboard based on input
            const degree = degreeInput.value || 'your field';
            const gpa = gpaInput.value || 'strong';
            
            greetingText.innerText = `Welcome! Here is your personalized roadmap based on your background in ${degree}.`;
            strengthsText.innerText = `Your academic record (${gpa}) combined with practical industry experience makes you a highly competitive candidate for top-tier graduate STEM programs.`;

            // Transition to Dashboard
            profileBuilderView.classList.remove('active');
            profileBuilderView.classList.add('hidden');
            
            setTimeout(() => {
                profileBuilderView.style.display = 'none';
                dashboardView.style.display = 'block';
                
                // Small delay to allow display:block to apply before animating opacity
                setTimeout(() => {
                    dashboardView.classList.remove('hidden');
                    dashboardView.classList.add('active');
                }, 50);
            }, 500); // Matches CSS transition duration

            // Reset button text
            submitBtn.innerText = originalText;
        }, 800);
    });

    // Handle Edit Profile Back Button
    btnBack.addEventListener('click', () => {
        dashboardView.classList.remove('active');
        dashboardView.classList.add('hidden');
        
        setTimeout(() => {
            dashboardView.style.display = 'none';
            profileBuilderView.style.display = 'block';
            
            setTimeout(() => {
                profileBuilderView.classList.remove('hidden');
                profileBuilderView.classList.add('active');
            }, 50);
        }, 500);
    });
});
