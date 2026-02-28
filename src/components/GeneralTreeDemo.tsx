import React, { useState } from 'react';

interface SimpleNode {
  val: number;
  left?: SimpleNode;
  right?: SimpleNode;
}

interface NodeData {
    val: number;
    x: number;
    y: number;
    depth: number;
    height: number;
}

export const GeneralTreeDemo: React.FC = () => {
  const [mode, setMode] = useState<'types' | 'metrics'>('types');
  const [treeType, setTreeType] = useState<'simple' | 'complete' | 'degenerate'>('simple');
  const [hoveredNode, setHoveredNode] = useState<NodeData | null>(null);

  const trees: Record<string, SimpleNode> = {
    simple: { val: 1, left: { val: 2, left: { val: 4 }, right: { val: 5 } }, right: { val: 3 } },
    complete: { val: 1, left: { val: 2, left: { val: 4 }, right: { val: 5 } }, right: { val: 3, left: { val: 6 }, right: { val: 7 } } },
    degenerate: { val: 1, right: { val: 2, right: { val: 3, right: { val: 4 } } } }
  };

  const getNodeHeight = (node: SimpleNode | undefined): number => {
    if (!node) return -1;
    return 1 + Math.max(getNodeHeight(node.left), getNodeHeight(node.right));
  };

  const nodes: NodeData[] = [];
  const edges: {x1: number, y1: number, x2: number, y2: number}[] = [];

  const processTree = (node: SimpleNode, x: number, y: number, offset: number, depth: number) => {
    const height = getNodeHeight(node);
    nodes.push({ val: node.val, x, y, depth, height });

    if (node.left) {
        edges.push({ x1: x, y1: y, x2: x - offset, y2: y + 60 });
        processTree(node.left, x - offset, y + 60, offset / 2, depth + 1);
    }
    if (node.right) {
        edges.push({ x1: x, y1: y, x2: x + offset, y2: y + 60 });
        processTree(node.right, x + offset, y + 60, offset / 2, depth + 1);
    }
  };

  processTree(trees[mode === 'metrics' ? 'simple' : treeType], 200, 40, 80, 0);

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <div className="flex gap-2">
            <button onClick={() => setMode('types')} className={`px-3 py-1 text-sm rounded ${mode === 'types' ? 'bg-primary text-white' : 'bg-gray-100'}`}>Types d'arbres</button>
            <button onClick={() => setMode('metrics')} className={`px-3 py-1 text-sm rounded ${mode === 'metrics' ? 'bg-primary text-white' : 'bg-gray-100'}`}>Hauteur vs Profondeur</button>
        </div>
      </div>

      {mode === 'types' && (
        <div className="flex gap-2 mb-4 justify-center">
          <button onClick={() => setTreeType('simple')} className={`px-4 py-2 rounded ${treeType === 'simple' ? 'bg-accent text-white' : 'bg-gray-200'}`}>Arbre Simple</button>
          <button onClick={() => setTreeType('complete')} className={`px-4 py-2 rounded ${treeType === 'complete' ? 'bg-accent text-white' : 'bg-gray-200'}`}>Arbre Complet</button>
          <button onClick={() => setTreeType('degenerate')} className={`px-4 py-2 rounded ${treeType === 'degenerate' ? 'bg-accent text-white' : 'bg-gray-200'}`}>Arbre Dégénéré</button>
        </div>
      )}

      {mode === 'metrics' && (
        <div className="mb-4 text-center text-sm text-gray-600 bg-blue-50 p-2 rounded">
          Survolez un nœud pour voir sa <strong>Profondeur</strong> (distance racine) et sa <strong>Hauteur</strong> (distance feuille).
        </div>
      )}

      <div className="bg-gray-50 border rounded h-[350px] relative overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 400 300">
          {/* 1. Draw Edges */}
          {edges.map((e, i) => (
              <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#2c3e50" strokeWidth="2" />
          ))}

          {/* 2. Draw Nodes */}
          {nodes.map((n) => (
              <g key={n.val}>
                <circle 
                    cx={n.x} cy={n.y} r="18" 
                    fill={hoveredNode?.val === n.val ? "#f39c12" : "#3498db"} 
                    stroke="#2c3e50" strokeWidth="2"
                    onMouseEnter={() => setHoveredNode(n)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="cursor-pointer transition-colors duration-200"
                />
                <text x={n.x} y={n.y + 5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" pointerEvents="none">{n.val}</text>
              </g>
          ))}

          {/* 3. Draw Tooltip last (on top) */}
          {mode === 'metrics' && hoveredNode && (
            <g pointerEvents="none">
                <rect 
                    x={hoveredNode.x + 20} y={hoveredNode.y - 40} 
                    width="100" height="50" rx="4" 
                    fill="#2c3e50" fillOpacity="0.9"
                />
                <text x={hoveredNode.x + 30} y={hoveredNode.y - 23} fontSize="11" fill="white" fontWeight="bold">Profondeur: {hoveredNode.depth}</text>
                <text x={hoveredNode.x + 30} y={hoveredNode.y - 8} fontSize="11" fill="white" fontWeight="bold">Hauteur: {hoveredNode.height}</text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};