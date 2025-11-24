// Dynamic text typing effect
const roles = [
    "I'm Backend Developer",
    "I'm Full Stack Developer",
    "I'm Mobile App Developer"
];

const dynamicText = document.getElementById("dynamic-text");
if (dynamicText) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            dynamicText.textContent = currentRole.substring(0, charIndex--);
        } else {
            dynamicText.textContent = currentRole.substring(0, charIndex++);
        }

        let typingSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentRole.length + 1) {
            isDeleting = true;
            typingSpeed = 1000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
}
