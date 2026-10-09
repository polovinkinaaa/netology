import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header__title">Кинопоиск</div>
      <nav className="header__menu">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "menu__item menu__item-active" : "menu__item"
          }
        >
          Поиск
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive ? "menu__item menu__item-active" : "menu__item"
          }
        >
          Избранное
        </NavLink>
      </nav>
    </div>
  );
};
export default Header;
