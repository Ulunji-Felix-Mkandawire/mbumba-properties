import { Head } from "@inertiajs/react";

function Welcome() {
    return (
        <>
            <Head title="Mbumba Properties" />
            <div className="h-full">
                <h2 className="text-center">Welcome</h2>
                <p className="text-sm text-center">
                    Click Sign up or Sign in to continue
                </p>
            </div>
        </>
    );
}

export default Welcome;
