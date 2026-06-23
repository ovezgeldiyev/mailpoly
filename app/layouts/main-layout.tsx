"use client";
import React from "react";
import { ThemeProvider } from "../providers/ThemeProvider";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { usePathname } from "next/navigation";

const MainLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const pathname = usePathname();
  const isHidden =
    pathname === "/sign-in" ||
    pathname === "/sign-up" ||
    pathname === "/404";
  return (
    <ThemeProvider>
      {!isHidden && <Header />}
      {children}
      {!isHidden && <Footer />}
    </ThemeProvider>
  );
};

export default MainLayout;
