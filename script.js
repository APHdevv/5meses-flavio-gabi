// Abrir o livro
const openBtn = document.getElementById('openBookBtn');
const cover = document.querySelector('.cover');
const bookContent = document.getElementById('bookContent');

openBtn.addEventListener('click', () => {
    cover.style.display = 'none';
    bookContent.style.display = 'block';
    startFloatingEffects();
    createHairStrands();
    createFlowers();
});

// Música
const playBtn = document.getElementById('playMusicBtn');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        playBtn.innerHTML = '🎵 Tocar música';
        isPlaying = false;
    } else {
        bgMusic.play().then(() => {
            playBtn.innerHTML = '⏸️ Pausar música';
            isPlaying = true;
        }).catch(error => {
            alert('Clique novamente para tocar a música (autoplay bloqueado).');
        });
    }
});

// Frases do filme
const quotes = [
    "✨ E então eu vi a luz. ✨ — Rapunzel",
    "💖 Você foi o meu novo sonho. 💖 — Flynn Rider",
    "🌻 Eu tenho um sonho... 🌻 — Rapunzel",
    "🏰 A melhor parte é que você está aqui. 🏰",
    "🕯️ As luzes do céu me levaram até você. 🕯️",
    "⚔️ Eu podia ter roubado qualquer coisa, mas roubei seu coração. ⚔️ — Flynn",
    "🎨 Minha vida começou quando você entrou nela. 🎨",
    "🌠 Cada dia ao seu lado é uma nova aventura. 🌠",
    "💫 Você me ensinou a voar. 💫"
];

let quoteInterval, lanternInterval, flowerInterval;

function startFloatingEffects() {
    // Frases flutuantes a cada 6s
    if (quoteInterval) clearInterval(quoteInterval);
    quoteInterval = setInterval(() => {
        const quote = document.createElement('div');
        quote.className = 'floating-quote';
        quote.innerText = quotes[Math.floor(Math.random() * quotes.length)];
        quote.style.left = Math.random() * 80 + 10 + '%';
        quote.style.fontSize = Math.random() * 6 + 12 + 'px';
        quote.style.animationDuration = Math.random() * 8 + 10 + 's';
        document.body.appendChild(quote);
        setTimeout(() => quote.remove(), 15000);
    }, 6000);

    // Lanternas a cada 4s
    if (lanternInterval) clearInterval(lanternInterval);
    lanternInterval = setInterval(() => {
        const lantern = document.createElement('div');
        lantern.className = 'lantern';
        lantern.style.width = Math.random() * 25 + 20 + 'px';
        lantern.style.height = lantern.style.width;
        lantern.style.left = Math.random() * 100 + '%';
        lantern.style.animationDuration = Math.random() * 5 + 8 + 's';
        document.body.appendChild(lantern);
        setTimeout(() => lantern.remove(), 12000);
    }, 4000);
}

// Cabelo da Rapunzel
function createHairStrands() {
    const hairContainer = document.getElementById('hairContainer');
    for (let i = 0; i < 45; i++) {
        const strand = document.createElement('div');
        strand.className = 'hair-strand';
        const height = Math.random() * 40 + 20;
        strand.style.height = height + 'px';
        strand.style.width = '6px';
        strand.style.left = Math.random() * 100 + '%';
        strand.style.top = Math.random() * 100 + '%';
        strand.style.animationDelay = Math.random() * 5 + 's';
        strand.style.animationDuration = Math.random() * 8 + 8 + 's';
        strand.style.opacity = Math.random() * 0.4 + 0.2;
        hairContainer.appendChild(strand);
    }
}

// Flores decorativas
function createFlowers() {
    if (flowerInterval) clearInterval(flowerInterval);
    flowerInterval = setInterval(() => {
        const flower = document.createElement('div');
        flower.className = 'flower';
        const flowers = ['🌻', '🌼', '🌸', '🌺', '🌹', '🌷'];
        flower.innerText = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.left = Math.random() * 100 + '%';
        flower.style.fontSize = Math.random() * 20 + 16 + 'px';
        flower.style.animationDuration = Math.random() * 8 + 10 + 's';
        document.body.appendChild(flower);
        setTimeout(() => flower.remove(), 14000);
    }, 5000);
}

// Animação suave ao rolar
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

function observeItems() {
    const items = document.querySelectorAll('.timeline-item, .poem');
    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease-out';
        observer.observe(item);
    });
}

const contentObserver = new MutationObserver(() => {
    if (bookContent.style.display === 'block') {
        observeItems();
        contentObserver.disconnect();
    }
});
contentObserver.observe(bookContent, { attributes: true });

if (bookContent.style.display === 'block') {
    observeItems();
}