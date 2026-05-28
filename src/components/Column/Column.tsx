import Card, { type CardsInfo } from "../Card/Card";

interface ColumnProps{
    title:string;
    cards:CardsInfo[];
}


export default function Column(props:ColumnProps) {
    const {title,cards} = props
    return (
        <div className="main__column column">
            <div className="column__title">
                <p>{title}</p>
            </div>
            <div className="cards">
                {cards.map((item,index) => <Card cardInfo={item} key={index}/>)}
            </div>
        </div>
    )
}