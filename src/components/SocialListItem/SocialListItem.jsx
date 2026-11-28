import styles from "./SocialList.module.css";


function SocialListItem({ title, image }) {

    return (
        <div className={styles["list-item"]}>
            <img
                className={styles["image"]}
                src={image}
                alt="Social Image"
            />
            <span className={styles["name"]}>
                {title}
            </span>
        </div>
    )
}

export default SocialListItem;