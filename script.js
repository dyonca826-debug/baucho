/* -------------------------------------------------------------
   BAUCHO - Interactive Frontend Logic (JavaScript)
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // ---------------------------------------------------------
    // 1. Mobile Menu Drawer ("Barra de despliegue")
    // ---------------------------------------------------------
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const sidebarMenu = document.getElementById('sidebar-menu');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    // Function to open sidebar
    const openSidebar = () => {
        sidebarMenu.classList.add('active');
        sidebarBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    // Function to close sidebar
    const closeSidebar = () => {
        sidebarMenu.classList.remove('active');
        sidebarBackdrop.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    // Event listeners for opening and closing
    menuToggleBtn.addEventListener('click', openSidebar);
    menuCloseBtn.addEventListener('click', closeSidebar);
    sidebarBackdrop.addEventListener('click', closeSidebar);

    // Close sidebar when clicking any navigation link
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });


    // ---------------------------------------------------------
    // 2. Interactive Calculator for "Bauchito"
    // ---------------------------------------------------------
    const PRICE_PER_SACO = 395.00; // Saco de 25 kg
    const WEIGHT_PER_SACO = 25; // 25 kg

    const calcMethodSelect = document.getElementById('calc-method');
    const inputSacosGroup = document.getElementById('input-sacos-group');
    const inputAreaGroup = document.getElementById('input-area-group');
    const inputBachesGroup = document.getElementById('input-baches-group');

    const quantitySacosInput = document.getElementById('quantity-sacos');
    const quantityAreaInput = document.getElementById('quantity-area');
    const quantityBachesInput = document.getElementById('quantity-baches');

    const summarySacos = document.getElementById('summary-sacos');
    const summaryPeso = document.getElementById('summary-peso');
    const summaryPrice = document.getElementById('summary-price');

    const hiddenSacos = document.getElementById('hidden-sacos');
    const hiddenTotalPrice = document.getElementById('hidden-total-price');

    // Helper to format currency
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(value);
    };

    // Core Calculation Logic
    const calculateTotals = () => {
        const method = calcMethodSelect.value;
        let sacos = 0;

        if (method === 'sacos') {
            sacos = parseInt(quantitySacosInput.value) || 0;
        } else if (method === 'area') {
            const area = parseFloat(quantityAreaInput.value) || 0;
            // 1.2 sacos per square meter
            sacos = Math.ceil(area * 1.2);
        } else if (method === 'baches') {
            const baches = parseInt(quantityBachesInput.value) || 0;
            // 0.4 sacos per standard pothole (50x50cm)
            sacos = Math.ceil(baches * 0.4);
        }

        // Enforce a minimum of 0
        if (sacos < 0) sacos = 0;

        const totalWeight = sacos * WEIGHT_PER_SACO;
        const totalPrice = sacos * PRICE_PER_SACO;

        // Update UI
        summarySacos.textContent = sacos;
        summaryPeso.textContent = `${totalWeight.toLocaleString('es-MX')} kg`;
        summaryPrice.textContent = `${formatCurrency(totalPrice)} MXN`;

        // Update hidden inputs for form submission
        hiddenSacos.value = sacos;
        hiddenTotalPrice.value = totalPrice;
    };

    // Toggle fields based on dropdown selection
    calcMethodSelect.addEventListener('change', () => {
        const method = calcMethodSelect.value;

        // Hide all groups
        inputSacosGroup.classList.add('d-none');
        inputAreaGroup.classList.add('d-none');
        inputBachesGroup.classList.add('d-none');

        // Show selected group
        if (method === 'sacos') {
            inputSacosGroup.classList.remove('d-none');
            // Sync default if empty
            if (!quantitySacosInput.value) quantitySacosInput.value = 10;
        } else if (method === 'area') {
            inputAreaGroup.classList.remove('d-none');
            if (!quantityAreaInput.value) quantityAreaInput.value = 15;
        } else if (method === 'baches') {
            inputBachesGroup.classList.remove('d-none');
            if (!quantityBachesInput.value) quantityBachesInput.value = 6;
        }

        calculateTotals();
    });

    // Recalculate on any input change
    quantitySacosInput.addEventListener('input', calculateTotals);
    quantityAreaInput.addEventListener('input', calculateTotals);
    quantityBachesInput.addEventListener('input', calculateTotals);

    // Initial calculation
    calculateTotals();


    // ---------------------------------------------------------
    // 3. Form Submission & Modal Handling
    // ---------------------------------------------------------
    const quoteForm = document.getElementById('quote-form');
    const successModal = document.getElementById('success-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalSuccessMsg = document.getElementById('modal-success-msg');

    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get current values
        const clientName = document.getElementById('client-name').value;
        const totalSacos = hiddenSacos.value;
        const totalPriceFormatted = summaryPrice.textContent;

        // Customize success message
        modalSuccessMsg.innerHTML = `¡Hola <strong>${clientName}</strong>! Hemos recibido tu solicitud para cotizar <strong>${totalSacos} saco(s)</strong> de Bauchito (total estimado de <strong>${totalPriceFormatted}</strong>). Nos comunicaremos contigo al teléfono ingresado a la brevedad posible.`;

        // Show Modal
        successModal.classList.add('active');
        
        // Reset form & calculator default
        quoteForm.reset();
        calcMethodSelect.value = 'sacos';
        inputSacosGroup.classList.remove('d-none');
        inputAreaGroup.classList.add('d-none');
        inputBachesGroup.classList.add('d-none');
        quantitySacosInput.value = 10;
        calculateTotals();
    });

    // Close Modal event
    const closeModal = () => {
        successModal.classList.remove('active');
    };

    modalCloseBtn.addEventListener('click', closeModal);
    successModal.addEventListener('click', (e) => {
        // Close if click is on backdrop, not the card itself
        if (e.target === successModal) {
            closeModal();
        }
    });


    // ---------------------------------------------------------
    // 4. Smooth Navigation Scrolling offset
    // ---------------------------------------------------------
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offset = 80; // height of the navbar
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
