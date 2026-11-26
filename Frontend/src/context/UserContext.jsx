import { createContext, useState, useEffect } from "react";
import axios from "axios";
export const userDataContext = createContext();

function UserContext({ children }) {
  const serverUrl = "https://virtual-ai-assistant-2.onrender.com";
  axios.defaults.withCredentials = true;
  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [BackendImage, setBackendImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/current`, {
        withCredentials: true,
      });
      setUserData(result.data);
      console.log("User Data : ", result.data);
    } catch (error) {
      console.log(error);
    }
  };
  //===================================================================
  const getGeminiResponse = async (command) => {
    try {
      const start = performance.now();
      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        { command },
        { withCredentials: true },
      );
      const end = performance.now();
      if (!result.data) {
        throw Error("result not get");
      }
      console.log(
        "🌐 Backend Request Time:",
        ((end - start) / 1000).toFixed(2),
        "seconds",
      );

      console.log("getGeminiResponse :", result.data);
      return result.data;
    } catch (error) {
      if (error.response?.status === 429) {
        const retryTime = error.response.data.time;

        console.log("Gemini limit exceeded:", retryTime, "seconds");

        return {
          type: "rate_limit",
          retryTime: retryTime,
        };
      }
      console.log("GeminiResponse Error :", error);
      console.log("Message Error :", error.message);
      console.log("Status :", error.response?.status);
      console.log("Server Response :", error.response?.data);
      console.log("Message :", error.message);
      return null;
    }
  };
  //=======================================================================
  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
    serverUrl,
    userData,
    setUserData,
    BackendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
    getGeminiResponse,
  };
  return (
    <div>
      <userDataContext.Provider value={value}>
        {children}
      </userDataContext.Provider>
    </div>
  );
}

export default UserContext;
