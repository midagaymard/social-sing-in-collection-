import styles from "./SocialListItem.module.css";
import SocialListItem from "../SocialListItem/SocialListItem.jsx";
import { Link } from "react-router-dom";


function SocialList({ items }) {

    return (
        <div className={styles["list"]}>
            {items.map((item, index) => (
                <Link to={item.link} key={index}>
                    <SocialListItem title={item.title} image={item.image} />
                </Link>
            ))}
        </div>
    )
}

export default SocialList;