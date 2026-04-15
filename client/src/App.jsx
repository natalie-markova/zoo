import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router-dom";
import { setAccessToken } from "../utils/axios.instance";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const hasSessionFlag = localStorage.getItem("zoo-has-session") === "1";
      if (!hasSessionFlag) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      try {
        const response = await axios("http://localhost:5001/api/tokens/refresh", {
          withCredentials: true,
        });
        if (response.status === 200) {
          if (response.data?.accessToken) {
            setAccessToken(response.data.accessToken);
          }
          setUser(response.data.user);
        } else {
          setUser(null);
          localStorage.removeItem("zoo-has-session");
        }
      } catch {
        setUser(null);
        localStorage.removeItem("zoo-has-session");
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">Loading</div>
    );
  }

  return (
    <>
      <nav className="flex w-full">
        <Navbar user={user} setUser={setUser} />
      </nav>
      <main>
        <Outlet context={{ user, setUser }} />
      </main>
    </>
  );
};

export default App;