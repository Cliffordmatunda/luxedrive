import { Outlet } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <main>
      <Header />
      <div className="h-24" />
      <Outlet />
      <Footer/>
    </main>
  );
}
