import AnchorLink from '../links/AnchorLink';

const Navbar = () => {
    return (
        <nav className="flex gap-x-2.5 text-primary-foreground">
            <AnchorLink
                title="Sign in"
                path="signin"
                className="text-secondary-foreground transition-opacity duration-200 hover:opacity-80"
            />
            <AnchorLink
                title="Sign up"
                path="signup"
                className="bg-foreground transition-opacity duration-200 hover:opacity-80"
            />
        </nav>
    );
};

export default Navbar;
