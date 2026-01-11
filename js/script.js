// ============================================
// FONCTIONNALITE DE MELANGE COMPLETE
// (Questions + Radio/Checkboxes + Menus déroulants)
// ============================================
document.addEventListener("DOMContentLoaded", function() {
    
    // Algorithme de mélange (Fisher-Yates)
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // 1. Mélanger l'ordre des QUESTIONS
    const h1 = document.querySelector('h1');
    const containers = Array.from(document.querySelectorAll('.question-container'));
    
    shuffle(containers);

    // Réinsérer les questions après le titre
    if(h1 && containers.length > 0) {
         h1.after(...containers);
    }

    // Parcourir chaque question pour mélanger son contenu interne
    containers.forEach(container => {
        
        // 2. Mélanger les boutons RADIO et CHECKBOXES
        const optionsDiv = container.querySelector('.options');
        if (optionsDiv) {
            const labels = Array.from(optionsDiv.querySelectorAll('label'));
            if (labels.length > 1) {
                shuffle(labels);
                labels.forEach(label => optionsDiv.appendChild(label));
            }
        }

        // 3. Mélanger les options des MENUS DÉROULANTS (<select>)
        const selects = container.querySelectorAll('select');
        selects.forEach(select => {
            const options = Array.from(select.children);
            
            // On ne mélange que s'il y a plus d'une option
            if (options.length > 1) {
                // On isole la première option (souvent "Choisir..." ou vide) pour qu'elle reste en haut
                const firstOption = options[0]; 
                const answers = options.slice(1); // On prend tout le reste

                shuffle(answers); // On mélange les réponses

                // On vide le select et on reconstruit
                select.innerHTML = '';
                select.appendChild(firstOption); // On remet le placeholder en premier
                answers.forEach(opt => select.appendChild(opt)); // On ajoute les réponses mélangées
            }
        });
    });
});

function showFeedback(elementId, isCorrect, explanation) {
    const feedbackEl = document.getElementById(elementId);
    feedbackEl.style.display = 'block';
    if (isCorrect) {
        feedbackEl.className = 'feedback success';
        feedbackEl.innerHTML = '<strong>Bonne réponse !</strong><div class="explanation">' + explanation + '</div>';
    } else {
        feedbackEl.className = 'feedback error';
        feedbackEl.innerHTML = '<strong>Mauvaise réponse.</strong><div class="explanation">' + explanation + '</div>';
    }
}

function checkRadio(qName, correctVal) {
    const radios = document.getElementsByName(qName);
    let selectedVal = null;
    for (const radio of radios) {
        if (radio.checked) {
            selectedVal = radio.value;
            break;
        }
    }
    
    let expl = "";
    if(qName === 'q1') expl = "L'assurance qualité vise la stabilité. La publication fréquente (Bleeding Edge) introduit des bugs, c'est le contraire de la stabilité.";
    if(qName === 'q3') expl = "Une distribution est un assemblage du noyau, des outils GNU et des applications gérés via des paquets.";
    if(qName === 'q4') expl = "La VM émule le matériel et charge un noyau complet (lourd), le conteneur partage le noyau de l'hôte (léger).";
    if(qName === 'q6') expl = "Debian et l'Open Source prônent l'ouverture du code pour que tout le monde puisse auditer la sécurité (Loi de Linus).";
    if(qName === 'q7') expl = "Le déploiement continu automatise tout, de l'intégration à la livraison (paquets) sans intervention humaine.";
    if(qName === 'q9') expl = "Un conteneur doit être éphémère. Les données persistantes doivent être sur un volume externe.";
    if(qName === 'q11') expl = "C'est la convention standard : ~/.ssh/ dans le dossier de l'utilisateur.";
    if(qName === 'q12') expl = "Type 1 = Bare-metal (sur matériel). Type 2 = Hosted (sur un OS).";
    if(qName === 'q13') expl = "DevOps automatise l'infrastructure (Infrastructure as Code) car on ne peut plus gérer des milliers de serveurs à la main.";
    if(qName === 'q14') expl = "X11 est conçu en architecture Client/Serveur, permettant le déport d'affichage réseau.";
    if(qName === 'q15') expl = "ssh-keygen = Key Generator.";
    if(qName === 'q16') expl = "On peut distribuer du libre et du propriétaire sur le même disque (aggrégation) sans contamination.";
    if(qName === 'q17') expl = "QCOW2 est le format de disque de QEMU/KVM, gérant la taille dynamique et les snapshots.";
    if(qName === 'q18') expl = "ESX est l'exemple type de l'hyperviseur bare-metal.";
    if(qName === 'q22') expl = "GRUB charge le noyau en mémoire au démarrage.";
    if(qName === 'q24') expl = "Jeu de mot sur Bourne Shell (sh) -> Born Again -> BASH.";
    if(qName === 'q26') expl = "'deb' signifie binaire. Pour le code source, ce serait 'deb-src'.";
    if(qName === 'q27') expl = "sources.list indique où télécharger les logiciels.";
    if(qName === 'q28') expl = "Les programmes partagent des fonctions communes (libs). Le gestionnaire installe les libs nécessaires (dépendances).";
    if(qName === 'q29') expl = "Remove garde la config (/etc), Purge supprime tout.";
    if(qName === 'q30') expl = "ssh-copy-id installe la clé publique sur le serveur pour une connexion sans mot de passe.";
    if(qName === 'q32') expl = "dpkg -S cherche quel paquet possède un fichier installé.";
    if(qName === 'q33') expl = "L'écran affiche clairement l'ID 1002, pas 1001.";
    if(qName === 'q34') expl = "ionice gère la priorité des Entrées/Sorties disque (I/O).";
    if(qName === 'q36') expl = "Ces dossiers contiennent les scripts exécutés périodiquement par run-parts.";
    if(qName === 'q39') expl = "Le bit 's' (SetGID) sur le dossier force les nouveaux fichiers à hériter du groupe du dossier (www-data).";
    if(qName === 'q40') expl = "A = Start (Alpha), E = End.";
    if(qName === 'q43') expl = "etu est dans le groupe 'adm'. Le fichier a les droits r----- pour le groupe. Donc etu peut lire.";
    if(qName === 'q45') expl = "Le groupe 'sudo' donne les droits via la commande sudo (exécution ponctuelle).";
    if(qName === 'q46') expl = "On récupère le courrier (Collecte), on lit l'adresse pour le trier (Traitement), et on le met dans la bonne boîte aux lettres (Envoi).";
    if(qName === 'q48') expl = "La commande est sudo chmod 600 car les droits affichés -rw------- correspondent à la valeur octale 600 (lecture/écriture pour le propriétaire uniquement) et l'utilisation de sudo est obligatoire pour qu'un utilisateur standard puisse modifier un fichier appartenant à root.";
    if(qName === 'q49') expl = "En partant des droits par défaut d'un fichier (666 ou rw-rw-rw-), le masque 027 retire le droit d'écriture au groupe et tous les droits aux autres, ce qui donne le résultat final 640 (soit -rw-r-----).";
    if(qName === 'q51') expl = "La licence BSD est une licence dite permissive : elle permet de réutiliser le code source, de le modifier et de le redistribuer sous une licence fermée (propriétaire) sans obliger l'auteur à partager ses modifications.";
    if(qName === 'q54') expl = "Dans l'architecture d'un système d'exploitation (comme Linux), c'est le noyau (kernel) qui a la responsabilité directe de communiquer avec le matériel. Il contient les pilotes (drivers) nécessaires pour contrôler les composants physiques ou virtuels, y compris les interfaces réseau.";
    if(qName === 'q55') expl = "Cette représentation en couches concentriques place le Kernel au centre pour piloter le matériel, le Shell autour comme interface de commande, et les Applications en périphérie pour l'utilisateur final.";
    if(qName === 'q56') expl = "La virtualisation complète imite (émule) tout le matériel, ce qui est lourd, alors que la para-virtualisation modifie le système invité pour qu'il communique directement et plus efficacement avec l'hyperviseur.";

    if (selectedVal === correctVal) {
        showFeedback('feedback-' + qName, true, expl);
    } else {
        showFeedback('feedback-' + qName, false, expl);
    }
}

function checkQ1() { checkRadio('q1', 'correct'); }

function checkQ2() {
    const checkboxes = document.querySelectorAll('input[name="q2"]:checked');
    let correctCount = 0;
    let wrongCount = 0;
    checkboxes.forEach((cb) => {
        if (cb.value === "correct") correctCount++;
        else wrongCount++;
    });
    const expl = "Un conteneur n'a pas de Kernel propre (partagé avec l'hôte) et la couche Transport n'existe pas dans la modélisation système.";
    if (correctCount === 2 && wrongCount === 0) showFeedback('feedback-q2', true, expl);
    else showFeedback('feedback-q2', false, expl);
}

function checkQ5() {
    const checkboxes = document.querySelectorAll('input[name="q5"]:checked');
    let isCorrect = false;
    if(checkboxes.length === 2 && checkboxes[0].value === "correct") isCorrect = true;
    const expl = "La para-virtualisation utilise un noyau invité modifié qui communique directement avec l'hyperviseur (hypercalls) pour plus de performance.";
    showFeedback('feedback-q5', isCorrect, expl);
}

function checkQ8() {
    const checkboxes = document.querySelectorAll('input[name="q8"]:checked');
    let correctCount = 0;
    let wrongCount = 0;
    checkboxes.forEach((cb) => {
        if (cb.value === "correct") correctCount++;
        else wrongCount++;
    });
    const expl = "1. L'interdiction de vente d'AT&T a forcé la diffusion du code source. 2. L'ouverture du code permet une correction massive des bugs par la communauté.";
    if (correctCount === 2 && wrongCount === 0) showFeedback('feedback-q8', true, expl);
    else showFeedback('feedback-q8', false, expl);
}

function checkQ10() {
    const checkboxes = document.querySelectorAll('input[name="q10"]:checked');
    let correctCount = 0;
    let wrongCount = 0;
    checkboxes.forEach((cb) => {
        if (cb.value === "correct") correctCount++;
        else wrongCount++;
    });
    const expl = "Le Copyleft utilise le droit d'auteur (Copyright) pour imposer (Fixer) des conditions de liberté (redistribution libre obligatoire).";
    if (correctCount === 2 && wrongCount === 0) showFeedback('feedback-q10', true, expl);
    else showFeedback('feedback-q10', false, expl);
}

function checkQ19() {
    const checkboxes = document.querySelectorAll('input[name="q19"]:checked');
    let correctCount = 0;
    let wrongCount = 0;
    checkboxes.forEach((cb) => {
        if (cb.value === "correct") correctCount++;
        else wrongCount++;
    });
    const expl = "Le noyau Linux est collaboratif et sort à date fixe (Time-based), qu'il pleuve ou qu'il vente.";
    if (correctCount === 2 && wrongCount === 0) showFeedback('feedback-q19', true, expl);
    else showFeedback('feedback-q19', false, expl);
}

function checkQ20() {
    const checkboxes = document.querySelectorAll('input[name="q20"]:checked');
    let correctCount = 0;
    let wrongCount = 0;
    checkboxes.forEach((cb) => {
        if (cb.value === "correct") correctCount++;
        else wrongCount++;
    });
    const expl = "Un conteneur système (LXD/Incus) simule une machine entière (OS complet sans noyau), peut héberger plusieurs applis et demande une maintenance complète.";
    if (correctCount === 3 && wrongCount === 0) showFeedback('feedback-q20', true, expl);
    else showFeedback('feedback-q20', false, expl);
}

function checkQ21() {
    const checkboxes = document.querySelectorAll('input[name="q21"]:checked');
    let correctCount = 0;
    let wrongCount = 0;
    checkboxes.forEach((cb) => {
        if (cb.value === "correct") correctCount++;
        else wrongCount++;
    });
    const expl = "Le fichier config sert à simplifier (alias) et à configurer des tunnels/redirections.";
    if (correctCount === 2 && wrongCount === 0) showFeedback('feedback-q21', true, expl);
    else showFeedback('feedback-q21', false, expl);
}

function checkQ23() {
    const v1 = document.getElementById('q23-1').value;
    const v2 = document.getElementById('q23-2').value;
    const v3 = document.getElementById('q23-3').value;
    const v4 = document.getElementById('q23-4').value;
    const expl = "Update: MAJ liste. Upgrade: Installation. Clean: Vide cache .deb. Autoremove: Nettoie orphelins.";
    if (v1 === 'update' && v2 === 'upgrade' && v3 === 'clean' && v4 === 'autoremove') {
        showFeedback('feedback-q23', true, expl);
    } else {
        showFeedback('feedback-q23', false, expl);
    }
}

function checkQ25() {
    const v1 = document.getElementById('q25-1').value;
    const v2 = document.getElementById('q25-2').value;
    const v3 = document.getElementById('q25-3').value;
    const expl = "LXDE est léger (GTK). Gnome est le standard GTK3/4. KDE utilise Qt.";
    if (v1 === 'LXDE' && v2 === 'Gnome' && v3 === 'KDE') {
        showFeedback('feedback-q25', true, expl);
    } else {
        showFeedback('feedback-q25', false, expl);
    }
}

function checkQ31() {
    const v1 = document.getElementById('q31-1').value;
    const v2 = document.getElementById('q31-2').value;
    const v3 = document.getElementById('q31-3').value;
    const expl = "; = Inconditionnel. || = Si échec (OU). && = Si succès (ET).";
    if (v1 === ';' && v2 === '||' && v3 === '&&') {
        showFeedback('feedback-q31', true, expl);
    } else {
        showFeedback('feedback-q31', false, expl);
    }
}

function checkQ35() {
    const v1 = document.getElementById('q35-1').value;
    const v2 = document.getElementById('q35-2').value;
    const v3 = document.getElementById('q35-3').value;
    const expl = "Le paquet est marqué comme installé (voir ligne APT-Manual-Installed), son pré-requis critique init-system-helpers doit impérativement être configuré avant lui (règle Pre-Depends), et sa version est explicitement indiquée comme étant la 3.4.0-1+b1.";
    if (v1 === 'installé' && v2 === 'avant' && v3.includes('3.4.0-1+b1')) {
        showFeedback('feedback-q35', true, expl);
    } else {
        showFeedback('feedback-q35', false, expl);
    }
}

function checkQ37() {
    const v1 = document.getElementById('q37-1').value;
    const v2 = document.getElementById('q37-2').value;
    const v3 = document.getElementById('q37-3').value;
    const expl = "kill utilise le PID. killall utilise le nom.";
    if (v1 === 'PID' && v2 === 'nom' && v3 === 'ce nom') {
        showFeedback('feedback-q37', true, expl);
    } else {
        showFeedback('feedback-q37', false, expl);
    }
}

function checkQ38() {
    const v1 = document.getElementById('q38-1').value;
    const v2 = document.getElementById('q38-2').value;
    const v3 = document.getElementById('q38-3').value;
    const v4 = document.getElementById('q38-4').value;
    const v5 = document.getElementById('q38-5').value;
    const expl = "Stable = Critique/Sécurité immédiate. Testing = Validation/Sécurité lente. Unstable = Développement.";
    if (v1 === 'Stable' && v2 === 'immédiatement' && v3 === 'Testing' && v4 === 'avec retard' && v5 === 'Unstable') {
        showFeedback('feedback-q38', true, expl);
    } else {
        showFeedback('feedback-q38', false, expl);
    }
}

function checkQ41() {
    const v1 = document.getElementById('q41-1').value;
    const v2 = document.getElementById('q41-2').value;
    const v3 = document.getElementById('q41-3').value;
    const expl = "Shadow = Mots de passe. Passwd = Infos compte. Group = Groupes.";
    if (v1 === 'shadow' && v2 === 'passwd' && v3 === 'group') {
        showFeedback('feedback-q41', true, expl);
    } else {
        showFeedback('feedback-q41', false, expl);
    }
}

function checkQ50() {
    const v1 = document.getElementById('q50-1').value;
    const v2 = document.getElementById('q50-2').value;
    const v3 = document.getElementById('q50-3').value;
    const v4 = document.getElementById('q50-4').value;
    const v5 = document.getElementById('q50-5').value;
    const expl = "> est destructif pour le contenu précédent (il écrase). Et >> est conservateur (il ajoute à la fin).";
    if (v1 === 'puissants' && v2 === 'fichier' && v3 === 'écrasant' && v4 === 'ajoute' && v5 === 'à la fin') {
        showFeedback('feedback-q50', true, expl);
    } else {
        showFeedback('feedback-q50', false, expl);
    }
}

function checkQ42() {
    const v1 = document.getElementById('q42-1').value;
    const v2 = document.getElementById('q42-2').value;
    const v3 = document.getElementById('q42-3').value;
    
    const expl = "Ordre : 1. Système (Global) -> 2. Création (Copie Skel) -> 3. Personnel (Surcharge).";
    
    if (v1 === '1' && v2 === '2' && v3 === '3') {
        showFeedback('feedback-q42', true, expl);
    } else {
        showFeedback('feedback-q42', false, expl);
    }
}

function checkQ44() {
    const v1 = document.getElementById('q44-1').value;
    const v2 = document.getElementById('q44-2').value;
    const v3 = document.getElementById('q44-3').value;
    const expl = "PAM est une suite de bibliothèques flexible/centralisée qui évite de recompiler les applis.";
    if (v1 === 'biblio' && v2 === 'flexible' && v3 === 'sans') {
        showFeedback('feedback-q44', true, expl);
    } else {
        showFeedback('feedback-q44', false, expl);
    }
}

function checkQ47() {
    const v1 = document.getElementById('q47-1').value;
    const v2 = document.getElementById('q47-2').value;
    const v3 = document.getElementById('q47-3').value;
    const expl = "Authentification: Qui es-tu ? Saisir son mot de passe. Autorisation: Que peux-tu faire ? Avoir la permission de lire un fichier (mais pas de le supprimer). Traçabilité: Qu'as-tu fait ? Le serveur enregistre dans un fichier .log que vous vous êtes connecté à 14h00.";
    if (v1 === 'authentification' && v2 === 'autorisation' && v3 === 'traçabilité') {
        showFeedback('feedback-q47', true, expl);
    } else {
        showFeedback('feedback-q47', false, expl);
    }
}

function checkQ52() {
    const v1 = document.getElementById('q52-1').value;
    const v2 = document.getElementById('q52-2').value;
    const v3 = document.getElementById('q52-3').value;
    const expl = "Le noyau gère les ressources matérielles fondamentales : il attribue le temps processeur via l'ordonnancement, contrôle les échanges de données (entrées/sorties) avec les périphériques, et alloue la mémoire nécessaire aux programmes.";
    if (v1 === 'Temps processeur' && v2 === 'Entrées/Sorties' && v3 === 'Mémoire') {
        showFeedback('feedback-q52', true, expl);
    } else {
        showFeedback('feedback-q52', false, expl);
    }
}

function checkQ53() {
    const v1 = document.getElementById('q53-1').value;
    const v2 = document.getElementById('q53-2').value;
    const v3 = document.getElementById('q53-3').value;
    const expl = "La mémoire virtuelle est la bonne réponse car elle désigne le concept global de gestion de la mémoire par le noyau, alors que la pagination n'est qu'une technique technique de découpage qu'elle utilise et le mode protégé i386 une fonctionnalité matérielle du processeur qui la rend possible.";
    if (v1 === 'Mémoire' && v2 === 'Multitâche' && v3 === 'Préemption') {
        showFeedback('feedback-q53', true, expl);
    } else {
        showFeedback('feedback-q53', false, expl);
    }
}