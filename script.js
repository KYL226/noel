    // Génération des flocons de neige
    const snowflakesContainer = document.getElementById('snowflakes');
    const flakesCount = 100;

    for (let i = 0; i < flakesCount; i++) {
      const flake = document.createElement('div');
      flake.classList.add('snowflake');
      
      // Taille aléatoire
      const size = Math.random() * 6 + 2;
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      
      // Position horizontale aléatoire
      flake.style.left = `${Math.random() * 100}vw`;
      
      // Durée et délai aléatoires
      const duration = Math.random() * 5 + 5;
      const delay = Math.random() * 5;
      flake.style.animationDuration = `${duration}s`;
      flake.style.animationDelay = `${delay}s`;
      
      snowflakesContainer.appendChild(flake);
    }

    // Musique de Noël (optionnelle – vous pouvez remplacer par un vrai fichier mp3 local ou distant)
    let audio = null;
    function toggleMusic() {
      if (!audio) {
        // Ici le clic déclenche la lecture → autorisé.
        audio = new Audio('papanoel.mp3'); // Son court & légal (CC)
        audio.loop = true;
        audio.volume = 0.3;
        audio.play().catch(e => console.log("Lecture impossible :", e));
        document.querySelector('.audio-btn').textContent = "⏸ Arrêter la musique";
      } else {
        if (audio.paused) {
          audio.play();
          document.querySelector('.audio-btn').textContent = "⏸ Arrêter la musique";
        } else {
          audio.pause();
          document.querySelector('.audio-btn').textContent = "▶️ Relancer la musique";
        }
      }
    }
