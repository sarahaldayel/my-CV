console.log("CV Website Loaded");

const sections = document.querySelectorAll('.content-section');

sections.forEach((section, index) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";

    setTimeout(() => {
        section.style.transition = "0.6s";
        section.style.opacity = "1";
        section.style.transform = "translateY(0)";
    }, index * 300);
});