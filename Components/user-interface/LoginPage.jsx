// import React from 'react'
import './LoginPage.css'

export const LoginPage = () => {
return (
    <div id="input-field">
        <h1>Welcome to Login Page</h1>
        <h3>Enter your details:</h3>
        <input class="input" type="text" placeholder='Enter your username' />
        <input class="input" type="password" placeholder='Enter your password' />
        <button>Login</button>  
    </div>
)
}