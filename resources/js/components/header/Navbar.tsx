import AnchorLink from "../links/AnchorLink";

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
                className="bg-foreground hover:opacity-80 transition-opacity duration-200"
            />
        </nav>
    );
};

export default Navbar;
