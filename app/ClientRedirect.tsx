'use client';
import {useEffect} from 'react';
export default function ClientRedirect({to}:{to:string}){useEffect(()=>{window.location.replace(to)},[to]);return <main className="wrap"><p><a href={to}>Continue</a></p></main>}
