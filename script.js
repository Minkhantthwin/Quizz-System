// Quiz System JavaScript

// Global Variables
let currentQuiz = null;
let currentQuestionIndex = 0;
let selectedAnswers = [];
let timer = null;
let timeLeft = 30;
let quizStartTime = null;
let quizData = {};

// Quiz Data Structure
const quizDatabase = {
    programming: [
        {
            question: "Which of the following is NOT a programming language?",
            options: ["Python", "JavaScript", "HTML", "Java"],
            correct: 2,
            explanation: "HTML is a markup language, not a programming language."
        },
        {
            question: "What does 'OOP' stand for in programming?",
            options: ["Object-Oriented Programming", "Organized Object Protocol", "Optional Operation Procedure", "Open Office Project"],
            correct: 0,
            explanation: "OOP stands for Object-Oriented Programming, a programming paradigm based on objects."
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            options: ["#", "//", "/*", "<!--"],
            correct: 1,
            explanation: "In JavaScript, // is used for single-line comments."
        },
        {
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            correct: 1,
            explanation: "Binary search has O(log n) time complexity as it divides the search space in half each iteration."
        },
        {
            question: "Which of these is a NoSQL database?",
            options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
            correct: 2,
            explanation: "MongoDB is a NoSQL document database, while the others are relational databases."
        },
        {
            question: "What does 'API' stand for?",
            options: ["Application Programming Interface", "Automated Program Integration", "Advanced Programming Implementation", "Application Process Interaction"],
            correct: 0,
            explanation: "API stands for Application Programming Interface, which allows different software applications to communicate."
        },
        {
            question: "Which HTTP status code indicates 'Not Found'?",
            options: ["200", "404", "500", "403"],
            correct: 1,
            explanation: "HTTP status code 404 indicates that the requested resource was not found on the server."
        },
        {
            question: "What is the primary purpose of version control systems like Git?",
            options: ["Code compilation", "Track changes in source code", "Database management", "User interface design"],
            correct: 1,
            explanation: "Version control systems like Git are primarily used to track changes in source code over time."
        },
        {
            question: "Which of these is NOT a JavaScript framework/library?",
            options: ["React", "Angular", "Vue.js", "Laravel"],
            correct: 3,
            explanation: "Laravel is a PHP framework, while React, Angular, and Vue.js are JavaScript frameworks/libraries."
        },
        {
            question: "What does 'CSS' stand for?",
            options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
            correct: 2,
            explanation: "CSS stands for Cascading Style Sheets, used for describing the presentation of web documents."
        }
    ],
    networking: [
        {
            question: "What does 'IP' stand for in networking?",
            options: ["Internet Protocol", "Internal Process", "Information Package", "Integrated Platform"],
            correct: 0,
            explanation: "IP stands for Internet Protocol, which is fundamental to internet communication."
        },
        {
            question: "Which port is commonly used for HTTP traffic?",
            options: ["21", "22", "80", "443"],
            correct: 2,
            explanation: "Port 80 is the standard port for HTTP (unsecured web) traffic."
        },
        {
            question: "What does 'DNS' stand for?",
            options: ["Domain Name System", "Data Network Service", "Digital Network Security", "Direct Name Server"],
            correct: 0,
            explanation: "DNS stands for Domain Name System, which translates domain names to IP addresses."
        },
        {
            question: "Which layer of the OSI model handles routing?",
            options: ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"],
            correct: 2,
            explanation: "The Network Layer (Layer 3) of the OSI model handles routing between networks."
        },
        {
            question: "What is the purpose of a subnet mask?",
            options: ["Encrypt data", "Define network and host portions of an IP address", "Compress data packets", "Authenticate users"],
            correct: 1,
            explanation: "A subnet mask defines which portion of an IP address represents the network and which represents the host."
        },
        {
            question: "Which protocol is used for secure web browsing?",
            options: ["HTTP", "HTTPS", "FTP", "SMTP"],
            correct: 1,
            explanation: "HTTPS (HTTP Secure) is used for secure web browsing, providing encryption over HTTP."
        },
        {
            question: "What is the maximum number of hosts in a /24 subnet?",
            options: ["254", "255", "256", "512"],
            correct: 0,
            explanation: "A /24 subnet has 254 usable host addresses (256 total minus network and broadcast addresses)."
        },
        {
            question: "Which device operates at the Physical layer of the OSI model?",
            options: ["Router", "Switch", "Hub", "Firewall"],
            correct: 2,
            explanation: "A hub operates at the Physical layer, simply repeating signals without any intelligence."
        },
        {
            question: "What does 'DHCP' stand for?",
            options: ["Dynamic Host Configuration Protocol", "Direct Host Communication Protocol", "Data Host Control Protocol", "Digital Host Configuration Process"],
            correct: 0,
            explanation: "DHCP stands for Dynamic Host Configuration Protocol, which automatically assigns IP addresses."
        },
        {
            question: "Which TCP/IP layer corresponds to the OSI Network layer?",
            options: ["Application", "Transport", "Internet", "Network Access"],
            correct: 2,
            explanation: "The Internet layer in TCP/IP corresponds to the Network layer in the OSI model."
        }
    ],
    databases: [
        {
            question: "What does 'SQL' stand for?",
            options: ["Structured Query Language", "Standard Query Language", "Sequential Query Language", "Simple Query Language"],
            correct: 0,
            explanation: "SQL stands for Structured Query Language, used for managing relational databases."
        },
        {
            question: "Which SQL command is used to retrieve data from a database?",
            options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
            correct: 2,
            explanation: "The SELECT command is used to retrieve data from database tables."
        },
        {
            question: "What is a primary key in a database?",
            options: ["A key that opens the database", "A unique identifier for each record", "The first column in a table", "A password for database access"],
            correct: 1,
            explanation: "A primary key is a unique identifier for each record in a database table."
        },
        {
            question: "Which of these is an example of a NoSQL database?",
            options: ["MySQL", "PostgreSQL", "Redis", "Oracle"],
            correct: 2,
            explanation: "Redis is a NoSQL key-value store database, while the others are relational databases."
        },
        {
            question: "What does 'ACID' stand for in database transactions?",
            options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Identity, Data", "Automatic, Centralized, Integrated, Database", "Advanced, Computerized, Information, Design"],
            correct: 0,
            explanation: "ACID stands for Atomicity, Consistency, Isolation, and Durability - properties of database transactions."
        },
        {
            question: "Which normal form eliminates transitive dependencies?",
            options: ["1NF", "2NF", "3NF", "4NF"],
            correct: 2,
            explanation: "Third Normal Form (3NF) eliminates transitive dependencies in database tables."
        },
        {
            question: "What is the purpose of an index in a database?",
            options: ["Store data permanently", "Speed up query performance", "Backup data", "Encrypt sensitive information"],
            correct: 1,
            explanation: "Database indexes are used to speed up query performance by providing faster data access paths."
        },
        {
            question: "Which SQL clause is used to filter records?",
            options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"],
            correct: 2,
            explanation: "The WHERE clause is used to filter records based on specified conditions."
        },
        {
            question: "What is a foreign key?",
            options: ["A key from another country", "A key that references the primary key of another table", "An encrypted key", "A backup key"],
            correct: 1,
            explanation: "A foreign key is a field that references the primary key of another table, establishing relationships."
        },
        {
            question: "Which SQL function is used to count the number of rows?",
            options: ["SUM()", "COUNT()", "AVG()", "MAX()"],
            correct: 1,
            explanation: "The COUNT() function is used to count the number of rows in a result set."
        }
    ],
    cybersecurity: [
        {
            question: "What does 'CIA' stand for in cybersecurity?",
            options: ["Central Intelligence Agency", "Confidentiality, Integrity, Availability", "Computer Information Access", "Cyber Intelligence Analysis"],
            correct: 1,
            explanation: "In cybersecurity, CIA stands for Confidentiality, Integrity, and Availability - the three pillars of information security."
        },
        {
            question: "Which type of attack involves tricking users into revealing sensitive information?",
            options: ["DDoS", "Phishing", "Malware", "Brute Force"],
            correct: 1,
            explanation: "Phishing attacks trick users into revealing sensitive information through deceptive communications."
        },
        {
            question: "What is the purpose of a firewall?",
            options: ["Speed up internet connection", "Control network traffic", "Store passwords", "Encrypt files"],
            correct: 1,
            explanation: "A firewall controls incoming and outgoing network traffic based on predetermined security rules."
        },
        {
            question: "Which encryption standard is commonly used for securing web traffic?",
            options: ["DES", "AES", "MD5", "SHA-1"],
            correct: 1,
            explanation: "AES (Advanced Encryption Standard) is commonly used for securing web traffic and other applications."
        },
        {
            question: "What is two-factor authentication (2FA)?",
            options: ["Using two passwords", "Authentication using two different factors", "Logging in twice", "Having two user accounts"],
            correct: 1,
            explanation: "Two-factor authentication requires two different authentication factors for enhanced security."
        },
        {
            question: "Which of these is NOT a common type of malware?",
            options: ["Virus", "Trojan", "Worm", "Compiler"],
            correct: 3,
            explanation: "A compiler is a legitimate software development tool, not a type of malware."
        },
        {
            question: "What does 'VPN' stand for?",
            options: ["Virtual Private Network", "Very Personal Network", "Verified Protocol Network", "Variable Public Network"],
            correct: 0,
            explanation: "VPN stands for Virtual Private Network, which creates a secure connection over the internet."
        },
        {
            question: "Which security principle suggests giving users only the minimum access needed?",
            options: ["Defense in depth", "Least privilege", "Zero trust", "Security by obscurity"],
            correct: 1,
            explanation: "The principle of least privilege suggests giving users only the minimum access rights needed to perform their tasks."
        },
        {
            question: "What is a hash function used for in cybersecurity?",
            options: ["Encryption", "Data integrity verification", "Network routing", "User authentication"],
            correct: 1,
            explanation: "Hash functions are primarily used for data integrity verification in cybersecurity."
        },
        {
            question: "Which port is commonly associated with secure shell (SSH)?",
            options: ["21", "22", "23", "25"],
            correct: 1,
            explanation: "Port 22 is the default port for SSH (Secure Shell) connections."
        }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    generateLeaderboard();
});

function initializeApp() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Hide quiz and results sections initially
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('results').style.display = 'none';
}

function showCategories() {
    document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
}

function startQuiz(category) {
    currentQuiz = category;
    currentQuestionIndex = 0;
    selectedAnswers = [];
    quizStartTime = new Date();
    
    // Get quiz data for the category
    quizData = {
        questions: [...quizDatabase[category]], // Create a copy
        category: category
    };
    
    // Shuffle questions for variety
    shuffleArray(quizData.questions);
    
    // Show quiz section
    document.getElementById('quiz').style.display = 'block';
    document.getElementById('categories').style.display = 'none';
    document.getElementById('home').style.display = 'none';
    document.getElementById('leaderboard').style.display = 'none';
    document.getElementById('about').style.display = 'none';
    
    // Initialize quiz
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const question = quizData.questions[currentQuestionIndex];
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    // Update question text
    questionText.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option;
        optionBtn.onclick = () => selectOption(index);
        
        // Check if this option was previously selected
        if (selectedAnswers[currentQuestionIndex] === index) {
            optionBtn.classList.add('selected');
        }
        
        optionsContainer.appendChild(optionBtn);
    });
    
    // Update progress
    const progress = ((currentQuestionIndex + 1) / quizData.questions.length) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.questions.length}`;
    
    // Update next button text
    const nextBtn = document.getElementById('nextBtn');
    if (currentQuestionIndex === quizData.questions.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
    } else {
        nextBtn.textContent = 'Next';
    }
    
    // Reset timer
    timeLeft = 30;
    startTimer();
}

function selectOption(optionIndex) {
    // Store the selected answer
    selectedAnswers[currentQuestionIndex] = optionIndex;
    
    // Update UI
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, index) => {
        btn.classList.remove('selected');
        if (index === optionIndex) {
            btn.classList.add('selected');
        }
    });
}

function nextQuestion() {
    // Stop timer
    clearInterval(timer);
    
    if (currentQuestionIndex < quizData.questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        clearInterval(timer);
        currentQuestionIndex--;
        loadQuestion();
    }
}

function startTimer() {
    clearInterval(timer);
    const timerElement = document.getElementById('timer');
    
    timer = setInterval(() => {
        timerElement.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            // Auto-advance to next question when time runs out
            if (currentQuestionIndex < quizData.questions.length - 1) {
                nextQuestion();
            } else {
                finishQuiz();
            }
        }
        timeLeft--;
    }, 1000);
}

function finishQuiz() {
    clearInterval(timer);
    
    // Calculate results
    const results = calculateResults();
    
    // Save results to localStorage (for leaderboard)
    saveQuizResults(results);
    
    // Show results
    showResults(results);
}

function calculateResults() {
    let correctAnswers = 0;
    const totalQuestions = quizData.questions.length;
    const quizEndTime = new Date();
    const timeTaken = Math.floor((quizEndTime - quizStartTime) / 1000);
    
    // Count correct answers
    quizData.questions.forEach((question, index) => {
        if (selectedAnswers[index] === question.correct) {
            correctAnswers++;
        }
    });
    
    const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
    
    return {
        correctAnswers,
        wrongAnswers: totalQuestions - correctAnswers,
        totalQuestions,
        accuracy,
        timeTaken,
        category: quizData.category
    };
}

function showResults(results) {
    // Hide quiz section and show results
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    
    // Update results display
    document.getElementById('finalScore').textContent = results.correctAnswers;
    document.getElementById('correctAnswers').textContent = results.correctAnswers;
    document.getElementById('wrongAnswers').textContent = results.wrongAnswers;
    document.getElementById('accuracy').textContent = results.accuracy + '%';
    
    // Format time taken
    const minutes = Math.floor(results.timeTaken / 60);
    const seconds = results.timeTaken % 60;
    document.getElementById('timeTaken').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Animate score circle
    animateScoreCircle(results.accuracy);
}

function animateScoreCircle(accuracy) {
    const scoreCircle = document.querySelector('.score-circle');
    const circumference = 2 * Math.PI * 75; // radius = 75px
    
    // Add animated border based on score
    scoreCircle.style.background = `conic-gradient(#6366f1 ${accuracy * 3.6}deg, #e2e8f0 0deg)`;
}

function saveQuizResults(results) {
    const leaderboardData = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    
    const entry = {
        username: 'Anonymous User', // You can add a name input feature later
        category: results.category,
        score: results.correctAnswers,
        accuracy: results.accuracy,
        timeTaken: results.timeTaken,
        date: new Date().toISOString()
    };
    
    leaderboardData.push(entry);
    
    // Keep only the top 50 entries
    leaderboardData.sort((a, b) => {
        if (b.score === a.score) {
            return a.timeTaken - b.timeTaken; // If same score, faster time wins
        }
        return b.score - a.score;
    });
    
    leaderboardData.splice(50);
    
    localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboardData));
}

function retakeQuiz() {
    startQuiz(currentQuiz);
}

function goHome() {
    // Hide all sections except home
    document.getElementById('results').style.display = 'none';
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('home').style.display = 'block';
    document.getElementById('categories').style.display = 'block';
    document.getElementById('leaderboard').style.display = 'block';
    document.getElementById('about').style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function shareResults() {
    const results = calculateResults();
    const shareText = `I just scored ${results.correctAnswers}/${results.totalQuestions} (${results.accuracy}%) on the ${results.category} quiz at IT Quiz Hub! 🎯`;
    
    if (navigator.share) {
        navigator.share({
            title: 'IT Quiz Hub Results',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Results copied to clipboard!');
        });
    }
}

function generateLeaderboard() {
    const leaderboardData = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    
    if (leaderboardData.length === 0) {
        // Generate some sample data
        const sampleData = [
            { username: 'TechMaster', category: 'Programming', score: 9, accuracy: 90, timeTaken: 180, date: new Date(Date.now() - 86400000).toISOString() },
            { username: 'CodeNinja', category: 'Cybersecurity', score: 8, accuracy: 80, timeTaken: 200, date: new Date(Date.now() - 172800000).toISOString() },
            { username: 'DataGuru', category: 'Databases', score: 8, accuracy: 80, timeTaken: 220, date: new Date(Date.now() - 259200000).toISOString() },
            { username: 'NetExpert', category: 'Networking', score: 7, accuracy: 70, timeTaken: 240, date: new Date(Date.now() - 345600000).toISOString() },
            { username: 'WebDev', category: 'Programming', score: 7, accuracy: 70, timeTaken: 260, date: new Date(Date.now() - 432000000).toISOString() }
        ];
        
        localStorage.setItem('quizLeaderboard', JSON.stringify(sampleData));
    }
    
    showLeaderboard('today');
}

function showLeaderboard(period) {
    const leaderboardData = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    const leaderboardList = document.getElementById('leaderboardList');
    const now = new Date();
    
    // Filter data based on period
    let filteredData = leaderboardData;
    
    if (period === 'today') {
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        filteredData = leaderboardData.filter(entry => new Date(entry.date) >= today);
    } else if (period === 'week') {
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        filteredData = leaderboardData.filter(entry => new Date(entry.date) >= weekAgo);
    } else if (period === 'month') {
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        filteredData = leaderboardData.filter(entry => new Date(entry.date) >= monthAgo);
    }
    
    // Sort by score, then by time
    filteredData.sort((a, b) => {
        if (b.score === a.score) {
            return a.timeTaken - b.timeTaken;
        }
        return b.score - a.score;
    });
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[onclick="showLeaderboard('${period}')"]`).classList.add('active');
    
    // Generate leaderboard HTML
    leaderboardList.innerHTML = '';
    
    if (filteredData.length === 0) {
        leaderboardList.innerHTML = '<div style="text-align: center; padding: 2rem; color: #64748b;">No quiz results for this period yet. Be the first to take a quiz!</div>';
        return;
    }
    
    filteredData.slice(0, 10).forEach((entry, index) => {
        const leaderboardItem = document.createElement('div');
        leaderboardItem.className = 'leaderboard-item';
        
        leaderboardItem.innerHTML = `
            <div class="rank">${index + 1}</div>
            <div class="user-info">
                <div class="username">${entry.username}</div>
                <div class="user-category">${entry.category}</div>
            </div>
            <div class="score">${entry.score}/10</div>
        `;
        
        leaderboardList.appendChild(leaderboardItem);
    });
}

// Utility Functions
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Smooth scrolling for all internal links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Add some visual feedback for quiz interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add click animation to buttons
    document.addEventListener('click', function(e) {
        if (e.target.matches('button')) {
            e.target.style.transform = 'scale(0.95)';
            setTimeout(() => {
                e.target.style.transform = '';
            }, 150);
        }
    });
});
