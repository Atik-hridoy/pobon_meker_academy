import {useRef,useState} from 'react';
export function useCircuitBoard(){
 const ref=useRef(null), dragRef=useRef(null), history=useRef([]);
 const [parts,setParts]=useState([]),[wires,setWires]=useState([]),[mode,setMode]=useState('move'),[start,setStart]=useState(null);
 const remember=()=>history.current.push({parts,wires});
 const point=e=>{const r=ref.current.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
 const add=(name,position)=>{remember();setParts(p=>[...p,{id:crypto.randomUUID(),name,...(position||{x:40+(p.length%4)*60,y:50+(p.length%4)*45})}])};
 const drop=e=>{e.preventDefault();const name=e.dataTransfer.getData('component');if(['Resistor','Capacitor','Diode','Battery','Transistor','Switch'].includes(name))add(name,point(e))};
 const onBoardPointer=e=>{if(mode!=='wire')return;const p=point(e);if(!start)setStart(p);else{remember();setWires(w=>[...w,{...start,x2:p.x,y2:p.y}]);setStart(null)}};
 const drag=(e,p)=>{if(mode!=='move')return;e.stopPropagation();remember();const q=point(e);dragRef.current={id:p.id,dx:q.x-p.x,dy:q.y-p.y};e.currentTarget.setPointerCapture(e.pointerId)};
 const move=e=>{if(!dragRef.current)return;const q=point(e),d=dragRef.current;setParts(p=>p.map(a=>a.id===d.id?{...a,x:Math.max(0,Math.min(ref.current.clientWidth-105,q.x-d.dx)),y:Math.max(0,Math.min(ref.current.clientHeight-65,q.y-d.dy))}:a))};
 const end=()=>{dragRef.current=null};
 const clear=()=>{remember();setParts([]);setWires([]);setStart(null)};
 const undo=()=>{const last=history.current.pop();if(last){setParts(last.parts);setWires(last.wires)}setStart(null)};
 return {ref,parts,wires,mode,start,setMode:m=>{setMode(m);setStart(null)},add,drop,onBoardPointer,drag,move,end,clear,undo};
}
