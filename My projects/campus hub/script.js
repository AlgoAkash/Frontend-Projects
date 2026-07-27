// Array of campus locations with coordinates and descriptions
const campusLocations = [
    { name: 'Library', top: '30%', left: '20%', description: 'Library: Open from 9 AM to 8 PM. Located near the main entrance.' },
    { name: 'Cafeteria', top: '50%', left: '35%', description: 'Cafeteria: Serves breakfast, lunch, and snacks. Open from 8 AM to 6 PM.' },
    { name: 'Main Building', top: '65%', left: '50%', description: 'Main Building: Houses the administrative offices and classrooms.' },
    { name: 'Auditorium', top: '80%', left: '70%', description: 'Auditorium: Used for seminars and events, located near the sports complex.' }
];

// Function to create and display markers on the map
function initializeMap() {
    const mapContainer = document.querySelector('.map-container');

    campusLocations.forEach(location => {
        const marker = document.createElement('div');
        marker.classList.add('marker');
        marker.style.top = location.top;
        marker.style.left = location.left;
        marker.textContent = location.name;
        marker.onclick = () => showLocationInfo(location.description);
        mapContainer.appendChild(marker);
    });
}

// Function to show location info when a marker is clicked
function showLocationInfo(description) {
    const locationInfo = document.getElementById('locationInfo');
    const locationDescription = document.getElementById('locationDescription');
    locationDescription.textContent = description;
    locationInfo.style.display = 'block';
}

// Function to close the location info box
function closeLocationInfo() {
    document.getElementById('locationInfo').style.display = 'none';
}

// Notes Organizer
function saveNote() {
    const noteInput = document.getElementById('noteInput').value;
    if (noteInput) {
        let notes = localStorage.getItem('notes') ? JSON.parse(localStorage.getItem('notes')) : [];
        notes.push(noteInput);
        localStorage.setItem('notes', JSON.stringify(notes));
        displayNotes();
        document.getElementById('noteInput').value = '';
    }
}

function displayNotes() {
    const savedNotes = document.getElementById('savedNotes');
    savedNotes.innerHTML = '';
    let notes = localStorage.getItem('notes') ? JSON.parse(localStorage.getItem('notes')) : [];
    notes.forEach(note => {
        let noteDiv = document.createElement('div');
        noteDiv.textContent = note;
        savedNotes.appendChild(noteDiv);
    });
}

// Timer
let timer;
let seconds = 0;
let isTimerRunning = false;

function startTimer() {
    if (!isTimerRunning) {
        isTimerRunning = true;
        timer = setInterval(() => {
            seconds++;
            document.getElementById('timerDisplay').textContent = new Date(seconds * 1000).toISOString().substring(14, 19);
        }, 1000);
    }
}

function pauseTimer() {
    if (isTimerRunning) {
        clearInterval(timer);
        isTimerRunning = false;
    }
}

function resetTimer() {
    clearInterval(timer);
    seconds = 0;
    isTimerRunning = false;
    document.getElementById('timerDisplay').textContent = '00:00';
}

// Helpline Form
function submitForm(event) {
    event.preventDefault();
    document.getElementById('formMessage').textContent = 'Thank you for reaching out!';
    document.getElementById('helpForm').reset();
}

// Initialize map markers on page load
window.onload = function () {
    initializeMap();
    displayNotes();
};
