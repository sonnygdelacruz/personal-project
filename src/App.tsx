import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loginform from "./components/LoginForm";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomePage from "./components/HomePage";
import { Toaster } from "sonner";

const clientQuery = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={clientQuery}>
        <BrowserRouter>
          <Toaster />
          <Routes>
            <Route path="/" element={<Loginform />}></Route>
            <Route path="/login" element={<Loginform />} />
            <Route path="/home" element={<HomePage />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </>
  );
}
export default App;
