import React from 'react'
import Header from './Header'
import About from './About'
import Skills from './Skills'
import Certification from './Certification'
import Contact from './Contact'
import Qualification from './Qualification'

function App() {
  return (
    <div>
      <div className="profile-box">
  <img src='data:image/jpeg;base64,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' className="img" alt="snigdha" />

  <div className="profile-details">
    <h1><b>Snigdha</b></h1>
    <h2>Birth: 15 August 2007</h2>
  </div>
</div>
      <Header />
      <About />
      <Qualification />
      <Certification />
      <Skills />
      <Contact />

      <footer><p style={{fontSize:"25px" , textAlign:"center" , background:"yellow"
      , margin:"5px" , padding:"10px"
    }}><b>© 2026 All Rights Reserved | Built with passion and code</b></p></footer>

      
    </div>
  )
}

export default App
