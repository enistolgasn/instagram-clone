"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthImage from "./components/AuthImage";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import axios from "axios";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (token) {
      axios.post("http://127.0.0.1:8000/api/auth/verify", {
        token: token,
      }).then(() => {
        router.push("/home")
      }).catch(() => {
        localStorage.removeItem("access_token");
        router.push("/")
      })
    }
  }, [router]);

  return (
    <div className="w-full h-full flex-col items-center justify-center">
      <div className="w-full h-full max-h-[800px] flex items-center justify-center">
        <div className="w-full max-w-[935px] flex items-center justify-center px-[20px]">
          <AuthImage />
          <LoginForm />
        </div>
      </div>
      <Footer />
    </div>
  );
}
