import "./Values.css"
import bag from "./bag.png"
import diamond from "./diamond.png"
import graph from "./graph.png"
import handshake from "./handshake.png"

function Values() {
    return (
        <div className="griddy">
            <div className="four">

                <div className="innerFlex">
                    <img src={diamond} alt="" />
                    <div>
                        <h1>Stability</h1><br />
                        <i>Lorem ipsum dolor <br />
                            sit amet consectetur adipisicing <br />
                            elit. Facere, voluptatibus veritatis!</i>
                    </div>
                </div>

                <div className="innerFlex">
                    <img src={graph} alt="" />
                    <div>
                        <h1>Durability</h1><br />
                        <i>Lorem ipsum dolor sit <br />
                            amet consectetur adipisicing elit. Autem, aut beatae. <br />
                            Eos facilis nihil, <br />
                            non voluptas sed obcaecati <br />
                            doloribus, temporibus, consectetur reprehenderit officia <br />
                            quam nostrum ducimus?</i>
                    </div>
                </div>

                <div className="innerFlex">
                    <img src={bag} alt="" />
                    <div>
                        <h1>Team</h1><br />
                        <i>Lorem ipsum, dolor sit amet <br />
                            consectetur adipisicing elit. Harum <br />
                            facilis quos expedita minima laudantium vitae saepe <br />
                            numquam vel voluptas quia repellendus <br />
                            sed velit, itaque esse consequuntur <br />
                            ipsam odit! Eaque nostrum <br />
                            eum quis laboriosam? Repellendus, <br />
                            nisi.</i>
                    </div>
                </div>

                <div className="innerFlex">
                    <img src={handshake} alt="" />
                    <div>
                        <h1>Reputation</h1><br />
                        <i>Lorem ipsum dolor sit amet <br />
                            consectetur adipisicing elit. Sequi <br />
                            quis assumenda laudantium. Dignissimos <br />
                            eius facilis soluta nulla <br />
                            recusandae reprehenderit quas <br />
                            excepturi. Facilis optio <br />
                            nihil explicabo recusandae non <br />
                            ipsum illum adipisci ad <br />
                            laborum eligendi.</i>
                    </div>
                </div>

            </div><br /><br /><br /><br />
            <div className="solidcont2">
                <div className="doublecont2">
                    <div className="stick2"></div>
                    <div className="circle2"></div>
                </div>
                <div className="doublecont">
                    <div className="stick2"></div>
                    <div className="circle2"></div>
                </div>
            </div>
        </div>
    )
}
export default Values