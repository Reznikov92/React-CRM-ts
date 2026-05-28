import { useNavigate } from 'react-router-dom'
import './style.css'
import { useState } from 'react'
import { login } from '../../services/api'



interface LoginProps{
    setIsAuth: (isAuth:boolean)=>void
}

export default function Login(props:LoginProps) {
    const {setIsAuth} = props
    const navigate = useNavigate()


    const [error,setError] = useState('')
    const [loading,setLoading] = useState(false)
    const [userData,setUserData] = useState({
        login: '',
        password: ''
        
    })

    function chengeUserData (event:React.ChangeEvent <HTMLInputElement>){
        const {name,value} = event.target

        setError('')

        setUserData((prev)=>({...prev,[name]:value}))
    }

    async function submit(event:React.FormEvent<HTMLFormElement>){
        event.preventDefault()
        try {
            if(!userData.login || !userData.password){
                throw new Error('Заполните все поля')
            }
            setLoading(true)
            const res = await login(userData)
            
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
    
   
    return (
        <form className='form' onSubmit={submit
        } >
            <h1>Create an account</h1>
            <span className='error'>{error}</span>
            <p>Plese create an account to continue using our service</p>
            <div className="main">
                

                <div className="field">
                    <label htmlFor="login">Email address</label><br />
                    <input id='login' name='login' type="login" placeholder='markclarke@gmail.com'  onChange={chengeUserData}/>

                </div>

                <div className="field">
                    <label htmlFor="password">Password</label><br />
                    <input id='password' name='password' type="password" placeholder='******'  onChange={chengeUserData}/>

                </div>
                
            </div>

            <button disabled={loading} style={{opacity:loading?0.5:1}} type='submit'>{loading?'Loading...':'Create an account'}</button>
        </form>
    )
}




