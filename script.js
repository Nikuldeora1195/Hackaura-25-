tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#f0f9ff',
                            100: '#e0f2fe',
                            200: '#bae6fd',
                            300: '#7dd3fc',
                            400: '#38bdf8',
                            500: '#0ea5e9',
                            600: '#0284c7',
                            700: '#0369a1',
                            800: '#075985',
                            900: '#0c4a6e',
                        },
                        dark: {
                            900: '#0f172a',
                            800: '#1e293b',
                            700: '#334155',
                            600: '#475569',
                            500: '#64748b',
                        }
                    }
                }
            }
        }









// DOM Elements
        const form = document.getElementById('career-form');
        const resultsSection = document.getElementById('results-section');
        const formSection = document.getElementById('form-section');
        const savedSection = document.getElementById('saved-section');
        const careerResults = document.getElementById('career-results');
        const savedResults = document.getElementById('saved-results');
        const noSaved = document.getElementById('no-saved');
        const newSearchBtn = document.getElementById('new-search-btn');
        const savedBtn = document.getElementById('saved-btn');
        const backToFormBtn = document.getElementById('back-to-form-btn');
        const submitBtn = document.getElementById('submit-btn');
        const submitText = document.getElementById('submit-text');
        const spinner = document.getElementById('spinner');
        const themeToggle = document.getElementById('theme-toggle');
        
        // Sample data for demonstration (in a real app, this would come from an API)
        const sampleCareers = [
            {
                title: "Data Scientist",
                requiredSkills: ["Python", "Statistics", "Machine Learning", "Data Visualization", "SQL"],
                roadmap: [
                    "Learn Python fundamentals and data analysis libraries (Pandas, NumPy)",
                    "Study statistics and probability concepts",
                    "Learn machine learning algorithms and frameworks (Scikit-learn, TensorFlow)",
                    "Practice with real-world datasets and projects",
                    "Build a portfolio showcasing your data science projects"
                ],
                resources: [
                    {name: "Python for Data Science (Coursera)", url: "#", type: "course"},
                    {name: "Introduction to Machine Learning (Udemy)", url: "#", type: "course"},
                    {name: "Kaggle - Data Science Competitions", url: "#", type: "platform"},
                    {name: "Towards Data Science Blog", url: "#", type: "article"}
                ]
            },
            {
                title: "UX/UI Designer",
                requiredSkills: ["User Research", "Wireframing", "Prototyping", "Visual Design", "Figma"],
                roadmap: [
                    "Learn design fundamentals (color theory, typography, layout)",
                    "Master design tools like Figma or Adobe XD",
                    "Study user experience principles and research methods",
                    "Create wireframes and prototypes for sample projects",
                    "Build a portfolio with case studies of your design process"
                ],
                resources: [
                    {name: "Google UX Design Certificate (Coursera)", url: "#", type: "course"},
                    {name: "Figma Tutorial for Beginners (YouTube)", url: "#", type: "video"},
                    {name: "UX Design Bootcamp (DesignLab)", url: "#", type: "course"},
                    {name: "Awwwards - Design Inspiration", url: "#", type: "platform"}
                ]
            },
            {
                title: "Full-Stack Developer",
                requiredSkills: ["JavaScript", "HTML/CSS", "React", "Node.js", "Databases"],
                roadmap: [
                    "Learn HTML, CSS and JavaScript fundamentals",
                    "Study frontend frameworks like React or Vue",
                    "Learn backend development with Node.js and Express",
                    "Understand database concepts (SQL and NoSQL)",
                    "Build full-stack applications and deploy them"
                ],
                resources: [
                    {name: "The Odin Project (Full Stack Path)", url: "#", type: "course"},
                    {name: "Full Stack Open (University of Helsinki)", url: "#", type: "course"},
                    {name: "freeCodeCamp JavaScript Curriculum", url: "#", type: "course"},
                    {name: "MDN Web Docs", url: "#", type: "documentation"}
                ]
            }
        ];
        
        // Theme Toggle
        themeToggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            const icon = themeToggle.querySelector('i');
            if (document.documentElement.classList.contains('dark')) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                icon.classList.add('text-yellow-300');
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.remove('text-yellow-300');
                icon.classList.add('fa-sun');
            }
        });
        
        // Form Submission
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Show loading state
            submitText.textContent = "Analyzing your profile...";
            spinner.classList.remove('hidden');
            submitBtn.disabled = true;
            
            // Get form values
            const skills = document.getElementById('skills').value;
            const interests = document.getElementById('interests').value;
            const goals = document.getElementById('goals').value;
            
            // In a real app, you would call an API here
            // For this demo, we'll use sample data after a delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Generate recommendations (in a real app, this would be the API response)
            const recommendations = generateRecommendations(skills, interests, goals);
            
            // Display results
            displayCareerResults(recommendations);
            
            // Reset button
            submitText.textContent = "Get Career Recommendations";
            spinner.classList.add('hidden');
            submitBtn.disabled = false;
            
            // Show results section
            formSection.classList.add('hidden');
            resultsSection.classList.remove('hidden');
            savedSection.classList.add('hidden');
        });
        
        // Generate recommendations based on user input
        function generateRecommendations(skills, interests, goals) {
            // In a real app, this would be handled by an AI API
            // For this demo, we'll just return our sample data
            return sampleCareers;
        }
        
        // Display career results
        function displayCareerResults(careers) {
            careerResults.innerHTML = '';
            
            const template = document.getElementById('career-card-template');
            
            careers.forEach(career => {
                const clone = template.content.cloneNode(true);
                
                // Set career title
                clone.querySelector('.career-title').textContent = career.title;
                
                // Add required skills
                const skillsContainer = clone.querySelector('.required-skills');
                career.requiredSkills.forEach(skill => {
                    const skillSpan = document.createElement('span');
                    skillSpan.className = 'px-2 py-1 bg-gray-700 text-sm rounded';
                    skillSpan.textContent = skill;
                    skillsContainer.appendChild(skillSpan);
                });
                
                // Add roadmap steps
                const roadmapContainer = clone.querySelector('.roadmap');
                career.roadmap.forEach((step, index) => {
                    const stepDiv = document.createElement('div');
                    stepDiv.className = 'roadmap-step relative pl-4';
                    
                    const stepNumber = document.createElement('span');
                    stepNumber.className = 'font-bold text-primary-400 mr-2';
                    stepNumber.textContent = `${index + 1}.`;
                    
                    const stepText = document.createElement('span');
                    stepText.className = 'text-gray-300';
                    stepText.textContent = step;
                    
                    stepDiv.appendChild(stepNumber);
                    stepDiv.appendChild(stepText);
                    roadmapContainer.appendChild(stepDiv);
                });
                
                // Add resources
                const resourcesContainer = clone.querySelector('.resources');
                career.resources.forEach(resource => {
                    const resourceDiv = document.createElement('div');
                    resourceDiv.className = 'flex items-start';
                    
                    let iconClass = 'fas fa-link';
                    if (resource.type === 'course') iconClass = 'fas fa-graduation-cap';
                    if (resource.type === 'video') iconClass = 'fas fa-video';
                    if (resource.type === 'article') iconClass = 'fas fa-newspaper';
                    if (resource.type === 'platform') iconClass = 'fas fa-laptop-code';
                    if (resource.type === 'documentation') iconClass = 'fas fa-book';
                    
                    const icon = document.createElement('i');
                    icon.className = `${iconClass} text-primary-500 mt-1 mr-2 text-sm`;
                    
                    const link = document.createElement('a');
                    link.className = 'text-primary-400 hover:text-primary-300 text-sm break-words';
                    link.href = resource.url;
                    link.textContent = resource.name;
                    link.target = '_blank';
                    
                    resourceDiv.appendChild(icon);
                    resourceDiv.appendChild(link);
                    resourcesContainer.appendChild(resourceDiv);
                });
                
                // Add save button functionality
                const saveBtn = clone.querySelector('.save-btn');
                saveBtn.addEventListener('click', () => {
                    saveCareer(career);
                    saveBtn.innerHTML = '<i class="fas fa-bookmark text-yellow-400"></i>';
                    
                    // Show a small notification
                    const notification = document.createElement('div');
                    notification.className = 'absolute top-4 right-4 bg-gray-800 border border-gray-700 px-3 py-1 rounded-lg text-sm';
                    notification.textContent = 'Saved!';
                    saveBtn.parentNode.appendChild(notification);
                    
                    setTimeout(() => {
                        notification.remove();
                    }, 2000);
                });
                
                careerResults.appendChild(clone);
            });
        }
        
        // Save a career to localStorage
        function saveCareer(career) {
            let savedCareers = JSON.parse(localStorage.getItem('savedCareers')) || [];
            
            // Check if already saved
            const alreadySaved = savedCareers.some(c => c.title === career.title);
            if (!alreadySaved) {
                savedCareers.push(career);
                localStorage.setItem('savedCareers', JSON.stringify(savedCareers));
            }
        }
        
        // Load saved careers from localStorage
        function loadSavedCareers() {
            const savedCareers = JSON.parse(localStorage.getItem('savedCareers')) || [];
            
            if (savedCareers.length > 0) {
                noSaved.classList.add('hidden');
                displaySavedCareers(savedCareers);
            } else {
                noSaved.classList.remove('hidden');
                savedResults.innerHTML = '';
            }
        }
        
        // Display saved careers
        function displaySavedCareers(careers) {
            savedResults.innerHTML = '';
            
            const template = document.getElementById('career-card-template');
            
            careers.forEach(career => {
                const clone = template.content.cloneNode(true);
                
                // Set career title
                clone.querySelector('.career-title').textContent = career.title;
                
                // Add required skills
                const skillsContainer = clone.querySelector('.required-skills');
                career.requiredSkills.forEach(skill => {
                    const skillSpan = document.createElement('span');
                    skillSpan.className = 'px-2 py-1 bg-gray-700 text-sm rounded';
                    skillSpan.textContent = skill;
                    skillsContainer.appendChild(skillSpan);
                });
                
                // Add roadmap steps
                const roadmapContainer = clone.querySelector('.roadmap');
                career.roadmap.forEach((step, index) => {
                    const stepDiv = document.createElement('div');
                    stepDiv.className = 'roadmap-step relative pl-4';
                    
                    const stepNumber = document.createElement('span');
                    stepNumber.className = 'font-bold text-primary-400 mr-2';
                    stepNumber.textContent = `${index + 1}.`;
                    
                    const stepText = document.createElement('span');
                    stepText.className = 'text-gray-300';
                    stepText.textContent = step;
                    
                    stepDiv.appendChild(stepNumber);
                    stepDiv.appendChild(stepText);
                    roadmapContainer.appendChild(stepDiv);
                });
                
                // Add resources
                const resourcesContainer = clone.querySelector('.resources');
                career.resources.forEach(resource => {
                    const resourceDiv = document.createElement('div');
                    resourceDiv.className = 'flex items-start';
                    
                    let iconClass = 'fas fa-link';
                    if (resource.type === 'course') iconClass = 'fas fa-graduation-cap';
                    if (resource.type === 'video') iconClass = 'fas fa-video';
                    if (resource.type === 'article') iconClass = 'fas fa-newspaper';
                    if (resource.type === 'platform') iconClass = 'fas fa-laptop-code';
                    if (resource.type === 'documentation') iconClass = 'fas fa-book';
                    
                    const icon = document.createElement('i');
                    icon.className = `${iconClass} text-primary-500 mt-1 mr-2 text-sm`;
                    
                    const link = document.createElement('a');
                    link.className = 'text-primary-400 hover:text-primary-300 text-sm break-words';
                    link.href = resource.url;
                    link.textContent = resource.name;
                    link.target = '_blank';
                    
                    resourceDiv.appendChild(icon);
                    resourceDiv.appendChild(link);
                    resourcesContainer.appendChild(resourceDiv);
                });
                
                // Change save button to indicate it's already saved
                const saveBtn = clone.querySelector('.save-btn');
                saveBtn.innerHTML = '<i class="fas fa-bookmark text-yellow-400"></i>';
                
                savedResults.appendChild(clone);
            });
        }
        
        // Event Listeners
        newSearchBtn.addEventListener('click', () => {
            resultsSection.classList.add('hidden');
            formSection.classList.remove('hidden');
            savedSection.classList.add('hidden');
            form.reset();
        });
        
        savedBtn.addEventListener('click', () => {
            formSection.classList.add('hidden');
            resultsSection.classList.add('hidden');
            savedSection.classList.remove('hidden');
            loadSavedCareers();
        });
        
        backToFormBtn.addEventListener('click', () => {
            savedSection.classList.add('hidden');
            formSection.classList.remove('hidden');
            resultsSection.classList.add('hidden');
            form.reset();
        });
        
        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            // Check for saved careers in localStorage
            if (localStorage.getItem('savedCareers')) {
                // If we have saved careers, the saved button should be visible
                savedBtn.classList.remove('hidden');
            }
        });        