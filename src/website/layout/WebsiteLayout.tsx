import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

/** Shell for every public-facing page: navbar, routed content, footer. */
export default function WebsiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-50 font-outfit text-maroon-800 antialiased">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
