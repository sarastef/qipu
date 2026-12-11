const people = {
  awa: { name: 'Awa', description: 'Cheveux crépus', image: 'img/av-crepus.webp' },
  lea: { name: 'Léa', description: 'Cheveux ondulés', image: 'img/av-ondules.webp' },
  nina: { name: 'Nina', description: 'Cheveux bouclés', image: 'img/av-coucou.webp' },
  kenza: { name: 'Kenza', description: 'Cheveux tressés', image: 'img/av-tresses.webp' },
  maya: { name: 'Maya', description: 'Locks', image: 'img/av-locks.webp' }
};

const cases = [
  { phase: 'Diagnostic', person: 'awa', message: 'Mes cheveux mettent longtemps à sécher et mes crèmes riches restent en surface. Je fais quoi ?', tags: ['Séchage lent', 'Crèmes riches'], options: ['Essayer des soins plus légers et observer le résultat', 'Ajouter encore plus de crème à chaque application', 'Appliquer plusieurs huiles chaque soir'], explanation: 'Quand les produits semblent rester en surface, essayer des textures plus légères et ajuster les quantités peut aider. Les besoins varient d’une personne à l’autre.', reaction: 'Je vais essayer moins de produit et voir comment mes cheveux réagissent !' },
  { phase: 'Diagnostic', person: 'lea', message: 'Mes vagues en S s’aplatissent dès que j’applique du beurre de karité. Tout le monde me dit pourtant d’en mettre.', tags: ['Ondulations', 'Cheveux alourdis'], options: ['Tester une mousse ou un gel léger en petite quantité', 'Ajouter plus de beurre pour nourrir les vagues', 'Utiliser tous les soins riches recommandés en ligne'], explanation: 'Une texture riche peut alourdir certaines ondulations. Qipu prend en compte le résultat observé plutôt qu’une règle universelle.', reaction: 'Je vais tester une texture plus légère pour retrouver mes vagues.' },
  { phase: 'Diagnostic', person: 'nina', message: 'Mes boucles ont été décolorées et semblent sèches et fragiles. Quel serait un premier geste raisonnable ?', tags: ['Boucles', 'Décoloration'], options: ['Privilégier des soins doux et observer la réaction des cheveux', 'Utiliser un shampoing clarifiant tous les jours', 'Ignorer la sécheresse et multiplier les décolorations'], explanation: 'Après une décoloration, la douceur et l’observation sont de bons points de départ. Il n’existe pas de routine unique pour toutes les boucles.', reaction: 'Je vais y aller en douceur et prendre le temps d’observer.' },
  { phase: 'Routine', person: 'maya', message: 'Je suis étudiante avec 20 € par mois pour mes locks. Une vidéo me recommande six produits. Par où commencer ?', tags: ['Locks', 'Budget 20 €'], options: ['Commencer avec un shampoing doux et un soin léger si nécessaire', 'Acheter les six produits même si le budget ne suit pas', 'Tout dépenser dans un seul sérum de luxe'], explanation: 'Le budget et le quotidien comptent. Une routine simple, ajustée aux besoins et qui évite les dépôts, peut être un meilleur point de départ.', reaction: 'Une routine simple qui respecte mon budget, ça me parle !' },
  { phase: 'Routine', person: 'awa', message: 'Je lave mes cheveux tous les jours et mon cuir chevelu tiraille. Quel changement essayer en premier ?', tags: ['Lavages fréquents', 'Tiraillements'], options: ['Essayer un shampoing doux et adapter la fréquence des lavages', 'Faire deux shampoings par jour', 'Ajouter un masque sans rien changer au lavage'], explanation: 'Adapter les gestes de lavage peut être utile. Si les tiraillements persistent ou s’aggravent, mieux vaut demander conseil à un professionnel de santé.', reaction: 'Je vais essayer une routine plus douce et rester attentive aux tiraillements.' },
  { phase: 'Routine', person: 'kenza', message: 'J’ai plusieurs produits, mais je ne sais jamais quelle quantité utiliser. Mes cheveux finissent lourds.', tags: ['Plusieurs produits', 'Cheveux lourds'], options: ['Réduire les quantités et ajouter les produits progressivement', 'Doubler les doses pour que les soins agissent', 'Superposer encore plus de produits'], explanation: 'La quantité compte autant que le choix des produits. Commencer petit permet d’observer ce qui convient sans surcharger.', reaction: 'Je vais commencer avec moins de produit et ajuster si besoin.' },
  { phase: 'Suivi', person: 'nina', message: 'Après quatre semaines, mes boucles sont poisseuses. J’utilise cinq produits à chaque fois.', tags: ['Bilan semaine 4', 'Boucles lourdes'], options: ['Alléger la routine et réduire les doses', 'Ajouter un sixième produit', 'Changer toute la gamme sans observer les quantités'], explanation: 'Le suivi sert aussi à simplifier : un ajustement des doses ou du nombre de produits peut valoir la peine d’être testé.', reaction: 'Je vais simplifier ma routine et voir si mes boucles sont plus légères !' },
  { phase: 'Suivi', person: 'lea', message: 'Mes vagues sont belles le jour du lavage, mais sèches après quelques jours. Dois-je tout recommencer ?', tags: ['Jour 1', 'Cheveux secs ensuite'], options: ['Tester un rafraîchissement léger entre les lavages', 'Abandonner immédiatement toute la routine', 'Multiplier les lavages sans tenir compte de la sécheresse'], explanation: 'Si une routine convient au départ, un petit ajustement entre les lavages peut être plus utile que tout changer.', reaction: 'Un petit ajustement, plutôt que repartir de zéro : je vais essayer.' },
  { phase: 'Suivi', person: 'kenza', message: 'Mes tresses sont très serrées, mon cuir chevelu me fait mal et ma lisière s’affine.', tags: ['Tresses serrées', 'Douleur'], options: ['Desserrer les tresses et demander conseil à un professionnel de santé', 'Continuer à tresser serré et ajouter un sérum', 'Ignorer la douleur : elle est forcément normale'], explanation: 'La douleur et l’affinement de la lisière méritent de l’attention. Réduire la tension et consulter un professionnel de santé est le choix prudent.', reaction: 'Je vais desserrer mes tresses et demander un avis professionnel.' },
  { phase: 'Suivi', person: 'maya', message: 'Avec le froid, mes pointes deviennent plus sèches. Ma routine est la même que cet été.', tags: ['Changement de saison', 'Pointes sèches'], options: ['Observer les besoins et essayer une protection adaptée la nuit', 'Ne rien changer même si la sécheresse s’aggrave', 'Acheter tous les produits conseillés sur les réseaux'], explanation: 'Les besoins peuvent évoluer avec la saison. Un suivi aide à tester de petits changements adaptés plutôt qu’à accumuler les produits.', reaction: 'Je vais observer mes pointes et essayer une protection la nuit.' }
];

const $ = id => document.getElementById(id);
const screens = ['welcome', 'game', 'result'];
const duration = 20;
let state;
let interval;

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function show(id) {
  screens.forEach(screen => { $(screen).hidden = screen !== id; });
  window.scrollTo(0, 0);
}
function start() {
  clearInterval(interval);
  state = { cases: ['Diagnostic', 'Routine', 'Suivi'].flatMap(phase => shuffle(cases.filter(item => item.phase === phase)).slice(0, 2)), index: 0, score: 0, correct: 0, answered: false };
  show('game');
  round();
}
function round() {
  clearInterval(interval);
  state.answered = false;
  const item = state.cases[state.index];
  const person = people[item.person];
  $('round-label').textContent = `CAS ${state.index + 1} / ${state.cases.length}`;
  $('phase-label').textContent = item.phase.toUpperCase();
  $('score').innerHTML = `${state.score} <em>pts</em>`;
  $('person-name').textContent = person.name;
  $('person-meta').textContent = person.description;
  $('person-image').src = person.image;
  $('message').textContent = `« ${item.message} »`;
  $('tags').replaceChildren(...item.tags.map(tag => { const element = document.createElement('span'); element.textContent = tag; return element; }));
  $('question-title').textContent = `Que conseilles-tu à ${person.name} ?`;
  $('reaction').hidden = true;
  $('feedback').hidden = true;
  const options = shuffle(item.options.map((text, index) => ({ text, index })));
  $('options').replaceChildren(...options.map((option, position) => {
    const button = document.createElement('button');
    button.className = 'option';
    button.type = 'button';
    button.dataset.index = option.index;
    const letter = document.createElement('span');
    letter.className = 'letter';
    letter.setAttribute('aria-hidden', 'true');
    letter.textContent = String.fromCharCode(65 + position);
    const text = document.createElement('span');
    text.textContent = option.text;
    button.append(letter, text);
    button.addEventListener('click', () => answer(option.index));
    return button;
  }));
  state.deadline = performance.now() + duration * 1000;
  updateTimer();
  interval = setInterval(updateTimer, 100);
  $('question-title').focus({ preventScroll: true });
}
function updateTimer() {
  const remaining = Math.max(0, (state.deadline - performance.now()) / 1000);
  $('timer-fill').style.transform = `scaleX(${remaining / duration})`;
  $('seconds').textContent = `${Math.ceil(remaining)} SEC`;
  document.querySelector('.timer').setAttribute('aria-valuenow', String(Math.ceil(remaining)));
  if (remaining <= 0) answer(-1);
}
function answer(choice) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(interval);
  const item = state.cases[state.index];
  const correct = choice === 0;
  const remaining = Math.max(0, (state.deadline - performance.now()) / 1000);
  const points = correct ? 100 + Math.round(remaining * 5) : 0;
  state.score += points;
  if (correct) state.correct++;
  $('score').innerHTML = `${state.score} <em>pts</em>`;
  document.querySelectorAll('.option').forEach(button => {
    button.disabled = true;
    if (Number(button.dataset.index) === 0) button.classList.add('correct');
    else if (Number(button.dataset.index) === choice) button.classList.add('wrong');
  });
  $('reaction-text').textContent = correct ? item.reaction : 'Je vais prendre le temps d’essayer une piste plus adaptée à mon profil.';
  $('reaction').hidden = false;
  $('verdict').textContent = choice === -1 ? 'Temps écoulé !' : correct ? `Bien joué ! +${points} points` : 'Pas tout à fait !';
  $('explanation').textContent = item.explanation;
  $('next').firstChild.textContent = state.index === state.cases.length - 1 ? 'Voir mon résultat ' : 'Cas suivant ';
  $('feedback').hidden = false;
  $('next').focus({ preventScroll: true });
}
function next() {
  state.index++;
  if (state.index < state.cases.length) { round(); window.scrollTo(0, 0); return; }
  $('final-score').textContent = state.score;
  $('result-message').textContent = `Tu as trouvé une réponse adaptée pour ${state.correct} profil${state.correct > 1 ? 's' : ''} sur ${state.cases.length}. Chaque chevelure a ses besoins : c’est toute l’idée de Qipu.`;
  show('result');
  $('result-title').focus({ preventScroll: true });
}
$('start').addEventListener('click', start);
$('next').addEventListener('click', next);
$('replay').addEventListener('click', start);
