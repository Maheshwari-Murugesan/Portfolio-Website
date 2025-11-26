import './About.css'
import theme_pattern from './assets/theme_pattern.svg'
import about_profile from './assets/about_profile.svg'

const About=()=>{
    return(
        <div id='about' className='about'>
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_pattern} alt=""/>
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={about_profile} alt=""/>
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>I'm a fresher, I will improve my skills and bring great success.</p>
                        <p>My passion for frontend development and I'm a Java full stack developer.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                        <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}}/></div>
                        <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}}/></div>
                        <div className="about-skill"><p>BootStrap</p><hr style={{width:"50%"}}/></div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>0+</h1>
                    <p>FRESHER</p>
                </div>
                <hr/>
                <div className="about-achievement">
                    <h1>2+</h1>
                    <p>PROJECTS  COMPLETED</p>
                </div>
                
            </div>

        </div>
    )
}

export default About