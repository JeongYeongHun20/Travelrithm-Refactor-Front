"use client";

import { usePathname } from "next/navigation";
import { Box } from "@mui/material";
import TopNavbar from "@/components/Buttons/ButtonAppbar";
import Footer from "@/components/Footer/Footer";
import { Suspense } from "react";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname()
  const isLoginPage = pathname === "/"
  const signUpPage = pathname === '/SignUp'

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", }}>
      {!(isLoginPage !== signUpPage) && <TopNavbar />}
        <Box component="main" sx={{ flexGrow: 1, overflow:'auto' }}>
          <Suspense>
            {children}
          </Suspense>
        </Box>
      {!(isLoginPage !== signUpPage)&& <Footer />}
    </Box>
  );
}
