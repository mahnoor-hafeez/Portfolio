import React from 'react'
import Header from './Header'
import Footer from './Footer'

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-dark-primary">
      <Header />
      <main className="relative">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout

