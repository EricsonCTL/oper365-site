// Variáveis para armazenar a seção e subseção atuais
let currentSection = 'abertura';
let currentSubsection = '';

// Modal de Validação CES (abre com botão flutuante)
const questionsModal = document.getElementById("questionsModal");
const questionsBtn = document.getElementById("questionsBtn");

// Debug: Verificar se elementos existem
console.log('Modal elements loaded:');
console.log('questionsModal:', questionsModal);
console.log('questionsBtn:', questionsBtn);

// Funções para o modal de perguntas
function openQuestionsModal() {
    questionsModal.style.display = "block";
}

function closeQuestionsModal() {
    questionsModal.style.display = "none";
}

// Event listeners para o modal de perguntas
questionsBtn.onclick = openQuestionsModal;

// Fechar modais ao clicar fora
window.onclick = function(event) {
    if (event.target == questionsModal) {
        closeQuestionsModal();
    }
}

// Reset counter animation on page load
window.addEventListener('load', function() {
    const badge = document.querySelector('.badge');
    if (badge) {
        badge.textContent = '0';
        delete badge.dataset.animated;
    }
    console.log('Counter animation reset on page load');
});

// Scroll listener para disparar contador
let scrollTriggered = false;
window.addEventListener('scroll', function() {
    if (!scrollTriggered && window.pageYOffset > 100) { // Quando rolar mais de 100px
        scrollTriggered = true;
        console.log('Triggering counter animation on scroll...');
        setTimeout(() => {
            console.log('Starting animation...');
            animateCounter();
        }, 300); // Small delay for smooth transition
    }
});

// Função para enviar feedback personalizado
function sendFeedback() {
    const sectionTitle = getSectionTitle(currentSection);
    const subsectionText = currentSubsection ? ` > ${currentSubsection}` : '';
    const message = `Olá Ericson! Feedback em "${sectionTitle}${subsectionText}".`;
    const whatsappUrl = `https://wa.me/82981457117?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Navegação suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Botão voltar
function goBack() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Função para obter o título da seção
function getSectionTitle(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return sectionId;

    const titleElement = section.querySelector('.section-title');
    if (titleElement) {
        // Remover o ícone do título
        const icon = titleElement.querySelector('i');
        let titleText = titleElement.textContent.trim();
        if (icon) {
            titleText = titleText.replace(icon.textContent, '').trim();
        }
        return titleText;
    }
    return sectionId;
}

// Função para detectar a primeira subseção visível na seção atual
function getVisibleSubsection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return '';

    const subsections = section.querySelectorAll('.subsection');
    const viewportHeight = window.innerHeight;
    const scrollTop = window.pageYOffset;

    // Procurar a primeira subseção que está visível (pelo menos 50% visível)
    for (let subsection of subsections) {
        const rect = subsection.getBoundingClientRect();
        const elementTop = rect.top + scrollTop;
        const elementHeight = rect.height;
        const visibleTop = Math.max(scrollTop, elementTop);
        const visibleBottom = Math.min(scrollTop + viewportHeight, elementTop + elementHeight);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const visiblePercentage = visibleHeight / elementHeight;

        if (visiblePercentage >= 0.5) {
            // Encontrar o título da subseção
            const titleElement = subsection.querySelector('.subsection-title');
            if (titleElement) {
                // Remover o ícone do título da subseção
                const icon = titleElement.querySelector('i');
                let titleText = titleElement.textContent.trim();
                if (icon) {
                    titleText = titleText.replace(icon.textContent, '').trim();
                }
                return titleText;
            }
        }
    }

    return '';
}

// Animação do contador +5p
function animateCounter() {
    const badge = document.querySelector('.badge');
    console.log('Badge element:', badge);
    console.log('Badge dataset.animated:', badge?.dataset?.animated);

    if (!badge || badge.dataset.animated === 'true') {
        console.log('Animation cancelled - badge not found or already animated');
        return;
    }

    console.log('Starting counter animation...');
    badge.dataset.animated = 'true';
    const targetNumber = 5;
    const duration = 10000; // 10 segundos total (2 segundos por número)
    const startTime = performance.now();
    const startNumber = 0;

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out cubic)
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentNumber = Math.floor(startNumber + (targetNumber - startNumber) * easedProgress);
        badge.textContent = currentNumber;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            badge.textContent = targetNumber;
        }
    }

    requestAnimationFrame(updateCounter);
}

// Menu de navegação ativo
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-item');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
    currentSection = current;

    // Detectar a subseção visível na seção atual
    currentSubsection = getVisibleSubsection(currentSection);
});

// Função para resetar a animação (para testes)
function resetCounterAnimation() {
    localStorage.removeItem('counterAnimated');
    const badge = document.querySelector('.badge');
    if (badge) {
        badge.textContent = '0';
        delete badge.dataset.animated;
    }
    console.log('Counter animation reset');
}

// Função para abrir WhatsApp com mensagem personalizada
function openWhatsApp() {
    const sectionTitle = getSectionTitle(currentSection);
    const subsectionText = currentSubsection ? ` > ${currentSubsection}` : '';
    const message = `Olá Ericson! Feedback em "${sectionTitle}${subsectionText}".`;
    const whatsappUrl = `https://wa.me/82981457117?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}