import styles from './AccountItem.module.css'
import { NavLink } from "react-router-dom";

function AccountItem({ name, email, avatar }) {

    return (
        <NavLink to={"/"} style={{textDecoration: "none"}} activeClassName="active">
            <li className={styles["account"]}>
                <div className={styles["avatar"]}>
                    {avatar ? (
                        <img src={avatar} alt={`${name} avatar`} />
                    ) : (
                        <div className={styles["avatar-placeholder"]}>
                            {name.charAt(0).toUpperCase()}
                        </div>
                    )}
                </div>
                <div className={styles["info"]}>
                    <span className={styles["name"]}>{name}</span>
                    <span className={styles["email"]}>{email}</span>
                </div>
            </li>
        </NavLink>
    );
}

export default AccountItem;