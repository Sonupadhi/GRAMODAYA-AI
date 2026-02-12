// Gramodaya AI Frontend Logic

const API_URL = "http://localhost:8000";

// Handle Crop Image Upload and Analysis
document.getElementById('crop-image').addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (file) {
        await scanCrop(file);
    }
});

async function scanCrop(imageFile) {
    const formData = new FormData();
    formData.append('file', imageFile);

    try {
        const response = await fetch(`${API_URL}/diagnose-crop`, {
            method: 'POST',
            body: formData
        });
        const result = await response.json();

        // Update UI with results
        document.getElementById('result-display').innerText =
            `Diagnosis: ${result.issue}. Organic Fix: ${result.organic_fix}. Chemical Fix: ${result.chemical_fix}`;
    } catch (error) {
        console.error("AI Server Offline", error);
        document.getElementById('result-display').innerText = "Error: Unable to connect to server.";
    }
}

// Voice Assistant for Health and General Queries
function startVoiceAssistant() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'hi-IN'; // Set language to Hindi, can be changed

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log("User asked:", transcript);
        // For health, process transcript
        // For now, alert
        alert(`You said: ${transcript}. Health checkup feature coming soon.`);
        // In future, send to backend for health risk
    };

    recognition.onerror = (event) => {
        console.error("Voice recognition error:", event.error);
    };

    recognition.start();
}

// Ask Scheme Function
async function askScheme() {
    const query = prompt("Enter your query about government schemes (in English or Hindi):");
    if (query) {
        const data = {
            text: query,
            language: 'en' // or detect, for now en
        };

        try {
            const response = await fetch(`${API_URL}/ask-scheme`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            document.getElementById('result-display').innerText = `Scheme Info: ${result.reply}`;
        } catch (error) {
            console.error("Error fetching scheme info:", error);
            document.getElementById('result-display').innerText = "Error: Unable to fetch scheme information.";
        }
    }
}

// Additional utility functions can be added here
