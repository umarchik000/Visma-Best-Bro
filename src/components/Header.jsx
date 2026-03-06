import {Link, NavLink} from "react-router-dom"

export default function Header() {
    return (
        <>
            <header>
                <div className="container">
                    <div className="header-wrapper">
                        <img className="Visma" src="/src/assets/icons/Visma.svg" alt="" />
                        <ul>
                            <li>
                                <NavLink to="/" >О компании</NavLink>
                            </li>
                            <li>
                                <NavLink to="/New" >Новости</NavLink>
                            </li>
                           <li>
                                <NavLink to="/Report" >Запросы</NavLink>
                            </li>
                        </ul>
                        <div className="header-search">
                            <img src="/src/assets/icons/Header-Search.svg" alt="" />
                            <input type="text" />
                        </div>
                        <div className="toLanguage">
                            <h1>Ru</h1>
                            <img src="/src/assets/icons/Turn.svg" alt="" />
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}