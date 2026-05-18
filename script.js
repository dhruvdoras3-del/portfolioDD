// General Fade-in Scroll Animation (For Sections)
const hiddenElements = document.querySelectorAll('.hidden');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

hiddenElements.forEach((el) => fadeObserver.observe(el));