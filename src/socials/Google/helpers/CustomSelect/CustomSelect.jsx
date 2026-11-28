import { useState, useRef, useEffect } from 'react';
import styles from './CustomSelect.module.css';

const languages = [
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
];

function CustomSelect() {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(languages[0]);
    const selectRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={styles["container"]} ref={selectRef}>
            <button
                className={styles["trigger"]}
                onClick={() => setIsOpen(!isOpen)}
            >
                {selected.label}
                <svg className={`${styles["arrow"]} ${isOpen ? styles["open"] : ''}`} width="8" height="4" viewBox="0 0 8 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0L4 4L8 0H0Z" fill="#202124"/>
                </svg>
            </button>
            {isOpen && (
                <ul className={styles["dropdown"]}>
                    {languages.map((lang) => (
                        <li
                            key={lang.code}
                            className={`${styles["option"]} ${selected.code === lang.code ? styles["selected"] : ''}`}
                            onClick={() => {
                                setSelected(lang);
                                setIsOpen(false);
                            }}
                        >
                            {lang.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default CustomSelect;