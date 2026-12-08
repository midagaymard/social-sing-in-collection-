import styles from "./Linkedin.module.css";
import {Link, useNavigate} from "react-router-dom";

function Linkedin() {

    return (
        <div className={styles["wrapper"]}>
            <div className={styles["linkedin"]}>
                <img
                    src="/linkedin/linkedin-logo.svg"
                    alt="Linkedin logo"
                />
                <div className={styles["title-wrapper"]}>
                    <h3 className={styles["title"]}>
                        Welcome Back
                    </h3>
                    <p className={styles["text"]}>
                        Don’t miss your next opportunity. Sign in to stay updated on your professional world.
                    </p>
                </div>
                <form className={styles["form"]}>
                    <div className={styles["inputs-wrapper"]}>
                        <input
                            type="text"
                            placeholder={"Email or phone"}
                        />
                        <input
                            type="password"
                            placeholder={"Password"}
                        />
                    </div>
                    <div className={styles["buttons-wrapper"]}>
                        <Link to={"/"}
                            className={styles["cancel"]}
                        >
                            Cancel
                        </Link>
                        <Link to={"/"}
                            className={styles["sign-in"]}
                        >
                            Sign in
                        </Link>
                    </div>
                    <Link to={"/"}>
                        Forgot password?
                    </Link>
                    <div className={styles["no-account"]}>
                        <span>New to LinkedIn?</span>
                        <Link to={"/"}>
                            Join now
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Linkedin