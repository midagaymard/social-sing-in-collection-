import styles from './Layout.module.css';
import CustomSelect from "../helpers/CustomSelect/CustomSelect.jsx";
import {Link} from "react-router-dom";

function Layout ({ title, subtitle, children }) {
    return (
        <div className={styles["wrapper"]}>
                <div className={styles["content"]}>
                    <div className={styles["top"]}>
                        <img
                            src="/google/google-icon.svg"
                            alt="Google logo"
                        />
                        <span className={styles["text"]}>
                            Sign in with Google
                        </span>
                    </div>
                    <div className={styles["main"]}>
                        <div className={styles["title-wrapper"]}>
                            <h2 className={styles["title"]}>
                                {title}
                            </h2>
                            <span className={styles["subtitle"]}>
                                {subtitle}
                            </span>
                        </div>
                        <div className={styles["children"]}>
                            {children}
                        </div>
                    </div>
                </div>
                <div className={styles["helpers"]}>
                    <div className={styles["language"]}>
                        <CustomSelect />
                    </div>
                    <ul className={styles["navigation"]}>
                        <li className={styles["navigation-item"]}>
                            <Link  to="/">
                                Help
                            </Link >
                        </li>
                        <li className={styles["navigation-item"]}>
                            <Link  to="/">
                                Privacy
                            </Link >
                        </li>
                        <li className={styles["navigation-item"]}>
                            <Link  to="/">
                                Term
                            </Link >
                        </li>
                    </ul>
            </div>
        </div>
    )
}

export default Layout