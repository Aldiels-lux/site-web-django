// bonjour/static/bonjour/js/script.js

// Utilisez jQuery pour une gestion plus facile des événements
$(document).ready(function() {

    // Mobile menu toggle
    $('#mobileMenuBtn').on('click', function() {
        $('#mobileMenu').toggleClass('hidden');
    });

    // Chatbot toggle
    $('#chatbotBtn').on('click', function() {
        $('#chatbotContainer').toggleClass('hidden');
    });

    $('#closeChatbot').on('click', function() {
        $('#chatbotContainer').addClass('hidden');
    });

    // Chatbot functionality
    const chatbotMessages = $('.chatbot-messages');
    const chatbotInput = $('#chatbotInput');
    const sendChatbotMsg = $('#sendChatbotMsg');

    sendChatbotMsg.on('click', sendMessage);
    chatbotInput.on('keypress', function(e) {
        if (e.key === 'Enter') sendMessage();
    });

    function sendMessage() {
        const message = chatbotInput.val().trim();
        if (message) {
            // Add user message
            addMessage(message, 'user');
            chatbotInput.val('');

            // Simulate bot response after a delay
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse, 'bot');
            }, 1000);
        }
    }

    function addMessage(text, sender) {
        const messageDiv = $('<div>').addClass('mb-4');

        if (sender === 'user') {
            messageDiv.addClass('text-right');
            messageDiv.html(`
                <div class="bg-blue-800 text-white rounded-lg p-3 inline-block max-w-xs">
                    ${text}
                </div>
            `);
        } else {
            messageDiv.html(`
                <div class="bg-blue-100 text-gray-800 rounded-lg p-3 inline-block max-w-xs">
                    ${text}
                </div>
            `);
        }

        chatbotMessages.append(messageDiv);
        chatbotMessages.scrollTop(chatbotMessages.prop("scrollHeight"));
    }

    function getBotResponse(message) {
        const lowerMsg = message.toLowerCase();

        if (lowerMsg.includes('bonjour') || lowerMsg.includes('salut') || lowerMsg.includes('hello')) {
            return "Bonjour! Comment puis-je vous aider concernant AVE Business Consulting?";
        } else if (lowerMsg.includes('service') || lowerMsg.includes('services')) {
            return "Nous offrons des services de construction, architecture, rénovation, travaux publics, conseil en construction et gestion immobilière. Lequel vous intéresse?";
        } else if (lowerMsg.includes('projet') || lowerMsg.includes('projets')) {
            return "Nous avons réalisé plusieurs projets dont la Paroisse Universitaire Notre Dame de l'Espérance PUNDE et la Résidence Officielle de l'Abbé Blaise Kanda. Voulez-vous plus de détails sur un projet spécifique?";
        } else if (lowerMsg.includes('contact') || lowerMsg.includes('contacter') || lowerMsg.includes('adresse')) {
            return "Vous pouvez nous contacter au +243 81 234 5678 ou par email à info@avebusinessconsulting.cd. Notre adresse est Avenue Lumumba No. 123, Mbujimayi.";
        } else if (lowerMsg.includes('heure') || lowerMsg.includes('ouvert')) {
            return "Nos heures d'ouverture sont du Lundi au Vendredi de 8h00 à 17h00, et le Samedi de 9h00 à 13h00.";
        } else if (lowerMsg.includes('merci') || lowerMsg.includes('remercie')) {
            return "Je vous en prie! N'hésitez pas si vous avez d'autres questions.";
        } else {
            return "Je ne suis pas sûr de comprendre. Pourriez-vous reformuler votre question? Vous pouvez aussi poser des questions sur nos services, projets ou coordonnées.";
        }
    }

    // Admin login modal
    const adminLoginBtn = $('#adminLoginBtn');
    const adminLoginBtnMobile = $('#adminLoginBtnMobile');
    const adminLoginModal = $('#adminLoginModal');
    const closeAdminModal = $('#closeAdminModal');
    const adminLoginForm = $('#adminLoginForm');
    const adminLoginError = $('#adminLoginError');
    const adminDashboard = $('#adminDashboard');
    const adminLogoutBtn = $('#adminLogoutBtn');

    adminLoginBtn.on('click', function() {
        adminLoginModal.removeClass('hidden');
    });

    adminLoginBtnMobile.on('click', function() {
        adminLoginModal.removeClass('hidden');
        $('#mobileMenu').addClass('hidden');
    });

    closeAdminModal.on('click', function() {
        adminLoginModal.addClass('hidden');
    });

    adminLoginForm.on('submit', function(e) {
        e.preventDefault();
        const username = $('#adminUsername').val();
        const password = $('#adminPassword').val();

        if (username === 'admin' && password === 'admin123') {
            adminLoginModal.addClass('hidden');
            adminDashboard.removeClass('hidden');
            $('body').css('overflow', 'hidden');
        } else {
            adminLoginError.text("Nom d'utilisateur ou mot de passe incorrect");
            adminLoginError.removeClass('hidden');
        }
    });

    adminLogoutBtn.on('click', function() {
        adminDashboard.addClass('hidden');
        $('body').css('overflow', 'auto');
    });

    // Close modals when clicking outside
    $(window).on('click', function(e) {
        if ($(e.target).is(adminLoginModal)) {
            adminLoginModal.addClass('hidden');
        }
    });

    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();

        const targetId = $(this).attr('href');
        const targetElement = $(targetId);

        if (targetElement.length) {
            $('html, body').animate({
                scrollTop: targetElement.offset().top - 80
            }, 500);

            if (!$('#mobileMenu').hasClass('hidden')) {
                $('#mobileMenu').addClass('hidden');
            }
        }
    });
});
