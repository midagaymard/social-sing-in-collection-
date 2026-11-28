import styles from "./Password.module.css";
import {Link, useLocation, useNavigate} from "react-router-dom";

function PasswordMicrosoft () {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    return (
        <div className={styles["wrapper"]}>
            <div className={styles["microsoft"]}>
                <div className={styles["main"]}>
                    <img
                        src="/microsoft/microsoft-logo.svg"
                        width="108"
                        alt="Microsoft logo"
                    />
                        <Link to={"/microsoft/auth"} className={styles["prev"]}>
                            <img
                                src="/microsoft/arrow-prev.svg"
                                alt="Previous button"
                            />
                            <span>
                            {email}
                        </span>
                        </Link>
                    <h4 className={styles["title"]}>
                        Enter password
                    </h4>
                    <input
                        className={styles["input"]}
                        placeholder={"Password"}
                        type="password"
                    />
                    <div className={styles["help"]}>
                        <Link to="/">
                            Forgotten your password?
                        </Link>
                    </div>
                    <div className={styles["help"]}>
                        <Link to={"/"}>
                            Email code to {email}
                        </Link>
                    </div>
                    <div className={styles["button"]}>
                        <button className={styles["link"]} onClick={() => navigate("/microsoft/auth/accept", { state: { email } })}>
                            Sign in
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PasswordMicrosoft;