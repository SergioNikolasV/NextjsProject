"use client";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


export default function Home() {

  {/*Mensaje boton1*/}
  const [message, setMessage] = useState("");
  {/*Contador boton1*/}
  const [count, setCount] = useState<number>(0);
  {/*Logica boton1*/}
  const handleClick = () => {
    const newCount = count + 1;
    setCount(newCount);
    setMessage(`Haz presionado un boton Shadnc/ui ${newCount} veces.`);
    setMessage2(``);
  };

  {/*Mensaje boton2*/}
  const [message2, setMessage2] = useState("");
  {/*Contador boton2*/}
  const [count2, setCount2] = useState<number>(0);
  {/*Logica boton2*/}
  const handleClick2 = () => {
    const newCount2 = count2 + 1;
    setCount2(newCount2);
    setMessage2(`Haz presionado un boton REACT ${newCount2} veces.`);
    setMessage(``);
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 bg-slate-900 text-white">
      <main className="row-start-2 flex flex-col items-center gap-8">

        {/*Texto principal */}
        <h1 className="text-5xl font-bold text-cyan-400 text-center">
          ¡Hola, Briki! Soy Sergio Vanegas
        </h1>
        {/*Texto secundario */}
        <p className="text-lg text-slate-300 text-center">
          Construyendo mi primer componente con Next.js, React y Tailwind.
        </p>
        <div className="flex gap-4">
          {/*Primer Boton*/}
          <Button onClick={handleClick}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold">
            Este boton es hecho con shadcn,
            Clics: {count}
          </Button>

          {/*Segundo Boton*/}
          <button 
          onClick={handleClick2}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            Este boton es hecho con React y Tailwind, 
            Clicks: {count2}
          </button>
        </div>

        {/*Mostrar mensajes si no estan vacios*/}
        {message && (
          <p className="mt-4 text-center text-green-400 bg-green-900/50 p-4 rounded-lg">
            {message}
          </p>  
        )}
        {message2 && (
          <p className="mt-4 text-center text-green-400 bg-green-900/50 p-4 rounded-lg">
            {message2}
          </p>  
        )}

        {/*Mostrar mensajes con Alert*/}
        {message && (
          <Alert>
            <AlertTitle>¡Éxito!</AlertTitle>
            <AlertDescription>
              {message}
            </AlertDescription>
          </Alert>
        )}
        
        {message2 && (
          <Alert variant="destructive">
            <AlertTitle>¡Alerta!</AlertTitle>
            <AlertDescription>
              {message2}
            </AlertDescription>
          </Alert>
        )}

      </main>
    </div>
  );
}