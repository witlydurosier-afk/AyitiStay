

document.addEventListener('DOMContentLoaded', function () {
    animateOnScroll();
});

function animateOnScroll() {

    
    const targets = document.querySelectorAll(
        '.value-card, .team-card, .contact-card, .mission-card, .stat-card'
    );

    
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12   
    });

    
    targets.forEach(function (el, index) {
        el.style.opacity   = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.4s ease ${index * 0.06}s, transform 0.4s ease ${index * 0.06}s`;
        observer.observe(el);
    });
}

function sendContactForm() {
    const name    = document.getElementById('cfName')?.value.trim();
    const email   = document.getElementById('cfEmail')?.value.trim();
    const subject = document.getElementById('cfSubject')?.value.trim();
    const message = document.getElementById('cfMessage')?.value.trim();

    
    if (!name || !email || !message) {
        showToast('⚠️ Veuillez remplir tous les champs obligatoires');
        return;
    }

    if (!email.includes('@')) {
        showToast('⚠️ Veuillez entrer un email valide');
        return;
    }

    
    document.getElementById('cfName').value    = '';
    document.getElementById('cfEmail').value   = '';
    document.getElementById('cfSubject').value = '';
    document.getElementById('cfMessage').value = '';

    showToast('✅ Message envoyé ! Nous vous répondrons dans les 24h.');
}
