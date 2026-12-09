import FormButton from "@/components/form/FormButton";
import FormInput from "@/components/form/FormInput";
import FormMeta from "@/components/form/FormMeta";
import FormWrapper from "@/components/form/FormWrapper";
import AnchorLink from "@/components/links/AnchorLink";
import Loader from "@/components/loaders/BeatLoader";
import { Head, useForm } from "@inertiajs/react";

interface SignupRequestFormData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

const Signup = () => {
    const { data, setData, errors, clearErrors, processing, post, reset } =
        useForm<SignupRequestFormData>({
            name: "",
            email: "",
            password: "",
            password_confirmation: "",
        });

    // handle field change: replace empty string values with user input
    const handleFieldChange = (
        field: keyof SignupRequestFormData,
        value: string,
    ) => {
        setData(field, value);

        if (errors[field]) {
            clearErrors(field);
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        post(route("signup"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <>
            <Head title="Sign up" />
            <FormWrapper onSubmit={handleSubmit}>
                <FormMeta
                    title="Create an account"
                    subtitle="Enter your details below to create an account"
                />
                {/* Name */}
                <FormInput
                    id="name"
                    label="Name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={data.name}
                    error={errors.name}
                    onChange={(value) => handleFieldChange("name", value)}
                />
                {/* Email */}
                <FormInput
                    id="email"
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    value={data.email}
                    error={errors.email}
                    onChange={(value) => handleFieldChange("email", value)}
                />
                {/* Password */}
                <FormInput
                    id="password"
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Enter a strong password"
                    value={data.password}
                    error={errors.password}
                    onChange={(value) => handleFieldChange("password", value)}
                />
                {/* Password Confirmation */}
                <FormInput
                    id="password_confirmation"
                    label="Confirm password "
                    name="password_confirmation"
                    type="password"
                    placeholder="Enter a strong password"
                    value={data.password_confirmation}
                    error={errors.password_confirmation}
                    onChange={(value) =>
                        handleFieldChange("password_confirmation", value)
                    }
                />
                {/* Submit */}
                <FormButton
                    title={!processing ? "Create Account" : <Loader />}
                    type="submit"
                    className=""
                />
                {/*  */}
                <p className="mt-2.5 text-sm">
                    Already have an account?
                    <AnchorLink
                        title="Signin"
                        path="signin"
                        className="p-0 border-none text-blue-500"
                    />
                </p>
            </FormWrapper>
        </>
    );
};

export default Signup;
