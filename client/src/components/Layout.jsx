import { Outlet, useLocation } from "react-router-dom";
import Banner from "./Banner.jsx";
import NavBar from "./NavBar.jsx";
import Footer from "./Footer.jsx";
import SponsorsSection from "../pages/home/SponsorsSection.jsx";

function Layout() {
    
    const {pathname} = useLocation();
    const isHome = pathname === "/";

    return (
        <>
            <Banner />
            {isHome && <SponsorsSection />}
            <NavBar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    );
}

export default Layout;