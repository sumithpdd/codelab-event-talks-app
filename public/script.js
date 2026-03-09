document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('scheduleContainer');
    const searchInput = document.getElementById('searchInput');

    let debounceTimer;

    // Fetch and render the schedule
    async function fetchSchedule(category = '') {
        try {
            const response = await fetch(`/api/schedule?category=${encodeURIComponent(category)}`);
            const data = await response.json();
            renderSchedule(data);
        } catch (error) {
            console.error('Error fetching schedule:', error);
            scheduleContainer.innerHTML = '<div class="loading">Error loading schedule. Please try again later.</div>';
        }
    }

    // Render the schedule items
    function renderSchedule(items) {
        if (items.length === 0) {
            scheduleContainer.innerHTML = '<div class="loading">No talks found matching your search.</div>';
            return;
        }

        scheduleContainer.innerHTML = items.map(item => {
            if (item.type === 'break') {
                return `
                    <div class="card break">
                        <div class="break-content">
                            ${item.startTime} - ${item.endTime} &bull; ${item.title}
                        </div>
                    </div>
                `;
            }

            return `
                <div class="card">
                    <div class="time-slot">
                        ${item.startTime} - ${item.endTime}
                    </div>
                    <div class="talk-content">
                        <h2>${item.title}</h2>
                        <div class="speakers">by ${item.speakers.join(' & ')}</div>
                        <p class="description">${item.description}</p>
                        <div class="categories">
                            ${item.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Handle search input with debounce
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        const query = e.target.value;
        debounceTimer = setTimeout(() => {
            fetchSchedule(query);
        }, 300);
    });

    // Initial fetch
    fetchSchedule();
});
