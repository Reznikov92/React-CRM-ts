import { Link } from "react-router-dom";

export default function Header(){
	const userName = localStorage.getItem('userName')
    return(
        <header className="header">
			<div className="container">
				<div className="header__block">
					<div className="header__logo _show _light">
						<a href="" target="_self">React CRM</a>
					</div>
					<div className="header__logo _dark">
						<a href="" target="_self">React CRM</a>
					</div>
					<nav className="header__nav">
						<button className="header__btn-main-new _hover01" id="btnMainNew"><Link to='/newcard'>Создать новую задачу</Link></button>
						<a href="#user-set-target" className="header__user _hover02">{userName ? userName : 'Пользователь'}</a>
						<div className="header__pop-user-set pop-user-set" id="user-set-target">
							<a href="">x</a>
							<p className="pop-user-set__name">{userName ? userName : 'Пользователь'}</p>
							<p className="pop-user-set__mail">ivan.ivanov@gmail.com</p>
							<div className="pop-user-set__theme">
								<p>Темная тема</p>
								<input type="checkbox" className="checkbox" name="checkbox"/>
							</div>
							<button type="button" className="_hover03"><Link to='/exit'>Выйти</Link></button>
						</div>
					</nav>					
				</div>
			</div>			
		</header>

        
    )
}

