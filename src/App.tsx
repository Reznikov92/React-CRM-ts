
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Browse from './components/Modals/Browse/Browse'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import Exit from './components/Modals/Exit/Exit'
import NewCard from './components/Modals/NewCard/NewCard'
import NotFound from './components/NotFound/NotFound'
import { useEffect, useState } from 'react'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import { getTasks } from './services/api'


function App() {
	const [isAuth,setIsAuth] = useState(!!localStorage.getItem('token') ) 
	const [tasks,setTasks] = useState([])
	useEffect( () => { getTasks().then(body => setTasks(body.tasks))}, [] )
	return (
		<div className="wrapper">
			
			<Routes>
				<Route element={<ProtectedRoute isAuth={isAuth}/>}>
				<Route path='/' element={<Main cardsInfo={tasks}/>}>
					<Route path='browse/:id' element={<Browse />} />
					<Route path='exit' element={<Exit setIsAuth={setIsAuth}/>} />
					<Route path='newcard' element={<NewCard />} />
				</Route >
				</Route>
				<Route path='/login' element={<Login setIsAuth={setIsAuth}/>} />
				<Route path='/register' element={<Register setIsAuth={setIsAuth}/>} />
				<Route path='*' element={<NotFound />} />

			</Routes>


		</div>
	)
}

export default App
