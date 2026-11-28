import styles from "./Accept.module.css";
import {useLocation, Link} from "react-router-dom";

function AcceptMicrosoft() {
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
                        <span className={styles["email"]}>
                            {email}
                        </span>
                        <div className={styles["accept"]}>
                            <img
                                src="/microsoft/company-logo.png"
                                alt="Company logo"
                                width="40"
                                height={"40"}
                            />
                            <div>
                                <h4 className={styles["title"]}>
                                    Let this app access your info?
                                </h4>
                                <Link to={"/"}>
                                    verified
                                </Link>
                            </div>
                        </div>
                        <p className={styles["subtitle"]}>
                            Company needs your permission to:
                        </p>
                        <div className={styles["confirm"]}>
                            <img
                                src="/microsoft/microsoft-icon-big.svg"
                                alt="Microsoft logo"
                            />
                            <div>
                                <p className={styles["subtitle"]}>
                                    Read your profile
                                </p>
                                <span>
                                    Company will be able to read your profile.
                                </span>
                            </div>
                        </div>
                        <div className={styles["description"]}>
                            Accepting these permissions means that you allow
                            this app to use your data as specified in their Terms
                            of Service and Privacy Statement. <br/>
                            <span className={styles["bold"]}>
                                The publisher has no provided links to their terms for you to review.
                            </span>&nbsp;
                            You can change these permissions at <a href={"https://microsoft.com/consent"} target={"_blank"}>https://microsoft.com/consent</a>.
                            <div className={styles["details-wrapper"]}>
                                <Link to={"/"}>Show details</Link>
                            </div>
                        </div>
                        <div className={styles["buttons"]}>
                            <Link className={styles["link-alt"]} to={"/"}>
                                No
                            </Link>
                            <Link className={styles["link"]} to={"/"}>
                                Yes
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        )
}

export default AcceptMicrosoft