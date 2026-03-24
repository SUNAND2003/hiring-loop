(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();

    // Initiate WOW.js
    new WOW().init();

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });

    // Header Carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        items: 1,
        dots: false,
        loop: true,
        nav: true,
        navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });

    // Testimonials Carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        items: 1,
        dots: true,
        loop: true,
        nav: false,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            992: { items: 3 }
        }
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // EmailJS init
    emailjs.init("C3RK5FWGyhiHLNiQL");

    // CV Upload
    var cvInput    = document.getElementById('cvInput');
    var cvLabel    = document.getElementById('cvUploadLabel');
    var cvIcon     = document.getElementById('cvIcon');
    var cvText     = document.getElementById('cvUploadText');
    var cvHint     = document.getElementById('cvHint');
    var base64CV   = "";
    var cvFileName = "";

    function resetCVLabel() {
        if (!cvLabel) return;
        cvIcon.className = 'fas fa-cloud-upload-alt';
        cvIcon.style.color = '#888';
        cvText.textContent = 'Click to upload your CV';
        cvText.style.color = '#555';
        cvHint.textContent = 'PDF, DOC, DOCX — Max 2MB';
        cvLabel.classList.remove('has-file');
        base64CV   = '';
        cvFileName = '';
    }

    if (cvInput) {
        cvInput.addEventListener('change', function () {
            var file = this.files[0];

            if (!file) {
                resetCVLabel();
                return;
            }

            // 2MB limit
            if (file.size > 2 * 1024 * 1024) {
                alert('File too large! Maximum size is 2MB.');
                this.value = '';
                resetCVLabel();
                return;
            }

            cvFileName = file.name;

            // Read as base64 for EmailJS
            var reader = new FileReader();
            reader.onload = function (e) {
                base64CV = e.target.result.split(',')[1];
            };
            reader.readAsDataURL(file);

            // Update label to show filename
            cvIcon.className = 'fas fa-file-alt';
            cvIcon.style.color = '#111';
            cvText.textContent = file.name;
            cvText.style.color = '#111';
            cvHint.textContent = (file.size / 1024).toFixed(1) + ' KB — Click to change';
            cvLabel.classList.add('has-file');
        });
    }

    // Contact Form - EmailJS submission
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var btn        = contactForm.querySelector('.contact-submit-btn');
            var successMsg = document.getElementById('contactSuccess');

            btn.disabled    = true;
            btn.innerHTML   = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            var templateParams = {
                name:    contactForm.querySelector('[name="name"]').value,
                email:   contactForm.querySelector('[name="email"]').value,
                subject: contactForm.querySelector('[name="subject"]').value,
                message: contactForm.querySelector('[name="message"]').value
            };

            // Attach CV if uploaded
            if (base64CV) {
                templateParams.cv_file = base64CV;
                templateParams.cv_name = cvFileName;
            }

            emailjs.send("service_uomrzyp", "template_iitq2wj", templateParams)
                .then(function () {
                    if (successMsg) {
                        successMsg.style.display = 'block';
                        successMsg.innerHTML = '<i class="fas fa-check-circle me-2"></i> Message sent successfully!';
                    }
                    contactForm.reset();
                    resetCVLabel();
                    setTimeout(function () {
                        if (successMsg) successMsg.style.display = 'none';
                    }, 5000);
                })
                .catch(function (err) {
                    alert('Failed to send message. Please try again.\nError: ' + (err.text || JSON.stringify(err)));
                })
                .finally(function () {
                    btn.disabled  = false;
                    btn.innerHTML = 'Send Message';
                });
        });
    }

})(jQuery);
