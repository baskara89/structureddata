export type FileEntry={id:number;name:string;folder:boolean;expanded:boolean;children:FileEntry[];parent:FileEntry|null};
export class FileExplorer{
 private nextId=1;
 readonly root:FileEntry={id:0,name:'Kampus',folder:true,expanded:true,children:[],parent:null};
 constructor(){const docs=this.add(this.root.id,'Dokumen',true);this.add(docs.id,'Silabus.pdf',false);const project=this.add(this.root.id,'Proyek',true);this.add(project.id,'Visualizer.tsx',false);this.add(this.root.id,'Referensi',true);}
 find(id:number,node=this.root):FileEntry|null{if(node.id===id)return node;for(const child of node.children){const result=this.find(id,child);if(result)return result;}return null;}
 add(parentId:number,name:string,folder=false){const parent=this.find(parentId);const cleaned=name.trim();if(!parent||!parent.folder)throw new Error('Pilih folder tujuan yang tersedia.');if(!cleaned)throw new Error('Nama file atau folder wajib diisi.');const entry:FileEntry={id:this.nextId++,name:cleaned,folder,expanded:true,children:[],parent};parent.children.push(entry);return entry;}
 remove(id:number){const entry=this.find(id);if(!entry?.parent)throw new Error('Akar explorer tidak dapat dihapus.');entry.parent.children=entry.parent.children.filter(child=>child.id!==id);}
 toggle(id:number){const entry=this.find(id);if(!entry?.folder)throw new Error('Hanya folder yang dapat dibuka atau ditutup.');entry.expanded=!entry.expanded;}
 visible(){const result:{entry:FileEntry;depth:number}[]=[];const walk=(node:FileEntry,depth:number)=>{result.push({entry:node,depth});if(node.folder&&node.expanded)node.children.forEach(child=>walk(child,depth+1));};walk(this.root,0);return result;}
}
