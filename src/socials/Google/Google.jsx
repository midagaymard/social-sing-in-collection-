import styles from './Google.module.css';
import Layout from "./Layout/Layout.jsx";
import AccountItem from "./helpers/AccountItem/AccountItem.jsx";
import {Link, useNavigate} from "react-router-dom";

const accountsData = [
    {
        id: 1,
        name: "Эльбрус Худалов",
        email: "khudalovelbrus@gmail.com",
        avatar: "/google/profile-picture.png"
    },
    {
        id: 2,
        name: "Эльбрус Худалов",
        email: "khudalovelbrus@gmail.com",
        avatar: "/google/profile-picture.png"
    },
];

function Google () {

        const navigation = useNavigate();

        return (
            <div className={styles["wrapper"]}>
                <Layout
                        title={"Choose an account"}
                        subtitle={
                        <span>
                            to continue to &nbsp;
                            <Link  to="/" style={{color: "#0B57D0"}}>Company</Link >
                        </span>
                        }
                >
                    <div className={styles["content"]}>
                        <ul className={styles["accounts"]}>
                            {accountsData.map((account) => (
                                <AccountItem
                                    key={account.id}
                                    name={account.name}
                                    email={account.email}
                                    avatar={account.avatar}
                                />
                            ))}
                            <Link to="/google/auth/sign-in" className={styles["account"]}>
                                <img
                                    src="/google/account-icon.svg"
                                    alt="Account icon"
                                />
                                <span>
                                    Use another account
                                </span>
                            </Link>
                        </ul>
                        <p className={styles["text"]}>
                            To continue, Google will share your name, email address,
                            language preference, and profile picture with Company.
                            Before using this app, you can review Company’s&nbsp;
                            <Link  to="/" style={{color: "#0B57D0"}}>privacy policy</Link >&nbsp;
                            and terms of service.
                        </p>
                    </div>
                </Layout>
            </div>
        )
}

export default Google