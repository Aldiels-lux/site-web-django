document.addEventListener('DOMContentLoaded', function() {
    const openChatbotBtn = document.getElementById('openChatbotBtn');
    const closeChatbotBtn = document.getElementById('closeChatbotBtn');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotForm = document.getElementById('chatbotForm');
    const userInput = document.getElementById('userInput');
    const chatbotMessages = document.getElementById('chatbotMessages');

    // Gérer l'ouverture et la fermeture du chatbot
    openChatbotBtn.addEventListener('click', () => {
        chatbotContainer.classList.remove('hidden');
    });

    closeChatbotBtn.addEventListener('click', () => {
        chatbotContainer.classList.add('hidden');
    });

    // Gérer l'envoi des messages
    chatbotForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const userMessage = userInput.value.trim();
        if (userMessage === '') return;

        // Ajouter le message de l'utilisateur
        const userMessageDiv = document.createElement('div');
        userMessageDiv.className = 'flex justify-end';
        userMessageDiv.innerHTML = `<div class="bg-blue-500 text-white p-3 rounded-lg max-w-[75%]">${userMessage}</div>`;
        chatbotMessages.appendChild(userMessageDiv);

        userInput.value = ''; // Vider le champ de saisie
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight; // Faire défiler vers le bas

        // Simuler une réponse du bot après un court délai
        setTimeout(() => {
            let botResponse = "Je n'ai pas compris votre question. Veuillez formuler autrement.";

            // Réponses simples basées sur les mots-clés
            if (userMessage.toLowerCase().includes("projet") || userMessage.toLowerCase().includes("construction")) {
                botResponse = "Nous sommes experts en construction de bâtiments et de projets d'infrastructures. Quel type de projet avez-vous en tête ?";
            } else if (userMessage.toLowerCase().includes("contact") || userMessage.toLowerCase().includes("téléphone")) {
                botResponse = "Vous pouvez nous contacter au +243 81 234 5678 ou par email à info@avebusinessconsulting.cd.";
            } else if (userMessage.toLowerCase().includes("services")) {
                botResponse = "Nous offrons des services de construction de bâtiments, d'architecture, de rénovation et de travaux publics. Pour plus de détails, visitez notre section Services.";
            } else if (userMessage.toLowerCase().includes("merci")) {
                botResponse = "De rien ! N'hésitez pas si vous avez d'autres questions.";
            }

            // Ajouter le message du bot
            const botMessageDiv = document.createElement('div');
            botMessageDiv.className = 'flex justify-start';
            botMessageDiv.innerHTML = `<div class="bg-gray-200 text-gray-800 p-3 rounded-lg max-w-[75%]">${botResponse}</div>`;
            chatbotMessages.appendChild(botMessageDiv);

            chatbotMessages.scrollTop = chatbotMessages.scrollHeight; // Faire défiler vers le bas à nouveau
        }, 1000);
    });
});