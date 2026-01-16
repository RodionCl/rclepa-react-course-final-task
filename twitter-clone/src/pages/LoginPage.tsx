import { Link, useNavigate } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useForm } from "../hooks/useForm";
import { LoginData, User } from "../interfaces/User";
import { validateNotEmpty } from "../utils/validators";
import { FormEvent, useState } from "react";
import AuthForm from "../components/AuthForm/AuthForm";
import Input from "../components/Input/Input";
import { BACK_URL } from "../constants/config";

export default function LoginPage() {
  const navigate = useNavigate();
  const { fetchData, loading, error } = useFetch();
  const [loginError, setLoginError] = useState<string | null>(null);

  const form = useForm<LoginData>(
    { username: "", password: "" },
    {
      username: validateNotEmpty,
      password: validateNotEmpty,
    }
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    form.touchAll();
    setLoginError(null);

    if (!form.isValid()) return;

    try {
      const user = await fetchData<User, LoginData>(
        `${BACK_URL}/users/${form.values.username}`,
        { method: "GET" }
      );

      if (user.password !== form.values.password) {
        setLoginError("Invalid username or password");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));
      navigate("/");
    } catch (err) {
      console.error(err);
      setLoginError("Invalid username or password");
    }
  }

  return (
    <AuthForm
      title="Log In"
      buttonText={loading ? "Logging in..." : "Log In"}
      onSubmit={handleSubmit}
      footer={
        <p>
          Already have an account? <Link to="/register">Sign up</Link>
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
        name="password"
        type="password"
        placeholder="Password"
        value={form.values.password}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={form.errors.password ?? undefined}
        touched={form.touched.password}
      />

      {loginError && (
        <p style={{ color: "#e53935", marginTop: 4 }}>{loginError}</p>
      )}
      {error && <p style={{ color: "#e53935", marginTop: 4 }}>{error}</p>}
    </AuthForm>
  );
}
