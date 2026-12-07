import SEOManager from "./components/common/SEOManager";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import ScrollToTop from "./components/common/ScrollToTop";

import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

import "./App.css";

// ======================================
// NOT FOUND PAGE
// ======================================

function NotFound() {
  return (
    <main className="not-found container">

      <span className="eyebrow">
        Error 404
      </span>

      <h1>Page Not Found</h1>

      <p>
        The page you're looking for doesn't exist
        or may have been moved.
      </p>

      <Link
        to="/"
        className="button button-primary"
      >
        Back to Homepage
      </Link>

    </main>
  );
}

// ======================================
// MAIN APPLICATION
// ======================================

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <SEOManager />

      <Navbar />

      <Routes>

        {/* Homepage */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* Product Features */}

        <Route
          path="/features"
          element={<Features />}
        />

        {/* Pricing */}

        <Route
          path="/pricing"
          element={<Pricing />}
        />

        {/* About */}

        <Route
          path="/about"
          element={<About />}
        />

        {/* Contact */}

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Legal */}

        <Route
          path="/privacy"
          element={<Privacy />}
        />

        <Route
          path="/terms"
          element={<Terms />}
        />

        {/* 404 */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;