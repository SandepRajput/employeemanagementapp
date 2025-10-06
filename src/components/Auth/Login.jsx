import React, { useState } from "react";
import { getLocalStroage, setLocalStroage } from "../../utils/localStorage";

const Login = ({handleLogin}) => {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const handleLogin = () => {
  //   const employees = getLocalStroage("employees") || [];
  //   const admin = getLocalStroage("admin") || [];

  //   const findEmployee = employees.find(
  //     (emp) => emp.email === email && emp.password === password
  //   );

  //   const findAdmin = admin.find(
  //     (adm) => adm.email === email && adm.password === password
  //   );

  //   if (findAdmin) {
  //     setLocalStroage("currentUser", { role: "admin", user: findAdmin });
  //     window.location.reload();
  //   } else if (findEmployee) {
  //     setLocalStroage("currentUser", { role: "employees", user: findEmployee });
  //     window.location.reload()
  //   } else {
  //     console.log("Invalid credentials");
  //   }
  // };

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password)

    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Login
        </h2>

        <form onSubmit={submitHandler} className="flex flex-col">
          <div>
            <label className=" text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Your Email"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-300 mt-10">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Your Password"
              className="w-full mt-2 px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 mt-5 bg-blue-500 hover:bg-blue-800 rounded-lg font-semibold text-white transition"
            onClick={handleLogin}
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-400 text-center mt-6">
          Don’t have an account?{" "}
          <a href="#" className="text-blue-500 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
