// 1. Initialize variables from LocalStorage or set defaults
let rotaNumber = parseInt(localStorage.getItem('rotaNumber')) || 1;
let dayNumber = parseInt(localStorage.getItem('dayNumber')) || 1;
let currentHours = parseFloat(localStorage.getItem('currentHours')) || 0;
let prevRotaHours = localStorage.getItem('prevRotaHours') || "0";

// 2. UI Update Function
function updateUI() {
    const infoText = `Morning Shift ${dayNumber} (Rota ${rotaNumber})`;
    document.getElementById('current-info').innerText = infoText;
    document.getElementById('day-count').innerText = dayNumber;
    document.getElementById('current-hours').innerText = currentHours.toFixed(1);
    
    // Display previous rota data if it exists
    const prevDisplay = document.getElementById('prev-rota-display');
    if (prevRotaHours !== "0") {
        prevDisplay.style.display = 'block';
        document.getElementById('prev-hours').innerText = prevRotaHours;
    }

    // Show the "Start Next Rota" button only on Day 8
    const nextRotaBtn = document.getElementById('new-rota-btn');
    if (dayNumber >= 8) {
        nextRotaBtn.style.display = 'inline-block';
    } else {
        nextRotaBtn.style.display = 'none';
    }
}

// 3. Logic to Save Progress and Increment Days
function saveAndProgress() {
    // Logic: In a real app, you'd pull this from a timer. 
    // Here we simulate adding 8 hours for the shift completion.
    const hoursAdded = 8; 
    currentHours += hoursAdded;
    
    if (dayNumber < 8) {
        dayNumber++;
        alert(`Progress Saved! Moving to Day ${dayNumber}.`);
    } else {
        alert("Day 8 Complete. Current Rota finished. Click 'Start Next Rota' to archive.");
    }

    syncStorage();
    updateUI();
}

// 4. Logic to Archive Rota and Start a New One
function startNewRota() {
    // Store current total as "Previous" before resetting
    localStorage.setItem('prevRotaHours', currentHours.toFixed(1));
    
    // Increment Rota and reset day/hours