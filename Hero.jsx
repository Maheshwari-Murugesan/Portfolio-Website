import './Hero.css'
import profile_img from './assets/profile_img.svg'
const Hero=()=>{
    return(
        <div id='home' className='hero'>
            <img src={profile_img} alt=""/>
            <h1><span>I'm Maheshwari,</span> Frontend Developer.</h1>
            <p>I am a frontend developer, I will improve my skills and hardworking.</p>
            <div className="hero-action">
                <div className="hero-connect">Connect with Me</div>
                <div className="hero-resume">My resume</div>
            </div>
        </div>
    )
}

export default Hero