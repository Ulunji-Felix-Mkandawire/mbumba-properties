import FormButton from "@/components/form/FormButton";
import FormInput from "@/components/form/FormInput";
import FormMeta from "@/components/form/FormMeta";
import FormWrapper from "@/components/form/FormWrapper";
import AnchorLink from "@/components/links/AnchorLink";
import Loader from "@/components/loaders/BeatLoader";
import { Head, useForm } from "@inertiajs/react";

interface SigninRequestFormData {
    email: string;
    password: string;
}

const Signin = () => {
    const { data, setData, reset, processing, errors, clearErrors, post } =
        useForm<SigninRequestFormData>({
            email: "",
            password: "",
        });

    const handleFieldChange = (
        field: keyof SigninRequestFormData,
        value: string,
    ) => {
        setData(field, value);

        if (errors[field]) {
            clearErrors(field);
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        post(route("signin"), {
            onSuccess: () => reset("password"),
        });
    };

    return (
        <>
            <Head title="Sign in" />
            <FormWrapper onSubmit={handleSubmit}>
                <FormMeta
                    title="Welcome back"
                    subtitle="Enter your details below to proceed"
                />
                {/* email */}
                <FormInput
                    id="email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="example@mail.com"
                    value={data.email}
                    onChange={(value) => handleFieldChange("email", value)}
                    error={errors.email}
                />
                {/* password */}
                <FormInput
                    id="password"
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    value={data.password}
                    onChange={(value) => handleFieldChange("password", value)}
                    error={errors.password}
                />
                {/* Submit */}
                <FormButton
                    title={!processing ? "Create Account" : <Loader />}
                    type="submit"
                    className=""
                />
                {/*  */}
                <p className="mt-2.5 text-sm">
                    Don't have an account?
                    <AnchorLink
                        title="Signup"
                        path="signup"
                        className="p-0 border-none text-blue-500"
                    />
                </p>
            </FormWrapper>
        </>
    );
};

export default Signin;
