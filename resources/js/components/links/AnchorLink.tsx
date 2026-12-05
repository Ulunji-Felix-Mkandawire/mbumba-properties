import { Link } from '@inertiajs/react';
import { ReactNode } from 'react';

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
            className={`${className} rounded-sm px-4 py-1`}
        >
            {children}
            {title}
        </Link>
    );
};

export default AnchorLink;
