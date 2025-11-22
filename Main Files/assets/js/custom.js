jQuery(document).ready(function ($) {


    "use strict";



    $(function () {
        $("#tabs").tabs();
    });


    // Page loading animation

    $("#preloader").animate({
        'opacity': '0'
    }, 600, function () {
        setTimeout(function () {
            $("#preloader").css("visibility", "hidden").fadeOut();
        }, 300);
    });

    $(window).scroll(function () {
        var scroll = $(window).scrollTop();
        var box = $('.header-text').height();
        var header = $('header').height();

        if (scroll >= box - header) {
            $("header").addClass("background-header");
        } else {
            $("header").removeClass("background-header");
        }
    });
    if ($('.owl-testimonials').length) {
        $('.owl-testimonials').owlCarousel({
            loop: true,
            nav: false,
            dots: true,
            items: 1,
            margin: 30,
            autoplay: false,
            smartSpeed: 700,
            autoplayTimeout: 6000,
            responsive: {
                0: {
                    items: 1,
                    margin: 0
                },
                460: {
                    items: 1,
                    margin: 0
                },
                576: {
                    items: 2,
                    margin: 20
                },
                992: {
                    items: 2,
                    margin: 30
                }
            }
        });
    }
    if ($('.owl-partners').length) {
        $('.owl-partners').owlCarousel({
            loop: true,
            nav: false,
            dots: true,
            items: 1,
            margin: 30,
            autoplay: false,
            smartSpeed: 700,
            autoplayTimeout: 6000,
            responsive: {
                0: {
                    items: 1,
                    margin: 0
                },
                460: {
                    items: 1,
                    margin: 0
                },
                576: {
                    items: 2,
                    margin: 20
                },
                992: {
                    items: 4,
                    margin: 30
                }
            }
        });
    }

    $(".Modern-Slider").slick({
        autoplay: true,
        autoplaySpeed: 10000,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        pauseOnHover: false,
        dots: true,
        pauseOnDotsHover: true,
        cssEase: 'linear',
        // fade:true,
        draggable: false,
        prevArrow: '<button class="PrevArrow"></button>',
        nextArrow: '<button class="NextArrow"></button>',
    });

    function visible(partial) {
        var $t = partial,
            $w = jQuery(window),
            viewTop = $w.scrollTop(),
            viewBottom = viewTop + $w.height(),
            _top = $t.offset().top,
            _bottom = _top + $t.height(),
            compareTop = partial === true ? _bottom : _top,
            compareBottom = partial === true ? _top : _bottom;

        return ((compareBottom <= viewBottom) && (compareTop >= viewTop) && $t.is(':visible'));

    }

    $(window).scroll(function () {

        if (visible($('.count-digit'))) {
            if ($('.count-digit').hasClass('counter-loaded')) return;
            $('.count-digit').addClass('counter-loaded');

            $('.count-digit').each(function () {
                var $this = $(this);
                jQuery({ Counter: 0 }).animate({ Counter: $this.text() }, {
                    duration: 3000,
                    easing: 'swing',
                    step: function () {
                        $this.text(Math.ceil(this.Counter));
                    }
                });
            });
        }
    })

});

let captchaText = '';

// Generate captcha
function generateCaptcha() {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    captchaText = '';
    for (let i = 0; i < 6; i++) {
        captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById('captcha-text').textContent = captchaText;
}

// Generate captcha on page load
generateCaptcha();

// Modify your existing validateAndSendEmail function
function validateAndSendEmail(event) {
    event.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const captchaInput = document.getElementById('captcha-input').value.trim();

    // Validate captcha
    if (captchaInput !== captchaText) {
        alert('Invalid Captcha! Please try again.');
        generateCaptcha();
        document.getElementById('captcha-input').value = '';
        return false;
    }

    // Basic validation
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields');
        return false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Show loading state
    const submitButton = document.getElementById('form-submit');
    submitButton.disabled = true;
    submitButton.innerHTML = 'Sending...';

    // Send email using EmailJS with dynamic sender
    const templateParams = {
        from_name: name,
        from_email: email,         // Add sender's email
        reply_to: email,           // Set reply-to as sender's email
        to_name: "Cybrcortex",     // Your company name
        to_email: "waleed40shaikh@gmail.com", // Your email
        subject: subject,
        message: message
    };

    email.send("service_p3hcmnv", "template_ylpi6vj", templateParams)
        .then(
            function (response) {
                alert("Message sent successfully!");
                document.getElementById('contact').reset();
                generateCaptcha();
                submitButton.innerHTML = 'Send Message';
            },
            function (error) {
                alert("Failed to send message. Please try again.");
                console.error("EmailJS Error:", error);
            }
        ).finally(() => {
            submitButton.disabled = false;
        });

    return false;
}

document.addEventListener('DOMContentLoaded', function () {
    const items = document.querySelectorAll('.service-item[data-animate]');
    if (!('IntersectionObserver' in window)) {
        // fallback: reveal all
        items.forEach(i => i.classList.add('in-view'));
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                // apply delay if provided as attribute (string ms)
                const delay = el.getAttribute('data-delay');
                if (delay) el.style.transitionDelay = `${parseInt(delay)}ms`;
                el.classList.add('in-view');
                io.unobserve(el);
            }
        });
    }, { threshold: 0.15 });
    items.forEach(i => io.observe(i));
});