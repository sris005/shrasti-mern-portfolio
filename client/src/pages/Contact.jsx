import { useState } from "react";
import axios from "axios";

function Contact(){

const [formData,setFormData]=useState({
name:"",
email:"",
message:""
})

const handleChange=(e)=>{
setFormData({...formData,[e.target.name]:e.target.value})
}

const handleSubmit=async(e)=>{
e.preventDefault()

try{
await axios.post("http://localhost:5000/api/contact",formData)
alert("Message Sent Successfully")
setFormData({name:"",email:"",message:""})
}catch(error){
alert("Error sending message")
}
}

return(

<div className="contact-container">

<div className="contact-info">

<h1>Let's Work Together</h1>

<p>
If you have a project idea, freelance opportunity, or just want to say hello,
feel free to send me a message. I would love to hear from you.
</p>

<div className="contact-details">

<p>Email : shrastitiwari@example.com</p>

<p>Location : India</p>

<p>Role : MERN Stack Developer</p>

</div>

</div>


<form className="contact-form" onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Your Name"
value={formData.name}
onChange={handleChange}
required
/>

<input
type="email"
name="email"
placeholder="Your Email"
value={formData.email}
onChange={handleChange}
required
/>

<textarea
name="message"
placeholder="Your Message"
rows="6"
value={formData.message}
onChange={handleChange}
required
/>

<button type="submit">Send Message</button>

</form>

</div>

)

}

export default Contact