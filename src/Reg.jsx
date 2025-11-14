import "./Reg.css"
import rectangle from "./rectangle.png"
function Reg() {
    return (
        <div className="blackp">
            <div className="inputCont">
                <input className="inp1" placeholder="Full Name" type="text" /><br />
                <input className="inp2" placeholder="Email" type="email" />
                <input className="inp2" placeholder="Phone Number" type="tel" /><br />
                <input className="inp3" placeholder="Message" type="text" /><br /><br /><br />
                <button className="btn1">Get a Consultation</button>
            </div>
            <img src={rectangle} alt="" />
        </div>
    )
}
export default Reg