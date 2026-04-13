import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createRoutesFromElements, Route,
  createBrowserRouter, RouterProvider,
} from "react-router-dom";
import HomePage from "./Pages/HomePage.jsx";
import AuthPage from "./Pages/AuthPage.jsx";
import ForgotPasswordPage from "./Pages/ForgotPassword.jsx";
import ResetPage from "./Pages/ResetPage.jsx";
import ProfilePage from "./Pages/ProfilePage.jsx";
import SirenPage from "./Pages/SirenPage.jsx";
import SosPage from "./Pages/SosPage.jsx";
import FakeCall from "./Pages/FakeCall.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import AboutPage from "./Pages/AboutPage.jsx";
import ContactPage from "./Pages/ContactPage.jsx";
import LegalAwareness from "./Pages/LegalAwareness.jsx";
import SelfDefencePage from "./Pages/SelfDefencePage.jsx";
import MentalHealthPage from "./Pages/MentalHealthPage.jsx";
import DomesticAbusePage from "./Pages/DomesticAbusePage.jsx";
import BlogPage from "./Pages/BlogPage.jsx";
import ServicesPage from "./Pages/ServicesPage.jsx";
import NearbyPlaces from "./components/NearbyPlaces.jsx";
import HelplinesPage from "./Pages/HelplinesPage.jsx";

const appRouter = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/helplines" element={<HelplinesPage />} />

      <Route path="auth" element={<AuthPage />} />
      <Route path="forgotPassword" element={<ForgotPasswordPage />} />
      <Route path="resetPassword" element={<ResetPage />} />
      <Route path="siren" element={<SirenPage />} />

      <Route element={<PrivateRoute />}>
        <Route path="me" element={<ProfilePage />} />
        <Route path="sos" element={<SosPage />} />
        <Route path="fakeCall" element={<FakeCall />} />
        <Route path="/nearbyPlace" element={<NearbyPlaces />} />
        <Route path="/awareness" element={<LegalAwareness />} />
        <Route path="/selfDefence" element={<SelfDefencePage />} />
        <Route path="/mentalHealth" element={<MentalHealthPage />} />
        <Route path="/domesticAbuse" element={<DomesticAbusePage />} />
      </Route>
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={appRouter} />
);
