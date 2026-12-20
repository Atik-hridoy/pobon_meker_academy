import {useEffect,useState} from 'react';
const current=()=>location.hash.replace(/^#\/?/,'') || 'welcome';
export function useRoute(){
 const [route,setRoute]=useState(current);
 useEffect(()=>{ const update=()=>{setRoute(current()); window.scrollTo(0,0)}; window.addEventListener('hashchange',update); return()=>window.removeEventListener('hashchange',update); },[]);
 return route;
}
