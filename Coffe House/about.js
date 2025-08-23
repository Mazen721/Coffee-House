document.addEventListener('DOMContentLoaded', function() {
    const valueCards = document.querySelectorAll('.value-card');
    const teamMembers = document.querySelectorAll('.team-member');
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }
    function animateOnScroll() {
        valueCards.forEach(card => {
            if (isInViewport(card)) {
                card.classList.add('animate');
            }
        });

        teamMembers.forEach(member => {
            if (isInViewport(member)) {
                member.classList.add('animate');
            }
        });
    }

    window.addEventListener('scroll', animateOnScroll);

    animateOnScroll();
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    teamMembers.forEach(member => {
        const img = member.querySelector('img');
        img.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
        });
        img.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
        });
    });
}); 