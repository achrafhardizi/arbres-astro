import React, { useState, useRef, useEffect } from 'react';

interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  x?: number;
  y?: number;
}

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

export const TreeVisualizer: React.FC = () => {
  const [root, setRoot] = useState<TreeNode | null>(null);
  const [inputValue, setInputValue] = useState<string>('');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null); // For highlighting
  const [traversalResult, setTraversalResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'viz' | 'code'>('viz');
  const [codeType, setCodeType] = useState<string>('insert'); // insert, search, delete, min, max
  
  const svgRef = useRef<SVGSVGElement>(null);

  // --- Tree Logic ---
  const insertNode = (node: TreeNode | null, value: number): TreeNode => {
    if (!node) return { value, left: null, right: null };
    if (value < node.value) node.left = insertNode(node.left, value);
    else if (value > node.value) node.right = insertNode(node.right, value);
    return node;
  };

  const deleteNode = (node: TreeNode | null, value: number): TreeNode | null => {
    if (!node) return null;
    if (value < node.value) {
      node.left = deleteNode(node.left, value);
      return node;
    } else if (value > node.value) {
      node.right = deleteNode(node.right, value);
      return node;
    } else {
      if (!node.left && !node.right) return null;
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      
      let minRight = node.right;
      while (minRight.left) minRight = minRight.left;
      node.value = minRight.value;
      node.right = deleteNode(node.right, minRight.value);
      return node;
    }
  };

  const searchNode = (node: TreeNode | null, value: number): boolean => {
    if (!node) return false;
    if (node.value === value) return true;
    return value < node.value ? searchNode(node.left, value) : searchNode(node.right, value);
  };

  // --- Actions ---
  const handleInsert = () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) return setMessage({ text: 'Entrée invalide', type: 'error' });
    const newRoot = root ? JSON.parse(JSON.stringify(root)) : null;
    setRoot(insertNode(newRoot, val));
    setMessage({ text: `Inséré: ${val}`, type: 'success' });
    setInputValue('');
    setCodeType('insert');
  };

  const handleDelete = () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) return;
    const newRoot = root ? JSON.parse(JSON.stringify(root)) : null;
    setRoot(deleteNode(newRoot, val));
    setMessage({ text: `Supprimé: ${val}`, type: 'success' });
    setInputValue('');
    setCodeType('delete');
  };

  const handleSearch = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) return;
    setCodeType('search');
    
    // Visualize search path
    let curr = root;
    while(curr) {
        setActiveNodeId(curr.value);
        await sleep(600);
        if (curr.value === val) {
            setMessage({ text: `Trouvé: ${val}`, type: 'success' });
            setActiveNodeId(null);
            return;
        }
        curr = val < curr.value ? curr.left : curr.right;
    }
    setMessage({ text: `Non trouvé: ${val}`, type: 'info' });
    setActiveNodeId(null);
  };

  const handleRandom = () => {
    let currentRoot: TreeNode | null = null;
    for(let i=0; i<8; i++) {
        currentRoot = insertNode(currentRoot, Math.floor(Math.random() * 100));
    }
    setRoot(currentRoot);
    setMessage({ text: 'Arbre aléatoire généré', type: 'success' });
  };

  const handleClear = () => {
    setRoot(null);
    setTraversalResult(null);
    setMessage(null);
  };

  // --- Traversals with Animation ---
  const traverseAnimated = async (type: 'prefix' | 'infix' | 'postfix' | 'level') => {
    if (!root) return;
    setTraversalResult('Animation en cours...');
    setCodeType(`trav_${type}`);
    
    const result: number[] = [];
    
    const visit = async (n: TreeNode) => {
        setActiveNodeId(n.value);
        result.push(n.value);
        setTraversalResult(result.join(' → '));
        await sleep(800);
        setActiveNodeId(null);
    };

    const prefix = async (n: TreeNode | null) => {
      if (!n) return;
      await visit(n);
      await prefix(n.left);
      await prefix(n.right);
    };
    
    const infix = async (n: TreeNode | null) => {
      if (!n) return;
      await infix(n.left);
      await visit(n);
      await infix(n.right);
    };

    const postfix = async (n: TreeNode | null) => {
      if (!n) return;
      await postfix(n.left);
      await postfix(n.right);
      await visit(n);
    };

    const level = async (n: TreeNode | null) => {
      if (!n) return;
      const queue = [n];
      while(queue.length > 0) {
        const curr = queue.shift()!;
        await visit(curr);
        if (curr.left) queue.push(curr.left);
        if (curr.right) queue.push(curr.right);
      }
    };

    if (type === 'prefix') await prefix(root);
    else if (type === 'infix') await infix(root);
    else if (type === 'postfix') await postfix(root);
    else await level(root);

    setTraversalResult(`${type.toUpperCase()} : ${result.join(' → ')} ✅`);
  };

  // --- Visualization Rendering ---
  const calculateCoords = (node: TreeNode | null, x: number, y: number, offset: number): TreeNode | null => {
    if (!node) return null;
    node.x = x;
    node.y = y;
    calculateCoords(node.left, x - offset, y + 60, offset / 2);
    calculateCoords(node.right, x + offset, y + 60, offset / 2);
    return node;
  };

  const renderTree = (node: TreeNode | null) => {
    if (!node || node.x === undefined || node.y === undefined) return null;
    const isActive = activeNodeId === node.value;

    return (
      <g key={`${node.value}-${node.x}-${node.y}`}>
        {node.left && node.left.x !== undefined && (
          <line x1={node.x} y1={node.y} x2={node.left.x} y2={node.left.y} stroke="#2c3e50" strokeWidth="2" />
        )}
        {node.right && node.right.x !== undefined && (
          <line x1={node.x} y1={node.y} x2={node.right.x} y2={node.right.y} stroke="#2c3e50" strokeWidth="2" />
        )}
        {renderTree(node.left)}
        {renderTree(node.right)}
        
        <circle 
            cx={node.x} cy={node.y} r="20" 
            fill={isActive ? "#e74c3c" : "#3498db"} 
            stroke="#2c3e50" strokeWidth="2" 
            className="transition-all duration-300"
        />
        <text x={node.x} y={node.y + 5} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{node.value}</text>
      </g>
    );
  };

  const treeToRender = root ? JSON.parse(JSON.stringify(root)) : null;
  calculateCoords(treeToRender, 300, 40, 150);

  // --- Code Snippets ---
  const codeSnippets: Record<string, string> = {
    insert: `arbreB AjoutarbreRecherche(arbreB a, element val) {
    if(a == NULL) 
        a = creeNoeud(val, NULL, NULL);
    else if(a->valeur >= val) 
        a->filsG = AjoutarbreRecherche(filsGauche(a), val);
    else 
        a->filsD = AjoutarbreRecherche(filsDroit(a), val);
    return a;
}`,
    search: `// Recherche Récursive
arbreB rechercher(arbreB a, element val) {
    if(a == NULL) return NULL;
    if(a->valeur == val) return a;
    if(val < a->valeur) 
        return rechercher(a->filsG, val);
    else 
        return rechercher(a->filsD, val);
}

// Recherche Itérative
arbreB rechercherIter(arbreB a, element val) {
    while(a != NULL) {
        if(a->valeur == val) return a;
        if(val < a->valeur) a = a->filsG;
        else a = a->filsD;
    }
    return NULL;
}`,
    delete: `Arbre deleteNode(Arbre root, int val) {
    if (root == NULL) return root;
    if (val < root->val) 
        root->filsG = deleteNode(root->filsG, val);
    else if (val > root->val) 
        root->filsD = deleteNode(root->filsD, val);
    else { // Noeud trouvé
        if (root->filsG == NULL) {
            Arbre temp = root->filsD;
            free(root); return temp;
        }
        else if (root->filsD == NULL) {
            Arbre temp = root->filsG;
            free(root); return temp;
        }
        Arbre temp = getmin(root->filsD);
        root->val = temp->val;
        root->filsD = deleteNode(root->filsD, temp->val);
    }
    return root;
}`,
    min: `// Minimum Récursif
Arbre getmin(Arbre a) {
    if (filsG(a) == NULL) return a;
    return getmin(filsG(a));
}

// Minimum Itératif
Arbre getminIter(Arbre a) {
    Arbre courant = a;
    while (courant && filsG(courant)) {
        courant = filsG(courant);
    }
    return courant;
}`,
    max: `// Maximum Itératif
Arbre getmax(Arbre a) {
    Arbre courant = a;
    while (courant && filsD(courant)) {
        courant = filsD(courant);
    }
    return courant;
}`,
    trav_prefix: `void parcoursPrefixe(arbreB a) {
    if(a != NULL) {
        printf("%d ", a->valeur);  // R
        parcoursPrefixe(filsGauche(a)); // G
        parcoursPrefixe(filsDroit(a));  // D
    }
}`,
    trav_infix: `void parcoursInfixe(arbreB a) {
    if(a != NULL) {
        parcoursInfixe(filsGauche(a)); // G
        printf("%d ", a->valeur);      // R
        parcoursInfixe(filsDroit(a));  // D
    }
}`,
    trav_postfix: `void parcoursSuffixe(arbreB a) {
    if(a != NULL) {
        parcoursSuffixe(filsGauche(a)); // G
        parcoursSuffixe(filsDroit(a));  // D
        printf("%d ", a->valeur);       // R
    }
}`,
    trav_level: `// Parcours en Largeur (pseudo-code)
void parcoursLargeur(arbreB a) {
    if (a == NULL) return;
    File f = creerFile();
    enfiler(f, a);
    while (!estVide(f)) {
        arbreB n = defiler(f);
        printf("%d ", n->valeur);
        if (n->filsG) enfiler(f, n->filsG);
        if (n->filsD) enfiler(f, n->filsD);
    }
}`
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-4 border p-4 rounded-lg shadow-sm bg-white">
            <div className="flex flex-wrap gap-2 items-end border-b pb-4">
                <input 
                    type="number" 
                    value={inputValue} 
                    onChange={(e) => setInputValue(e.target.value)}
                    className="border p-2 rounded w-24"
                    placeholder="Val"
                />
                <button onClick={handleInsert} className="bg-accent text-white px-3 py-2 rounded text-sm hover:bg-blue-600">Insérer</button>
                <button onClick={handleSearch} className="bg-secondary text-white px-3 py-2 rounded text-sm hover:bg-gray-600">Chercher</button>
                <button onClick={handleDelete} className="bg-danger text-white px-3 py-2 rounded text-sm hover:bg-red-600">Supprimer</button>
                <button onClick={handleRandom} className="bg-warning text-white px-3 py-2 rounded text-sm hover:bg-orange-500">Aléatoire</button>
                <button onClick={handleClear} className="bg-gray-400 text-white px-3 py-2 rounded text-sm hover:bg-gray-500">Vider</button>
            </div>

            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                <span className="text-sm font-bold pt-1 mr-2 text-gray-600">Parcours:</span>
                <button onClick={() => traverseAnimated('prefix')} className="text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded hover:bg-indigo-100 font-medium">Préfixe</button>
                <button onClick={() => traverseAnimated('infix')} className="text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded hover:bg-indigo-100 font-medium">Infixe</button>
                <button onClick={() => traverseAnimated('postfix')} className="text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded hover:bg-indigo-100 font-medium">Postfixe</button>
                <button onClick={() => traverseAnimated('level')} className="text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded hover:bg-indigo-100 font-medium">Largeur</button>
            </div>

            {traversalResult && (
                <div className="bg-indigo-50 text-indigo-900 p-2 rounded text-sm font-mono border border-indigo-100">
                {traversalResult}
                </div>
            )}

            {message && (
                <div className={`p-2 text-sm rounded ${
                message.type === 'success' ? 'bg-green-100 text-green-800' : 
                message.type === 'error' ? 'bg-red-100 text-red-800' : 
                'bg-blue-100 text-blue-800'
                }`}>
                {message.text}
                </div>
            )}

            <div className="border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50 h-[400px] relative">
                <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 600 400" className="w-full h-full">
                    {treeToRender && renderTree(treeToRender)}
                </svg>
                {!root && <div className="absolute inset-0 flex items-center justify-center text-gray-400 italic">Arbre vide</div>}
            </div>
        </div>

        {/* Code Panel */}
        <div className="border rounded-lg shadow-sm bg-gray-50 text-gray-900 flex flex-col h-[500px]">
            <div className="flex items-center justify-between border-b border-gray-200 bg-gray-100 p-2">
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-2">Code C</span>
                <select 
                    value={codeType} 
                    onChange={(e) => setCodeType(e.target.value)}
                    className="text-xs border border-gray-300 rounded px-2 py-1 bg-white text-gray-800 focus:outline-none focus:border-accent"
                >
                    <option value="insert">Insertion</option>
                    <option value="search">Recherche</option>
                    <option value="delete">Suppression</option>
                    <option value="min">Minimum</option>
                    <option value="max">Maximum</option>
                    <option value="trav_prefix">Parcours Préfixe</option>
                    <option value="trav_infix">Parcours Infixe</option>
                    <option value="trav_postfix">Parcours Postfixe</option>
                    <option value="trav_level">Parcours Largeur</option>
                </select>
            </div>
            <div className="p-4 overflow-auto flex-1 font-mono text-xs leading-relaxed text-black">
                <pre className="text-black">{codeSnippets[codeType] || '// Sélectionnez une opération pour voir le code'}</pre>
            </div>
            <div className="p-2 bg-gray-100 text-xs text-gray-500 border-t border-gray-200 text-center">
                Implémentation standard en C
            </div>
        </div>
    </div>
  );
};