document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    const navItems = navLinks.querySelectorAll('a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navLinks.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

// Hero Section Animation
document.addEventListener('DOMContentLoaded', function() {
    // Add the animations-ready class after a brief delay
    setTimeout(function() {
        document.querySelector('.hero-section').classList.add('animations-ready');
    }, 100);
});

// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // About section scroll animation
    const observerOptions = {
        threshold: 0.2, // Trigger when 20% of the element is visible
        rootMargin: '0px 0px -100px 0px' // Start animation slightly before element enters viewport
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll('.about-animate');
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000); // Convert to milliseconds
                });

                // Unobserve after animation triggers (optional)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe the about section
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        observer.observe(aboutSection);
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe the about section
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        observer.observe(aboutSection);
    }

    // Observe the offerings section
    const offeringsSection = document.querySelector('.offerings-section');
    if (offeringsSection) {
        observer.observe(offeringsSection);
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section',
        '.why-us-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section',
        '.why-us-section',
        '.cta-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section',
        '.why-us-section',
        '.cta-section',
        '.mission-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section',
        '.why-us-section',
        '.cta-section',
        '.mission-section',
        '.journey-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section',
        '.why-us-section',
        '.cta-section',
        '.mission-section',
        '.journey-section',
        '.team-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section',
        '.why-us-section',
        '.cta-section',
        '.mission-section',
        '.journey-section',
        '.team-section',
        '.achievements-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const sectionsToObserve = [
        '.about-section',
        '.offerings-section',
        '.programs-section',
        '.why-us-section',
        '.cta-section',
        '.mission-section',
        '.journey-section',
        '.team-section',
        '.achievements-section',
        '.why-us-about-section'
    ];

    sectionsToObserve.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            observer.observe(section);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate, .pathway-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section, .pathway-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate, .pathway-animate, .benefits-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section, .pathway-section, .benefits-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate, .pathway-animate, .benefits-animate, .cta3-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section, .pathway-section, .benefits-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate, .pathway-animate, .benefits-animate, .cta3-animate, .contact-animate'
                );
                
                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section, .pathway-section, .benefits-section, .contact-details'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation (if it's the first section on services page)
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Blogs hero animation
    setTimeout(function() {
        const blogsHero = document.querySelector('.blogs-hero');
        if (blogsHero) {
            const animateElements = blogsHero.querySelectorAll('.blogs-hero-animate');
            animateElements.forEach(element => {
                const delay = element.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    element.classList.add('animate-in');
                }, delay * 1000);
            });
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate, .pathway-animate, .benefits-animate, .cta3-animate, .contact-animate, .blogs-hero-animate'
                );

                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section, .pathway-section, .benefits-section, .contact-details, .blogs-hero'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Blogs hero animation
    setTimeout(function() {
        const blogsHero = document.querySelector('.blogs-hero');
        if (blogsHero) {
            const animateElements = blogsHero.querySelectorAll('.blogs-hero-animate');
            animateElements.forEach(element => {
                const delay = element.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    element.classList.add('animate-in');
                }, delay * 1000);
            });
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate, .pathway-animate, .benefits-animate, .cta3-animate, .contact-animate, .blogs-hero-animate, .blogs-animate'
                );

                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section, .pathway-section, .benefits-section, .contact-details, .blogs-hero, .blogs-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Hero section animation (existing)
    setTimeout(function() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.classList.add('animations-ready');
        }
    }, 100);

    // Services hero animation
    setTimeout(function() {
        const servicesHero = document.querySelector('.services-hero');
        if (servicesHero) {
            servicesHero.classList.add('animations-ready');
        }
    }, 100);

    // Blogs hero animation
    setTimeout(function() {
        const blogsHero = document.querySelector('.blogs-hero');
        if (blogsHero) {
            const animateElements = blogsHero.querySelectorAll('.blogs-hero-animate');
            animateElements.forEach(element => {
                const delay = element.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    element.classList.add('animate-in');
                }, delay * 1000);
            });
        }
    }, 100);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animateElements = entry.target.querySelectorAll(
                    '.about-animate, .offerings-animate, .programs-animate, .why-us-animate, .cta-animate, .mission-animate, .journey-animate, .team-animate, .achievements-animate, .why-us-about-animate, .cta2-animate, .services-hero-animate, .training-animate, .delivery-animate, .trainer-animate, .institutional-animate, .methodology-animate, .customization-animate, .pathway-animate, .benefits-animate, .cta3-animate, .contact-animate, .blogs-hero-animate, .blogs-animate, .newsletter-animate'
                );

                animateElements.forEach(element => {
                    const delay = element.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay * 1000);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    const allSections = document.querySelectorAll(
        '.about-section, .offerings-section, .programs-section, .why-us-section, .cta-section, .mission-section, .journey-section, .team-section, .achievements-section, .why-us-about-section, .services-hero, .training-modules-section, .delivery-formats-section, .trainer-services-section, .institutional-section, .methodology-section, .customization-section, .pathway-section, .benefits-section, .contact-details, .blogs-hero, .blogs-section, .newsletter-section'
    );

    allSections.forEach(section => {
        observer.observe(section);
    });
});