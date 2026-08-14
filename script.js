// ===============================
// ZEINA PORTFOLIO - JAVASCRIPT
// ===============================


// ===============================
// 1. CUSTOM CURSOR
// ===============================

const cursor = document.querySelector(".cursor");
const cursorBlur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove", (e) => {
    if (cursor && cursorBlur) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;

        cursorBlur.style.left = `${e.clientX}px`;
        cursorBlur.style.top = `${e.clientY}px`;
    }
});


// ===============================
// 2. TYPING EFFECT
// ===============================

const typingElement = document.querySelector(".typing");

const words = [
    "MODERN WEBSITES.",
    "DIGITAL EXPERIENCES.",
    "POWERFUL INTERFACES.",
    "CREATIVE PROJECTS."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typingEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typingEffect,
        deleting ? 45 : 80
    );
}

typingEffect();


// ===============================
// 3. THREE.JS 3D BACKGROUND
// ===============================

const canvas = document.getElementById("three-canvas");

if (canvas && typeof THREE !== "undefined") {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );


    // ===============================
    // PARTICLES
    // ===============================

    const particleCount = 1800;

    const positions = new Float32Array(
        particleCount * 3
    );

    for (let i = 0; i < particleCount * 3; i++) {

        positions[i] =
            (Math.random() - 0.5) * 18;
    }

    const particleGeometry =
        new THREE.BufferGeometry();

    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            positions,
            3
        )
    );

    const particleMaterial =
        new THREE.PointsMaterial({

            color: 0xff2494,

            size: 0.025,

            transparent: true,

            opacity: 0.55
        });

    const particles =
        new THREE.Points(
            particleGeometry,
            particleMaterial
        );

    scene.add(particles);


    // ===============================
    // 3D WIREFRAME SPHERE
    // ===============================

    const sphereGeometry =
        new THREE.IcosahedronGeometry(
            2.7,
            2
        );

    const sphereMaterial =
        new THREE.MeshBasicMaterial({

            color: 0xff2494,

            wireframe: true,

            transparent: true,

            opacity: 0.045
        });

    const sphere =
        new THREE.Mesh(
            sphereGeometry,
            sphereMaterial
        );

    scene.add(sphere);


    // ===============================
    // MOUSE MOVEMENT
    // ===============================

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener(
        "mousemove",
        (event) => {

            mouseX =
                (event.clientX / window.innerWidth - 0.5) * 2;

            mouseY =
                (event.clientY / window.innerHeight - 0.5) * 2;
        }
    );


    // ===============================
    // ANIMATION
    // ===============================

    function animate() {

        requestAnimationFrame(animate);

        particles.rotation.y += 0.00035;
        particles.rotation.x += 0.00008;

        sphere.rotation.y += 0.001;
        sphere.rotation.x += 0.0004;

        camera.position.x +=
            (mouseX * 0.25 - camera.position.x) * 0.015;

        camera.position.y +=
            (-mouseY * 0.25 - camera.position.y) * 0.015;

        camera.lookAt(scene.position);

        renderer.render(
            scene,
            camera
        );
    }

    animate();


    // ===============================
    // WINDOW RESIZE
    // ===============================

    window.addEventListener(
        "resize",
        () => {

            camera.aspect =
                window.innerWidth /
                window.innerHeight;

            camera.updateProjectionMatrix();

            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );
        }
    );
}


// ===============================
// 4. SCROLL REVEAL
// ===============================

const revealElements =
    document.querySelectorAll(
        ".about-card, .project-card, .service-card, .skill"
    );

const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";
                }
            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(40px)";

    element.style.transition =
        "opacity .8s ease, transform .8s ease";

    observer.observe(element);
});


// ===============================
// 5. ACTIVE NAVIGATION
// ===============================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".navbar nav a");

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach((section) => {

            const sectionTop =
                section.offsetTop - 200;

            if (window.scrollY >= sectionTop) {

                current =
                    section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {

            link.style.color = "";

            if (
                link.getAttribute("href") ===
                `#${current}`
            ) {

                link.style.color =
                    "#ff2494";
            }
        });
    }
);


// ===============================
// 6. 3D CARD TILT
// ===============================

const cards =
    document.querySelectorAll(
        ".project-card, .about-card, .service-card"
    );

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / centerY) * -5;

        const rotateY =
            ((x - centerX) / centerX) * 5;

        card.style.transform =
            `perspective(800px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;
    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(800px) rotateX(0) rotateY(0) translateY(0)";
    });
});


// ===============================
// 7. BUTTON RIPPLE EFFECT
// ===============================

const buttons =
    document.querySelectorAll(
        ".primary-btn, .secondary-btn, .nav-button"
    );

buttons.forEach((button) => {

    button.addEventListener("click", function (e) {

        const ripple =
            document.createElement("span");

        ripple.style.position = "absolute";
        ripple.style.width = "10px";
        ripple.style.height = "10px";
        ripple.style.borderRadius = "50%";
        ripple.style.background = "rgba(255,255,255,.5)";
        ripple.style.transform = "scale(0)";
        ripple.style.animation = "ripple .6s linear";

        const rect =
            button.getBoundingClientRect();

        ripple.style.left =
            `${e.clientX - rect.left}px`;

        ripple.style.top =
            `${e.clientY - rect.top}px`;

        button.style.position = "relative";
        button.style.overflow = "hidden";

        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});


// ===============================
// 8. PAGE LOADED
// ===============================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log(
        "ZEINA Portfolio Loaded Successfully 🚀"
    );
});