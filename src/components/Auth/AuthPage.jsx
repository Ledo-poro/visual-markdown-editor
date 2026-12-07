import { useState } from "react";
import { authClient } from "../../lib/auth-client";

export default function AuthPage() {
  const { data: session, isPending } = authClient.useSession();
  const [mode, setMode] = useState("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const result = mode === "sign-up"
      ? await authClient.signUp.email({ name, email, password })
      : await authClient.signIn.email({ email, password });

    setIsSubmitting(false);
    if (result.error) setError(result.error.message || "Authentication failed.");
  }

  async function handleSignOut() {
    const result = await authClient.signOut();
    if (result.error) setError(result.error.message || "Could not sign out.");
  }

  return (
    <main className="auth-page">
      <section className="auth-panel" aria-labelledby="auth-title">
        <p className="auth-eyebrow">VISUAL MARKDOWN EDITOR</p>
        {isPending ? (
          <p className="auth-status" role="status">Checking your session...</p>
        ) : session?.user ? (
          <div className="auth-account">
            <div className="auth-avatar" aria-hidden="true">
              {session.user.name?.slice(0, 1).toUpperCase() || session.user.email.slice(0, 1).toUpperCase()}
            </div>
            <h2 id="auth-title">You are signed in</h2>
            <p className="auth-description">{session.user.name || session.user.email}</p>
            <button className="auth-submit" type="button" onClick={handleSignOut}>Sign out</button>
          </div>
        ) : (
          <>
            <h2 id="auth-title">{mode === "sign-in" ? "Welcome back" : "Create your account"}</h2>
            <p className="auth-description">
              {mode === "sign-in" ? "Sign in to your account." : "Get started with your own account."}
            </p>

            <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "sign-in"}
                className={mode === "sign-in" ? "selected" : ""}
                onClick={() => { setMode("sign-in"); setError(""); }}
              >Sign in</button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "sign-up"}
                className={mode === "sign-up" ? "selected" : ""}
                onClick={() => { setMode("sign-up"); setError(""); }}
              >Create account</button>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {mode === "sign-up" && (
                <label>
                  Name
                  <input
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </label>
              )}
              <label>
                Email
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </label>
              {error && <p className="auth-error" role="alert">{error}</p>}
              <button className="auth-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Please wait..." : mode === "sign-in" ? "Sign in" : "Create account"}
              </button>
            </form>
          </>
        )}
      </section>
    </main>
  );
}