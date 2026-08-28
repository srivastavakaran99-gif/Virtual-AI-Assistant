import { useContext, useState } from "react";
import { userDataContext } from "../context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";

function Customize2() {
  const { serverUrl, userData, BackendImage, selectedImage, setUserData } =
    useContext(userDataContext);
  const navigate = useNavigate();
  const [assistantName, setAssistantName] = useState(
    userData?.assistantName || "",
  );
  const [loading, setLoading] = useState(false);
  const handleUpdateAssistant = async () => {
    setLoading(true)
    try {
      let formData = new FormData();
      formData.append("assistantName", assistantName);
      if (BackendImage) {
        formData.append("assistantImage", BackendImage);
      } else {
        formData.append("imageUrl", selectedImage);
      }
      const result = await axios.post(
        `${serverUrl}/api/user/update`,
        formData,
        { withCredentials: true },
      );
      if (!result.data) {
        throw new Error("Result data not come");
      }
      // console.log("backendImage:", BackendImage);
      // console.log("selectedImage:", selectedImage);
      // console.log(formData.get("assistantImage"));
      // console.log(formData.get("imageUrl"));
      console.log("handleUpdateAssistant :", result.data);
      setUserData(result.data);
      setLoading(false)
      navigate("/")
    } catch (error) {
      setLoading(false)
      console.log("handleUpdateAssistant Error :", error.response?.data);
      console.log("Full Error:", error);
      console.log("Response:", error.response);
      console.log("Message:", error.message);
      console.log("Request:", error.request);
    }
  };
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px] relative ">
      
      <IoMdArrowRoundBack className="absolute top-[30px] left-[30px] cursor-pointer text-white w-[50px] h-[25px]" onClick={()=>{navigate("/customize")}}/>
      
      
      <h1 className="text-white text-[30px] text-center mb-[40px]">
        Enter your <span className="text-blue-300">assistant Name</span>
      </h1>
      
      
      <input
        type="text"
        placeholder="ex: Xyro"
        className="w-full max-w-[600px] h-[60px]  outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
        required
        onChange={(e) => setAssistantName(e.target.value)}
        value={assistantName}
      />
      {assistantName && (
        <button
          className="min-w-[300px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[19px] cursor-pointer"
          disabled={loading}
          onClick={() => {
            handleUpdateAssistant();
          }}
        >
          {!loading ? "Finally Create Your assistant" : "Loading......"}
        </button>
      )}
    </div>
  );
}

export default Customize2;
