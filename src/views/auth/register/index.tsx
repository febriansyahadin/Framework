import Link from "next/link";
import styles from "./register.module.scss";
import { useState } from "react";
import { useRouter } from "next/router";

const TampilanRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setError("");
  setIsLoading(true);

  const form = event.currentTarget;
  const formData = new FormData(form);

  const email = formData.get("email");
  const fullname = formData.get("fullname");
  const password = formData.get("password");

  if (!email || !fullname || !password) {
    setIsLoading(false);
    setError("Semua field wajib diisi");
    return;
  }

  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, fullname, password }),
  });

  if (response.status === 200) {
    form.reset();
    setIsLoading(false);
    router.push("/auth/login");
  } else {
    setIsLoading(false);
    setError(
      response.status === 400
        ? "Email already exists"
        : "An error occurred"
    );
  }
};
  return (
    <div className={styles.register}>
      {error && <p className={styles.register__error}>{error}</p>}
      <h1 className={styles.register__title}>Halaman Register</h1>

      <div className={styles.register__form}>
        <form onSubmit={handleSubmit}>
          <div className={styles.register__item}>
            <label className={styles.register__label}>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className={styles.register__input}
            />
          </div>

          <div className={styles.register__item}>
            <label className={styles.register__label}>Fullname</label>
            <input
              type="text"
              name="fullname"
              placeholder="Fullname"
              className={styles.register__input}
            />
          </div>

          <div className={styles.register__item}>
            <label className={styles.register__label}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className={styles.register__input}
            />
          </div>

          <button 
          type="submit" 
          className={styles.register__button}
          disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Register"}
          </button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <p className={styles.register__footer}>
          Sudah punya akun?{" "}
          <Link href="/auth/login">Ke Halaman Login</Link>
        </p>
      </div>
    </div>
  );
};

export default TampilanRegister;