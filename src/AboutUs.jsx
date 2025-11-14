import "./AboutUs.css"
import about from "./about.png"
import doc from "./doc.png"
function AboutUs() {
    return (
        <div className="sp">
            <h1>About Us</h1><br />
            <div className="mainAbout">
                <img className="Aboutimg" src={about} alt="" />
                <div>
                    <i>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reiciendis totam <br />
                        quisquam culpa. Deserunt perferendis nobis expedita ea assumenda quod architecto, <br />
                        quae sed?ƒ
                        <br />
                        <br />
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta obcaecati iste excepturi dicta est <br />
                        sapiente commodi dolor aspernatur eos fuga impedit dolore et ducimus, <br />
                        aliquid nam deserunt, nostrum odit repellat facere eius deleniti? Earum, <br />
                        eum praesentium expedita dolorum nam corporis nisi error?
                        <br />
                        <br />
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reiciendis totam <br />
                        quisquam culpa. Deserunt perferendis nobis expedita ea assumenda quod architecto, <br />
                        quae sed?ƒ
                    </i><br /><br />
                    <button className="btn"><img className="doc" src={doc} alt="" />Licenses</button>
                </div>
            </div><br /><br /><br />
            <div className="solidcont">
                <div className="doublecont">
                    <div className="stick"></div>
                    <div className="circle"></div>
                </div>
                <div className="doublecont">
                    <div className="stick"></div>
                    <div className="circle"></div>
                </div>
            </div>
        </div>

    )
}
export default AboutUs