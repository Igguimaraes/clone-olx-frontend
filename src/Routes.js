import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import SignUp from "./pages/Signup";
import SignIn from "./pages/SignIn";
import AdPage from "./pages/AdPage";
import PrivateRoute from "./components/PrivateRoute";
import AddAd from "./pages/AddAd";
import Ads from "./pages/Ads";
import MyAccount from "./pages/MyAccount/MyAccount";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/signin" element={<SignIn />} />

      <Route path="my-account" element={<MyAccount />} />
      <Route path="signup" element={<SignUp />} />
      <Route path="ad/:id" element={<AdPage />} />
      <Route element={<PrivateRoute />}>
        <Route path="post-an-ad" element={<AddAd />} />
      </Route>
      <Route path="ads" element={<Ads />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
