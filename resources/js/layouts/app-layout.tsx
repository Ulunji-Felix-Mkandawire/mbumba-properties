import { ReactNode } from "react";

interface AppLayoutProps {
    children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
    return (
        <>
            <p className="text-primary text-center">App Layout</p>
            <main>{children}</main>
        </>
    );
};

export default AppLayout;
