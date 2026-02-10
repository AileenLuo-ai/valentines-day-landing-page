// Make images draggable
function makeDraggable(element) {
  let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  let isDragging = false;
  let currentX = 0, currentY = 0;

  // Get initial position from computed style
  const computedStyle = window.getComputedStyle(element);
  currentX = parseInt(computedStyle.left) || 0;
  currentY = parseInt(computedStyle.top) || 0;

  element.style.cursor = 'grab';

  element.addEventListener('mousedown', dragMouseDown);
  element.addEventListener('touchstart', dragTouchStart, { passive: false });

  function dragMouseDown(e) {
    e.preventDefault();
    isDragging = true;
    element.style.cursor = 'grabbing';

    // Get the mouse cursor position at startup
    pos3 = e.clientX;
    pos4 = e.clientY;

    document.addEventListener('mousemove', elementDrag);
    document.addEventListener('mouseup', closeDragElement);
  }

  function dragTouchStart(e) {
    e.preventDefault();
    isDragging = true;

    const touch = e.touches[0];
    pos3 = touch.clientX;
    pos4 = touch.clientY;

    document.addEventListener('touchmove', elementTouchDrag, { passive: false });
    document.addEventListener('touchend', closeDragElement);
  }

  function elementDrag(e) {
    e.preventDefault();
    if (!isDragging) return;

    // Calculate the new cursor position
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;

    // Calculate new position
    currentY = currentY - pos2;
    currentX = currentX - pos1;

    // Set the element's new position
    element.style.top = currentY + "px";
    element.style.left = currentX + "px";

    // Remove any transform that might interfere (except for spinning image animation)
    if (!element.classList.contains('spinning-image')) {
      element.style.transform = 'none';
    }
  }

  function elementTouchDrag(e) {
    e.preventDefault();
    if (!isDragging) return;

    const touch = e.touches[0];
    pos1 = pos3 - touch.clientX;
    pos2 = pos4 - touch.clientY;
    pos3 = touch.clientX;
    pos4 = touch.clientY;

    currentY = currentY - pos2;
    currentX = currentX - pos1;

    element.style.top = currentY + "px";
    element.style.left = currentX + "px";

    if (!element.classList.contains('spinning-image')) {
      element.style.transform = 'none';
    }
  }

  function closeDragElement() {
    isDragging = false;
    element.style.cursor = 'grab';
    document.removeEventListener('mousemove', elementDrag);
    document.removeEventListener('mouseup', closeDragElement);
    document.removeEventListener('touchmove', elementTouchDrag);
    document.removeEventListener('touchend', closeDragElement);
  }
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitButton = form.querySelector('input[type="submit"]');
  const originalValue = submitButton.value;

  // Disable button and show loading state
  submitButton.value = 'Submitting...';
  submitButton.disabled = true;

  // Submit form data using fetch
  fetch(form.action, {
    method: form.method,
    body: new FormData(form),
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      // Success
      submitButton.value = 'Submitted!';
      submitButton.style.background = '#4CAF50';
      form.reset();

      // Reset button after 3 seconds
      setTimeout(() => {
        submitButton.value = originalValue;
        submitButton.style.background = '';
        submitButton.disabled = false;
      }, 3000);
    } else {
      // Error
      throw new Error('Form submission failed');
    }
  })
  .catch(error => {
    console.error('Error:', error);
    submitButton.value = 'Error - Try Again';
    submitButton.style.background = '#f44336';

    setTimeout(() => {
      submitButton.value = originalValue;
      submitButton.style.background = '';
      submitButton.disabled = false;
    }, 3000);
  });
}

// Initialize draggable functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  const staticImage = document.querySelector('.static-image');
  const spinningImage = document.querySelector('.spinning-image');
  const form = document.getElementById('signup-form');

  if (staticImage) {
    makeDraggable(staticImage);
  }

  if (spinningImage) {
    makeDraggable(spinningImage);
  }

  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
});
