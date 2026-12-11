const people = {
  awa: { name: 'Awa', description: 'Cheveux crépus', image: 'img/av-crepus.webp' },
  lea: { name: 'Léa', description: 'Cheveux ondulés', image: 'img/av-ondules.webp' },
  nina: { name: 'Nina', description: 'Cheveux bouclés', image: 'img/av-coucou.webp' },
  kenza: { name: 'Kenza', description: 'Cheveux tressés', image: 'img/av-tresses.webp' },
  maya: { name: 'Maya', description: 'Locks', image: 'img/av-locks.webp' }
};

const cases = [
  { level: 1, phase: 'Diagnostic', person: 'lea', message: 'Mes vagues s’aplatissent quand j’utilise un beurre épais. Quel premier essai me proposer ?', tags: ['Ondulations', 'Cheveux alourdis'], options: ['Tester une mousse ou un gel léger en petite quantité', 'Remplacer le beurre par une autre crème riche', 'Garder le beurre et ajouter un gel fixant'], explanation: 'Le signal important est l’effet lourd après le beurre. Une texture légère permet de tester une piste directement liée à ce ressenti.', reaction: 'Je vais essayer une texture plus légère pour mes vagues !' },
  { level: 1, phase: 'Diagnostic', person: 'nina', message: 'Mes boucles décolorées sont fragiles après le lavage. Quel premier réflexe adopter ?', tags: ['Boucles', 'Décoloration'], options: ['Tester des gestes doux et observer le résultat', 'Brosser plus énergiquement pour mieux répartir le soin', 'Changer plusieurs produits dès le prochain lavage'], explanation: 'La douceur est un premier choix prudent pour des cheveux fragiles. Changer plusieurs gestes à la fois rend aussi leurs effets difficiles à évaluer.', reaction: 'Je vais y aller doucement et observer mes boucles.' },
  { level: 2, phase: 'Diagnostic', person: 'awa', message: 'Mes cheveux mettent longtemps à sécher et ma crème laisse un film. Par quoi commencer ?', tags: ['Séchage lent', 'Film sur les cheveux'], options: ['Essayer moins de crème ou une texture plus légère', 'Ajouter une huile par-dessus pour prolonger le soin', 'Garder la même dose et changer seulement le coiffage'], explanation: 'Le film après application oriente d’abord vers la quantité ou la texture. Le temps de séchage seul ne permet pas de conclure à une porosité précise.', reaction: 'Je vais ajuster la quantité et regarder si le film disparaît.' },
  { level: 2, phase: 'Diagnostic', person: 'maya', message: 'Mes locks ont des résidus après chaque soin. Je cherche une première piste sans changer toute ma routine.', tags: ['Locks', 'Résidus'], options: ['Revoir la quantité et essayer une texture plus légère', 'Garder la même quantité mais changer le parfum', 'Appliquer une crème plus épaisse uniquement aux racines'], explanation: 'Des résidus répétés invitent à revoir la quantité et la texture utilisées, sans supposer que tout le reste de la routine doit changer.', reaction: 'Je vais tester une texture légère et en mettre moins.' },
  { level: 3, phase: 'Routine', person: 'maya', message: 'J’ai 20 € par mois pour mes locks et peu de temps. J’hésite entre trois routines pour commencer.', tags: ['Budget 20 €', 'Peu de temps'], options: ['Un shampoing doux et, si besoin, un soin léger dans le budget', 'Un shampoing et trois soins légers au-dessus du budget', 'Un soin léger et une huile, sans prévoir de shampoing'], explanation: 'La première option tient compte à la fois du budget, du temps et du lavage. Les autres négligent au moins une de ces contraintes.', reaction: 'Je peux commencer simplement sans dépasser mon budget.' },
  { level: 3, phase: 'Routine', person: 'awa', message: 'Je fais un shampoing quotidien et mon cuir chevelu tiraille depuis quelque temps. Quelle piste essayer d’abord ?', tags: ['Lavage quotidien', 'Tiraillements'], options: ['Essayer un shampoing doux et revoir la fréquence selon mon ressenti', 'Garder la fréquence et appliquer un masque sur les longueurs', 'Espacer les lavages sans observer l’évolution des tiraillements'], explanation: 'Un masque sur les longueurs ne répond pas directement au cuir chevelu. Adapter le lavage tout en observant le ressenti est plus pertinent ; si les symptômes persistent, consulte un professionnel de santé.', reaction: 'Je vais ajuster mes lavages et surveiller mon cuir chevelu.' },
  { level: 4, phase: 'Routine', person: 'kenza', message: 'J’utilise trois produits ensemble et mes cheveux sont lourds. Je veux savoir lequel, ou quelle quantité, pose problème.', tags: ['Trois produits', 'Cheveux lourds'], options: ['Réduire les doses puis réintroduire progressivement les produits', 'Remplacer les trois produits en même temps', 'Garder les doses et modifier seulement l’ordre des trois produits'], explanation: 'Réduire puis réintroduire progressivement aide à observer l’effet des produits. Changer tout en même temps rend la cause plus difficile à isoler.', reaction: 'Je vais avancer étape par étape pour mieux comprendre.' },
  { level: 4, phase: 'Routine', person: 'lea', message: 'Mon gel léger définit bien mes vagues, mais la crème en dessous les alourdit. Je souhaite garder de la définition.', tags: ['Gel efficace', 'Crème trop riche'], options: ['Réduire ou retirer la crème et conserver le gel pour tester', 'Remplacer le gel alors qu’il me convient', 'Garder la crème et augmenter la quantité de gel'], explanation: 'Le gel donne déjà le résultat recherché. Tester une modification de la crème seule permet de préserver ce qui fonctionne et de mieux évaluer le changement.', reaction: 'Je vais tester moins de crème en gardant mon gel.' },
  { level: 5, phase: 'Suivi', person: 'nina', message: 'Après quatre semaines, mes boucles sont définies mais poisseuses. Je superpose cinq produits à chaque lavage. Que modifier en premier ?', tags: ['Bilan semaine 4', 'Définies mais poisseuses'], options: ['Réduire les doses et simplifier progressivement la superposition', 'Changer de marque pour les cinq produits tout en gardant les mêmes doses', 'Ajouter un gel léger pour conserver la définition'], explanation: 'Puisque la définition est déjà là, simplifier et réduire les doses cible la sensation poisseuse sans tout remettre à zéro. Le résultat reste à observer.', reaction: 'Je vais alléger la superposition et voir ce qui change.' },
  { level: 5, phase: 'Suivi', person: 'lea', message: 'Mes vagues me plaisent au lavage, mais deviennent sèches au troisième jour. Lequel de ces ajustements teste le mieux mon problème ?', tags: ['Jour 1 satisfaisant', 'Jour 3 sec'], options: ['Tester un rafraîchissement léger au troisième jour', 'Remplacer tous les produits du jour de lavage', 'Ajouter une crème riche le jour du lavage uniquement'], explanation: 'Le besoin apparaît au troisième jour, alors que le premier jour convient déjà. Un essai ciblé à ce moment permet de conserver ce qui marche.', reaction: 'Je vais tester un rafraîchissement quand la sécheresse apparaît.' },
  { level: 6, phase: 'Suivi', person: 'kenza', message: 'Mes tresses serrées me font mal et ma lisière s’affine. Une amie me propose un sérum apaisant. Quelle priorité ?', tags: ['Tension', 'Douleur', 'Lisière'], options: ['Desserrer les tresses et demander conseil à un professionnel de santé', 'Appliquer le sérum et garder les tresses jusqu’au prochain rendez-vous', 'Changer de sérum et surveiller la lisière quelques semaines'], explanation: 'La douleur et l’affinement méritent une attention professionnelle. Un soin cosmétique ne remplace ni la réduction de la tension ni un avis adapté.', reaction: 'Je vais desserrer mes tresses et demander un avis professionnel.' },
  { level: 6, phase: 'Suivi', person: 'maya', message: 'Depuis l’hiver, mes pointes sont sèches au réveil. Ma routine de lavage me convient toujours. Quel test est le plus ciblé ?', tags: ['Hiver', 'Pointes sèches au réveil'], options: ['Essayer une protection douce la nuit et observer mes pointes', 'Changer en même temps le shampoing, le soin et la coiffure', 'Augmenter les lavages alors que la routine actuelle me convient'], explanation: 'Le symptôme apparaît au réveil : tester d’abord la protection nocturne cible ce moment et laisse intacte la routine de lavage qui convient déjà.', reaction: 'Je vais essayer une protection la nuit et observer mes pointes.' },
  { level: 1, phase: 'Diagnostic', person: 'kenza', message: 'Mes longueurs s’emmêlent facilement après le lavage. Quel geste essayer ?', tags: ['Nœuds', 'Démêlage'], options: ['Démêler doucement par sections, en commençant par les pointes', 'Démêler rapidement des racines vers les pointes', 'Tirer sur les nœuds avant de séparer les cheveux'], explanation: 'Démêler par sections en commençant par les pointes aide à limiter les tensions sur les longueurs.', reaction: 'Je vais prendre mon temps et démêler par sections.' },
  { level: 2, phase: 'Diagnostic', person: 'nina', message: 'Mes boucles sont alourdies juste après avoir appliqué beaucoup de crème. Quel premier test serait le plus pertinent ?', tags: ['Boucles', 'Crème'], options: ['Réduire la quantité de crème au prochain coiffage', 'Ajouter une seconde crème de texture similaire', 'Garder la même quantité et changer seulement de brosse'], explanation: 'Réduire la dose teste directement le lien possible entre la crème et la sensation de lourdeur.', reaction: 'Je vais essayer une plus petite dose.' },
  { level: 3, phase: 'Routine', person: 'nina', message: 'Un produit me convient sur les pointes, mais alourdit mes racines. Quel ajustement tester ?', tags: ['Racines lourdes', 'Pointes'], options: ['Garder une petite quantité sur les pointes et éviter les racines', 'Appliquer la même dose sur toute la chevelure', 'Arrêter tous les soins, y compris celui qui convient aux pointes'], explanation: 'Une application ciblée permet de conserver le bénéfice sur les pointes sans surcharger les racines.', reaction: 'Je vais cibler mes pointes plutôt que les racines.' },
  { level: 4, phase: 'Routine', person: 'awa', message: 'Je change de routine chaque semaine et je ne sais plus quel produit aide mes cheveux. Que faire ?', tags: ['Routine', 'Observation'], options: ['Garder une base stable et tester un changement à la fois', 'Changer tous les produits à chaque lavage', 'Choisir uniquement les produits les plus populaires'], explanation: 'Une base stable et un changement à la fois facilitent l’observation de ce qui convient réellement.', reaction: 'Je vais tester mes changements un par un.' },
  { level: 5, phase: 'Suivi', person: 'maya', message: 'Mes locks sont propres après le shampoing, mais un nouveau soin laisse des dépôts dès le lendemain. Quel test est le plus utile ?', tags: ['Nouveau soin', 'Dépôts'], options: ['Suspendre ce soin puis observer si les dépôts diminuent', 'Ajouter une huile au-dessus du soin pour masquer les dépôts', 'Changer simultanément le shampoing et le soin'], explanation: 'Suspendre le nouveau soin isole une piste liée à l’apparition des dépôts, sans conclure trop vite.', reaction: 'Je vais faire une pause sur ce soin et observer.' },
  { level: 6, phase: 'Suivi', person: 'lea', message: 'Mes vagues sont légères avec mon gel, mais un nouveau leave-in les alourdit même en petite dose. Quel essai préserverait le mieux ma définition ?', tags: ['Gel efficace', 'Leave-in lourd'], options: ['Retirer le leave-in et conserver le gel pour comparer', 'Remplacer le gel et garder le leave-in', 'Augmenter le leave-in pour modifier sa répartition'], explanation: 'Conserver le gel efficace et retirer seulement le nouveau produit permet de comparer sans perdre le repère de départ.', reaction: 'Je vais garder mon gel et comparer sans le leave-in.' }
];

const $ = id => document.getElementById(id);
const screens = ['welcome', 'game', 'result'];
const duration = 120;
const levels = [
  { name: 'Débutant', count: 4, points: 100, sourceLevels: [1, 2] },
  { name: 'Initié', count: 3, points: 150, sourceLevels: [3, 4] },
  { name: 'Expert', count: 3, points: 250, sourceLevels: [5, 6] }
];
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
  const selected = levels.flatMap(level => shuffle(cases.filter(item => level.sourceLevels.includes(item.level)))
    .slice(0, level.count).map(item => ({ ...item, tier: level })));
  state = { cases: selected, index: 0, score: 0, correct: 0, answered: false, finished: false, deadline: performance.now() + duration * 1000 };
  show('game');
  round();
  interval = setInterval(updateTimer, 100);
}
function round() {
  state.answered = false;
  state.questionStarted = performance.now();
  const item = state.cases[state.index];
  const person = people[item.person];
  $('round-label').textContent = `CAS ${state.index + 1} / ${state.cases.length}`;
  $('phase-label').textContent = `${item.tier.name.toUpperCase()} · ${item.tier.points} PTS`;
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
  updateTimer();
  if (!state.finished) $('question-title').focus({ preventScroll: true });
}
function updateTimer() {
  const remaining = Math.max(0, (state.deadline - performance.now()) / 1000);
  $('timer-fill').style.transform = `scaleX(${remaining / duration})`;
  const seconds = Math.ceil(remaining);
  $('seconds').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  document.querySelector('.timer').setAttribute('aria-valuenow', String(seconds));
  if (remaining <= 0) finish(true);
}
function answer(choice) {
  if (state.answered || state.finished) return;
  if (performance.now() >= state.deadline) { finish(true); return; }
  state.answered = true;
  const item = state.cases[state.index];
  const correct = choice === 0;
  const elapsed = (performance.now() - state.questionStarted) / 1000;
  const bonus = Math.round(item.tier.points * 0.5 * Math.max(0, 1 - elapsed / 12));
  const points = correct ? item.tier.points + bonus : 0;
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
  if (state.finished) return;
  if (performance.now() >= state.deadline) { finish(true); return; }
  state.index++;
  if (state.index < state.cases.length) { round(); window.scrollTo(0, 0); return; }
  finish(false);
}
function finish(timedOut) {
  if (state.finished) return;
  state.finished = true;
  clearInterval(interval);
  $('final-score').textContent = state.score;
  $('result-message').textContent = `${timedOut ? 'Temps écoulé ! Les questions sans réponse valent 0 point. ' : ''}Tu as trouvé ${state.correct} bonne${state.correct > 1 ? 's' : ''} réponse${state.correct > 1 ? 's' : ''} sur ${state.cases.length}.`;
  const prize = state.score >= 1900 ? 'Sérum à l’huile d’amla ou brosse de massage crânien' : state.score >= 1500 ? 'Serviette qui préserve les cheveux' : state.score >= 1150 ? 'Bracelet' : state.score >= 750 ? 'Chouchou ou mini gel mains' : 'Pas de lot cette fois, mais de bons réflexes à garder !';
  $('prize-name').textContent = prize;
  $('prize-label').textContent = state.score >= 750 ? 'TON PALIER INDICATIF' : 'TON RÉSULTAT';
  show('result');
  $('result-title').focus({ preventScroll: true });
}
$('start').addEventListener('click', start);
$('next').addEventListener('click', next);
