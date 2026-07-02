// Smooth scrolling for navbar links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll button function (ADD THIS PART)
function scrollToProjects() {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
}

// Navbar color change on scroll
window.addEventListener("scroll", function () {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.style.background = "#000";
    } else {
        nav.style.background = "#111";
    }
});