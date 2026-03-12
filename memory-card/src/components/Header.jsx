export default function Header({score, best}){

    return(
        <>
        <div className="head">
            <div className="header">
                <h1>Pokemon Memory Game</h1>
                <p>Get points by clicking on an image but don't click on any more than once!</p>
                </div>
                <div className="score">
                    <p>Score: {score} </p>
                    <p>Best Score: {best} </p>
                </div>
            
        </div>
        
        </>

    )
}