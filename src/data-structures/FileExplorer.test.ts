import { describe, expect, it } from 'vitest';
import { FileExplorer } from './FileExplorer';

describe('FileExplorer',()=>{it('adds and removes entries under a folder',()=>{const tree=new FileExplorer(),project=tree.root.children.find(x=>x.name==='Proyek')!;const added=tree.add(project.id,'README.md');expect(tree.visible().some(x=>x.entry.id===added.id)).toBe(true);tree.remove(added.id);expect(tree.find(added.id)).toBeNull();});it('expands and collapses a general tree folder',()=>{const tree=new FileExplorer(),docs=tree.root.children.find(x=>x.name==='Dokumen')!;const before=tree.visible().length;tree.toggle(docs.id);expect(tree.visible().length).toBe(before-1);tree.toggle(docs.id);expect(tree.visible().length).toBe(before);});});
