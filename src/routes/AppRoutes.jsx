import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import AboutUs from "../pages/AboutUs.jsx";
import WhyUs from "../pages/WhyUs.jsx";
import UnlimitedPlans from "../pages/UnlimitedPlans.jsx";
import HomeWifiPlans from "../pages/HomeWifiPlans.jsx";
import LeasedLinePlans from "../pages/LeasedLinePlans.jsx";
import EnterprisePlans from "../pages/EnterprisePlans.jsx";
import WebHostingPlans from "../pages/WebHostingPlans.jsx";
import ContactUs from "../pages/ContactUs.jsx";
import BroadbandPlans from "../pages/BroadBandPlans.jsx";
import PartnerWithUs from "../pages/PartnerWithUs.jsx";
import LocationDetail from "../pages/LocationDetail.jsx";
import MyAccount from "../pages/MyAccount.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/why-us" element={<WhyUs />} />
      <Route path="/unlimited-plans" element={<UnlimitedPlans />} />
      <Route path="/broadband-plans" element={<BroadbandPlans />} />
      <Route path="/home-wifi-plans" element={<HomeWifiPlans />} />
      <Route path="/leased-line-plans" element={<LeasedLinePlans />} />
      <Route path="/enterprise-solutions" element={<EnterprisePlans />} />
      <Route path="/web-hosting" element={<WebHostingPlans />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/partner-with-us" element={<PartnerWithUs />} />
      <Route path="/locations/:city" element={<LocationDetail />} />
      <Route path="/my-account" element={<MyAccount/>} />
    </Routes>
  );
}
