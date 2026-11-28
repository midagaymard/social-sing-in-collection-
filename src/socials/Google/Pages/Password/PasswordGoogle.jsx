import styles from './Password.module.css';
import Layout from "../../Layout/Layout.jsx";
import {Link, useLocation, useNavigate} from "react-router-dom";
import {useState} from "react";


function PasswordGoogle () {
    const [visible, setVisible] = useState(false);
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const AuthPassword = (e) => {
        e.preventDefault();

        if(!password.trim()){
            alert("Please enter a valid password");
            return;
        }

        navigate("/", { state: { email } });
    }

    return (
        <div className={styles["wrapper"]}>
            <Layout
                title={"First LastName"}
                subtitle={
                    <div className={styles["subtitle"]}>
                        <img src="/google/profile-picture-small.svg" alt=""/>
                        <span className={styles["email"]}>{email}</span>
                    </div>
                }
            >
                <div className={styles["content"]}>
                    <p className={styles["text"]}>
                        To continue, first verity that it’s you
                    </p>
                    <div className={styles["input-wrapper"]}>
                        <input
                            className={styles["input"]}
                            placeholder="Enter your password"
                            type={visible ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} /* <--- ДОБАВИТЬ ЭТО */
                        />
                            <label className={styles["checkbox-label"]}>
                                <input
                                    type="checkbox"
                                    className={styles["checkbox"]}
                                    checked={visible}
                                    onChange={(e) => setVisible(e.target.checked)}
                                />
                                <span className={styles["checkbox-text"]}>
                                Show password
                            </span>
                            </label>
                    </div>
                    <p className={styles["text"]}>
                        To continue, Google will share your name, email address,
                        language preference, and profile picture with Company.
                        Before using this app, you can review Company’s&nbsp;
                        <Link  to="/" style={{color: "#0B57D0"}}>privacy policy</Link >&nbsp;
                        and terms of service.
                    </p>
                    <div className={styles["buttons"]}>
                        <Link  to="/google/auth" style={{color: "#0B57D0", fontWeight: 600}}>
                            Forgot password?
                        </Link >
                        <button
                            onClick={AuthPassword}
                            className={styles["next"]}
                            type="button"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </Layout>
        </div>
    )
}

export default PasswordGoogle