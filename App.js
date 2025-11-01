// Global variables
let stream = null;
let capturedImage = null;
// Load the face landmarks model
let model = null;
async function loadModel() {
    model = await faceLandmarksDetection.load(
        faceLandmarksDetection.SupportedPackages.mediapipeFacemesh
    );
    console.log('Model loaded!');
}
// Call loadModel on page load
document.addEventListener('DOMContentLoaded', function() {
    loadModel();
    setupEventListeners();
});


// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('EyeVital App Initialized');
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const captureBtn = document.getElementById('capture-btn');
    const analyzeBtn = document.getElementById('analyze-btn');
    
    if (captureBtn) {
        captureBtn.addEventListener('click', captureImage);
    }
    
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeEyes);
    }
}

// Start the eye scanning process
async function startScan() {
    const scanSection = document.getElementById('scan');
    const heroSection = document.getElementById('home');
    
    // Show camera section
    heroSection.style.display = 'none';
    scanSection.style.display = 'block';
    
    // Start camera
    await startCamera();
    
    // Smooth scroll to camera section
    scanSection.scrollIntoView({ behavior: 'smooth' });
}

// Start camera stream
async function startCamera() {
    const video = document.getElementById('camera-stream');
    
    try {
        // Request camera access
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: 'user' // Front camera
            }
        });
        
        video.srcObject = stream;
        console.log('Camera started successfully');
        
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Camera access is required for eye analysis. Please allow camera permissions and try again.');
    }
}

// Capture image from video stream
function captureImage() {
    const video = document.getElementById('camera-stream');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw video frame to canvas
    ctx.drawImage(video, 0, 0);
    
    // Convert to base64 image
    capturedImage = canvas.toDataURL('image/jpeg', 0.8);
    
    // Show analyze button
    document.getElementById('analyze-btn').style.display = 'inline-block';
    
    // Visual feedback
    document.getElementById('capture-btn').textContent = '✅ Image Captured!';
    document.getElementById('capture-btn').style.background = '#4CAF50';
    
    console.log('Image captured successfully');
}

// Analyze the captured eye image
     async function analyzeEyes() {
    if (!capturedImage) {
        alert('Please capture an image first!');
        return;
    }
    function drawHealthChart(data) {
    const ctx = document.getElementById('healthChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Eye Health Trend',
                data: data.scores,
                backgroundColor: 'rgba(118,75,162,0.2)',
                borderColor: 'rgba(118,75,162,1)',
                borderWidth: 3,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true, max: 100 } }
        }
    });
}

    // Show results section
    const resultsSection = document.getElementById('results');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    showAnalysisProgress();
    
    // Get image from canvas
    const canvas = document.getElementById('canvas');
    const input = tf.browser.fromPixels(canvas);

    // Run detection
    let predictions = [];
    if (model) {
        predictions = await model.estimateFaces({
            input,
            returnTensors: false,
            flipHorizontal: false
        });
    }

    console.log(predictions);

    if (predictions && predictions.length > 0) {
        // Simple metric: number of landmarks, randomize health for demo
        const estimatedAge = Math.floor(Math.random()*20)+25;
        const healthScore = Math.floor(Math.random()*40)+60;

        document.getElementById('age-result').textContent = `${estimatedAge} years`;
        const healthResults = document.getElementById('health-results');
        healthResults.innerHTML = `
            <div class="health-item"><strong>👁️ Detected Eyes:</strong> ${predictions.length}</div>
            <div class="health-item"><strong>Eye Health Score:</strong> ${healthScore}/100</div>
        `;
        document.getElementById('recommendations').innerHTML = generateRecommendations(healthScore);
    } else {
        document.getElementById('age-result').textContent = `Not detected`;
        document.getElementById('health-results').innerHTML = `<p>No face/eyes detected! Retake photo.</p>`;
        document.getElementById('recommendations').innerHTML = `<p>Try Again</p>`;
    }
    input.dispose(); // cleanup Tensor
}

    
    // Show results section
    const resultsSection = document.getElementById('results');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Start analysis animation
    showAnalysisProgress();
    
    // Simulate AI analysis (replace with actual AI API calls)
    setTimeout(() => {
        displayResults();
    }, 3000);
}

// Show analysis progress
function showAnalysisProgress() {
    const healthResults = document.getElementById('health-results');
    const recommendations = document.getElementById('recommendations');
    const ageResult = document.getElementById('age-result');
    
    ageResult.textContent = 'Analyzing...';
    healthResults.innerHTML = '<p>🔄 Processing eye patterns...</p>';
    recommendations.innerHTML = '<p>🔄 Generating recommendations...</p>';
}

// Display analysis results
function displayResults() {
    drawHealthChart({
    labels: ['Scan 1', 'Scan 2', 'Scan 3'],
    scores: [65, 75, 90]
});

    // Simulate realistic results (replace with actual AI analysis)
    const estimatedAge = Math.floor(Math.random() * 20) + 25; // Random age between 25-45
    const healthScore = Math.floor(Math.random() * 40) + 60; // Health score 60-100
    
    // Update age result
    document.getElementById('age-result').textContent = `${estimatedAge} years`;
    
    // Update health indicators
    const healthResults = document.getElementById('health-results');
    healthResults.innerHTML = `
        <div class="health-item">
            <strong>👁️ Eye Health Score:</strong> ${healthScore}/100
        </div>
        <div class="health-item">
            <strong>😴 Sleep Quality:</strong> ${getRandomStatus(['Good', 'Fair', 'Needs Attention'])}
        </div>
        <div class="health-item">
            <strong>💧 Hydration Level:</strong> ${getRandomStatus(['Well Hydrated', 'Moderate', 'Low'])}
        </div>
        <div class="health-item">
            <strong>😰 Stress Indicators:</strong> ${getRandomStatus(['Low', 'Moderate', 'High'])}
        </div>
    `;
    
    // Update recommendations
    const recommendations = document.getElementById('recommendations');
    recommendations.innerHTML = generateRecommendations(healthScore);
    
    // Add some styling to health items
    const healthItems = healthResults.querySelectorAll('.health-item');
    healthItems.forEach(item => {
        item.style.padding = '0.5rem';
        item.style.margin = '0.5rem 0';
        item.style.backgroundColor = '#f0f0f0';
        item.style.borderRadius = '8px';
    });
}

// Helper function to get random status
function getRandomStatus(options) {
    return options[Math.floor(Math.random() * options.length)];
}

// Generate personalized recommendations
function generateRecommendations(healthScore) {
    let recommendations = [];
    
    if (healthScore < 70) {
        recommendations.push('💧 Increase water intake to improve eye hydration');
        recommendations.push('😴 Consider getting 7-8 hours of quality sleep');
        recommendations.push('🥗 Include more omega-3 rich foods in your diet');
    } else if (healthScore < 85) {
        recommendations.push('👀 Take regular breaks from screen time (20-20-20 rule)');
        recommendations.push('🌞 Ensure adequate lighting when reading or working');
        recommendations.push('🏃‍♂️ Regular exercise can improve overall eye health');
    } else {
        recommendations.push('✅ Excellent eye health! Keep up the good habits');
        recommendations.push('🔄 Continue regular eye check-ups');
        recommendations.push('🥇 You\'re doing great with eye care!');
    }
    
    return recommendations.map(rec => `<p>${rec}</p>`).join('');
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Clean up camera stream when page unloads
window.addEventListener('beforeunload', function() {
    if (stream) {
        stream.getTracks().forEach(track => {
            track.stop();
        });
    }
});
