/* LengthHairCare interactions for the hair guide, product catalogue and forms. */

// Run the website interactions after the page has loaded.
document.addEventListener('DOMContentLoaded', () => {
    console.log('LENGTHHAIRCARE JAVASCRIPT LOADED');

    // POROSITY ACCORDION
    document.querySelectorAll('[data-accordion-button]').forEach((button) => {
        button.addEventListener('click', () => {
            const panel = document.getElementById(button.getAttribute('aria-controls'));
            const expanded = button.getAttribute('aria-expanded') === 'true';

            button.setAttribute('aria-expanded', String(!expanded));

            if (panel) panel.hidden = expanded;
        });
    });

    // GUIDE FINDER QUIZ
    const guideFinderForm = document.querySelector('#guide-finder-form');
    const guideFinderResult = document.querySelector('#guide-finder-result');

    if (guideFinderForm && guideFinderResult) {
        // Each key combines the selected texture and porosity values.
        const guideSuggestions = {
            'straight-low': {
                id: 'guide-straight-low',
                title: 'Straight Hair | Low Porosity',
                summary: 'A lightweight starting point for hair that can feel weighed down by richer products.'
            },
            'straight-medium': {
                id: 'guide-straight-medium',
                title: 'Straight Hair | Medium Porosity',
                summary: 'A balanced routine for straight hair that responds to a range of products.'
            },
            'straight-high': {
                id: 'guide-straight-high',
                title: 'Straight Hair | High Porosity',
                summary: 'Gentle conditioning and lower-friction care for straight hair with rough-feeling ends.'
            },
            'wavy-to-coily-low': {
                id: 'guide-wavy-coily-low',
                title: 'Wavy to Coily Hair | Low Porosity',
                summary: 'A patient routine focused on lightweight layers, cleansing, and manageable conditioning.'
            },
            'wavy-to-coily-medium': {
                id: 'guide-wavy-coily-medium',
                title: 'Wavy to Coily Hair | Medium Porosity',
                summary: 'A flexible routine for waves, curls, and coils that respond to a range of products.'
            },
            'wavy-to-coily-high': {
                id: 'guide-wavy-coily-high',
                title: 'Wavy to Coily Hair | High Porosity',
                summary: 'A gentle routine focused on softness, reducing friction, and caring for the ends.'
            }
        };

        // Listen for the quiz form submission.
        guideFinderForm.addEventListener('submit', (event) => {
            event.preventDefault();

            // Read answers only from the quiz form.
            const answers = new FormData(guideFinderForm);
            const texture = answers.get('texture');
            const porosity = answers.get('porosity');

            // Ask the visitor to complete both selections.
            if (!texture || !porosity) {
                guideFinderResult.innerHTML = `
                    <p>Please choose both options to see a guide suggestion.</p>
                `;
            } else if (texture === 'unsure' || porosity === 'unsure') {
                // If the visitor is unsure, show them all the guides.
                guideFinderResult.innerHTML = `
                    <h3>Browse all six guides</h3>
                    <p>
                        Hair texture and porosity can be hard to identify.
                        Compare the guides and choose the one that sounds closest
                        to your experience.
                    </p>
                    <a class="button" href="products.html?filter=guide">
                        View all hair guides
                    </a>
                `;
            } else {
                // Combine the selected values, for example: straight-low.
                const key = `${texture}-${porosity}`;
                const suggestion = guideSuggestions[key];

                if (suggestion) {
                    guideFinderResult.innerHTML = `
                        <h3>Suggested starting point: ${suggestion.title}</h3>
                        <p>${suggestion.summary}</p>
                        <a class="button"
                            href="products.html?filter=guide&amp;guide=${suggestion.id}">
                            View this guide
                        </a>
                        <a class="button secondary-button"
                            href="products.html?filter=guide">
                            Compare all six
                        </a>
                    `;
                } else {
                    // Show a useful fallback rather than leaving the result blank.
                    guideFinderResult.innerHTML = `
                        <h3>Browse all six guides</h3>
                        <p>We couldn't match those selections, so you can compare all the guides.</p>
                        <a class="button" href="products.html?filter=guide">
                            View all hair guides
                        </a>
                    `;
                }
            }

            // Reveal the result, move keyboard focus to it, and bring it into view.
            guideFinderResult.hidden = false;
            guideFinderResult.focus();
            guideFinderResult.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        });
    }

    // PRODUCT CATALOGUE
    const productGrid = document.querySelector('[data-product-grid]');

    if (productGrid) {
        // Shared chapter list shown inside each digital guide card.
        const guideContents = [
            'Your personal hair map',
            'Growth and length retention',
            'The science of dry feeling',
            'Texture and porosity',
            'Wash day and deep conditioning',
            'Product roles and LOC and LCO methods',
            'Daily handling, edges, and scalp care',
            'Trims and an eight-week timetable',
            'Personal routine card and research notes'
        ];

        const products = [
            {
                name: 'Hair Growth Oil',
                category: 'oil',
                price: 'R350',
                image: '../assets/high-porosity-hair-oil.jpg',
                alt: 'Bottle of LengthHairCare hair growth oil',
                description: 'A nourishing oil blend for scalp care and sealing in moisture.'
            },
            {
                name: 'Herbal Hair Tea Spray',
                category: 'spray',
                price: 'R250',
                image: '../assets/high-porosity-herbal-tea.jpg',
                alt: 'Herbal hair tea spray for a refreshing moisture boost',
                description: 'A refreshing herbal spray to add a light layer of moisture to your routine.'
            },
            {
                id: 'guide-straight-low',
                name: 'Straight Hair | Low Porosity Guide',
                category: 'guide',
                price: 'R150',
                buyUrl: 'https://lengthhaircare.gumroad.com/l/wfzlrwq',
                image: '../assets/hair-care-comb-guide.jpg',
                alt: 'Preview image for the Straight Hair Low Porosity Guide',
                description: 'A 20-page guide to lightweight care, product build-up, washing, and gentle styling for straight hair.',
                contents: guideContents
            },
            {
                id: 'guide-straight-medium',
                name: 'Straight Hair | Medium Porosity Guide',
                category: 'guide',
                price: 'R150',
                buyUrl: 'https://lengthhaircare.gumroad.com/l/wswfhx',
                image: '../assets/hair-care-comb-guide.jpg',
                alt: 'Preview image for the Straight Hair Medium Porosity Guide',
                description: 'A 20-page guide to a balanced wash routine, conditioning, gentle handling, and retaining length.',
                contents: guideContents
            },
            {
                id: 'guide-straight-high',
                name: 'Straight Hair | High Porosity Guide',
                category: 'guide',
                price: 'R150',
                buyUrl: 'https://lengthhaircare.gumroad.com/l/mmjshu',
                image: '../assets/hair-care-comb-guide.jpg',
                alt: 'Preview image for the Straight Hair High Porosity Guide',
                description: 'A 20-page guide to conditioning, reducing friction, and caring for straight hair with rough-feeling ends.',
                contents: guideContents
            },
            {
                id: 'guide-wavy-coily-low',
                name: 'Wavy to Coily Hair | Low Porosity Guide',
                category: 'guide',
                price: 'R150',
                buyUrl: 'https://lengthhaircare.gumroad.com/l/yitokw',
                image: '../assets/hair-care-comb-guide.jpg',
                alt: 'Preview image for the Wavy to Coily Low Porosity Guide',
                description: 'A 20-page guide to patient cleansing, lightweight layering, conditioning, and gentle care for waves, curls, and coils.',
                contents: guideContents
            },
            {
                id: 'guide-wavy-coily-medium',
                name: 'Wavy to Coily Hair | Medium Porosity Guide',
                category: 'guide',
                price: 'R150',
                buyUrl: 'https://lengthhaircare.gumroad.com/l/tkbvcd',
                image: '../assets/hair-care-comb-guide.jpg',
                alt: 'Preview image for the Wavy to Coily Medium Porosity Guide',
                description: 'A 20-page guide to a flexible routine, conditioning, detangling, and caring for waves, curls, and coils.',
                contents: guideContents
            },
            {
                id: 'guide-wavy-coily-high',
                name: 'Wavy to Coily Hair | High Porosity Guide',
                category: 'guide',
                price: 'R150',
                buyUrl: 'https://lengthhaircare.gumroad.com/l/murlvk',
                image: '../assets/hair-care-comb-guide.jpg',
                alt: 'Preview image for the Wavy to Coily High Porosity Guide',
                description: 'A 20-page guide to softness, low-friction handling, conditioning, and caring for the ends of waves, curls, and coils.',
                contents: guideContents
            },
            {
                name: 'Porosity Care Combo',
                category: 'combo',
                price: 'R600',
                image: '../assets/high-porosity-care-combo.jpg',
                alt: 'Hair care products arranged as a porosity care combo',
                description: 'A convenient pairing for people who want to explore a simple care routine.'
            },
            {
                name: 'Low Porosity Hair Oil',
                category: 'oil',
                price: 'R350',
                image: '../assets/low-porosity-hair-oil.jpg',
                alt: 'Hair oil recommendation for low porosity hair',
                description: 'A lighter oil option to discuss if you are concerned about product build-up.'
            },
            {
                name: 'Medium Porosity Hair Tea',
                category: 'spray',
                price: 'R250',
                image: '../assets/medium-porosity-herbal-tea.jpg',
                alt: 'Herbal tea hair product for medium porosity hair',
                description: 'A balanced herbal spray option for a regular moisture routine.'
            },
            {
                name: 'High Porosity Hair Tea',
                category: 'spray',
                price: 'R250',
                image: '../assets/high-porosity-herbal-tea.jpg',
                alt: 'Herbal tea product for high porosity hair',
                description: 'A refreshing spray to complement a routine focused on retaining moisture.'
            }
        ];

        const search = document.querySelector('#product-search');
        const filter = document.querySelector('#product-filter');
        const count = document.querySelector('#product-count');
        const empty = document.querySelector('#no-products');
        const pageParams = new URLSearchParams(window.location.search);
        const requestedCategory = pageParams.get('filter');
        const requestedGuide = pageParams.get('guide');

        // Preselect a category when a visitor follows a link such as ?filter=guide.
        if (
            filter &&
            Array.from(filter.options).some((option) => option.value === requestedCategory)
        ) {
            filter.value = requestedCategory;
        }

        const render = () => {
            const query = (search?.value || '').trim().toLowerCase();
            const category = filter?.value || 'all';

            const matches = products.filter((item) => {
                const contentsText = item.contents ? item.contents.join(' ') : '';
                const text = `${item.name} ${item.description} ${item.category} ${contentsText}`.toLowerCase();

                return text.includes(query) &&
                    (category === 'all' || item.category === category);
            });

            productGrid.innerHTML = matches.map((item) => {
                const action = item.category === 'guide'
                    ? (item.buyUrl
                        ? `<a class="button" href="${item.buyUrl}" target="_blank" rel="noopener">Buy guide for ${item.price}</a>`
                        : '<span class="purchase-status">Secure checkout link will be added before launch.</span>')
                    : `<a class="button" href="enquiry.html?product=${encodeURIComponent(item.name)}">Enquire about this</a>`;

                const contents = item.contents
                    ? `
                        <details class="guide-contents">
                            <summary>See what's inside</summary>
                            <ul>${item.contents.map((topic) => `<li>${topic}</li>`).join('')}</ul>
                        </details>
                    `
                    : '';

                return `
                    <article class="product-card ${item.category === 'guide' ? 'guide-product-card' : ''}"
                        ${item.id ? `id="${item.id}"` : ''}>

                        <button
                            class="gallery-trigger"
                            type="button"
                            aria-label="View larger image of ${item.name}"
                            data-full-image="${item.image}"
                            data-image-alt="${item.alt}">
                            <span class="product-image">
                                <img src="${item.image}" alt="${item.alt}" loading="lazy">
                            </span>
                            <span class="gallery-hint">View image</span>
                        </button>

                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <p class="price">${item.price}</p>
                        ${contents}
                        ${action}
                    </article>
                `;
            }).join('');

            if (count) {
                count.textContent = `${matches.length} ${matches.length === 1 ? 'product' : 'products'} shown`;
            }

            if (empty) {
                empty.hidden = matches.length > 0;
            }
        };

        search?.addEventListener('input', render);
        filter?.addEventListener('change', render);
        render();

        // Scroll to a recommended guide after the filtered products appear.
        if (requestedGuide) {
            requestAnimationFrame(() => {
                document.getElementById(requestedGuide)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            });
        }
    }

    // IMAGE LIGHTBOX
    const lightbox = document.querySelector('#image-lightbox');

    if (lightbox) {
        const image = lightbox.querySelector('img');
        const closeButton = lightbox.querySelector('[data-lightbox-close]');
        let previousFocus;

        const close = () => {
            lightbox.hidden = true;
            document.body.classList.remove('lightbox-open');
            previousFocus?.focus();
        };

        document.addEventListener('click', (event) => {
            if (!(event.target instanceof Element)) return;

            const trigger = event.target.closest('.gallery-trigger');
            if (!trigger) return;

            previousFocus = trigger;
            image.src = trigger.dataset.fullImage;
            image.alt = trigger.dataset.imageAlt || '';

            lightbox.hidden = false;
            document.body.classList.add('lightbox-open');
            closeButton?.focus();
        });

        closeButton?.addEventListener('click', close);

        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) close();
        });

        document.addEventListener('keydown', (event) => {
            if (lightbox.hidden) return;

            if (event.key === 'Escape') {
                close();
            }

            if (event.key === 'Tab') {
                event.preventDefault();
                closeButton?.focus();
            }
        });
    }

    // SELECT PRODUCT FROM URL
    const requestedProduct = new URLSearchParams(window.location.search).get('product');
    const interestSelect = document.querySelector('#interest');

    if (requestedProduct && interestSelect) {
        const option = Array.from(interestSelect.options).find((item) =>
            item.value === requestedProduct ||
            item.textContent === requestedProduct
        );

        if (option) option.selected = true;
    }

    // EMAIL VALIDATION
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // ENQUIRY FORM VALIDATION AND EMAIL SUBMISSION
    const enquiryForm = document.querySelector('#enquiry-form');
    console.log('ENQUIRY FORM FOUND:', enquiryForm);

    if (enquiryForm) {
        const enquiryRules = {
            name: (v) =>
                v.trim().length < 2
                    ? 'Please enter your full name (at least 2 letters).'
                    : '',

            email: (v) =>
                !v.trim()
                    ? 'Please enter your email address.'
                    : !emailPattern.test(v.trim())
                        ? 'Please enter a valid email address.'
                        : '',

            interest: (v) =>
                !v ? 'Please select a product of interest.' : '',

            porosity: (v) =>
                !v ? 'Please select your hair porosity.' : '',

            message: (v) =>
                v.trim().length < 10
                    ? 'Please provide a little more detail (at least 10 characters).'
                    : ''
        };

        const checkEnquiryField = (name) => {
            const field = enquiryForm.elements[name];
            const error = document.querySelector(`#enquiry-error-${name}`);
            const problem = enquiryRules[name](field.value);

            if (error) {
                error.textContent = problem;
                error.hidden = !problem;
            }

            field.setAttribute('aria-invalid', problem ? 'true' : 'false');
            return !problem;
        };

        Object.keys(enquiryRules).forEach((name) => {
            const field = enquiryForm.elements[name];

            field.addEventListener('input', () => {
                if (field.getAttribute('aria-invalid') === 'true') {
                    checkEnquiryField(name);
                }
            });

            field.addEventListener('change', () => checkEnquiryField(name));
            field.addEventListener('blur', () => checkEnquiryField(name));
        });

        enquiryForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const result = document.querySelector('#enquiry-result');
            const button = enquiryForm.querySelector('button[type="submit"]');

            result.hidden = true;

            const results = Object.keys(enquiryRules).map(checkEnquiryField);

            if (results.includes(false)) {
                const firstBad = Object.keys(enquiryRules).find((name) =>
                    enquiryForm.elements[name].getAttribute('aria-invalid') === 'true'
                );

                enquiryForm.elements[firstBad].focus();
                return;
            }

            const data = new FormData(enquiryForm);
            const name = String(data.get('name')).trim();
            const email = String(data.get('email')).trim();
            const interest = String(data.get('interest'));
            const porosity = String(data.get('porosity'));
            const message = String(data.get('message')).trim();
            const subject = `[LengthHairCare] Product Enquiry: ${interest}`;

            const fullMessage = `
NEW CUSTOMER ENQUIRY

Customer name: ${name}
Customer email: ${email}

Product of interest: ${interest}
Hair porosity: ${porosity}

Customer message:
${message}
            `;

            button.disabled = true;
            button.textContent = 'Sending...';

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        name: name,
                        email: email,
                        subject: subject,
                        message: fullMessage
                    })
                });

                const json = await response.json();

                if (!response.ok || !json.success) {
                    throw new Error('Enquiry submission failed');
                }

                result.textContent =
                    `Thank you, ${name}. Your enquiry has been successfully sent to LengthHairCare. We will contact you soon.`;

                enquiryForm.reset();
            } catch (error) {
                result.textContent =
                    'Sorry, your enquiry could not be sent. Please try again or contact us directly at info@lengthhaircare.co.za.';
            }

            result.hidden = false;
            result.focus();

            button.disabled = false;
            button.textContent = 'Get a recommendation';
        });
    }

    // WEB3FORMS ACCESS KEY
    const WEB3FORMS_ACCESS_KEY = '5a1dfdf6-d2d0-4534-8afc-8ba36baa1adc';

    // CONTACT FORM VALIDATION AND EMAIL SUBMISSION
    const contactForm = document.querySelector('#contact-form');

    if (contactForm) {
        const rules = {
            name: (v) =>
                v.trim().length < 2
                    ? 'Please enter your full name (at least 2 letters).'
                    : '',

            email: (v) =>
                !v.trim()
                    ? 'Please enter your email address.'
                    : !emailPattern.test(v.trim())
                        ? 'Please enter a valid email address, for example name@example.com.'
                        : '',

            phone: (v) =>
                v.trim() && !/^\+?[0-9\s-]{9,15}$/.test(v.trim())
                    ? 'Please enter a valid phone number using digits only, for example 071 234 5678.'
                    : '',

            topic: (v) =>
                !v ? 'Please choose a message type.' : '',

            subject: (v) =>
                v.trim().length < 3
                    ? 'Please enter a subject (at least 3 characters).'
                    : '',

            message: (v) =>
                v.trim().length < 10
                    ? 'Your message is too short. Please write at least 10 characters.'
                    : ''
        };

        const checkField = (name) => {
            const field = contactForm.elements[name];
            const error = document.querySelector(`#error-${name}`);
            const problem = rules[name](field.value);

            error.textContent = problem;
            error.hidden = !problem;

            field.setAttribute('aria-invalid', problem ? 'true' : 'false');
            return !problem;
        };

        Object.keys(rules).forEach((name) => {
            const field = contactForm.elements[name];

            field.addEventListener('input', () => {
                if (field.getAttribute('aria-invalid') === 'true') {
                    checkField(name);
                }
            });

            field.addEventListener('change', () => checkField(name));
            field.addEventListener('blur', () => checkField(name));
        });

        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const result = document.querySelector('#contact-result');
            const submitButton = contactForm.querySelector('button[type="submit"]');

            result.hidden = true;

            const results = Object.keys(rules).map(checkField);

            if (results.includes(false)) {
                const firstBad = Object.keys(rules).find((name) =>
                    contactForm.elements[name].getAttribute('aria-invalid') === 'true'
                );

                contactForm.elements[firstBad].focus();
                return;
            }

            const data = new FormData(contactForm);
            const name = String(data.get('name')).trim();
            const phone = String(data.get('phone')).trim() || 'Not provided';
            const subject =
                `[LengthHairCare] ${data.get('topic')}: ${String(data.get('subject')).trim()}`;

            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        name,
                        email: String(data.get('email')).trim(),
                        phone,
                        subject,
                        message: String(data.get('message')).trim()
                    })
                });

                const json = await response.json();

                if (!response.ok || !json.success) {
                    throw new Error('Send failed');
                }

                result.textContent =
                    `Thank you, ${name}. Your message has been sent and we will get back to you soon.`;

                contactForm.reset();
            } catch (error) {
                result.textContent =
                    'Sorry, your message could not be sent. Please try again, or email us at info@lengthhaircare.co.za.';
            }

            result.hidden = false;
            result.focus();

            submitButton.disabled = false;
            submitButton.textContent = 'Send message';
        });
    }
});

// ESCAPE HTML FUNCTION
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}
