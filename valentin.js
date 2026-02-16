
function Valentin (){
    const name = document.getElementById("name").value;
    if(name === ""){
        Swal.fire({
      title: '🙄',
      text: "Entre ton nom sinon je vais me fâcher heinnn 😤!",
      icon: 'error',
      confirmButtonText: 'OK Boss'
      
    });
    return;
    }
    document.getElementById("valentin").style.display = "block";
    document.getElementById("formulaire").style.display = "none";
    
    document.getElementById("valentin-name").innerText = name;
}
const yesButton = document.getElementById("yes");
const noButton = document.getElementById('no');

let isNoButtonFixed = false; // Pour savoir si le bouton est déjà en mode "fuite"
let growthInterval = null; // Pour l'animation de croissance
let yesButtonWidth = 0; // Largeur initiale
let yesButtonHeight = 0; // Hauteur initiale
let growthPercentage = 0; // Pourcentage de croissance


// Fonction pour afficher le message de succès
function showYesMessage() {
    const name = document.getElementById("valentin-name").innerText;
    Swal.fire({
        title: '💖 Youpiiii!',
        html: `
            <div style="position: relative;">
                <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGF3eHAwNWt6dTNkbXZ0cm4yYm9henB6Yzl0NmRidmV4ZG9nYXowMiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/bpTL6wXRuMQpMIVduB/giphy.gif" 
                     style="width: 100%; border-radius: 10px; margin-bottom: 15px;">
                <p style="font-size: 1.1rem; color: #ff1a4d; font-weight: bold;">
                    Je savais que tu dirais oui ${name}! 😍
                </p>
            </div>
        `,
        confirmButtonText: 'Yay!',
        showClass: {
            popup: 'animate__animated animate__bounceIn'
        },
        customClass: {
            popup: 'swal-custom-popup'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            location.reload();
        }
    });
}

// Fonction pour faire grossir le bouton Oui
// Fonction pour faire grossir le bouton Oui
function startGrowingYesButton() {
    if (growthInterval) return; // Déjà en cours
    
    // Capturer la taille initiale du bouton
    const initialRect = yesButton.getBoundingClientRect();
    yesButtonWidth = initialRect.width;
    yesButtonHeight = initialRect.height;
    
    // Calculer le pourcentage initial basé sur la taille actuelle du bouton
    const initialWidthPercentage = (yesButtonWidth / window.innerWidth) * 100;
    const initialHeightPercentage = (yesButtonHeight / window.innerHeight) * 100;
    growthPercentage = Math.max(initialWidthPercentage, initialHeightPercentage);
    
    // Appliquer les styles pour la croissance
    yesButton.style.transition = 'width 0.1s ease-in-out, height 0.1s ease-in-out, left 0.1s ease-in-out, top 0.1s ease-in-out';
    yesButton.style.position = 'fixed';
    yesButton.style.zIndex = '10000';
    
    // Positionner le bouton à sa position actuelle avant de commencer
    yesButton.style.width = yesButtonWidth + 'px';
    yesButton.style.height = yesButtonHeight + 'px';
    yesButton.style.left = initialRect.left + 'px';
    yesButton.style.top = initialRect.top + 'px';
    
    growthInterval = setInterval(() => {
        // Augmenter le pourcentage de croissance
        growthPercentage += 1; // 1% à chaque itération
        
        // Calculer les nouvelles dimensions proportionnelles à l'écran
        yesButtonWidth = (window.innerWidth * growthPercentage) / 100;
        yesButtonHeight = (window.innerHeight * growthPercentage) / 100;
        
        // Calculer la position pour garder le bouton centré
        const left = (window.innerWidth - yesButtonWidth) / 2;
        const top = (window.innerHeight - yesButtonHeight) / 2;
        
        // Appliquer les nouvelles dimensions et position
        yesButton.style.width = yesButtonWidth + 'px';
        yesButton.style.height = yesButtonHeight + 'px';
        yesButton.style.left = left + 'px';
        yesButton.style.top = top + 'px';
        
        // Si le bouton couvre au moins 98% de l'écran
        if (growthPercentage >= 98) {
            clearInterval(growthInterval);
            
            // Petit délai avant le clic automatique
            setTimeout(() => {
                yesButton.click();
            }, 300);
        }
        
        // Sécurité : arrêter si pourcentage trop grand
        if (growthPercentage > 150) {
            clearInterval(growthInterval);
            yesButton.click();
        }
        
    }, 100);
}

// Déplacer le bouton Non aléatoirement
function moveNonButton() {
    // Au premier mouvement, passer en position fixed
    if (!isNoButtonFixed) {
        const noRect = noButton.getBoundingClientRect();
        noButton.style.position = 'fixed';
        noButton.style.left = noRect.left + 'px';
        noButton.style.top = noRect.top + 'px';
        noButton.style.zIndex = '9999';
        isNoButtonFixed = true;
        
        // 🎯 DÉMARRE LA CROISSANCE DU BOUTON OUI APRÈS 3 SECONDES
        setTimeout(() => {
            startGrowingYesButton();
        }, 5000); // 3 secondes de délai
    }
    
    // Déplacer aléatoirement
    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;
    
    const maxX = window.innerWidth - buttonWidth - 20;
    const maxY = window.innerHeight - buttonHeight - 20;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    noButton.style.left = newX + 'px';
    noButton.style.top = newY + 'px';
    
}

// Événements
if (noButton) {
    noButton.addEventListener('mouseenter', moveNonButton);
    noButton.addEventListener('mouseover', moveNonButton);
}
if (yesButton) {
    yesButton.addEventListener('click', function() {
        // Arrêter la croissance si elle est en cours
        if (growthInterval) {
            clearInterval(growthInterval);
        }
        // DÉSACTIVER LES ÉVÉNEMENTS DU BOUTON NON
        if (noButton) {
            noButton.removeEventListener('mouseenter', moveNonButton);
            noButton.removeEventListener('mouseover', moveNonButton);
        }
        // Réinitialiser le bouton Oui à sa taille normale
        yesButton.style.width = '';
        yesButton.style.height = '';
        yesButton.style.position = '';
        yesButton.style.left = '';
        yesButton.style.top = '';
        yesButton.style.zIndex = '';
        yesButton.style.transition = '';
        
        // Réinitialiser le bouton Non aussi
        if (noButton) {
            noButton.style.position = '';
            noButton.style.left = '';
            noButton.style.top = '';
            noButton.style.zIndex = '';
        }
        
        // Réinitialiser les variables
        isNoButtonFixed = false;
        growthPercentage = 0;
        yesButtonWidth = 0;
        yesButtonHeight = 0;
        
        // Afficher le message
        showYesMessage();
    });
}