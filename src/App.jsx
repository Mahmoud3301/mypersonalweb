import React from 'react'
import Home from './components/home/Home'
import Nav from './components/nav/Nav'
import About from './components/about/About'
import Contact from './components/contact/Contact'
import Skills from './components/skills/Skills'
import Projects from './components/projects/Projects'
import Papers from './components/papers/Papers'
import Footer from './components/footer/Footer'
import Services from './components/services/Services'

function App() {
  return (
    <>
      <Home />       {/* الصفحة الرئيسية */}
      <Nav />        {/* شريط التنقل */}
      <About />      {/* نبذة عنك */}
      <Skills />     {/* المهارات */}
      <Services />   {/* الخدمات */}
      <Projects />   {/* المشاريع */}
      <Papers />     {/* الأوراق البحثية والجوائز */}
      <Contact />    {/* قسم التواصل */}
      <Footer />     {/* نهاية الصفحة */}
    </>
  )
}

export default App
