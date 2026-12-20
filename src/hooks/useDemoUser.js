import {useState} from 'react';
const KEY='pabon-demo-user';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||null}catch{return null}};
const write=u=>{try{u?localStorage.setItem(KEY,JSON.stringify(u)):localStorage.removeItem(KEY)}catch{}};
export function useDemoUser(){
 const [user,setUser]=useState(read);
 const signIn=u=>{write(u);setUser(u);};
 const signOut=()=>{write(null);setUser(null);};
 return [user,signIn,signOut];
}
