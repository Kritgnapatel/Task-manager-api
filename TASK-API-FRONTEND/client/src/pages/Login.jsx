import Navbar from "../components/Navbar";

export default function Login() {
  return (
    <>
      <Navbar />

      <section className="container section flex justify-center">
        <div className="card w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6">Login</h2>

          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              className="input"
            />

            <input
              type="password"
              placeholder="Password"
              className="input"
            />

            <button type="submit" className="btn-primary w-full">
              Login
            </button>
          </form>

          <p className="text-sm text-slate-600 mt-6 text-center">
            Don’t have an account?{" "}
            <a href="/register" className="text-indigo-600 font-medium">
              Sign up
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
