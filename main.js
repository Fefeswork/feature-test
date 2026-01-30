document.addEventListener("DOMContentLoaded", () => {
    const pageId = document.body.dataset.page; // Use data-page attribute in HTML

    if (pageId === "page1") {
        const revealBtn = document.getElementById('revealBtn');
        revealBtn.addEventListener('click', () => {
            window.location.href = "valentine.html";
        });
    }

    else if (pageId === "page2") {
        const yesBtn = document.getElementById('yesBtn');
        const noBtn = document.getElementById('noBtn');
        const message = document.getElementById('message');

        yesBtn.addEventListener('click', () => {
            window.location.href = "final.html";
        });

        let opacity = 1; // start fully visible
        let scale = 1;   // normal size

        // 👉 NEW: ordered messages + index
        const messages = [
            "Damn so no layup? 🥺",
            "No free throw either? 🥺",
            "Missed mid ranger too? 🥺",
            "How about an and 1? 🥺",
            "Open 3 pointer? 🥺",
    
        ];
        let messageIndex = 0;

        // Handle No button clicks
        noBtn.addEventListener('click', () => {
            // Reduce opacity
            opacity -= 0.15; // fade 15% per click
            if (opacity < 0.1) {
                noBtn.style.display = "none"; // disappear
                message.textContent = "Uhh I never miss an open shot!❤️";
                return;
            }
            noBtn.style.opacity = opacity;

            // Slightly shrink
            scale -= 0.05;
            if (scale < 0.5) scale = 0.5;
            noBtn.style.transform = `scale(${scale})`;

            // 👉 NEW: show messages IN ORDER
            message.textContent = messages[messageIndex];

            if (messageIndex < messages.length - 1) {
                messageIndex++;
            }
        });
    }

    else if (pageId === "page3") {
        const heartsContainer = document.getElementById('heartsContainer');

        function startHeartExplosion() {
            const intervalTime = 80; // hearts appear quickly

            setInterval(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.textContent = '';

                // Start from center of screen
                const startX = window.innerWidth / 2;
                const startY = window.innerHeight / 2;
                heart.style.position = 'absolute';
                heart.style.left = `${startX}px`;
                heart.style.top = `${startY}px`;
                heart.style.pointerEvents = 'none';
                heart.style.userSelect = 'none';

                const size = 15 + Math.random() * 25;
                heart.style.fontSize = `${size}px`;

                heartsContainer.appendChild(heart);

                // Randomize movement
                const angle = Math.random() * 2 * Math.PI;
                const speed = 2 + Math.random() * 3;
                let x = startX;
                let y = startY;
                let scale = 0.5;
                const scaleIncrement = 0.05 + Math.random() * 0.05;

                function animate() {
                    if (scale < 1) scale += scaleIncrement;

                    x += speed * Math.cos(angle);
                    y += speed * Math.sin(angle) + 0.5;

                    heart.style.transform =
                        `translate(-50%, -50%) translate(${x - startX}px, ${y - startY}px) scale(${scale})`;

                    if (
                        x < -50 ||
                        x > window.innerWidth + 50 ||
                        y > window.innerHeight + 50
                    ) {
                        heartsContainer.removeChild(heart);
                        return;
                    }

                    requestAnimationFrame(animate);
                }

                animate();
            }, intervalTime);
        }

        startHeartExplosion();
    }
});
