import { lazy, Suspense, useState } from "react";
import { Routes, Route } from "react-router-dom";

import TopBar from "./components/TopBar";
import Header from "./components/Header";
import PageSeo from "./components/PageSeo";
import PublicAnalytics from "./components/PublicAnalytics";


import Home from "./pages/Home";
import PublicServices from "./pages/PublicServices";
import ServiceDetail from "./pages/ServiceDetail";
import Resources from "./pages/Resources";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

const ProtectedRoute = lazy(() => import("./components/ProtectedRoute"));
const ClientPortal = lazy(() => import("./pages/ClientPortal"));
const UploadDocuments = lazy(() => import("./pages/UploadDocuments"));
const Appointments = lazy(() => import("./pages/Appointments"));
const Messages = lazy(() => import("./pages/Messages"));
const Payments = lazy(() => import("./pages/Payments"));
const MyProfile = lazy(() => import("./pages/MyProfile"));
const MyCase = lazy(() => import("./pages/MyCase"));
const Forms = lazy(() => import("./pages/Forms"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const MyDocuments = lazy(() => import("./pages/MyDocuments"));
const UpdatePassword = lazy(() => import("./pages/UpdatePassword"));

function App() {
  const [language, setLanguage] = useState("en");

  return (
    <>
      <PageSeo language={language} />
      <PublicAnalytics />
      <TopBar
        language={language}
        setLanguage={setLanguage}
      />

      <Header language={language} />

      <Suspense fallback={null}>
      <Routes>
        <Route
          path="/"
          element={<Home language={language} />}
        />

        <Route
          path="/services"
          element={<PublicServices language={language} />}
        />

        <Route
          path="/services/:serviceSlug"
          element={<ServiceDetail language={language} />}
        />

    <Route
  path="/client-portal"
  element={
    <ProtectedRoute>
      <ClientPortal language={language} />
    </ProtectedRoute>
  }
/>

   <Route
  path="/client-portal/my-case"
  element={
    <ProtectedRoute>
      <MyCase language={language} />
    </ProtectedRoute>
  }
/>
        <Route
  path="/appointments"
  element={
    <ProtectedRoute>
      <Appointments />
    </ProtectedRoute>
  }
/>

<Route
  path="/messages"
  element={
    <ProtectedRoute>
      <Messages />
    </ProtectedRoute>
  }
/>

<Route
  path="/payments"
  element={
    <ProtectedRoute>
      <Payments />
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <MyProfile />
    </ProtectedRoute>
  }
/>

<Route
  path="/client-portal"
  element={
    <ProtectedRoute>
      <ClientPortal language={language} />
    </ProtectedRoute>
  }
/>

<Route
  path="/forms"
  element={
    <ProtectedRoute>
      <Forms language={language} />
    </ProtectedRoute>
  }
/>

<Route path="/resources" element={<Resources language={language} />} />

<Route path="/about" element={<About language={language} />} />

<Route path="/contact" element={<Contact language={language} />} />

<Route
  path="/login"
  element={<Login />}
/>

<Route
  path="/register"
  element={<Register />}
/>

<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

<Route
  path="/update-password"
  element={<UpdatePassword />}
/>

        <Route
  path="/upload-documents"
  element={
    <ProtectedRoute>
      <UploadDocuments />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin-panel"
  element={
    <ProtectedRoute>
      <AdminPanel />
    </ProtectedRoute>
  }
/>

<Route
  path="/my-documents"
  element={
    <ProtectedRoute>
      <MyDocuments />
    </ProtectedRoute>
  }
/>

      </Routes>
      </Suspense>
      <WhatsAppButton />
      <Footer language={language} />
        </>
  );
}

export default App;
