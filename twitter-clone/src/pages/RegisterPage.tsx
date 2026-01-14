import { FormEvent } from "react";
import { Link } from "react-router-dom";
import AuthForm from "../components/AuthForm/AuthForm";
import Input from "../components/Input/Input";

export default function RegisterPage() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      username: formData.get("username") as string,
      fullName: formData.get("fullName") as string,
    };

    console.log("Register data:", data);
  }

  return (
    <AuthForm
      title="Sign Up"
      buttonText="Sign up"
      onSubmit={handleSubmit}
      footer={
        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      }
    >
      <Input name="email" type="email" placeholder="Email" required />
      <Input name="password" type="password" placeholder="Password" required />
      <Input name="username" type="text" placeholder="Username" required />
      <Input name="fullName" type="text" placeholder="Full name" required />
    </AuthForm>
  );
}
