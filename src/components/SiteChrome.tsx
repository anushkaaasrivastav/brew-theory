"use client";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AmbientLight } from "@/components/AmbientLight";
export function SiteChrome({children}:{children:React.ReactNode}) {
 const pathname=usePathname();
 if(pathname?.replace(/\/$/,"")==="/christmas-fortune") return <>{children}</>;
 return <><AmbientLight/><SmoothScroll/><ScrollProgress/><Navbar/><main>{children}</main><Footer/><ScrollToTop/></>;
}
