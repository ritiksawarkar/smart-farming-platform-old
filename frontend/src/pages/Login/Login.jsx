import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/Login/AuthLayout";
import AuthForm from "../../components/Login/AuthForm";

function Login() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState("login");

  useEffect(() => {
    if (searchParams.get("mode") === "signup") {
      setMode("signup");
    } else {
      setMode("login");
    }
  }, [searchParams]);

  return (
    <AuthLayout mode={mode} setMode={setMode}>
      <AuthForm mode={mode} setMode={setMode} />
    </AuthLayout>
  );
}

export default Login;