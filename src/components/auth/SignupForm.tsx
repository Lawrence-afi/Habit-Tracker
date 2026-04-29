"use client";
import { Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { signup } from "@/lib/auth";

export function SignupForm() {
  const router = useRouter();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  type Value = {
    email: string;
    password: string;
  };

  function onSubmit(value: Value) {
    const result = signup(value.email, value.password);

    if (result.success) {
      router.push("/dashboard");
    } else {
      alert(result.error || "User already exists");
    }
  }

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center bg-[url('/background.png')] bg-cover space-y-4 bg-[#FFFFFF]">
      <div className="w-18 h-18 bg-[#0058BE] rounded-full flex justify-center items-center">
        <Zap fill="white" color="white" size={32} />
      </div>
      <h1 className="text-[#0058BE] font-extrabold text-4xl">HabitCoach</h1>
      <form
        action=""
        className="bg-white w-[90%] lg:w-[448px] rounded-4xl shadow px-5 py-6 flex flex-col items-center space-y-3"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="lg:w-[366px] w-[90%] space-y-4 flex flex-col">
          <label htmlFor="auth-signup-email">Email Address</label>
          <input
            id="auth-signup-email"
            data-testid="auth-signup-email"
            type="text"
            className="bg-[#ECEDF7] w-full h-[55px] rounded-full block mx-auto"
            {...register("email")}
          />
        </div>
        <div className="lg:w-[366px] w-[90%] space-y-4 flex flex-col justify-start gap-">
          <label htmlFor="auth-signup-password">Enter Password</label>
          <input
            id="auth-signup-password"
            data-testid="auth-signup-password"
            type="text"
            className="bg-[#ECEDF7]   w-full  h-[55px] rounded-full block mx-auto"
            {...register("password")}
          />
        </div>
        <button
          data-testid="auth-signup-submit"
          className="bg-[#0058BE] w-[90%] mt-4 lg:w-91.5 h-13.75 text-white rounded-full font-bold text-lg lg:text-2xl"
          type="submit"
        >
          Create account
        </button>
      </form>
    </div>
  );
}
