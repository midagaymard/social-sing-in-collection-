import styles from "./Microsoft.module.css";
import {Link, useNavigate} from "react-router-dom";
import {useState} from "react";

function Microsoft() {

    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const AuthEmail = (e) => {
        e.preventDefault();
        
        if(!email.trim()){
            alert("Please enter a valid email");
            return;
        }

        navigate("/microsoft/auth/password", {state: {email: email}});
    }

    return (
        <div className={styles["wrapper"]}>
            <div className={styles["microsoft"]}>
                <div className={styles["main"]}>
                    <img
                        src="/microsoft/microsoft-logo.svg"
                        width="108"
                        alt="Microsoft logo"
                    />
                    <h4 className={styles["title"]}>
                        Sign in
                    </h4>
                    <input
                        className={styles["input"]}
                        placeholder={"Email address"}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                    />
                    <div className={styles["no-account"]}>
                        No account?
                        <Link to="/microsoft/auth/">
                            Create one!
                        </Link>
                    </div>
                    <div className={styles["help"]}>
                        <Link to={"/"}>Sign in with windows Hello or a security key</Link>
                        <img
                            src="/microsoft/help-icon.svg"
                            alt="Help icon"
                        />
                    </div>
                    <div className={styles["button"]}>
                        <button className={styles["link"]} onClick={AuthEmail}>
                            Next
                        </button>
                    </div>
                </div>
                <div className={styles["key"]}>
                    <Link to="/" className={styles["key-button"]}>
                        <img
                            src="/microsoft/key-icon.svg"
                            alt="Key icon"
                        />
                        Sign-in options
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Microsoft