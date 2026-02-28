import React, { useState } from 'react';

type CaseType = 'case1' | 'case2' | 'case3' | 'case4';

export const RBTRepairDemo: React.FC = () => {
    const [currentCase, setCurrentCase] = useState<CaseType>('case3');
    const [step, setStep] = useState(0); // 0: Problem, 1: Solution/Action

    // Positions
    const pos = {
        G: { x: 200, y: 50 },  // Grandparent
        P: { x: 100, y: 150 }, // Parent
        U: { x: 300, y: 150 }, // Uncle
        N: { x: 50, y: 250 },  // Node
        S: { x: 150, y: 250 }  // Sibling of N (optional context)
    };

    const getData = () => {
        let nodes: any[] = [];
        let edges: any[] = [];
        let title = "";
        let problem = "";
        let solution = "";

        if (currentCase === 'case1') {
            title = "Cas 1 : Racine";
            problem = "Nœud inséré est Racine. Il est Rouge par défaut.";
            solution = "On le colorie en NOIR.";
            
            nodes = [{ id: 'N', label: 'N', x: 200, y: 50, color: step === 0 ? 'red' : 'black' }];
        } 
        else if (currentCase === 'case2') {
            title = "Cas 2 : Père Noir";
            problem = "Nœud inséré est Rouge. Père est Noir.";
            solution = "Rien à faire. Pas de conflit Rouge-Rouge.";

            nodes = [
                { id: 'P', label: 'P', x: 200, y: 50, color: 'black' },
                { id: 'N', label: 'N', x: 100, y: 150, color: 'red' }
            ];
            edges = [['P', 'N']];
        }
        else if (currentCase === 'case3') {
            title = "Cas 3 : Oncle Rouge";
            problem = "Père (P) et Oncle (U) sont Rouges. Conflit P-N.";
            solution = "Recoloriage : P & U -> Noir, G -> Rouge.";

            nodes = [
                { id: 'G', label: 'G', x: pos.G.x, y: pos.G.y, color: step === 0 ? 'black' : 'red' },
                { id: 'P', label: 'P', x: pos.P.x, y: pos.P.y, color: step === 0 ? 'red' : 'black' },
                { id: 'U', label: 'U', x: pos.U.x, y: pos.U.y, color: step === 0 ? 'red' : 'black' },
                { id: 'N', label: 'N', x: pos.N.x, y: pos.N.y, color: 'red' }
            ];
            edges = [['G', 'P'], ['G', 'U'], ['P', 'N']];
        }
        else if (currentCase === 'case4') {
            title = "Cas 4 : Oncle Noir (Rotation)";
            problem = "Père (P) Rouge, Oncle (U) Noir/Absent. Conflit P-N (Ligne).";
            solution = "Rotation Droite sur G + Recoloriage (P Noir, G Rouge).";

            if (step === 0) {
                // Initial: G(B) -> P(R) -> N(R), U(B)
                nodes = [
                    { id: 'G', label: 'G', x: 200, y: 50, color: 'black' },
                    { id: 'P', label: 'P', x: 100, y: 150, color: 'red' },
                    { id: 'U', label: 'U', x: 300, y: 150, color: 'black' }, // Oncle Noir (NIL ou existant)
                    { id: 'N', label: 'N', x: 50, y: 250, color: 'red' }
                ];
                edges = [['G', 'P'], ['G', 'U'], ['P', 'N']];
            } else {
                // After Rotation Right on G:
                // P becomes root (Black)
                // N stays left of P (Red)
                // G becomes right of P (Red)
                // U becomes right of G (Black)
                nodes = [
                    { id: 'P', label: 'P', x: 200, y: 50, color: 'black' },
                    { id: 'N', label: 'N', x: 100, y: 150, color: 'red' },
                    { id: 'G', label: 'G', x: 300, y: 150, color: 'red' },
                    { id: 'U', label: 'U', x: 350, y: 250, color: 'black' }
                ];
                edges = [['P', 'N'], ['P', 'G'], ['G', 'U']];
            }
        }

        return { nodes, edges, title, problem, solution };
    };

    const { nodes, edges, title, problem, solution } = getData();

    return (
        <div className="card">
            <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
                <button 
                    onClick={() => { setCurrentCase('case1'); setStep(0); }}
                    className={`px-3 py-1 text-sm rounded ${currentCase === 'case1' ? 'bg-accent text-white' : 'bg-gray-200'}`}
                >
                    Cas 1 (Racine)
                </button>
                <button 
                    onClick={() => { setCurrentCase('case2'); setStep(0); }}
                    className={`px-3 py-1 text-sm rounded ${currentCase === 'case2' ? 'bg-accent text-white' : 'bg-gray-200'}`}
                >
                    Cas 2 (Père Noir)
                </button>
                <button 
                    onClick={() => { setCurrentCase('case3'); setStep(0); }}
                    className={`px-3 py-1 text-sm rounded ${currentCase === 'case3' ? 'bg-accent text-white' : 'bg-gray-200'}`}
                >
                    Cas 3 (Oncle Rouge)
                </button>
                <button 
                    onClick={() => { setCurrentCase('case4'); setStep(0); }}
                    className={`px-3 py-1 text-sm rounded ${currentCase === 'case4' ? 'bg-accent text-white' : 'bg-gray-200'}`}
                >
                    Cas 4 (Oncle Noir)
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gray-50 border rounded h-[300px] relative">
                    <svg width="100%" height="100%" viewBox="0 0 400 300">
                        {edges.map(([u, v]: string[], i: number) => {
                            const start = nodes.find((n: any) => n.id === u);
                            const end = nodes.find((n: any) => n.id === v);
                            if (!start || !end) return null;
                            return (
                                <line 
                                    key={i} 
                                    x1={start.x} y1={start.y} 
                                    x2={end.x} y2={end.y} 
                                    stroke="#cbd5e1" strokeWidth="2" 
                                />
                            );
                        })}
                        {nodes.map((n: any) => (
                            <g key={n.id} style={{ transform: `translate(${n.x}px, ${n.y}px)` }} className="transition-all duration-500">
                                <circle r="20" fill={n.color === 'red' ? '#ef4444' : '#1e293b'} stroke="#fff" strokeWidth="2" />
                                <text y="5" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{n.id}</text>
                            </g>
                        ))}
                    </svg>
                </div>

                <div className="flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
                    
                    <div className="mb-6">
                        <div className="text-xs font-bold text-red-500 uppercase mb-1">Problème</div>
                        <p className="text-sm bg-red-50 p-3 rounded border border-red-100 text-red-900">{problem}</p>
                    </div>

                    <div className="mb-6">
                        <div className="text-xs font-bold text-green-600 uppercase mb-1">Solution</div>
                        <p className="text-sm bg-green-50 p-3 rounded border border-green-100 text-green-900">{solution}</p>
                    </div>

                    <div className="flex gap-3">
                         <button 
                            onClick={() => setStep(0)}
                            className={`flex-1 py-2 rounded text-sm font-medium ${step === 0 ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-600'}`}
                        >
                            État Initial
                        </button>
                        <button 
                            onClick={() => setStep(1)}
                            disabled={currentCase === 'case2'}
                            className={`flex-1 py-2 rounded text-sm font-medium ${step === 1 ? 'bg-success text-white' : currentCase === 'case2' ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white border border-success text-success hover:bg-green-50'}`}
                        >
                            {currentCase === 'case2' ? 'Aucune action' : 'Appliquer Correction'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};