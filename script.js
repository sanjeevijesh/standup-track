// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Select the form and the container for standup entries
    const form = document.getElementById('standup-form');
    const entriesContainer = document.getElementById('standup-entries');

    // Load existing entries from local storage or initialize an empty array
    let entries = JSON.parse(localStorage.getItem('standupEntries')) || [];

    // --- Function to render entries to the page ---
    const renderEntries = () => {
        // Clear the container first to avoid duplicates
        entriesContainer.innerHTML = '';

        if (entries.length === 0) {
            entriesContainer.innerHTML = '<p>No updates submitted yet.</p>';
            return;
        }

        // Loop through each entry and create HTML for it
        entries.forEach(entry => {
            const entryDiv = document.createElement('div');
            entryDiv.className = 'standup-entry';
            
            // Using template literals for easier HTML string construction
            entryDiv.innerHTML = `
                <h3>${entry.member} - <span style="font-weight:normal; font-size: 0.9em">${new Date(entry.id).toLocaleDateString()}</span></h3>
                <p><strong>Yesterday:</strong> ${entry.yesterday}</p>
                <p><strong>Today:</strong> ${entry.today}</p>
                <p><strong>Blockers:</strong> ${entry.blockers}</p>
                <button class="delete-btn" data-id="${entry.id}">X</button>
            `;
            
            entriesContainer.appendChild(entryDiv);
        });
    };

    // --- Function to save entries to local storage ---
    const saveEntries = () => {
        localStorage.setItem('standupEntries', JSON.stringify(entries));
    };

    // --- Event Listener for form submission ---
    form.addEventListener('submit', (e) => {
        // Prevent the default form submission (which reloads the page)
        e.preventDefault();

        // Create a new entry object from the form values
        const newEntry = {
            id: Date.now(), // Use timestamp as a unique ID
            member: document.getElementById('team-member').value,
            yesterday: document.getElementById('yesterday').value,
            today: document.getElementById('today').value,
            blockers: document.getElementById('blockers').value,
        };

        // Add the new entry to the start of the array
        entries.unshift(newEntry);

        // Save the updated array to local storage
        saveEntries();

        // Re-render the entries on the page
        renderEntries();

        // Reset the form for the next entry
        form.reset();
    });

    // --- Event Listener for deleting an entry (using event delegation) ---
    entriesContainer.addEventListener('click', (e) => {
        // Check if the clicked element is a delete button
        if (e.target.classList.contains('delete-btn')) {
            // Get the ID of the entry to delete from the data-id attribute
            const entryId = Number(e.target.getAttribute('data-id'));
            
            // Filter out the entry with the matching ID
            entries = entries.filter(entry => entry.id !== entryId);
            
            // Save the new array
            saveEntries();
            
            // Re-render the display
            renderEntries();
        }
    });

    // --- Initial Render ---
    // Call renderEntries once on page load to display any saved data
    renderEntries();
});