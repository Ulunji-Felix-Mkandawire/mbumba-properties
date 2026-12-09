import { useEffect, useState } from "react";
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";

const AppTheme = () => {
    const [theme, setTheme] = useState("light");

    const switchTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);

        // only add the dark class if the value of new theme is dark
        document.documentElement.classList.toggle("dark", newTheme === "dark");
        localStorage.setItem("theme", newTheme);
    };

    useEffect(() => {
        const storedTheme = localStorage.getItem("theme") || "light";
        setTheme(storedTheme);
        document.documentElement.classList.toggle(
            "dark",
            storedTheme === "dark",
        );
    }, []);

    return (
        <>
            <button className="ml-5 cursor-pointer" onClick={switchTheme}>
                {theme === "light" ? (
                    <MdDarkMode color="#000" size={20} />
                ) : (
                    <MdLightMode color="#fff" size={20} />
                )}
            </button>
        </>
    );
};

export default AppTheme;
