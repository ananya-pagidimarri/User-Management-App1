import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function RootLayout() {
  return (
    <>
      <Header />

      <div className="min-h-screen">
        <Outlet />
      </div>

      <Footer />
    </>
  );
}

export default RootLayout;