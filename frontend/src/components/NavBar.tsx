import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import {useNavigate} from "react-router-dom";
import {NavDropdown} from "react-bootstrap";
import type {CSSProperties} from "react";
import logo from "../../public/libseek-logo-horizontal-color.svg"
import useAuth from "../auth/useAuth.ts";

function NavBar()
{
    const navigate = useNavigate();
    const {logout} = useAuth();

    async function handleLogout(): Promise<void>
    {
        await logout();
        navigate("", {replace: true})
    }

    return (
        <Navbar expand="false" style={{
                                    background: "rgba(248, 246, 240, 0.6)",
                                    backdropFilter: "blur(12px)",
                                    WebkitBackdropFilter: "blur(12px)",
                                    borderBottom: "1px solid rgba(230, 233, 242, 1)",}}
                className="py-3">
            <Container>
                <Navbar.Brand onClick={() => {navigate("")}}
                              className="d-flex align-items-center p-0 m-0"
                              style={{cursor: "pointer"}}>
                    <img alt="libseek" src={logo} style={{width: "120px", height: "auto"}}/>
                </Navbar.Brand>
                <NavDropdown title="Settings" id="basic-nav-dropdown" style={{paddingTop: 0, paddingBottom: 0}}>
                    <NavDropdown.Item onClick={() => navigate("/")}>Login</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => navigate("/about")}>About</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleLogout()} id={"logout-button"}>Logout</NavDropdown.Item>
                </NavDropdown>
            </Container>
        </Navbar>
    );
}

export default NavBar;