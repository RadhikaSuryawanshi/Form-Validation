import React, { useState } from "react";
import { toast } from "react-toastify";

type FormType = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};
type ErrorType = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export default function Form() {
  const [formData, setFormData] = useState<FormType>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<ErrorType>({});
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const validations = () => {
    let newError: ErrorType = {};
    if (!formData.name) {
      newError.name = "Name is required";
    }
    if (!formData.email) {
      newError.email = "Email is required";
    } else if (!formData.email.includes("@")) {
      newError.email = "Invalid email";
    }
    if (!formData.password) {
      newError.password = "Password is required";
    } else if (formData.password.length < 6) {
      newError.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      newError.confirmPassword = "Passwords do not match";
    }
    return newError;
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validations();
    setError(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      toast("Form submitted successfully", {
        type: "success",
        position: "top-right",
        autoClose: 2000,
      });
      //console.log(formData);
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      setError({});
    }
  };

  return (
    <div className="w-full h-screen bg-cyan-800 flex justify-center items-end">
      <form
        onSubmit={handleSubmit}
        className="w-full h-[60%] sm:h[60%] md:h-[60%] lg:h-[70%] bg-white rounded-t-[15%] md-rounded-t-[20%] lg-rounded-t-[20%] flex flex-col gap-3 justify-center items-center relative overflow-hidden"
      >
        <div className="fixed bottom-[-7%] sm:bottom-[-10%] md:bottom-[-10%] lg:bottom-[-7%] right-[-10%]  lg:right-[-7%] w-[40%] sm:w-[40%] md:w-[40%] lg:w-[20%] h-[20%] sm:h-[30%] md:h-[30%] lg:h-[40%] bg-gray-300 rounded-full"></div>
        <p className="text-[2rem] font-extrabold text-cyan-900 ">
          Create an Account
        </p>
        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Enter Name"
          onChange={handleChange}
          className="w-[60%] sm:w-[50%] md:w-[50%] lg:w-[40%] flex flex-col gap-3 justify-center items-center border border-neutral-200 text-[1rem] sm:text-[0.9rem] md:text-[1rem] lg:text-[0.8rem] text-black shadow shadow-sm hover:border-neutral-400 focus:border-neutral-400 focus:outline-none rounded-md px-2 py-1 mt-6"
        />
        <p style={{ color: "red", fontSize: "0.8rem", marginTop: "-0.5rem" }}>
          {error.name}
        </p>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Email"
          className="w-[60%] sm:w-[50%] md:w-[50%] lg:w-[40%] flex flex-col gap-3 justify-center items-center border border-neutral-200 text-[1rem] sm:text-[0.9rem] md:text-[1rem] lg:text-[0.8rem] text-black shadow shadow-sm hover:border-neutral-400 focus:border-neutral-400 focus:outline-none rounded-md px-2 py-1 "
        />
        <p style={{ color: "red", fontSize: "0.8rem", marginTop: "-0.5rem" }}>
          {error.email}
        </p>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter Password here"
          className="w-[60%] sm:w-[50%] md:w-[50%] lg:w-[40%] flex flex-col gap-3 justify-center items-center border border-neutral-200 text-[1rem] sm:text-[0.9rem] md:text-[1rem] lg:text-[0.8rem] text-black shadow shadow-sm hover:border-neutral-400 focus:border-neutral-400 focus:outline-none rounded-md px-2 py-1 "
        />
        <p style={{ color: "red", fontSize: "0.8rem", marginTop: "-0.5rem" }}>
          {error.password}
        </p>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-Enter Password"
          className="w-[60%] sm:w-[50%] md:w-[50%] lg:w-[40%] flex flex-col gap-3 justify-center items-center border border-neutral-200 text-[1rem] sm:text-[0.9rem] md:text-[1rem] lg:text-[0.8rem] text-black shadow shadow-sm hover:border-neutral-400 focus:border-neutral-400 focus:outline-none rounded-md px-2 py-1 "
        />
        <p style={{ color: "red", fontSize: "0.8rem", marginTop: "-0.5rem" }}>
          {error.confirmPassword}
        </p>
        <button
          type="submit"
          className="w-[60%] sm:w-[50%] md:w-[50%] lg:w-[40%] bg-cyan-700 text-white px-2 py-1 text-[1rem] sm:text-[1rem] md:text-[1rem]  lg:text-[0.9rem] font-bold rounded-full"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
