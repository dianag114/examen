document.addEventListener("DOMContentLoaded", () => {
    const cardNumberInput = document.getElementById("cardNumber");
    const cardNameInput = document.getElementById("cardName");
    const cardMonthInput = document.getElementById("cardMonth");
    const cardYearInput = document.getElementById("cardYear");
    const cardCvvInput = document.getElementById("cardCvv");

    const cardNumberDisplay = document.getElementById("cardNumberDisplay");
    const cardNameDisplay = document.getElementById("cardNameDisplay");
    const cardExpiryDisplay = document.getElementById("cardExpiryDisplay");
    const cardCvvDisplay = document.getElementById("cardCvvDisplay");
    const cardInner = document.getElementById("cardInner");
    const cardLogo = document.getElementById("cardLogo");

    // Variable para controlar dinámicamente el límite del CVV
    let currentCvvLength = 3;

    // 1. Número de Tarjeta y Lógica Realista (Amex vs Resto)
    cardNumberInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, ''); // Solo números
        let isAmex = /^3[47]/.test(val); // Detectar AMEX
        
        if (isAmex) {
            // LÓGICA AMEX: 15 dígitos, CVV de 4 dígitos
            currentCvvLength = 4;
            cardCvvInput.setAttribute("maxlength", "4");
            cardCvvInput.setAttribute("placeholder", "1234");
            
            val = val.substring(0, 15);
            let formatted = '';
            // Formato AMEX: 4 - 6 - 5
            if (val.length > 10) {
                formatted = val.substring(0, 4) + ' ' + val.substring(4, 10) + ' ' + val.substring(10, 15);
            } else if (val.length > 4) {
                formatted = val.substring(0, 4) + ' ' + val.substring(4, 10);
            } else {
                formatted = val;
            }
            e.target.value = formatted;
            cardNumberDisplay.textContent = formatted || "#### ###### #####";
            cardLogo.innerHTML = '<i class="fa-brands fa-cc-amex"></i> AMEX';
            
        } else {
            // LÓGICA VISA/MC: 16 dígitos, CVV de 3 dígitos
            currentCvvLength = 3;
            cardCvvInput.setAttribute("maxlength", "3");
            cardCvvInput.setAttribute("placeholder", "123");
            
            val = val.substring(0, 16);
            // Formato normal: 4 - 4 - 4 - 4
            let formatted = val.match(/.{1,4}/g)?.join(' ') || '';
            e.target.value = formatted;
            cardNumberDisplay.textContent = formatted || "#### #### #### ####";
            
            // Detectar marca
            if (val.startsWith("4")) {
                cardLogo.innerHTML = '<i class="fa-brands fa-cc-visa"></i> VISA';
            } else if (/^5[1-5]/.test(val) || /^2[2-7]/.test(val)) {
                cardLogo.innerHTML = '<i class="fa-brands fa-cc-mastercard"></i>';
            } else if (/^6/.test(val)) {
                cardLogo.innerHTML = '<i class="fa-brands fa-cc-discover"></i>';
            } else {
                cardLogo.innerHTML = '<i class="fa-solid fa-credit-card"></i>';
            }
        }

        // Si el usuario cambia de AMEX a VISA y ya había escrito 4 números en el CVV, borramos el último
        if (cardCvvInput.value.length > currentCvvLength) {
            cardCvvInput.value = cardCvvInput.value.substring(0, currentCvvLength);
            cardCvvDisplay.textContent = cardCvvInput.value;
        }
    });

    // 2. Nombre de la Tarjeta (SOLO LETRAS)
    cardNameInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
        e.target.value = val;
        cardNameDisplay.textContent = val.toUpperCase() || "FULL NAME";
    });

    // 3. Fecha de Expiración
    const updateExpiry = () => {
        const m = cardMonthInput.value;
        const y = cardYearInput.value;
        cardExpiryDisplay.textContent = `${m}/${y}`;
    };
    cardMonthInput.addEventListener("change", updateExpiry);
    cardYearInput.addEventListener("change", updateExpiry);

    // 4. CVV Dinámico (3 o 4 según la tarjeta)
    cardCvvInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, currentCvvLength); // Usa la variable dinámica
        e.target.value = val;
        
        let placeholderText = currentCvvLength === 4 ? "****" : "***";
        cardCvvDisplay.textContent = val || placeholderText;
    });

    // 5. Animación de Volteo al DAR CLICK / ENTRAR al CVV
    cardCvvInput.addEventListener("click", () => {
        cardInner.classList.add("is-flipped");
    });
    cardCvvInput.addEventListener("focus", () => {
        cardInner.classList.add("is-flipped");
    });
    
    // Regresa al frente cuando sales del input
    cardCvvInput.addEventListener("blur", () => {
        cardInner.classList.remove("is-flipped");
    });
});