import { Link } from "react-router"

export const NavBar = () => {
    return (
        <>
            <ul>
                <li><Link to="/">Calcular hora da saida</Link></li>
                <li><Link to="/hora_entrada">Calcular hora da entrada</Link></li>
            </ul>
        </>
    )
}