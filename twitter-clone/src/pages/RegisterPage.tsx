import { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm/AuthForm";
import Input from "../components/Input/Input";
import { useForm } from "../hooks/useForm";
import {
  validateEmail,
  validatePassword,
  validateFullName,
} from "../utils/validators";
import { useFetch } from "../hooks/useFetch";
import { RegisterData, User } from "../interfaces/User";
import { BACK_URL } from "../constants/config";
import { useUserData } from "../context/UserData/useUserData";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { fetchData, loading, error } = useFetch();
  const { setUser } = useUserData();

  const form = useForm<RegisterData>(
    { email: "", password: "", fullName: "", username: "" },
    {
      email: validateEmail,
      password: validatePassword,
      fullName: validateFullName,
      username: (value) => (!value ? "Username is required" : null),
    },
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    form.touchAll();

    if (!form.isValid()) return;

    try {
      const body: User = {
        id: form.values.username,
        email: form.values.email,
        password: form.values.password,
        fullName: form.values.fullName,
      };
      const user = await fetchData<User, typeof body>(`${BACK_URL}/users`, {
        method: "POST",
        body,
      });

      setUser(user);
      navigate("/");
    } catch (error) {
      console.error("Error at registering: ", error);
    }
  }

  return (
    <AuthForm
      title="Sign Up"
      buttonText={loading ? "Signing up..." : "Sign up"}
      onSubmit={handleSubmit}
      footer={
        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      }
    >
      <Input
        name="username"
        type="text"
        placeholder="Username"
        value={form.values.username}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={form.errors.username ?? undefined}
        touched={form.touched.username}
      />

      <Input
        name="email"
        type="email"
        placeholder="Email"
        value={form.values.email}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={form.errors.email ?? undefined}
        touched={form.touched.email}
      />

      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={form.values.password}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={form.errors.password ?? undefined}
        touched={form.touched.password}
      />

      <Input
        name="fullName"
        type="text"
        placeholder="Full name"
        value={form.values.fullName}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={form.errors.fullName ?? undefined}
        touched={form.touched.fullName}
      />

      {error && <p style={{ color: "#e53935" }}>{error}</p>}
    </AuthForm>
  );
}
