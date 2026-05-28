import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {  register } from "../../services/api"

interface RegisterProps {
    setIsAuth: (isAuth: boolean) => void
}

 

export default function Register(props: RegisterProps) {
    const { setIsAuth } = props
    const navigate = useNavigate()

    const [userData, setUserData] = useState({
        login: '',
        password: '',
        name: ''

    })

    const [loading,setLoading] = useState(false)
    const [error, setError] = useState('')

    console.log(userData);


   async function submit(event:React.FormEvent<HTMLFormElement>){

         event.preventDefault()
        try {
            if(!userData.login || !userData.password || !userData.name){
                throw new Error('Заполните все поля')
            }
            setLoading(true)
            const res = await register(userData)
            
            localStorage.setItem('token',res.user.token)
            localStorage.setItem('userName',res.user.name)

            setIsAuth(true)
            navigate('/')

        } catch (error:unknown) {
            if(error instanceof Error){
               setError(error.message)
            }
            
        }
        finally{
            setLoading(false)
        }
    }
    

    function chengeUserData(event: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target

        setUserData((prev) => ({ ...prev, [name]: value }))

        setError('')

    }

    

    return (

        <form className='form' onSubmit={submit} 
           
         >
            <span>{error}</span>
            <h1>Create an account</h1>
            <p>Plese create an account to continue using our service</p>
            <div className="main">
                <div className="field">
                    <label htmlFor="name"> Name</label><br />
                    <input id='name' name='name' type="text" placeholder='Mark Clarke' onChange={chengeUserData} />
                </div>

                <div className="field">
                    <label htmlFor="login">Email address</label><br />
                    <input id='login' name='login' type="login" placeholder='markclarke@gmail.com'  onChange={chengeUserData} />

                </div>

                <div className="field">
                    <label htmlFor="password">Password</label><br />
                    <input id='password' name='password' type="password" placeholder='******'  onChange={chengeUserData} />

                </div>

            </div>

            <button disabled={loading} style={{opacity:loading?0.5:1}} type='submit'>{loading?'Loading...':'Create an account'}</button>
        </form>
    )
}