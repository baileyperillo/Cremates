//import './homepage.css'; // optional: for styling
//import amongUs from './images/amongUs';
//import character from './images/character';


const homepage = () => {
    return (
        <div className = 'homepage'>

            <h1 className = "title">Welcome to Crewmate Creator!!!</h1>
            <h2 align = "center">Create your own crew before sending them off to play</h2>
            <div>
                <img src = './src/images/amongUs.jpg' alt = "Among Us" width="600" height="300" align="center"></img>
            </div>
            <div>
                <img src = './src/images/character.png' align="center"></img>
            </div>



        </div>


    )


}

export default homepage;