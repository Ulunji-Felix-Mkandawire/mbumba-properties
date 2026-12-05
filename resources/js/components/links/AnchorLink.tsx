import { Link } from "@inertiajs/react";
import { ReactNode } from "react";

type AnchorLinkProps = {
    title?: string;
    path: string;
    children?: ReactNode;
    className?: string;
};

const AnchorLink = ({ title, path, children, className }: AnchorLinkProps) => {
    return (
        <Link
            href={route(path)}
            className={`${className} py-1 px-4 rounded-sm`}
        >
            {children}
            {title}
        </Link>
    );
};

export default AnchorLink;
