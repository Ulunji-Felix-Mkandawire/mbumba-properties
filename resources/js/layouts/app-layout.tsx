import { ReactNode } from 'react';

interface AppLayoutProps {
    children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
    return (
        <>
            <p className="text-center text-primary">App Layout</p>
            <main>{children}</main>
        </>
    );
};

export default AppLayout;
