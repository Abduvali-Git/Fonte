import "./Team.css"
import img1 from "./1.png"
import img2 from "./2.png"
import img3 from "./3.png"
import img4 from "./4.jpg"
import img5 from "./5.jpg"
import img6 from "./6.jpg"

function Team() {
    return (
        <div className="teamp">
            <h1>Our Team</h1><br />
            <h3>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eligendi exercitationem <br />
                voluptate harum modi assumenda, optio illum, natus placeat ut obcaecati ipsum <br />
                perferendis ducimus, deserunt tempora culpa blanditiis quas laudantium <br />
                dolor. Similique aspernatur corporis deleniti. Ratione.</h3><br /><br />
            <div className="teamFlex">
                <div>
                    <img src={img1} alt="" /><br />
                    <b>ERJAN MUSIN</b>
                    <h3>CEO</h3>
                </div>

                <div>
                    <img src={img2} alt="" /><br />
                    <b>OLJAS UKENOV</b>
                    <h3>CEO</h3>
                </div>

                <div>
                    <img src={img3} alt="" /><br />
                    <b>BRODYAGA XASANOV</b>
                    <h3>CEO</h3>
                </div>

                <div>
                    <img src={img4} alt="" /><br />
                    <b>EsedNode Muxaev</b>
                    <h3>CEO</h3>
                </div>

                <div>
                    <img src={img5} alt="" /><br />
                    <b>Dominik Toretto</b>
                    <h3>CEO</h3>
                </div>

                <div>
                    <img src={img6} alt="" /><br />
                    <b>Alisher Xujanov</b>
                    <h3>CEO</h3>
                </div>
            </div>
        </div>
    )
}
export default Team