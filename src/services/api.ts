import axios from "axios";

interface RegisterUserData{
"login": string;
  "name": string;
  "password": string;
}

interface LoginUserData{
    "login": string;
  "password": string; 
}

export interface NewTask{
  "title": string;
    "topic": string;
    "status": string;
    "description": string;
    "date": string;
}

const baseUrl = 'https://wedev-api.sky.pro/api/';

const userAxios = axios.create({baseURL:`${baseUrl}user`,headers: {'Content-Type':'text/javascript'}})
const token = localStorage.getItem('token')
const tasksAxios = axios.create({baseURL:`${baseUrl}kanban`,headers: {'Content-Type':'text/javascript',Authorization:`Bearer ${token}`}})


 export async function register(userData:RegisterUserData){
    const res = await userAxios.post('/', userData)

    return res.data
}



export async function login(userData:LoginUserData) {
    const res = await userAxios.post('/login', userData)

    return res.data
}


export async function getTasks() {
  const res = await tasksAxios.get('/')

  return res.data
}

export async function getTasksId(id:string) {
  const res = await tasksAxios.get(`/${id}`)

  return res.data
}

export async function addNewTask(task:Partial<NewTask>) {
   await tasksAxios.post('/',task)
}

export async function editTasksId(id:string,task:Partial<NewTask>) {
  await tasksAxios.put(`/${id}`,task)
}

export async function deleteTasksId(id:string) {
  await tasksAxios.delete(`/${id}`)
}