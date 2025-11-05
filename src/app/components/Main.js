'use client'
import React from 'react'

function Main({ children }) {
  return (
    <main className="h-full overflow-y-auto dark:bg-dark-3">
      <div className="container grid p-6 mx-auto">{children}</div>
    </main>
  )
}

export default Main
