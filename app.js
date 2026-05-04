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

    // Setup pdf.js worker
    const pdfjsLib = window['pdfjs-dist/build/pdf'];
    if(pdfjsLib) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
    }

    // Extraction function
    async function extractTextFromPDF(file) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        let fullText = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + ' ';
        }
        return fullText;
    }

    // Heuristic Parsing Logic
    function parseCVData(text) {
        let extractedGPA = "";
        let extractedDegree = "";
        let extractedExp = "";

        // Attempt to find GPA (e.g., GPA: 4.0, or 3.8/4.0)
        const gpaMatch = text.match(/(?:GPA|CGPA|Grade)[\s:-]*([\d]+[\.,][\d]+(?:\/[\d]+[\.,][\d]+)?)/i) || text.match(/([\d]+[\.,][\d]+(?:\/[\d]+[\.,][\d]+)?)\s*(?:GPA|CGPA)/i);
        if (gpaMatch) {
            extractedGPA = gpaMatch[1];
        }

        // Attempt to find Degree
        const degreeKeywords = ["BSc", "B\\.Sc", "Bachelor", "BA", "B\\.A", "MSc", "M\\.Sc", "Master", "Ph\\.D", "PhD", "BEng", "B\\.Eng"];
        for (let kw of degreeKeywords) {
            // Find keyword and capture the next few words (up to 40 chars)
            const regex = new RegExp(`(${kw}[^\\.,\\|\\n]{0,40})`, 'i');
            const match = text.match(regex);
            if (match) {
                extractedDegree = match[1].trim();
                break;
            }
        }

        // Attempt to find Experience
        const expMatch = text.match(/(?:Experience|Work History|Employment|Professional Experience)[\s\S]{0,30}?([^]{40,150})/i);
        if (expMatch) {
            // Clean up the extracted text block
            extractedExp = expMatch[1].replace(/\s+/g, ' ').trim() + "...";
        }

        return {
            gpa: extractedGPA,
            degree: extractedDegree,
            experience: extractedExp
        };
    }

    // Handle CV Upload Auto-Fill
    const cvUpload = document.getElementById('cv-upload');
    const uploadText = document.getElementById('upload-text');
    
    cvUpload.addEventListener('change', async (e) => {
        if(e.target.files.length > 0) {
            const file = e.target.files[0];
            const fileName = file.name;
            uploadText.innerHTML = `Parsing <strong>${fileName}</strong>... <span class="spinner">⏳</span>`;
            
            try {
                let text = "";
                if (file.type === "application/pdf") {
                    if(!pdfjsLib) throw new Error("PDF.js library failed to load.");
                    text = await extractTextFromPDF(file);
                } else {
                    text = await file.text(); // fallback for .txt
                }

                const data = parseCVData(text);

                // Auto-fill the form with extracted data
                degreeInput.value = data.degree || "Manual entry required (No degree found)";
                gpaInput.value = data.gpa || "Manual entry required (No GPA found)";
                experienceInput.value = data.experience || "Manual entry required (No experience found)";
                
                // Set default goals if empty
                if(!budgetInput.value) budgetInput.value = "fully-funded";
                if(!goalsInput.value) goalsInput.value = "Pursue advanced studies globally";
                
                uploadText.innerHTML = `✅ Successfully extracted data from <strong>${fileName}</strong>!`;
                uploadText.style.color = "#4ade80"; // Success green

            } catch (err) {
                console.error(err);
                uploadText.innerHTML = `❌ Failed to parse <strong>${fileName}</strong>. Form is heavily styled or not readable.`;
                uploadText.style.color = "#f87171"; // Error red
            }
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
            let gpa = gpaInput.value || 'strong';
            if(gpa.includes("Manual")) gpa = "strong"; // Fallback if parsing failed but they submitted anyway
            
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
