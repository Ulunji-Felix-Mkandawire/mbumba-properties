import AnchorLink from "../links/AnchorLink";
import AppTheme from "./AppTheme";

const Navbar = () => {
    return (
        <nav className="flex gap-x-2.5 text-primary-foreground">
            <AnchorLink
                title="Sign in"
                path="signin"
                className="hover:opacity-80 text-secondary-foreground transition-opacity duration-200"
            />
            <AnchorLink
                title="Sign up"
                path="signup"
                className="bg-foreground dark:bg-transparent hover:opacity-80 dark:border dark:border-foreground transition-opacity duration-200"
            />
            <AppTheme />
        </nav>
    );
};

export default Navbar;
