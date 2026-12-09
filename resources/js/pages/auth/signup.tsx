import FormMeta from "@/components/form/FormMeta";
import FormWrapper from "@/components/form/FormWrapper";
import { Head } from "@inertiajs/react";

const Signup = () => {
    const handleSubmit = () => {};
    return (
        <>
            <Head title="Sign up" />
            <FormWrapper onSubmit={handleSubmit}>
                <FormMeta
                    title="Create an account"
                    subtitle="Enter your details below to create an account"
                />
            </FormWrapper>
        </>
    );
};

export default Signup;
