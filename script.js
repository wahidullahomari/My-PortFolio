// Initialize Icons
lucide.createIcons();

// Skill Bar Animation on Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.progress-fill').forEach(fill => {
                fill.style.width = fill.getAttribute('data-percent');
            });
        }
    });
}, { threshold: 0.2 });

const skillSection = document.getElementById('skills');
if (skillSection) observer.observe(skillSection);

// Project Filter Function
function filterProjects(category) {
    const items = document.querySelectorAll('.project-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update button colors
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText.toLowerCase() === category) btn.classList.add('active');
    });

    // Show/Hide items
    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.classList.remove('project-hidden');
        } else {
            item.classList.add('project-hidden');
        }
    });
}