// DOM Elements
const sections = {
    home: document.getElementById('home-section'),
    write: document.getElementById('write-section'),
    result: document.getElementById('result-section')
};

const navLinks = {
    home: document.getElementById('link-home'),
    write: document.getElementById('link-write'),
    result: document.getElementById('link-result')
};

const diaryInput = document.getElementById('diary-input');
const currentCharCount = document.getElementById('current-char-count');
const submitBtn = document.getElementById('submit-btn');
const loadingOverlay = document.getElementById('loading-overlay');

const keywordsContainer = document.getElementById('keywords-container');
const summaryText = document.getElementById('summary-text');
const comfortMessage = document.getElementById('comfort-message');

let emotionChart = null;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Handle hash navigation
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Character count tracking
    diaryInput.addEventListener('input', () => {
        const length = diaryInput.value.length;
        currentCharCount.textContent = length;
        
        if (length >= 10) {
            submitBtn.disabled = false;
            currentCharCount.style.color = '#a0a0a0';
        } else {
            currentCharCount.style.color = '#ff4d4d';
        }
    });

    // Submit diary
    submitBtn.addEventListener('click', analyzeDiary);
});

/**
 * Handles routing based on URL hash
 */
function handleRoute() {
    const hash = window.location.hash.replace('#', '') || 'home';
    showSection(hash);
}

/**
 * Switches between UI sections
 * @param {string} sectionId - 'home', 'write', or 'result'
 */
function showSection(sectionId) {
    // Update active section
    Object.keys(sections).forEach(key => {
        if (key === sectionId) {
            sections[key].classList.add('active');
        } else {
            sections[key].classList.remove('active');
        }
    });

    // Update active nav link
    Object.keys(navLinks).forEach(key => {
        if (key === sectionId) {
            navLinks[key].classList.add('active');
        } else {
            navLinks[key].classList.remove('active');
        }
    });

    // Scroll to top
    window.scrollTo(0, 0);
}

/**
 * Sends diary content to server for analysis
 */
async function analyzeDiary() {
    const content = diaryInput.value.trim();

    if (content.length < 10) {
        alert('일기 내용을 10자 이상 입력해주세요.');
        return;
    }

    try {
        setLoading(true);

        const response = await fetch('/api/diary', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ content })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '분석 중 오류가 발생했습니다.');
        }

        const data = await response.json();
        renderResults(data);
        showSection('result');
        window.location.hash = 'result';
        
        // Clear input after success
        diaryInput.value = '';
        currentCharCount.textContent = '0';
    } catch (error) {
        console.error('Analysis Error:', error);
        alert(error.message);
    } finally {
        setLoading(false);
    }
}

/**
 * Toggles loading state UI
 * @param {boolean} isLoading 
 */
function setLoading(isLoading) {
    loadingOverlay.style.display = isLoading ? 'flex' : 'none';
    submitBtn.disabled = isLoading;
}

/**
 * Renders analysis results to the UI
 * @param {Object} data 
 */
function renderResults(data) {
    const { emotion_data, keywords, summary, comfort_message } = data;

    // Render Keywords
    keywordsContainer.innerHTML = '';
    keywords.forEach(keyword => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = `#${keyword}`;
        keywordsContainer.appendChild(span);
    });

    // Render Summary and Message
    summaryText.textContent = summary;
    comfortMessage.textContent = `"${comfort_message}"`;

    // Render Chart
    renderChart(emotion_data);
}

/**
 * Initializes or updates the emotion radar chart
 * @param {Object} scores 
 */
function renderChart(scores) {
    const ctx = document.getElementById('emotionChart').getContext('2d');
    
    const labels = ['행복', '슬픔', '불안', '분노', '피로감'];
    const dataValues = [
        scores.happy,
        scores.sad,
        scores.anxiety,
        scores.anger,
        scores.fatigue
    ];

    if (emotionChart) {
        emotionChart.destroy();
    }

    emotionChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: '오늘의 감정',
                data: dataValues,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                borderColor: 'rgba(255, 255, 255, 0.8)',
                borderWidth: 1,
                pointBackgroundColor: 'rgba(255, 255, 255, 1)',
                pointBorderColor: '#0a0f1d',
                pointHoverBackgroundColor: '#0a0f1d',
                pointHoverBorderColor: 'rgba(255, 255, 255, 1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        font: {
                            size: 14,
                            family: "'Inter', sans-serif"
                        }
                    },
                    ticks: {
                        display: false,
                        max: 100,
                        min: 0,
                        stepSize: 20
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}
