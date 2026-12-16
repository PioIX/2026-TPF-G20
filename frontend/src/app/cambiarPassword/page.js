"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from '../cambiarPassword/page.module.css'

export default function CambiarPassword() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [passwordNueva, setPasswordNueva] = useState("")
  const [error, setError] = useState("")

  async function cambiar() {
    if (email === "" || passwordNueva === "") {
      setError("Por favor, completá los dos campos.")
      return 
    }

    try {
      const respuesta = await fetch("http://localhost:4000/cambiarPassword", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          passwordNueva: passwordNueva
        })
      })

      const data = await respuesta.json()

      
      if (data.cambioExitoso) {
        alert("Contraseña cambiada con éxito.")
        router.push("/login")
      } else {
        
        setError(data.mensaje)
      }
    } catch (e) {
      setError("No se pudo conectar con el servidor.")
    }
  }

  return (
    <div className={styles.fondo}>
      <div className={styles.tarjeta}>
        <h1 className={styles.titulo}>Cambiar contraseña</h1>
        
        <input
          className={styles.input}
          type="email"
          placeholder="Ingresá tu correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className={styles.input}
          type="text" 
          placeholder="Ingresá la contraseña nueva"
          value={passwordNueva}
          onChange={(e) => setPasswordNueva(e.target.value)}
        />
        <button className={styles.boton} onClick={cambiar}>
          Guardar contraseña
        </button>
        <p className={styles.subtitulo}>
          Ahora ve al <Link href="/login" className={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  )
}