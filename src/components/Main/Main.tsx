import { Outlet } from "react-router-dom";
import type { CardsInfo } from "../Card/Card";
import Column from "../Column/Column";
import Header from "../Header/Header";


interface MainProps{
    cardsInfo:CardsInfo[]
}


export default function Main(props:MainProps) {
	const columnNames = ['без статуса', 'нужно сделать', 'в работе', 'тестирование', 'готово']
	const {cardsInfo} = props
    
    
	return (
        <>
        <Header />
		<main className="main">
			<div className="container">

				<div className="main__block">
                    {cardsInfo?(
                        <div className="main__content">
                        
						{columnNames.map((item,index) => <Column title={item} key={index} cards={cardsInfo.filter(card => card.status.toLowerCase() === item)}/>)}

					</div>
                    ):(<div>Задач нет</div>)}
					

				</div>
			</div>

            <Outlet />
		</main>
        </>


	)
}