import "./Nav.css"
import logo from "./logo.png"
function Nav() {
    return (
        <nav>
            <img src={logo} alt="" />
            <div className="nav5">
                <h2>About</h2>
                <h2>Team</h2>
                <h2>Blog</h2>
                <h2>Products</h2>
                <h2>Contacts</h2>
            </div>
            <div>
                <button>Sign in</button>
                <a href="">ru</a>
            </div>
        </nav>
    )
}
export default Nav
