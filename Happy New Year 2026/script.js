    const colors = ['#FFD700', '#FFA500', '#FF6B6B', '#4ECDC4', '#45B7D1', '#F7DC6F', '#BB8FCE', '#85C1E2'];
        
        function createConfetti(x, y) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = x + 'px';
            confetti.style.top = y + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            document.body.appendChild(confetti);

            const angle = Math.random() * Math.PI * 2;
            const velocity = 5 + Math.random() * 10;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 5;
            
            let posX = x;
            let posY = y;
            let velocityY = vy;
            let rotation = Math.random() * 360;
            let rotationSpeed = (Math.random() - 0.5) * 20;

            function animate() {
                velocityY += 0.3;
                posX += vx;
                posY += velocityY;
                rotation += rotationSpeed;

                confetti.style.left = posX + 'px';
                confetti.style.top = posY + 'px';
                confetti.style.transform = `rotate(${rotation}deg)`;
                confetti.style.opacity = Math.max(0, 1 - posY / window.innerHeight);

                if (posY < window.innerHeight + 50) {
                    requestAnimationFrame(animate);
                } else {
                    confetti.remove();
                }
            }

            animate();
        }

        function createSparkle(x, y) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            document.body.appendChild(sparkle);

            const angle = Math.random() * Math.PI * 2;
            const distance = 50 + Math.random() * 100;
            const duration = 800 + Math.random() * 400;
            const endX = x + Math.cos(angle) * distance;
            const endY = y + Math.sin(angle) * distance;

            const startTime = Date.now();

            function animate() {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const currentX = x + (endX - x) * progress;
                const currentY = y + (endY - y) * progress;
                
                sparkle.style.left = currentX + 'px';
                sparkle.style.top = currentY + 'px';
                sparkle.style.opacity = 1 - progress;
                sparkle.style.transform = `scale(${1 - progress * 0.5})`;

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    sparkle.remove();
                }
            }

            animate();
        }

        function createBurst(x, y, count) {
            for (let i = 0; i < count; i++) {
                setTimeout(() => {
                    createConfetti(x, y);
                }, i * 10);
            }
            for (let i = 0; i < count / 2; i++) {
                setTimeout(() => {
                    createSparkle(x, y);
                }, i * 15);
            }
        }

        function randomBurst() {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * (window.innerHeight * 0.6);
            createBurst(x, y, 30);
        }

        // Initial celebration at 3 seconds (when 2026 appears)
        setTimeout(() => {
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    randomBurst();
                }, i * 200);
            }
        }, 3000);

        // Continuous random bursts
        setInterval(randomBurst, 1500);

        // Extra bursts at 5 seconds (when message appears)
        setTimeout(() => {
            for (let i = 0; i < 6; i++) {
                setTimeout(() => {
                    randomBurst();
                }, i * 150);
            }
        }, 5000);