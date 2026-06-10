import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Layout() {
  return (
    <div className="bg-[#111415] text-white min-h-screen overflow-x-hidden relative">
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-lime-400/5 blur-[100px] rounded-full" />

      <Header />

      <main className="pt-40 px-5 md:px-16">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
