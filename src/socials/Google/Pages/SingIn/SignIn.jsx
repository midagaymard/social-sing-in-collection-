import styles from './SignIn.module.css';
import Layout from "../../Layout/Layout.jsx";
import {Link, useNavigate} from "react-router-dom";
import {useState} from "react";


function SignIn () {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const AuthEmail = (e) => {
        e.preventDefault();

        if(!email.trim()){
            alert("Please enter a valid email");
            return;
        }

        navigate("/google/auth/password", { state: { email } });
    }

    return (
        <div className={styles["wrapper"]}>
            <Layout
                title={"Sign in"}
                subtitle={
                    <span>
                            to continue to &nbsp;
                        <Link  to="/" style={{color: "#0B57D0"}}>Company</Link >
                        </span>
                }
            >
                <div className={styles["content"]}>
                    <div className={styles["input-wrapper"]}>
                        <input
                            className={styles["input"]}
                            placeholder="Email or phone"
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}/>
                        <Link  to="/google/auth" style={{color: "#0B57D0"}}>Forget password?</Link >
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
                            Create account
                        </Link >
                        <button
                            onClick={AuthEmail}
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

export default SignIn