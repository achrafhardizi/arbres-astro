import React, { useState } from 'react';

export const RotationDemo: React.FC = () => {
  const [state, setState] = useState<'initial' | 'left' | 'right'>('initial');

  const [colors, setColors] = useState<Record<string, 'red' | 'black'>>({
    P: 'black',
    A: 'red',
    B: 'red'
  });

  const getCoords = (node: string) => {
    const positions: Record<string, { x: number, y: number }> = {
      P: state === 'initial' ? { x: 200, y: 50 } : state === 'left' ? { x: 100, y: 150 } : { x: 300, y: 150 },
      A: state === 'initial' ? { x: 100, y: 150 } : state === 'left' ? { x: 50, y: 250 } : { x: 200, y: 50 },
      B: state === 'initial' ? { x: 300, y: 150 } : state === 'left' ? { x: 200, y: 50 } : { x: 350, y: 250 }
    };
    return positions[node];
  };

  const toggleColor = (node: string) => {
    setColors(prev => ({ ...prev, [node]: prev[node] === 'red' ? 'black' : 'red' }));
  };

  // Define edges: [startNode, endNode]
  const edges = state === 'initial' 
    ? [['P', 'A'], ['P', 'B']]
    : state === 'left' 
      ? [['B', 'P'], ['P', 'A']] // B is root -> P -> A
      : [['A', 'P'], ['P', 'B']]; // A is root -> P -> B

  return (
    <div className="card">
      <div className="flex gap-4 mb-4 items-center flex-wrap border-b pb-4">
        <button 
          onClick={() => setState('left')} 
          disabled={state !== 'initial'}
          className={`px-4 py-2 rounded text-white text-sm transition ${state === 'initial' ? 'bg-accent hover:bg-blue-600' : 'bg-gray-300 cursor-not-allowed'}`}
        >
          Rotation Gauche
        </button>
        <button 
          onClick={() => setState('right')} 
          disabled={state !== 'initial'}
          className={`px-4 py-2 rounded text-white text-sm transition ${state === 'initial' ? 'bg-accent hover:bg-blue-600' : 'bg-gray-300 cursor-not-allowed'}`}
        >
          Rotation Droite
        </button>
        <button 
          onClick={() => setState('initial')} 
          className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm"
        >
          Réinitialiser
        </button>
        <span className="text-xs text-gray-500 ml-auto italic">Cliquez sur un nœud pour changer sa couleur (Rouge ↔ Noir)</span>
      </div>

      <div className="bg-gray-50 rounded border h-[300px] relative">
        <svg width="100%" height="100%" viewBox="0 0 400 300">
          {/* Edges */}
          {edges.map(([u, v], i) => {
            const start = getCoords(u);
            const end = getCoords(v);
            return (
              <line 
                key={`${state}-${i}`} 
                x1={start.x} y1={start.y} 
                x2={end.x} y2={end.y} 
                stroke="#cbd5e1" 
                strokeWidth="2" 
                className="transition-all duration-500"
              />
            );
          })}

          {/* Nodes */}
          {['P', 'A', 'B'].map(node => {
            const { x, y } = getCoords(node);
            return (
              <g 
                key={node} 
                className="transition-all duration-700 ease-in-out" 
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <circle 
                  r="20" 
                  fill={colors[node] === 'red' ? '#ef4444' : '#1e293b'} 
                  stroke="#fff" 
                  strokeWidth="2"
                  className="cursor-pointer transition-colors duration-300 hover:stroke-accent"
                  onClick={() => toggleColor(node)}
                />
                <text 
                  y="5" 
                  textAnchor="middle" 
                  fill="white" 
                  fontWeight="bold" 
                  fontSize="14" 
                  pointerEvents="none"
                >
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-sm rounded border border-blue-100">
            <strong>État actuel :</strong> {
                state === 'initial' ? 'Arbre initial : P est la racine.' : 
                state === 'left' ? 'Rotation Gauche : B devient la racine, P devient son fils gauche.' : 
                'Rotation Droite : A devient la racine, P devient son fils droit.'
            }
      </div>
    </div>
  );
};