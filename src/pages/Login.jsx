import { useState } from "react";
import { useNavigate } from "react-router";

const Login = () => {

  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = (email, password) => {

    const newErrors = {};

    const cleanEmail = email.trim();

    if (!cleanEmail) {

      newErrors.email = "Email is required.";

    } else if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {

      newErrors.email = "Please enter a valid email.";

    }

    if (!password) {

      newErrors.password = "Password is required.";

    }

    return newErrors;
  };


  const handleSubmit = (e) => {

    e.preventDefault();

    const email = e.target.email.value.trim().toLowerCase();
    const password = e.target.password.value;

    const foundErrors = validate(email, password);

    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("sending");

    setTimeout(() => {

      const savedUser = localStorage.getItem("cricketbuzzUser");

      if (!savedUser) {
        setStatus("error");
        setErrors({ email: "No account found. Please register first." });
        return;
      }

      let user;

      try {
        user = JSON.parse(savedUser);
      } catch {
        localStorage.removeItem("cricketbuzzUser");
        setStatus("error");
        setErrors({ email: "Saved account data is invalid. Please register again." });
        return;
      }

      if (
        typeof user.email === "string" &&
        user.email.trim().toLowerCase() === email &&
        user.password === password
      ) {
        localStorage.setItem("cricketbuzzLoggedIn", "true");
        localStorage.setItem(
          "cricketbuzzCurrentUser",
          JSON.stringify({ name: user.name, email: user.email })
        );

        setStatus("success");
        setErrors({});
        e.target.reset();

        setTimeout(() => navigate("/dashboard"), 800);
      } else {
        setStatus("error");
        setErrors({ email: "Email or password is incorrect." });
      }

    }, 800);
  };


  return (

    <div>

      {/* LOGIN SECTION */}

      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-orange-50 flex items-center justify-center px-6 py-12">

        {/* Background Decorations */}

        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl"></div>

        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl"></div>


        {/* Login Card */}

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
            Welcome Back
          </h1>

          <p className="mt-3 text-center leading-6 text-slate-500">
            Login to continue your Cricketbuzz experience.
          </p>


          {/* Success Message */}

          {status === "success" && (

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-4 text-emerald-700">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 font-bold text-white">
                ✓
              </div>

              <div>

                <p className="font-bold">
                  Login Successful
                </p>

                <p className="text-sm text-emerald-600">
                  Redirecting to Cricketbuzz...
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
                  Login Failed
                </p>

                <p className="text-sm text-red-600">
                  {errors.email || "Email or password is incorrect."}
                </p>

              </div>

            </div>

          )}


          {/* Login Form */}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
            noValidate
          >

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
                placeholder="Enter your password"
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


            {/* Login Button */}

            <button
              type="submit"
              disabled={
                status === "sending" ||
                status === "success"
              }
              className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 py-3.5 font-bold text-white shadow-lg shadow-emerald-500/20 transition duration-300 hover:from-emerald-600 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {status === "sending" ? (

                <span className="flex items-center justify-center gap-2">

                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>

                  Logging In...

                </span>

              ) : status === "success" ? (

                "Login Successful ✓"

              ) : (

                "Login →"

              )}

            </button>

          </form>


          {/* Register */}

          <p className="mt-8 text-center text-sm text-slate-500">

            Don't have an account?

            <a
              href="/registration"
              className="ml-2 font-bold text-orange-500 transition hover:text-emerald-600 hover:underline"
            >
              Register
            </a>

          </p>


          {/* Bottom Cricket Text */}

          <div className="mt-8 border-t border-slate-100 pt-6 text-center">

            <p className="text-xs font-medium text-slate-400">
              🏏 Stay connected with the world of cricket
            </p>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Login;

