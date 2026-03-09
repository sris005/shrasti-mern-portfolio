import { Link } from "react-router-dom";
import profile from "../assets/photo2.png";

function Hero(){
return(

<div className="hero-container">

<div className="hero-left">

<h1>Hi, I'm Shrasti Tiwari 👋</h1>

<h2>MERN Stack Developer</h2>

<p className="hero-para">
I build modern, responsive and scalable web applications using the MERN stack. 
I enjoy transforming ideas into real digital products that are fast, clean 
and user-friendly.
</p>

<div className="hero-buttons">
<Link to="/contact" className="primary-btn">Hire Me</Link>
<Link to="/projects" className="secondary-btn">View Projects</Link>
</div>

<div className="hero-social">

<a href="https://instagram.com/YOUR_USERNAME" target="_blank">Instagram</a>

<a href="https://github.com/sris005" target="_blank">GitHub</a>

<a href="https://linkedin.com/in/YOUR_LINKEDIN" target="_blank">LinkedIn</a>

</div>

</div>

<div className="hero-right">
<img src={profile} alt="Shrasti"/>
</div>

</div>

)
}

export default Hero