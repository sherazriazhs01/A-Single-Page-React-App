import Header from "../Header/Header"
import { FaArrowUp } from "react-icons/fa";

const Home = ()=>{

    return(
        <div className="hero-container">
        <Header />
        <div className="hero-content">
            <h1>A Frontend Developer <br />tha creates free <br />quality content</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />Doloremque doloribus quam deleniti aspernatur nobis blanditiis temporibus mollitia <br /> voluptates quia Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br /> Earum eveniet repellat alias quaerat aperiam impedit eaque eum corrupti sed odit</p>

            <button>Explore Page <FaArrowUp style={{transform:"rotate(40deg)",
            }}/> 
            </button>
        </div>

        </div>
        
    ) 

}

export default Home