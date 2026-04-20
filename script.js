// REPLACE THIS URL WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
const scriptURL = 'https://script.google.com/macros/s/AKfycbwqsYPDV_SrdgPB80_P_C8eLfOVx3ysLdG1k58Yun2qzcDiA_WbS7GcOOrB6JGBRkNfvw/exec';

const form = document.forms['submit-to-google-sheet'];
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnLoader = document.getElementById('btn-loader');
const statusMessage = document.getElementById('status-message');

form.addEventListener('submit', e => {
    e.preventDefault();



    // Show loading state
    submitBtn.disabled = true;
    btnText.textContent = 'Submitting...';
    btnLoader.classList.remove('hidden');
    statusMessage.classList.add('hidden');

    fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(new FormData(form))
    })
        .then(() => {
            // Reset loading state
            submitBtn.disabled = false;
            btnText.textContent = 'Submit';
            btnLoader.classList.add('hidden');

            // Show success message
            showStatus('Thank you! Your form has been submitted successfully.', 'success');
            form.reset();
        })
        .catch(error => {
            // Reset loading state
            submitBtn.disabled = false;
            btnText.textContent = 'Submit';
            btnLoader.classList.add('hidden');

            showStatus('Form submit failed. Please check Apps Script deployment/settings and try again.', 'error');
            console.error('Submit failed:', error);
        });
});

function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = type === 'success' ? 'success-msg' : 'error-msg';
    statusMessage.classList.remove('hidden');

    // Hide message after 5 seconds
    setTimeout(() => {
        statusMessage.classList.add('hidden');
    }, 5000);
}
