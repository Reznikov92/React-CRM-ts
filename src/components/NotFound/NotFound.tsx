import { Link } from "react-router-dom";

export default function NotFound(){
    return(
        <div>
            <p>Страница не найдена</p>
            <Link to='/'>На главную</Link>
        </div>
    )
}