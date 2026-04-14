document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('eventForm');
    const successMessage = document.getElementById('successMessage');

    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('startDate').value = today;
    document.getElementById('endDate').value = today;

    // Set default time
    document.getElementById('startTime').value = '09:00';
    document.getElementById('endTime').value = '17:00';

    // Set default timezone
    document.getElementById('timezone').value = 'UTC';

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            eventName: document.getElementById('eventName').value,
            startDate: document.getElementById('startDate').value,
            startTime: document.getElementById('startTime').value,
            endDate: document.getElementById('endDate').value,
            endTime: document.getElementById('endTime').value,
            timezone: document.getElementById('timezone').value,
            location: document.getElementById('location').value,
            description: document.getElementById('description').value,
            ticketPrice: parseFloat(document.getElementById('ticketPrice').value) || 0,
            capacity: document.getElementById('capacity').value ? parseInt(document.getElementById('capacity').value) : null,
            requireApproval: document.getElementById('requireApproval').checked
        };

        try {
            const response = await fetch('/api/create-event', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                const result = await response.json();
                showSuccess();
                form.reset();
                
                // Reset defaults
                document.getElementById('startDate').value = today;
                document.getElementById('endDate').value = today;
                document.getElementById('startTime').value = '09:00';
                document.getElementById('endTime').value = '17:00';
                document.getElementById('timezone').value = 'UTC';
                document.getElementById('ticketPrice').value = '0';
            } else {
                const error = await response.json();
                alert('Error: ' + (error.error || 'Failed to create event'));
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        }
    });

    function showSuccess() {
        successMessage.classList.remove('hidden');
        setTimeout(() => {
            successMessage.classList.add('hidden');
        }, 4000);
    }

    // Input focus animations
    const inputs = document.querySelectorAll('.input-field');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.01)';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Smooth transitions for toggles
    const toggles = document.querySelectorAll('.toggle-input');
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
});
