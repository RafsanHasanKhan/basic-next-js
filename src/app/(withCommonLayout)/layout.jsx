import Footer from "@/components/Shared/Footer";
import Navbar from "@/components/Shared/Navbar";


const layout = ({children}) => {
  return (
    <div>
      <Navbar></Navbar>
      <div className="h-screen">{children}</div>
      <Footer></Footer>
    </div>
  );
};

export default layout;