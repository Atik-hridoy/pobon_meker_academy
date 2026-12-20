import {useEffect,useState} from 'react';
export function useLocalList(key,initial=[]){
 const [list,setList]=useState(()=>{try{return JSON.parse(localStorage.getItem(key)) || initial}catch{return initial}});
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(list))}catch{}},[key,list]);
 return [list,setList];
}
