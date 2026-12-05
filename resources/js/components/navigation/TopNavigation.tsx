import Navbar from '../header/Navbar';
import AppLogo from '../header/AppLogo';

const TopNavigation = () => {
    return (
        <header className="flex items-center justify-between border-b border-border px-36 py-5">
            <AppLogo />
            <Navbar />
        </header>
    );
};

export default TopNavigation;
