import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RootLayout() {
  return (
    <main className="text-primary font-roboto min-h-screen bg-[#121325] py-12">
      <Header />
      <Outlet />
      <Footer className="mt-6" />
    </main>
  );
}
