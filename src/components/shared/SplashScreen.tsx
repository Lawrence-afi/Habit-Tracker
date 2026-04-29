"use client";
import { Dot } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      const isLoggedIn = JSON.parse(
        localStorage.getItem("habit-tracker-session") || "null",
      );

      if (isLoggedIn) {
        router.replace("/dashboard");
      } else {
        router.replace("/login");
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div
      data-testid="splash-screen"
      className="bg-[url('/background.png')] bg-cover bg-white bg-center bg-no-repeat h-screen flex justify-center items-center"
    >
      <section className="space-y-4">
        <figure>
          <Image
            src={"/header.png"}
            width={448}
            height={448}
            alt="welcome figure"
            loading="eager"
          />
        </figure>
        <h1 className="text-[#0058BE] text-4xl font-extrabold text-center">
          HabitCoach
        </h1>
        <p className="text-base text-center ">Ignite Your Potential</p>
        <div className="flex flex-col items-center">
          <span className="flex justify-center -space-x-6">
            <Dot fill="#0058BE" color="#0058BE" size={32} />
            <Dot color="#0058BE80" size={32} />
            <Dot color="#0058BE1A" size={32} />
          </span>
          <p className="animate-pulse text-base">WARMING UP</p>
        </div>
      </section>
    </div>
  );
}
