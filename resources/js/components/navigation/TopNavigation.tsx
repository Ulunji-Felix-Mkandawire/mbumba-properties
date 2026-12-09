import Navbar from "../header/Navbar";
import AppLogo from "../header/AppLogo";

const TopNavigation = () => {
    return (
        <header className="flex justify-between items-center px-36 py-5 border-border dark:border-border border-b">
            <AppLogo />
            <Navbar />
        </header>
    );
};

export default TopNavigation;
