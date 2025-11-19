document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const loadingScreen = document.getElementById('loading-screen');
    const matrixCode = document.querySelector('.matrix-code');
    const theftModal = document.getElementById('theft-modal');
    const theftText = document.getElementById('theft-text');
    const mainContent = document.getElementById('main-content');

    // Обработка формы — при любом вводе — сразу перекидываем на компьютер
    const authForm = document.getElementById('auth-form');
    const errorMessage = document.getElementById('error-message');

    authForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // НЕ ПРОВЕРЯЕМ — ВСЕГДА "ВЗЛОМ"
        loginForm.style.display = 'none';
        loadingScreen.style.display = 'flex';

        // Через 3 секунды — показываем "кражу данных"
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            theftModal.style.display = 'flex';

            // ЭТАП 2: Анимация "печати" текста
            const fakeData = [
                `> INITIATING HACK...`,
                `> TARGET: Article 272 UCC | SECTION: 1 | STATUS: ACCESS GRANTED`,
                `> EXTRACTING TEXT... SUCCESS`,
                `> TARGET: Article 272 UCC | SECTION: 2 | STATUS: ACCESS GRANTED`,
                `> EXTRACTING TEXT... SUCCESS`,
                `> TARGET: Article 272 UCC | SECTION: 3 | STATUS: ACCESS GRANTED`,
                `> ALL DATA STOLEN. EXITING...`,
                `> CONNECTION TERMINATED.`
            ];

            let counter = 0;
            let charIndex = 0;
            let currentLine = '';
            theftText.textContent = '';

            const typeLine = () => {
                if (charIndex < fakeData[counter].length) {
                    currentLine += fakeData[counter].charAt(charIndex);
                    theftText.textContent = currentLine;
                    charIndex++;
                    setTimeout(typeLine, 30);
                } else {
                    charIndex = 0;
                    currentLine = '';
                    counter++;
                    if (counter < fakeData.length) {
                        setTimeout(() => {
                            typeLine();
                        }, 1000);
                    } else {
                        // После завершения всех строк — показываем основной контент
                        setTimeout(() => {
                            theftModal.style.display = 'none';
                            mainContent.style.display = 'block';
                            initArticleParts();
                            initDossier(); // <<< ДОБАВЛЕНО
                            initSecretDecoder(); // <<< ДОБАВЛЕНО
                        }, 2000);
                    }
                }
            };
            typeLine();

        }, 3000);

    });

    // === МОДАЛЬНЫЕ ОКНА ===
    const modals = document.querySelectorAll('.modal:not(.theft-modal)');
    const modalBtns = document.querySelectorAll('.modal-btn');
    const closeBtns = document.querySelectorAll('.close');

    modalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            document.getElementById(modalId).style.display = 'block';
        });
    });

    closeBtns.forEach(span => {
        span.addEventListener('click', () => {
            span.closest('.modal').style.display = 'none';
        });
    });

    window.onclick = function(event) {
        modals.forEach(modal => {
            if (event.target === modal) modal.style.display = 'none';
        });
    };

    // === ЧАСТИ СТАТЬИ ===
    function initArticleParts() {
        const parts = document.querySelectorAll('.part');
        parts.forEach(part => {
            part.addEventListener('click', () => {
                const partNumber = part.getAttribute('data-part');
                const modal = document.getElementById('modal1');
                const content = modal.querySelector('.modal-content');
                content.innerHTML = `
                    <span class="close">&times;</span>
                    <h2>Часть ${partNumber} Статьи 272 УК РФ</h2>
                    <p>${part.querySelector('p').textContent}</p>
                `;
                modal.style.display = 'block';
            });
        });
    }

    // === АНИМАЦИЯ ДОСЬЕ ===
    function initDossier() {
        const items = document.querySelectorAll('.dossier-item');
        items.forEach(item => {
            const btn = item.querySelector('.decrypt-btn');
            const content = item.querySelector('.item-content');
            const icon = item.querySelector('.icon');

            btn.addEventListener('click', () => {
                const isLocked = item.getAttribute('data-status') === 'locked';
                if (isLocked) {
                    item.setAttribute('data-status', 'unlocked');
                    icon.textContent = '✅';
                } else {
                    item.setAttribute('data-status', 'locked');
                    icon.textContent = '🔒';
                }
            });
        });
    }

    // === ДЕКОДИРОВАНИЕ СЕКРЕТНОГО КОДА ===
    function initSecretDecoder() {
        const decodeBtn = document.querySelector('.decode-btn');
        const encryptedText = document.querySelector('.encrypted-text');
        const decodedText = document.querySelector('.decoded-text');

        if (decodeBtn && encryptedText && decodedText) {
            decodeBtn.addEventListener('click', () => {
                // Зашифрованный текст — это статья 272, написанная **задом наперёд**
                const original = "Неправомерный доступ к охраняемой законом компьютерной информации, если это повлекло нарушение работы ЭВМ, систем или сетей.";
                if (encryptedText.textContent.includes('!noitacifed')) {
                    decodedText.textContent = original;
                    decodedText.style.display = 'block';
                    encryptedText.style.opacity = '0.3';
                    decodeBtn.textContent = 'РАСШИФРОВАНО';
                    decodeBtn.disabled = true;
                }
            });
        }
    }
});