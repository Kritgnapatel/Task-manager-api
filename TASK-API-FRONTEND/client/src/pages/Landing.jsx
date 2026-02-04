import Navbar from "../components/Navbar";
import { FaCheckCircle } from "react-icons/fa";

export default function Landing() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="container section grid md:grid-cols-2 gap-24 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-5xl font-extrabold leading-tight max-w-xl">
            Simple task management <br />
            <span className="text-indigo-600">
              for serious productivity
            </span>
          </h1>

          <p className="mt-8 text-lg text-slate-600 max-w-xl">
            TaskFlow helps you plan, track, and complete tasks with a
            clean Kanban-style workflow designed for clarity and focus.
          </p>

          <div className="mt-12 flex items-center gap-5">
            <a href="/register" className="btn-primary">
              Get Started
            </a>
            <a href="/login" className="btn-secondary">
              Login
            </a>
          </div>
        </div>

        {/* RIGHT FEATURE CARD */}
        <div className="card mt-6">
          <h3 className="text-xl font-semibold mb-6">
            Why TaskFlow?
          </h3>

          <ul className="space-y-5 text-slate-600">
            <li className="flex items-start gap-3">
              <FaCheckCircle className="text-indigo-600 mt-1" />
              <span>
                Clean Kanban-style task organization that keeps your
                work structured and visible.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <FaCheckCircle className="text-indigo-600 mt-1" />
              <span>
                Secure JWT-based authentication to protect user data.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <FaCheckCircle className="text-indigo-600 mt-1" />
              <span>
                Built using a modern, scalable tech stack suitable
                for real-world applications.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* SECONDARY INFO SECTION */}
      <section className="section-sm bg-slate-50 border-t border-slate-200">
        <div className="container grid md:grid-cols-3 gap-12 text-center">
          <div>
            <h4 className="text-lg font-semibold mb-2">
              Stay Organized
            </h4>
            <p className="text-slate-600">
              Break your work into manageable tasks and track progress
              effortlessly.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-2">
              Work Smarter
            </h4>
            <p className="text-slate-600">
              Focus on what matters most with a clean, distraction-free
              interface.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-2">
              Built for Developers
            </h4>
            <p className="text-slate-600">
              Designed with modern development practices and scalability
              in mind.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 py-10 mt-24">
        <div className="container flex flex-col md:flex-row justify-between text-sm text-slate-500 gap-4">
          <span>© 2026 TaskFlow. All rights reserved.</span>
          <span>
            React · Tailwind CSS · Node.js · MongoDB · JWT
          </span>
        </div>
      </footer>
    </>
  );
}
