export class FixedArray {
  values: number[]; constructor(public capacity = 10, values = [10, 20, 30, 40, 50]) { this.values = [...values]; this.check(); }
  private check() { if (!Number.isInteger(this.capacity) || this.capacity < 1 || this.values.length > this.capacity) throw new Error('Kapasitas tidak valid atau data melebihi kapasitas.'); }
  insert(i: number, v: number) { if (this.values.length >= this.capacity) throw new Error('Array penuh.'); if (!Number.isInteger(i) || i < 0 || i > this.values.length) throw new Error('Indeks harus 0 sampai panjang array.'); this.values.splice(i, 0, v); }
  remove(i: number) { if (!Number.isInteger(i) || i < 0 || i >= this.values.length) throw new Error('Indeks tidak valid.'); return this.values.splice(i, 1)[0]!; }
  set(i: number, v: number) { if (!Number.isInteger(i) || i < 0 || i >= this.values.length) throw new Error('Indeks tidak valid.'); this.values[i] = v; }
  search(v: number) { return this.values.indexOf(v); }
}
export class ListNode { next: ListNode | null = null; prev: ListNode | null = null; constructor(public value: number) {} }
export class LinkedList {
  head: ListNode | null = null; tail: ListNode | null = null; size = 0;
  constructor(public doubly = false) {}
  insert(i: number, value: number) { if (!Number.isInteger(i) || i < 0 || i > this.size) throw new Error('Indeks tidak valid.'); const n = new ListNode(value); if (!this.head) this.head = this.tail = n; else if (i === 0) { n.next = this.head; if (this.doubly) this.head.prev = n; this.head = n; } else if (i === this.size) { n.prev = this.doubly ? this.tail : null; this.tail!.next = n; this.tail = n; } else { const at = this.node(i), previous = this.node(i - 1); n.next = at; n.prev = this.doubly ? previous : null; previous.next = n; if (this.doubly) at.prev = n; } this.size++; }
  private node(i: number) { let n = this.head; for (let k = 0; k < i && n; k++) n = n.next; if (!n) throw new Error('Indeks tidak valid.'); return n; }
  remove(i: number) { const n = this.node(i); if (n.prev) n.prev.next = n.next; else this.head = n.next; if (n.next) n.next.prev = this.doubly ? n.prev : null; else this.tail = n.prev; n.next = n.prev = null; this.size--; return n.value; }
  find(v: number) { let n = this.head, i = 0; while (n) { if (n.value === v) return i; n = n.next; i++; } return -1; }
  reverse() { if (!this.doubly) { let previous: ListNode | null = null, current = this.head; this.tail = this.head; while (current) { const next = current.next; current.next = previous; previous = current; current = next; } this.head = previous; return; } let n = this.head; [this.head, this.tail] = [this.tail, this.head]; while (n) { const next = n.next; [n.next, n.prev] = [n.prev, n.next]; n = next; } }
  toArray(backward = false) { const a: number[] = []; let n = backward ? this.tail : this.head; while (n) { a.push(n.value); n = backward ? n.prev : n.next; } return a; }
}
export class Stack<T> { private items: T[] = []; constructor(public capacity = Infinity) {} push(v: T) { if (this.items.length >= this.capacity) throw new Error('Stack penuh.'); this.items.push(v); } pop() { if (!this.items.length) throw new Error('Stack kosong (underflow).'); return this.items.pop()!; } peek() { if (!this.items.length) throw new Error('Stack kosong.'); return this.items.at(-1)!; } clear() { this.items = []; } get size() { return this.items.length; } get values() { return [...this.items]; } }
type QueueNode<T> = { value:T; next:QueueNode<T>|null };
export class Queue<T> {
  private front: QueueNode<T>|null = null; private rear: QueueNode<T>|null = null; size = 0;
  enqueue(value: T) { const n:QueueNode<T> = { value, next: null }; if (this.rear) this.rear.next = n; else this.front = n; this.rear = n; this.size++; }
  dequeue() { if (!this.front) throw new Error('Queue kosong.'); const v = this.front.value; this.front = this.front.next; if (!this.front) this.rear = null; this.size--; return v; }
  peek() { if (!this.front) throw new Error('Queue kosong.'); return this.front.value; }
  clear() { this.front = this.rear = null; this.size = 0; }
  values() { const out: T[] = []; let n = this.front; while (n) { out.push(n.value); n = n.next; } return out; }
}
export type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null; height: number };
export class SearchTree {
  root: TreeNode | null = null;
  constructor(public avl = false) {}
  private h(n: TreeNode | null): number { return n ? n.height : 0; }
  private node(v: number): TreeNode { return { value: v, left: null, right: null, height: 1 }; }
  private update(n: TreeNode) { n.height = 1 + Math.max(this.h(n.left), this.h(n.right)); return n; }
  private rotateRight(y: TreeNode): TreeNode { const x = y.left!; y.left = x.right; x.right = this.update(y); return this.update(x); }
  private rotateLeft(x: TreeNode): TreeNode { const y = x.right!; x.right = y.left; y.left = this.update(x); return this.update(y); }
  private balance(n: TreeNode): TreeNode { this.update(n); if (!this.avl) return n; const b = this.h(n.left) - this.h(n.right); if (b > 1) { if (this.h(n.left!.left) < this.h(n.left!.right)) n.left = this.rotateLeft(n.left!); return this.rotateRight(n); } if (b < -1) { if (this.h(n.right!.right) < this.h(n.right!.left)) n.right = this.rotateRight(n.right!); return this.rotateLeft(n); } return n; }
  insert(v: number) { const go = (n: TreeNode | null): TreeNode => { if (!n) return this.node(v); if (v === n.value) throw new Error('Nilai duplikat tidak diizinkan.'); if (v < n.value) n.left = go(n.left); else n.right = go(n.right); return this.balance(n); }; this.root = go(this.root); }
  delete(v: number) { const go = (n: TreeNode | null, key: number): TreeNode | null => { if (!n) return null; if (key < n.value) n.left = go(n.left,key); else if (key > n.value) n.right = go(n.right,key); else { if (!n.left) return n.right; if (!n.right) return n.left; let s = n.right; while (s.left) s = s.left; n.value = s.value; n.right = go(n.right,s.value); } return this.balance(n); }; this.root = go(this.root,v); }
  search(v: number) { let n = this.root; while (n) { if (n.value === v) return true; n = v < n.value ? n.left : n.right; } return false; }
  traverse(order: 'in' | 'pre' | 'post' = 'in') { const a: number[] = [], go = (n: TreeNode | null) => { if (!n) return; if (order === 'pre') a.push(n.value); go(n.left); if (order === 'in') a.push(n.value); go(n.right); if (order === 'post') a.push(n.value); }; go(this.root); return a; }
  count() { return this.traverse().length; }
  height() { return this.h(this.root); }
}
export type Edge = { from: string; to: string; weight: number };
export class Graph {
  vertices = new Set<string>(); edges: Edge[] = []; constructor(public directed = false, public weighted = false) {}
  addVertex(v: string) { const s = v.trim(); if (!s) throw new Error('Nama simpul wajib diisi.'); this.vertices.add(s); }
  removeVertex(v: string) { this.vertices.delete(v); this.edges = this.edges.filter(e => e.from !== v && e.to !== v); }
  addEdge(from: string, to: string, weight = 1) { if (!this.vertices.has(from) || !this.vertices.has(to)) throw new Error('Tambahkan kedua simpul terlebih dahulu.'); this.removeEdge(from,to); this.edges.push({ from, to, weight }); }
  removeEdge(from: string, to: string) { this.edges = this.edges.filter(e => !(e.from === from && e.to === to) && (this.directed || !(e.from === to && e.to === from))); }
  adjacency() { const m = new Map<string,string[]>(); this.vertices.forEach(v => m.set(v,[])); for (const e of this.edges) { m.get(e.from)!.push(e.to); if (!this.directed) m.get(e.to)!.push(e.from); } for (const a of m.values()) a.sort((x,y)=>x.localeCompare(y)); return m; }
  traverse(start: string, mode: 'bfs'|'dfs') { if (!this.vertices.has(start)) throw new Error('Simpul awal tidak ditemukan.'); const adj = this.adjacency(), visited = new Set<string>(), order: string[] = []; if (mode === 'bfs') { const queue = new Queue<string>(); queue.enqueue(start); visited.add(start); while (queue.size) { const v = queue.dequeue(); order.push(v); for (const next of adj.get(v)!) if (!visited.has(next)) { visited.add(next); queue.enqueue(next); } } } else { const stack = new Stack<string>(); stack.push(start); while (stack.size) { const v = stack.pop(); if (visited.has(v)) continue; visited.add(v); order.push(v); for (const next of [...adj.get(v)!].reverse()) if (!visited.has(next)) stack.push(next); } } return order; }
}
