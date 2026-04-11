import Header from "./components/Header"
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

export default function Layout({ children }) {
  return (
    <div>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", flex: 1 }}>
          {children}
        </div>
      </div>

      <Footer />
    </div>
  );
}