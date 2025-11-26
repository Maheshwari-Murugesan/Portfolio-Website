
import About from "./About"
import Contact from "./Contact"
import Footer from "./Footer"
import Hero from "./Hero"
import MyWork from "./MyWork"
import Navbar from "./Navbar"
import Services from "./Services"


const App=()=>{
    return(
        <div>
         <Navbar/>
         <Hero/>
         <About/>
         <Services/> 
         <MyWork/>       
         <Contact/>
         <Footer/>
        </div>
    )
}

export default App