function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    ScrollTrigger.refresh();
}
locomotiveAnimation()

function navbarAnimation() {
    gsap.to("#nav-part1 svg", {
        transform: "translateY(-100%)",
        scrollTrigger: {
            trigger: "#page1",
            scroller: "#main",
            start: "top 0",
            end: "top -5%",
            scrub: 1,
        },
    })
    gsap.to("#nav-part2 #links", {
        transform: "translateY(-100%)",
        opacity: 0,
        scrollTrigger: {
            trigger: "#page1",
            scroller: "#main",
            start: "top 0",
            end: "top -5%",
            scrub: true,
        },
    })
}
navbarAnimation()

function hamburgerMenu() {
    const menuLine = document.querySelector('#menu-line');
    const hideMenu = document.querySelector('#hide-menu');
    const icons = document.querySelector('#icons');
    const logo = document.querySelector('#twogood');
    const lines = document.querySelectorAll('.myline');
    const a = document.querySelectorAll('a');

    menuLine.addEventListener('click', function () {
        this.classList.toggle('open');
        hideMenu.classList.toggle('open');

        // Toggle the background color on the icons
        icons.style.backgroundColor = icons.style.backgroundColor === 'transparent' ? '' : 'transparent';
        icons.style.color = icons.style.color === 'white' ? '' : 'white';
        logo.style.color = logo.style.color === 'white' ? '' : 'white';

        // Loop through all span elements and toggle their background color
        lines.forEach(function (line) {
            line.style.backgroundColor = line.style.backgroundColor === 'white' ? '' : 'white';
        });
        a.forEach(function (a) {
            a.style.color = a.style.color === 'white' ? '' : 'white';
        });
    });
}
hamburgerMenu();

function videoconAnimation() {
    let videocon = document.querySelector("#video-container")
    let palybtn = document.querySelector("#play")

    videocon.addEventListener("mouseenter", function () {
        gsap.to(palybtn, {
            scale: 1,
            opacity: 1
        })
    })

    videocon.addEventListener("mouseleave", function () {
        gsap.to(palybtn, {
            scale: 0,
            opacity: 0
        })
    })

    videocon.addEventListener("mousemove", function (dets) {
        gsap.to(palybtn, {
            left: dets.x - 80,
            top: dets.y - 80
        })
    })
}
videoconAnimation()

function loadingAnimation() {
    gsap.from("#page1 h1", {
        y: 100,
        opacity: 0,
        delay: 0.4,
        duration: 0.7,
        stagger: 0.3
    })

    gsap.from("#page1 #video-container", {
        scale: 0.9,
        opacity: 0,
        delay: 1,
        duration: 0.5,
    })
}
loadingAnimation()

function cursorAnimation() {
    document.addEventListener("mousemove", function (dets) {
        gsap.to("#cursor", {
            left: dets.x,
            top: dets.y,
        })
    })
    document.querySelectorAll(".child").forEach(function (elem) {
        elem.addEventListener("mouseenter", function () {
            gsap.to("#cursor", {
                transform: "translate(-50%,-50%) scale(1)",
            });
        });
        elem.addEventListener("mouseleave", function () {
            gsap.to("#cursor", {
                transform: "translate(-50%,-50%) scale(0)",
            });
        });
    });
}
cursorAnimation()