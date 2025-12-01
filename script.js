let currentScore = 0;
let totalQuestions = 0;

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeQuestions();
    updateScoreDisplay();
});

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.topic-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href').substring(1);
            
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function initializeQuestions() {
    const questions = document.querySelectorAll('.question');
    
    questions.forEach(question => {
        const optionButtons = question.querySelectorAll('.option-btn');
        const feedback = question.querySelector('.feedback');
        
        optionButtons.forEach(button => {
            button.addEventListener('click', function() {
                if (this.disabled) return;
                
                const isCorrect = this.getAttribute('data-answer') === 'true';
                
                optionButtons.forEach(btn => {
                    btn.disabled = true;
                    
                    if (btn.getAttribute('data-answer') === 'true') {
                        btn.classList.add('correct');
                    }
                });
                
                if (isCorrect) {
                    this.classList.add('correct');
                    feedback.textContent = '✓ Correct! Well done!';
                    feedback.className = 'feedback correct show';
                    currentScore++;
                } else {
                    this.classList.add('incorrect');
                    feedback.textContent = '✗ Incorrect. The correct answer is highlighted in green.';
                    feedback.className = 'feedback incorrect show';
                }
                
                totalQuestions++;
                updateScoreDisplay();
                
                setTimeout(() => {
                    feedback.classList.add('show');
                }, 100);
            });
        });
    });
}

function updateScoreDisplay() {
    document.getElementById('currentScore').textContent = currentScore;
    document.getElementById('totalQuestions').textContent = totalQuestions;
}

function resetQuestion(question) {
    const optionButtons = question.querySelectorAll('.option-btn');
    const feedback = question.querySelector('.feedback');
    
    optionButtons.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct', 'incorrect');
    });
    
    feedback.classList.remove('show');
    feedback.textContent = '';
}

function resetAllQuestions() {
    const questions = document.querySelectorAll('.question');
    questions.forEach(resetQuestion);
    currentScore = 0;
    totalQuestions = 0;
    updateScoreDisplay();
}

document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        if (confirm('Reset all progress?')) {
            resetAllQuestions();
        }
    }
});

const style = document.createElement('style');
style.textContent = `
    @media print {
        .main-nav, .score-board, footer {
            display: none;
        }
        .topic-section {
            display: block !important;
            page-break-after: always;
        }
    }
`;
document.head.appendChild(style);
