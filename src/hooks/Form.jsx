import React from 'react'
import { useState } from 'react'
const Form = () => {
    const[form , setForm] = useState({
        name : "",
        email : "",
        age : "",
        department : ""
    })
    const handleSubmit = (e) =>{
        e.preventDefault()
        console.log(form)
    }
    const handleChange = (e) =>{
        const {name , value} = e.target;
        setForm((prev) => ({
            ...prev,
            [name] : value
        }))
    }
    
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text"  name = "name" placeholder='Username' value= {form.name} onChange = {handleChange} required/>
            <input type="email" name = "email" placeholder='abc@gmail.com' value= {form.email} onChange = {handleChange}  required />
            <input type="number" name = "age" placeholder='Your age'  value= {form.age} onChange = {handleChange} />
            <input type="text" name = "department" placeholder='Your department' value= {form.department} onChange = {handleChange} required/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  ) 
}

export default Form