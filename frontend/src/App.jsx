import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import Header from "./components/Header";
import "./index.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/chat"
            element={
              <>
                <Header />
                <ChatPage />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
