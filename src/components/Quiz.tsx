import React, { useState } from 'react';

interface Question {
  id: number;
  category: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

const allQuestions: Question[] = [
  // --- Partie 1 : Généralités ---
  { id: 1, category: 'general', text: "Qu'est-ce que le sous-arbre de racine i ?", options: ["Descendants de i", "Ancêtres de i", "Frères de i", "Juste le nœud i"], correctAnswer: 0, explanation: "L'arbre enraciné en i contenant tous ses descendants." },
  { id: 2, category: 'general', text: "Le degré d'un nœud est le nombre de...", options: ["Niveaux", "Fils", "Parents", "Feuilles"], correctAnswer: 1, explanation: "Le nombre d'enfants directs d'un nœud." },
  { id: 3, category: 'general', text: "Si un arbre peut avoir au max n fils, on l'appelle :", options: ["Arbre binaire", "Arbre n-aire", "Arbre complet", "Arbre de recherche"], correctAnswer: 1, explanation: "C'est la définition d'un arbre n-aire." },
  { id: 4, category: 'general', text: "Quelle est la condition d'un arbre binaire ?", options: ["Exactement 2 fils", "Au maximum 2 fils", "Minimum 2 fils", "Seulement des feuilles"], correctAnswer: 1, explanation: "Chaque nœud a 0, 1 ou 2 fils." },
  { id: 5, category: 'general', text: "Définition d'une feuille :", options: ["Nœud racine", "Nœud sans enfants", "Nœud avec un fils", "Nœud rouge"], correctAnswer: 1, explanation: "Une feuille est une extrémité de l'arbre." },
  { id: 6, category: 'general', text: "Profondeur de la racine ?", options: ["1", "0", "-1", "H"], correctAnswer: 1, explanation: "Par convention, le niveau 0 est la racine." },
  { id: 7, category: 'general', text: "Relation niveau(N) et niveau(Père) ?", options: ["N = Père", "N = Père - 1", "N = Père + 1", "N = 2*Père"], correctAnswer: 2, explanation: "Le niveau augmente à chaque étape." },
  { id: 8, category: 'general', text: "Profondeur de deux nœuds frères ?", options: ["Différente", "Identique", "Somme = 10", "Aléatoire"], correctAnswer: 1, explanation: "Ils sont au même niveau de l'arbre." },
  { id: 9, category: 'general', text: "Calcul de la hauteur d'un arbre ?", options: ["Profondeur max + 1", "Nb total de nœuds", "Degré max", "Niveau racine"], correctAnswer: 0, explanation: "C'est le nombre de nœuds sur le chemin le plus long." },
  { id: 10, category: 'general', text: "Que représente concrètement la hauteur ?", options: ["Largeur de l'arbre", "Chemin le plus long Racine->Feuille", "Nombre de feuilles", "Nombre de fils de la racine"], correctAnswer: 1, explanation: "C'est la 'profondeur' verticale de l'arbre." },

  // --- Partie 2 : Propriétés ---
  { id: 11, category: 'props', text: "Formule du facteur d'équilibre ?", options: ["H(Droit) - H(Gauche)", "H(Gauche) + H(Droit)", "Nb(Droit) - Nb(Gauche)", "Max(Gauche, Droit)"], correctAnswer: 0, explanation: "Différence de hauteur entre sous-arbre droit et gauche." },
  { id: 12, category: 'props', text: "Condition d'un arbre équilibré ?", options: ["Facteur = 0", "|Facteur| <= 1", "Facteur > 0", "H < 5"], correctAnswer: 1, explanation: "L'écart de hauteur doit être minime." },
  { id: 13, category: 'props', text: "Caractéristique arbre binaire COMPLET ?", options: ["Toutes les feuilles à profondeur h", "Un seul fils par nœud", "Racine rouge", "Hauteur infinie"], correctAnswer: 0, explanation: "Tous les niveaux sont remplis." },
  { id: 14, category: 'props', text: "Nb nœuds N d'un arbre complet de hauteur H ?", options: ["2^H", "2^H - 1", "log H", "H^2"], correctAnswer: 1, explanation: "N = 2^H - 1 (Somme des niveaux)." },
  { id: 15, category: 'props', text: "H d'un arbre complet en fonction de N ?", options: ["log2(N + 1)", "N / 2", "sqrt(N)", "N - 1"], correctAnswer: 0, explanation: "H = log2(N + 1)." },
  { id: 16, category: 'props', text: "Info cruciale pour un arbre binaire ?", options: ["Valeur seule", "Gauche/Droit", "Parent seul", "Couleur seule"], correctAnswer: 1, explanation: "La position relative est déterminante." },
  { id: 17, category: 'props', text: "Composants structure noeud C ?", options: ["Val, Gauche, Droit", "Val, Parent, Frère", "G, D, H", "Val seul"], correctAnswer: 0, explanation: "Donnée + 2 pointeurs fils." },
  { id: 18, category: 'props', text: "Initialiser un arbre vide ?", options: ["malloc", "NULL", "0", "new Node()"], correctAnswer: 1, explanation: "Un pointeur vers NULL représente le vide." },
  { id: 19, category: 'props', text: "Fonction allocation mémoire noeud ?", options: ["free", "malloc", "sizeof", "alloc"], correctAnswer: 1, explanation: "malloc(sizeof(noeud)) réserve l'espace." },
  { id: 20, category: 'props', text: "Hauteur si T est NULL ?", options: ["1", "0", "-1", "NaN"], correctAnswer: 1, explanation: "Un arbre vide a une hauteur de 0 nœuds." },

  // --- Partie 3 : ABR ---
  { id: 21, category: 'abr', text: "Valeurs descendant gauche ABR ?", options: ["<= Racine", "> Racine", "Egale à Racine", "Sans règle"], correctAnswer: 0, explanation: "Ordre : Gauche <= Racine." },
  { id: 22, category: 'abr', text: "Valeurs descendant droit ABR ?", options: ["<= Racine", "> Racine", "Egale à Racine", "Petites"], correctAnswer: 1, explanation: "Ordre : Racine < Droit." },
  { id: 23, category: 'abr', text: "Propriété ABR liant MaxG et MinD ?", options: ["MaxG <= MinD", "MaxG > MinD", "MaxG = MinD", "Aucune"], correctAnswer: 0, explanation: "Garantit l'ordre global." },
  { id: 24, category: 'abr', text: "Où se fait tout ajout ABR ?", options: ["Racine", "Feuille", "Milieu", "Partout"], correctAnswer: 1, explanation: "On descend jusqu'à une feuille." },
  { id: 25, category: 'abr', text: "Si val < courant lors insertion ?", options: ["Go droite", "Go gauche", "Stop", "Rotation"], correctAnswer: 1, explanation: "On cherche sa place à gauche." },
  { id: 26, category: 'abr', text: "Cas trivial suppression ABR ?", options: ["Racine", "Feuille", "Noeud interne", "ARN"], correctAnswer: 1, explanation: "On l'enlève juste." },
  { id: 27, category: 'abr', text: "Supprimer noeud 1 fils ?", options: ["Remplacer par fils", "Supprimer fils", "Free fils", "Rotation"], correctAnswer: 0, explanation: "Le fils prend la place." },
  { id: 28, category: 'abr', text: "Supprimer noeud 2 fils (choix) ?", options: ["MinD ou MaxG", "Racine", "Frère", "Feuille"], correctAnswer: 0, explanation: "Successeur ou prédécesseur." },
  { id: 29, category: 'abr', text: "Trouver Min récursif ?", options: ["Go Gauche", "Go Droite", "Stay", "Racine"], correctAnswer: 0, explanation: "Le plus petit est à l'extrême gauche." },
  { id: 30, category: 'abr', text: "Que faire mémoire après free ?", options: ["Rien", "Libérer avec free()", "Malloc", "Copy"], correctAnswer: 1, explanation: "Eviter les fuites mémoire." },

  // --- Partie 4 : Parcours ---
  { id: 31, category: 'parcours', text: "Types de parcours ?", options: ["Haut/Bas", "Profondeur/Largeur", "Gauche/Droit", "Rouge/Noir"], correctAnswer: 1, explanation: "DFS et BFS." },
  { id: 32, category: 'parcours', text: "Ordre Infixe ?", options: ["RGD", "GRD", "GDR", "DRG"], correctAnswer: 1, explanation: "Gauche-Racine-Droite." },
  { id: 33, category: 'parcours', text: "Ordre Préfixe ?", options: ["RGD", "GRD", "GDR", "DRG"], correctAnswer: 0, explanation: "Racine-Gauche-Droite." },
  { id: 34, category: 'parcours', text: "Ordre Postfixe ?", options: ["RGD", "GRD", "GDR", "DRG"], correctAnswer: 2, explanation: "Gauche-Droite-Racine." },
  { id: 35, category: 'parcours', text: "Parcours Largeur ?", options: ["Profondeur", "Niveau par niveau", "Feuille d'abord", "Aléatoire"], correctAnswer: 1, explanation: "Utilise une file." },
  { id: 36, category: 'parcours', text: "Structure pour Largeur ?", options: ["Pile", "File", "Tableau", "Pointeur"], correctAnswer: 1, explanation: "Queue (FIFO)." },
  { id: 37, category: 'parcours', text: "Parcours triant un ABR ?", options: ["Infixe", "Préfixe", "Postfixe", "Largeur"], correctAnswer: 0, explanation: "GRD respecte l'ordre croissant." },
  { id: 38, category: 'parcours', text: "Condition noeud est feuille ?", options: ["G=NULL et D=NULL", "G=D", "Parent=NULL", "Val=0"], correctAnswer: 0, explanation: "Pas d'enfants." },
  { id: 39, category: 'parcours', text: "Intervalle [min, max], si a->val < min ?", options: ["Ecarter gauche", "Ecarter droite", "Stop", "Garder"], correctAnswer: 0, explanation: "Le côté gauche est encore plus petit." },
  { id: 40, category: 'parcours', text: "Si a->val dans intervalle ?", options: ["1 + G + D", "G + D", "1", "0"], correctAnswer: 0, explanation: "Compte ce noeud + suite." },

  // --- Partie 5 : ARN ---
  { id: 41, category: 'rn', text: "Donnée ARN en plus ?", options: ["Parent", "Couleur", "Hauteur", "Poids"], correctAnswer: 1, explanation: "Rouge ou Noir." },
  { id: 42, category: 'rn', text: "Avantage ARN ?", options: ["Vitesse", "Equilibre garanti", "Moins RAM", "Simple"], correctAnswer: 1, explanation: "Evite le pire cas O(n)." },
  { id: 43, category: 'rn', text: "Couleur racine ARN ?", options: ["Rouge", "Noir", "Variable", "Nil"], correctAnswer: 1, explanation: "Règle #2." },
  { id: 44, category: 'rn', text: "Fils d'un noeud rouge ?", options: ["Rouges", "Noirs", "Nil", "Parent"], correctAnswer: 1, explanation: "Règle #3 : Pas de consécutifs rouges." },
  { id: 45, category: 'rn', text: "Propriété chemins ?", options: ["Même nb noirs", "Même nb rouges", "Nb total", "Niveau"], correctAnswer: 0, explanation: "Hauteur noire constante." },
  { id: 46, category: 'rn', text: "Opérations inchangées ARN vs ABR ?", options: ["Inserer", "Rechercher/Min/Max", "Supprimer", "Toutes"], correctAnswer: 1, explanation: "Celles qui ne modifient pas." },
  { id: 47, category: 'rn', text: "Pourquoi Insertion ARN est différente ?", options: ["Plus lent", "Violations propriétés", "Moins stable", "Nil"], correctAnswer: 1, explanation: "Nécessite des réparations." },
  { id: 48, category: 'rn', text: "Moyens de rétablir ARN ?", options: ["Supprimer", "Couleurs et Rotations", "Malloc", "Rien"], correctAnswer: 1, explanation: "Recoloriage ou pivotage." },
  { id: 49, category: 'rn', text: "Rotation droite sur p ?", options: ["p devient fils droit de filsG", "p monte", "p devient noir", "Nil"], correctAnswer: 0, explanation: "Le fils gauche prend sa place." },
  { id: 50, category: 'rn', text: "Rotation gauche sur p ?", options: ["p devient fils gauche de filsD", "p descend", "p devient rouge", "Nil"], correctAnswer: 0, explanation: "Le fils droit prend sa place." },
  { id: 51, category: 'rn', text: "Rotations préservent ABR ?", options: ["Oui", "Non", "Parfois", "Jamais"], correctAnswer: 0, explanation: "L'ordre des valeurs reste correct." },
  { id: 52, category: 'rn', text: "ARN Cas 1 (Racine) ?", options: ["Colorier noir", "Colorier rouge", "Rotation", "Nil"], correctAnswer: 0, explanation: "La racine doit être noire." },
  { id: 53, category: 'rn', text: "ARN Cas 2 (Père Noir) ?", options: ["Rien", "Recolorier", "Rotation", "Supprimer"], correctAnswer: 0, explanation: "Pas de conflit rouge-rouge." },
  { id: 54, category: 'rn', text: "ARN Cas 3 (Père/Oncle Rouges) ?", options: ["Rotation", "Recoloriage P,U noirs, G rouge", "Delete", "Nil"], correctAnswer: 1, explanation: "Propager le rouge vers le haut." },
  { id: 55, category: 'rn', text: "Utilité pointeur parent ?", options: ["RAM", "Accès Oncle/Grand-père", "Taille", "Vitesse"], correctAnswer: 1, explanation: "Crucial pour les rotations." }
];

interface QuizProps {
  mode?: 'mixed' | 'categorical';
}

export const Quiz: React.FC<QuizProps> = ({ mode = 'mixed' }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [answers, setAnswers] = useState<{ [key: number]: number | null }>({});
  const [showResults, setShowResults] = useState(false);

  const getQuestions = () => {
    if (mode === 'mixed') {
      return allQuestions.slice(0, 15); // Show first 15 for homepage
    }
    if (selectedCategory) {
      return allQuestions.filter(q => q.category === selectedCategory);
    }
    return [];
  };

  const activeQuestions = getQuestions();

  const handleSelect = (qId: number, optionIdx: number) => {
    if (showResults) return;
    setAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    activeQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) score++;
    });
    return score;
  };

  const resetQuiz = () => {
    setAnswers({});
    setShowResults(false);
  };

  const categories = [
    { id: 'general', label: 'Généralités & Définitions' },
    { id: 'props', label: 'Propriétés & Métriques' },
    { id: 'abr', label: 'Arbres Binaires de Recherche' },
    { id: 'parcours', label: 'Parcours d\'Arbres' },
    { id: 'rn', label: 'Arbres Rouge-Noir' }
  ];

  if (mode === 'categorical' && !selectedCategory) {
    return (
        <div className="grid md:grid-cols-2 gap-4">
            {categories.map(cat => (
                <button 
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className="p-6 bg-white border rounded-lg shadow-sm hover:shadow-md hover:border-accent transition text-left group"
                >
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-accent mb-2">{cat.label}</h3>
                    <p className="text-gray-500 text-sm">Préparez-vous à répondre aux questions sur ce chapitre.</p>
                </button>
            ))}
        </div>
    );
  }

  return (
    <div className="space-y-6">
      {mode === 'categorical' && (
          <button onClick={() => { setSelectedCategory(null); resetQuiz(); }} className="text-sm text-accent hover:underline mb-4">
              ← Retour aux chapitres
          </button>
      )}

      {activeQuestions.map((q, index) => {
        const userAnswer = answers[q.id];
        const isCorrect = userAnswer === q.correctAnswer;
        
        return (
          <div key={q.id} className="bg-white p-6 rounded shadow border border-gray-200">
            <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg text-primary">Q{index + 1}. {q.text}</h3>
                <span className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-400 uppercase">{q.category}</span>
            </div>
            <div className="flex flex-col gap-2">
              {q.options.map((opt, idx) => {
                let btnClass = "p-3 rounded text-left border transition ";
                
                if (showResults) {
                  if (idx === q.correctAnswer) btnClass += "bg-green-100 border-green-500 text-green-800 font-bold ";
                  else if (userAnswer === idx && idx !== q.correctAnswer) btnClass += "bg-red-100 border-red-500 text-red-800 ";
                  else btnClass += "bg-gray-50 border-gray-200 opacity-60 ";
                } else {
                   if (userAnswer === idx) btnClass += "bg-blue-50 border-accent border-l-4 ";
                   else btnClass += "bg-white border-gray-200 hover:bg-gray-50 ";
                }

                return (
                  <button 
                    key={idx} 
                    onClick={() => handleSelect(q.id, idx)}
                    className={btnClass}
                    disabled={showResults}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {showResults && (
              <div className={`mt-3 p-3 rounded text-sm ${isCorrect ? 'text-green-800 bg-green-50 border border-green-200' : 'text-red-800 bg-red-50 border border-red-200'}`}>
                <strong>{isCorrect ? 'Correct !' : 'Incorrect.'}</strong> {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      <div className="bg-gray-100 p-6 rounded text-center sticky bottom-4 shadow-lg border-t-4 border-accent z-10">
        {!showResults ? (
          <button 
            onClick={() => setShowResults(true)}
            className="bg-accent text-white px-8 py-3 rounded hover:bg-blue-600 transition font-bold text-lg shadow-md"
            disabled={Object.keys(answers).length < activeQuestions.length}
          >
            {Object.keys(answers).length < activeQuestions.length ? `Répondez à toutes les questions (${Object.keys(answers).length}/${activeQuestions.length})` : "Valider mes réponses"}
          </button>
        ) : (
          <div>
            <p className="text-3xl font-bold mb-4">Votre score : <span className={calculateScore() > activeQuestions.length/2 ? "text-success" : "text-danger"}>{calculateScore()}</span> / {activeQuestions.length}</p>
            <button 
              onClick={resetQuiz}
              className="bg-secondary text-white px-6 py-2 rounded hover:bg-gray-600 transition"
            >
              Recommencer le quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
