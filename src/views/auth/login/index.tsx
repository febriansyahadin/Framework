import Link from "next/link";
import styles from "./login.module.scss";
import { useState } from "react";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";

const Tampilanlogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { push, query } = useRouter();
  const [error, setError] = useState("");

  const callbackUrl: any = query.callbackUrl || "/";

  // ===== MODIFIKASI (sesuai jobsheet - bagian atas) =====
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: (event.target as any).email.value,
        password: (event.target as any).password.value,
        callbackUrl,
      });

      if (!res?.error) {
        setIsLoading(false);
        push(callbackUrl);
      } else {
        setIsLoading(false);
        setError("Email atau password salah");
      }
    } catch (err) {
      setIsLoading(false);
      setError("Terjadi kesalahan");
    }
  };
  // ===== BATAS MODIFIKASI =====

return (
  <>
    <div className={styles.login}>
      {error && <p className={styles.login__error}>{error}</p>}
      <h1 className={styles.login__title}>Halaman Login</h1>

      <div className={styles.login__form}>
        <form onSubmit={handleSubmit}>
          <div className={styles.login__item}>
            <label className={styles.login__label}>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className={styles.login__input}
            />
          </div>

          <div className={styles.login__item}>
            <label className={styles.login__label}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className={styles.login__input}
            />
          </div>

          <button
            type="submit"
            className={styles.login__button}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Login"}
          </button>
          <br /> <br />
          <button onClick={() => signIn("google", { callbackUrl, redirect: false})}
            className={styles.login__button}
            disabled={isLoading}
            >
            {isLoading ? "Loading..." : "sign in with Google"}

          </button>
          <br /> <br />
          <button
            type="button"
            onClick={() => signIn("github", { callbackUrl, redirect: false })}
            className={styles.login__button}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Sign in with GitHub"}
          </button>
        </form>

        <p className={styles.login__footer}>
          Belum punya akun?{" "}
          <Link href="/auth/register">Daftar</Link>
        </p>
      </div>
    </div>
  </>
);
};

export default Tampilanlogin;