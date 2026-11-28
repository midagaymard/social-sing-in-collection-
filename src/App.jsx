import styles from "./App.module.css";
import SocialList from "./components/SocialList/SocialListItem.jsx";

const socials = [
    {
        title: "Sign in with Google",
        image: "/social-icons/google-icon.svg",
        link: "/google/auth",
    },
    {
        title: "Sign in with Microsoft",
        image: "/social-icons/microsoft-icon.svg",
        link: "/microsoft/auth",
    },
    {
        title: "Sign in with LinkedIn",
        image: "/social-icons/linkedin-icon.svg",
        link: "/linkedin/auth",
    },
    {
        title: "Sign in with X",
        image: "/social-icons/X-icon.svg",
        link: "/x/auth",
    },
    {
        title: "Sign in with Facebook",
        image: "/social-icons/facebook-icon.svg",
        link: "/facebook/auth",
    },
    {
        title: "Sign in with Apple",
        image: "/social-icons/apple-icon.svg",
        link: "/apple/auth",
    },
    {
        title: "Sign in with Twitter",
        image: "/social-icons/twitter-icon.svg",
        link: "/twitter/auth",
    },
]


function App() {
    return (
        <div className={styles["app"]}>
            <SocialList items={socials} />
        </div>
    )
}

export default App;