import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Error from "./pages/Error";
import BarNav from "./components/BarNav";
import Footer from "./components/Footer";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import PrivateRoute from "./routes/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import { useState } from "react";

function App() {
  const [isAdmin, setAdmin]=useState(true)
  return (
    <>
      <BarNav isAdmin={isAdmin}/>
      <Routes>
        {/* la première route : page d'accueil http://localhost:5173/ */}
        <Route path="/" element={<Home />} />
        {/* la deuxième route : page services http://localhost:5173/services */}
        {/* nested Routes */}
        <Route path="/services" element={<Services />}>
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        {/* la troisième route : page contact http://localhost:5173/contact */}
        {/* route dynamique */}
        <Route path="/contact/:title" element={<Contact />} />

        {/* route protégée */}
        <Route path="/admin" element={<PrivateRoute isAdmin={isAdmin} />}>
          <Route index element={<Dashboard />} />
        </Route>

        {/* route dans le cas ou aucune route prédef ne correspond la barre d'url */}
        <Route path="/*" element={<Error />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
