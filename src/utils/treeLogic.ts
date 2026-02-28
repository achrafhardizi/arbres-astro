export class TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  id: string; // Unique ID for React keys
  color?: 'red' | 'black'; // For Red-Black trees

  constructor(value: number, color: 'red' | 'black' = 'black') {
    this.value = value;
    this.left = null;
    this.right = null;
    this.id = Math.random().toString(36).substr(2, 9);
    this.color = color;
  }
}

// Helper to calculate tree properties
export const getTreeStats = (root: TreeNode | null) => {
  if (!root) return { height: -1, nodes: 0, leaves: 0, maxDegree: 0 };

  const height = (node: TreeNode | null): number => {
    if (!node) return -1;
    return 1 + Math.max(height(node.left), height(node.right));
  };

  const countNodes = (node: TreeNode | null): number => {
    if (!node) return 0;
    return 1 + countNodes(node.left) + countNodes(node.right);
  };

  const countLeaves = (node: TreeNode | null): number => {
    if (!node) return 0;
    if (!node.left && !node.right) return 1;
    return countLeaves(node.left) + countLeaves(node.right);
  };

  const maxDegree = (node: TreeNode | null): number => {
    if (!node) return 0;
    let degree = 0;
    if (node.left) degree++;
    if (node.right) degree++;
    return Math.max(degree, maxDegree(node.left), maxDegree(node.right));
  };

  return {
    height: height(root),
    nodes: countNodes(root),
    leaves: countLeaves(root),
    maxDegree: maxDegree(root)
  };
};

// BST Insertion
export const insertBST = (root: TreeNode | null, value: number): TreeNode => {
  if (!root) return new TreeNode(value);
  
  if (value < root.value) {
    root.left = insertBST(root.left, value);
  } else if (value > root.value) {
    root.right = insertBST(root.right, value);
  }
  return root; // Value exists, ignore or handle duplicates
};

// BST Search
export const searchBST = (root: TreeNode | null, value: number): TreeNode | null => {
  if (!root || root.value === value) return root;
  if (value < root.value) return searchBST(root.left, value);
  return searchBST(root.right, value);
};

// BST Find Min
export const findMin = (node: TreeNode): TreeNode => {
  let current = node;
  while (current.left) current = current.left;
  return current;
};

// BST Deletion
export const deleteBST = (root: TreeNode | null, value: number): TreeNode | null => {
  if (!root) return null;

  if (value < root.value) {
    root.left = deleteBST(root.left, value);
  } else if (value > root.value) {
    root.right = deleteBST(root.right, value);
  } else {
    // Node found
    if (!root.left && !root.right) return null;
    if (!root.left) return root.right;
    if (!root.right) return root.left;

    // Two children
    const successor = findMin(root.right);
    root.value = successor.value;
    root.right = deleteBST(root.right, successor.value);
  }
  return root;
};
