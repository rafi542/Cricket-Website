
import { useState } from "react";
import { useNavigate } from "react-router";

const Register = () => {

  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = (name, email, password) => {

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim().toLowerCase();
    const password = e.target.password.value;

    const foundErrors = validate(name, email, password);

    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");

    setTimeout(() => {

      const existingUser = localStorage.getItem("cricketbuzzUser");

      if (existingUser) {
        try {
          const user = JSON.parse(existingUser);

          if (
            typeof user.email === "string" &&
            user.email.trim().toLowerCase() === email
          ) {
            setStatus("error");
            setErrors({ email: "An account with this email already exists." });
            return;
          }
        } catch {
          localStorage.removeItem("cricketbuzzUser");
        }
      }

      const user = { name, email, password };

      try {
        localStorage.setItem("cricketbuzzUser", JSON.stringify(user));
      } catch {
        setStatus("error");
        setErrors({ email: "Your browser blocked account storage. Please enable local storage." });
        return;
      }

      setStatus("success");
      setErrors({});
      e.target.reset();

      setTimeout(() => navigate("/login"), 800);

    }, 800);
  };

  return (

    <div>

      {/* REGISTER SECTION */}

      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-orange-50 flex items-center justify-center px-6 py-12">

        {/* Background Decorations */}

        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl"></div>

        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl"></div>


        {/* Register Card */}

        <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10">

          {/* Cricketbuzz Logo */}

          <div className="text-center">

            <div className="flex justify-center items-center gap-1">

              <span className="text-3xl font-black bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                Cricket
              </span>

              <span className="text-3xl font-black bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                buzz
              </span>

            </div>

            <span className="mt-3 block text-xs font-bold uppercase tracking-[4px] text-emerald-600">
              Cricket Community
            </span>

          </div>


          {/* Heading */}

          <h1 className="mt-7 text-center text-4xl font-black text-slate-900">
            Create Account
          </h1>

          <p className="mt-3 text-center leading-6 text-slate-500">
            Join Cricketbuzz and stay connected with the world of cricket.
          </p>


          {/* Success Message */}

          {status === "success" && (

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-4 text-emerald-700">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 font-bold text-white">
                ✓
              </div>

              <div>

                <p className="font-bold">
                  Registration Successful
                </p>

                <p className="text-sm text-emerald-600">
                  Redirecting you to Login...
                </p>

              </div>

            </div>

          )}


          {/* Error Message */}

          {status === "error" && (

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-300 bg-red-50 px-4 py-4 text-red-700">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 font-bold text-white">
                !
              </div>

              <div>

                <p className="font-bold">
                  Registration Failed
                </p>

                <p className="text-sm text-red-600">
                  {errors.email || "Unable to create your account."}
                </p>

              </div>

            </div>

          )}


          {/* Registration Form */}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
            noValidate
          >

            {/* Full Name */}

            <div>

              <label className="mb-2 block text-sm font-bold text-slate-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                onChange={() => { setErrors((current) => ({ ...current, name: undefined })); setStatus("idle"); }}
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition duration-300 placeholder:text-slate-400 ${
                  errors.name
                    ? "border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                }`}
              />

              {errors.name && (

                <p className="mt-2 text-sm font-medium text-red-500">
                  {errors.name}
                </p>

              )}

            </div>


            {/* Email */}

            <div>

              <label className="mb-2 block text-sm font-bold text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                onChange={() => { setErrors((current) => ({ ...current, email: undefined })); setStatus("idle"); }}
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition duration-300 placeholder:text-slate-400 ${
                  errors.email
                    ? "border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                }`}
              />

              {errors.email && (

                <p className="mt-2 text-sm font-medium text-red-500">
                  {errors.email}
                </p>

              )}

            </div>


            {/* Password */}

            <div>

              <label className="mb-2 block text-sm font-bold text-slate-700">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="At least 6 characters"
                onChange={() => { setErrors((current) => ({ ...current, password: undefined })); setStatus("idle"); }}
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition duration-300 placeholder:text-slate-400 ${
                  errors.password
                    ? "border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                }`}
              />

              {errors.password && (

                <p className="mt-2 text-sm font-medium text-red-500">
                  {errors.password}
                </p>

              )}

            </div>


            {/* Create Account Button */}

            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 py-3.5 font-bold text-white shadow-lg shadow-emerald-500/20 transition duration-300 hover:from-emerald-600 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {status === "loading" ? (

                <span className="flex items-center justify-center gap-2">

                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>

                  Creating Account...

                </span>

              ) : status === "success" ? (

                "Account Created ✓"

              ) : (

                "Create Account →"

              )}

            </button>

          </form>


          {/* Login Link */}

          <p className="mt-8 text-center text-sm text-slate-500">

            Already have an account?

            <a
              href="/login"
              className="ml-2 font-bold text-orange-500 transition hover:text-emerald-600 hover:underline"
            >
              Login
            </a>

          </p>


          {/* Bottom Cricket Text */}

          <div className="mt-8 border-t border-slate-100 pt-6 text-center">

            <p className="text-xs font-medium text-slate-400">
              🏏 Create your Cricketbuzz account and never miss the action
            </p>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Register;

