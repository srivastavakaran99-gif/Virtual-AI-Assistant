import React, { useContext, useState, useRef } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import aiImg from "../assets/ai.gif";
import userImg from "../assets/user.gif";
import { CgMenuRightAlt } from "react-icons/cg";
import { RxCross1 } from "react-icons/rx";
function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } =
    useContext(userDataContext);
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const isSpeakingRef = useRef(false);
  const [userText, setUserText] = useState("");
  const [aiText, setaiText] = useState("");
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis;
  const isProcessingRef = useRef(false); //self
  const isRecognizingRef = useRef(false);
  const [ham, setHam] = useState(false);
  const handleLogOut = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      navigate("/signin");
    } catch (err) {
      console.log("handleLogOut Error : ", err);
      console.log("Message Error :", err.message);
    }
  };

  const speak = (text) => {
    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);

      console.log("🔊 Speaking:", text);

      utterance.lang = "hi-IN";

      const voices = window.speechSynthesis.getVoices();

      const hindiVoice = voices.find((voice) => voice.lang === "hi-IN");

      if (hindiVoice) {
        utterance.voice = hindiVoice;
      }

      isSpeakingRef.current = true;

      utterance.onstart = () => {
        console.log("🔊 Speech Started");
        setaiText(text);
      };

      utterance.onend = () => {
        console.log("🔊 Speech Ended");
        setaiText("");
        isSpeakingRef.current = false;

        resolve();
      };

      utterance.onerror = (error) => {
        console.log("❌ Speech Error:", error);

        // Error hone par bhi AI image hata do
        setaiText("");
        isSpeakingRef.current = false;

        resolve();
      };

      synth.speak(utterance);
    });
  };
  const handleCommand = async (data) => {
    const { type, userInput, response } = data;
    await speak(response);
    if (type === "google_search") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    if (type === "youtube_search") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
    }
    if (type === "youtube_play") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
    }
    if (type === "weather_show") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    if (type === "general") {
      console.log(userInput);
    }
  };

  const handleDirectCommand = async (command) => {
    const text = command.toLowerCase().trim();

    // ================= YOUTUBE =================
    if (
      text.includes("youtube") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("chala") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening YouTube.");
      window.open("https://www.youtube.com/", "_blank");
      return true;
    }

    // ================= GOOGLE =================
    if (
      text.includes("google") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening Google.");
      window.open("https://www.google.com/", "_blank");
      return true;
    }

    // ================= GMAIL =================
    if (
      text.includes("gmail") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening Gmail.");
      window.open("https://mail.google.com/", "_blank");
      return true;
    }

    // ================= INSTAGRAM =================
    if (
      text.includes("instagram") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening Instagram.");
      window.open("https://www.instagram.com/", "_blank");
      return true;
    }

    // ================= FACEBOOK =================
    if (
      text.includes("facebook") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening Facebook.");
      window.open("https://www.facebook.com/", "_blank");
      return true;
    }

    // ================= WHATSAPP =================
    if (
      text.includes("whatsapp") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening WhatsApp.");
      window.open("https://web.whatsapp.com/", "_blank");
      return true;
    }

    // ================= LINKEDIN =================
    if (
      text.includes("linkedin") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening LinkedIn.");
      window.open("https://www.linkedin.com/", "_blank");
      return true;
    }

    // ================= GITHUB =================
    if (
      text.includes("github") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening GitHub.");
      window.open("https://github.com/", "_blank");
      return true;
    }

    // ================= NETFLIX =================
    if (
      text.includes("netflix") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening Netflix.");
      window.open("https://www.netflix.com/", "_blank");
      return true;
    }

    // ================= AMAZON =================
    if (
      text.includes("amazon") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening Amazon.");
      window.open("https://www.amazon.in/", "_blank");
      return true;
    }

    // ================= FLIPKART =================
    if (
      text.includes("flipkart") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening Flipkart.");
      window.open("https://www.flipkart.com/", "_blank");
      return true;
    }

    // ================= CALCULATOR =================
    if (
      text.includes("calculator") &&
      (text.includes("open") ||
        text.includes("khol") ||
        text.includes("kholo") ||
        text.includes("launch") ||
        text.includes("on"))
    ) {
      await speak("Okay, opening calculator.");
      window.open("https://www.google.com/search?q=calculator", "_blank");
      return true;
    }

    return false;
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log("❌ Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognitionRef.current = recognition;

    let isMounted = true;
    let shouldRestart = true;
    let restartTimer = null;

    const startRecognition = (delay = 500) => {
      if (!isMounted || !shouldRestart) return;

      clearTimeout(restartTimer);

      restartTimer = setTimeout(() => {
        if (!isMounted || !shouldRestart) return;

        if (isSpeakingRef.current) return;
        if (isProcessingRef.current) return;
        if (isRecognizingRef.current) return;

        try {
          console.log("🎤 Starting recognition...");
          recognition.start();
        } catch (error) {
          if (error.name !== "InvalidStateError") {
            console.log("❌ Recognition start error:", error);
          }
        }
      }, delay);
    };

    recognition.onstart = () => {
      if (!isMounted) return;

      console.log("🎤 Recognition Started");
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onspeechstart = () => {
      if (!isMounted) return;

      console.log("🗣️ Speech Started");
      setaiText("");
    };

    recognition.onresult = async (e) => {
      if (!isMounted) return;
      const result = e.results[e.resultIndex];

      if (!result || !result.isFinal) return;

      if (isProcessingRef.current) {
        console.log("⏸️ Result ignored: Command already processing");
        return;
      }

      const transcript = result[0].transcript.trim();

      if (!transcript) return;

      console.log("User Said:", transcript);

      const command = transcript.toLowerCase().trim();

      const assistantName = userData?.assistantName?.toLowerCase().trim();

      if (!assistantName) {
        console.log("⚠️ Assistant name not available");
        return;
      }

      if (!command.includes(assistantName)) {
        setUserText(
          `Please conversation mein mera naam use karein. Mera naam, 👉 ${assistantName},`,
        );
        console.log("⏭️ Wake word not found"); //---------------------
        return;
      }

      console.log("🎯 Wake word detected");

      setaiText("");
      setUserText(transcript);

      isProcessingRef.current = true;
      shouldRestart = false;

      clearTimeout(restartTimer);

      try {
        recognition.stop();
      } catch (error) {
        console.log("⚠️ Recognition stop error:", error);
      }

      isRecognizingRef.current = false;
      setListening(false);

      const actualCommand = command
        .replace(assistantName, "")
        .replace(/^[,\s]+/, "")
        .trim();

      console.log("🎯 Actual Command:", actualCommand);

      if (!actualCommand) {
        isProcessingRef.current = false;
        shouldRestart = true;
        startRecognition(700);
        return;
      }

      try {
        const start = performance.now();
        const handled = await handleDirectCommand(actualCommand);

        if (handled) {
          console.log("⚡ Direct command handled:", actualCommand);

          isProcessingRef.current = false;
          shouldRestart = true;

          startRecognition(700);
          console.log(
            "⚡ Handle direct command Time:",
            ((performance.now() - start) / 1000).toFixed(2),
            "seconds",
          );
          return;
        }
      } catch (error) {
        console.log("❌ Direct command error:", error);

        isProcessingRef.current = false;
        shouldRestart = true;

        startRecognition(1000);

        return;
      }

      console.log("🚀 Sending command to Gemini:", actualCommand);

      try {
        const start1 = performance.now();
        const data = await getGeminiResponse(actualCommand);

        console.log("🤖 Gemini:", data);
        console.log(
          "⚡ semini data Time:",
          ((performance.now() - start1) / 1000).toFixed(2),
          "seconds",
        );

        if (data?.type === "rate_limit") {
          const retryTime = parseFloat(data.retryTime);

          const message = `Sorry ${userData?.name}, your Gemini limit has been exceeded. Please try again after ${retryTime.toFixed(
            0,
          )} seconds.`;

          setaiText(message);

          await speak(message);

          setUserText("");
          setaiText("");
        } else if (data) {
          await handleCommand(data);
          setUserText("");
        } else {
          console.log("⚠️ Gemini returned no data");
        }
      } catch (error) {
        console.log("❌ Gemini command error:", error);
      } finally {
        isProcessingRef.current = false;
        shouldRestart = true;

        if (isMounted) {
          startRecognition(700);
        }
      }
    };

    recognition.onend = () => {
      if (!isMounted) return;

      console.log("🔴 Recognition Ended");

      isRecognizingRef.current = false;
      setListening(false);

      if (!shouldRestart) {
        console.log("⏸️ Recognition restart disabled");
        return;
      }

      if (isProcessingRef.current) {
        console.log("⏸️ Recognition ended while command is processing");
        return;
      }

      if (isSpeakingRef.current) {
        console.log("⏸️ Recognition ended while AI is speaking");
        return;
      }

      startRecognition(700);
    };

    recognition.onerror = (e) => {
      if (!isMounted) return;

      console.log("❌ Speech Error:", e.error);

      isRecognizingRef.current = false;
      setListening(false);

      if (e.error === "aborted") {
        console.log("🛑 Recognition aborted");

        if (!shouldRestart) {
          return;
        }

        return;
      }

      if (isProcessingRef.current) {
        console.log("⏸️ Speech error ignored: Command processing");
        return;
      }

      if (isSpeakingRef.current) {
        console.log("⏸️ Speech error ignored: AI speaking");
        return;
      }

      if (e.error === "no-speech") {
        console.log("🔇 No speech detected");
        startRecognition(1000);
        return;
      }

      if (e.error === "audio-capture") {
        console.log("🎙️ Microphone capture error");
        startRecognition(1500);
        return;
      }

      if (e.error === "network") {
        console.log("🌐 Speech recognition network error");
        startRecognition(2000);
        return;
      }

      startRecognition(1500);
    };

    startRecognition(500);

    return () => {
      setUserText(""); //--------------------------
      console.log("🧹 Cleaning up recognition");

      isMounted = false;
      shouldRestart = false;

      clearTimeout(restartTimer);

      isRecognizingRef.current = false;
      isProcessingRef.current = false;

      setListening(false);

      try {
        recognition.stop();
      } catch (error) {
        console.log("⚠️ Cleanup stop error:", error);
      }

      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[100vh] overflow-hidden bg-gradient-to-t from-black to-[#02023d] flex justify-center items-center flex-col gap-[15px]">
      {aiText && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute w-[180%] h-[180%] -left-[40%] -top-[40%] rounded-full bg-[conic-gradient(from_0deg,rgba(0,255,255,0.12),rgba(80,0,255,0.14),rgba(255,0,200,0.10),rgba(0,150,255,0.14),rgba(0,255,255,0.12))] blur-[70px] animate-spin [animation-duration:12s]" />
          <div className="absolute w-[500px] h-[500px] -left-[180px] top-[10%] rounded-full bg-cyan-400/15 blur-[90px] animate-pulse [animation-duration:3s]" />
          <div className="absolute w-[500px] h-[500px] -right-[180px] top-[20%] rounded-full bg-purple-500/15 blur-[100px] animate-pulse [animation-duration:4s]" />
          <div className="absolute w-[450px] h-[450px] left-[25%] -bottom-[250px] rounded-full bg-fuchsia-500/10 blur-[100px] animate-pulse [animation-duration:5s]" />
          <div className="absolute w-[180%] h-[3px] left-[-40%] top-[35%] bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent blur-[3px] animate-pulse" />
          <div className="absolute w-[180%] h-[2px] left-[-40%] top-[65%] bg-gradient-to-r from-transparent via-purple-300/30 to-transparent blur-[3px] animate-pulse [animation-delay:500ms]" />
        </div>
      )}

      <div className="hidden lg:flex fixed z-50 top-[20px] right-[20px] gap-[10px]">
        <button
          className="group relative h-[42px] px-[16px] rounded-xl border border-red-400/40 bg-black/40 backdrop-blur-md text-red-300 text-[14px] font-semibold tracking-wide overflow-hidden transition-all duration-300 ease-out hover:border-red-300 hover:bg-red-500/10 hover:text-red-200 hover:shadow-[0_0_18px_rgba(248,113,113,0.35)] hover:-translate-y-[2px] active:translate-y-0"
          onClick={handleLogOut}
        >
          <span className="relative z-10">Log Out</span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </button>

        <button
          className="group relative h-[42px] px-[17px] rounded-xl border border-cyan-400/40 bg-black/40 backdrop-blur-md text-cyan-300 text-[14px] font-semibold tracking-wide overflow-hidden transition-all duration-300 ease-out hover:border-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:-translate-y-[2px] active:translate-y-0"
          onClick={() => navigate("/customize")}
        >
          <span className="relative z-10">Customize</span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </button>
      </div>

      <CgMenuRightAlt
        className="lg:hidden absolute z-20 top-[20px] right-[20px] w-[38px] h-[38px] p-[6px] text-cyan-300 cursor-pointer rounded-xl border border-cyan-400/40 bg-black/40 backdrop-blur-md transition-all duration-300 ease-out hover:text-cyan-100 hover:border-cyan-300 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:scale-105 active:scale-90 active:rotate-180 active:text-white active:border-cyan-200 active:bg-cyan-400/20 active:shadow-[0_0_30px_rgba(34,211,238,0.8)] select-none"
        onClick={() => setHam(true)}
      />

      <div
        className={`lg:hidden fixed inset-0 z-50 w-full h-dvh bg-[#00000028] backdrop-blur-lg p-[20px] flex flex-col gap-[20px] items-start ${ham ? "translate-x-0" : "translate-x-full"} transition-transform duration-300`}
      >
        <RxCross1
          className="text-cyan-300 absolute top-[20px] right-[20px] w-[38px] h-[38px] p-[7px] cursor-pointer rounded-xl border border-cyan-400/40 bg-black/40 backdrop-blur-md transition-all duration-300 ease-out hover:text-cyan-100 hover:border-cyan-300 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:rotate-90 hover:scale-105 active:scale-90 active:rotate-180 active:text-white active:border-cyan-200 active:bg-cyan-400/20 active:shadow-[0_0_30px_rgba(34,211,238,0.8)] select-none"
          onClick={() => setHam(false)}
        />

        <button
          className="group relative h-[48px] px-[22px] rounded-xl border border-red-400/40 bg-black/50 backdrop-blur-md text-red-300 text-[15px] font-semibold tracking-wide overflow-hidden transition-all duration-300 ease-out hover:border-red-300 hover:bg-red-500/10 hover:text-red-200 hover:shadow-[0_0_20px_rgba(248,113,113,0.4)] hover:-translate-y-[2px] active:scale-95 active:border-red-300 active:bg-red-500/20 active:shadow-[0_0_25px_rgba(248,113,113,0.55)] mt-[50px]"
          onClick={handleLogOut}
        >
          <span className="relative z-10">Log Out</span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-300/20 to-transparent -translate-x-full transition-transform duration-700 group-active:translate-x-full group-hover:translate-x-full" />
        </button>

        <button
          className="group relative h-[48px] px-[22px] rounded-xl border border-cyan-400/40 bg-black/50 backdrop-blur-md text-cyan-300 text-[15px] font-semibold tracking-wide overflow-hidden transition-all duration-300 ease-out hover:border-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200 hover:shadow-[0_0_22px_rgba(34,211,238,0.45)] hover:-translate-y-[2px] active:scale-95 active:border-cyan-300 active:bg-cyan-400/20 active:shadow-[0_0_28px_rgba(34,211,238,0.6)]"
          onClick={() => navigate("/customize")}
        >
          <span className="relative z-10">Customize</span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent -translate-x-full transition-transform duration-700 group-active:translate-x-full group-hover:translate-x-full" />
        </button>

        <div className="relative w-full h-[2px] overflow-hidden rounded-full bg-cyan-400/20 shadow-[0_0_8px_rgba(34,211,238,0.35)] animate-pulse">
          <div className="absolute top-0 left-0 h-full w-[35%] rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9),0_0_18px_rgba(34,211,238,0.7),0_0_30px_rgba(34,211,238,0.4)] animate-[slideGlow_2.5s_linear_infinite]" />
        </div>

        <h1 className="relative text-cyan-300 text-[18px] font-semibold tracking-[3px] uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.7)] before:content-[''] before:absolute before:-left-[12px] before:top-1/2 before:-translate-y-1/2 before:w-[4px] before:h-[22px] before:rounded-full before:bg-cyan-300 before:shadow-[0_0_10px_rgba(34,211,238,0.8)]">
          History
        </h1>

        <div className="w-full h-[400px] gap-[20px] overflow-y-auto overflow-x-hidden flex flex-col pr-[5px] scrollbar-none">
          {userData?.history?.map((his, index) => (
            <span
              key={index}
              className="group relative block w-full px-[14px] py-[10px] text-[15px] text-gray-300 leading-relaxed rounded-lg border border-cyan-400/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 ease-out hover:text-cyan-200 hover:border-cyan-400/30 hover:bg-cyan-400/[0.06] hover:shadow-[0_0_15px_rgba(34,211,238,0.12)] hover:translate-x-1"
            >
              {his}
            </span>
          ))}
        </div>
      </div>

      <div
        className={`relative z-10 w-[300px] h-[400px] flex justify-center items-center rounded-4xl transition-all duration-700 lg:w-[300px] lg:h-[400px] ${
          aiText
            ? "shadow-[0_0_20px_rgba(34,211,238,0.5),0_0_50px_rgba(168,85,247,0.3)]"
            : "shadow-[0_0_12px_rgba(34,211,238,0.25),0_0_25px_rgba(168,85,247,0.12)]"
        }`}
      >
        {!aiText && (
          <div className="absolute inset-[-10px] pointer-events-none">
            <div className="absolute inset-0 rounded-[38px] border border-cyan-300/30 shadow-[0_0_10px_rgba(34,211,238,0.35),0_0_25px_rgba(34,211,238,0.15)] animate-pulse [animation-duration:3s]" />
            <div className="absolute inset-[-4px] rounded-[40px] border border-purple-300/20 shadow-[0_0_15px_rgba(168,85,247,0.2)] animate-[spin_8s_linear_infinite]" />
          </div>
        )}

        {aiText && (
          <div className="lg:hidden absolute inset-[-20px] pointer-events-none">
            <div className="absolute inset-0 rounded-[45px] bg-cyan-400/10 blur-[18px] animate-pulse [animation-duration:1.8s]" />
            <div className="absolute inset-[-8px] rounded-[42px] border border-cyan-300/50 border-t-cyan-200 border-r-transparent animate-spin [animation-duration:2s]" />
            <div className="absolute inset-[-14px] rounded-[48px] border border-purple-400/30 border-b-purple-300 border-l-transparent animate-spin [animation-duration:3.5s] [animation-direction:reverse]" />
            <div className="absolute inset-[-20px] rounded-[55px] border border-cyan-300/20 border-l-cyan-200 border-t-transparent animate-spin [animation-duration:5s]" />
            <div className="absolute top-[-13px] left-[20%] w-[60%] h-[2px] rounded-full bg-cyan-200 shadow-[0_0_8px_rgba(34,211,238,1),0_0_20px_rgba(34,211,238,0.8)] animate-pulse" />
            <div className="absolute bottom-[-13px] left-[20%] w-[60%] h-[2px] rounded-full bg-purple-300 shadow-[0_0_8px_rgba(168,85,247,1),0_0_20px_rgba(168,85,247,0.8)] animate-pulse [animation-delay:500ms]" />
            <div className="absolute left-[-13px] top-[20%] w-[2px] h-[60%] rounded-full bg-cyan-200 shadow-[0_0_8px_rgba(34,211,238,1),0_0_18px_rgba(34,211,238,0.8)] animate-pulse [animation-delay:300ms]" />
            <div className="absolute right-[-13px] top-[20%] w-[2px] h-[60%] rounded-full bg-purple-300 shadow-[0_0_8px_rgba(168,85,247,1),0_0_18px_rgba(168,85,247,0.8)] animate-pulse [animation-delay:700ms]" />
            <div className="absolute top-[8%] right-[10%] w-[6px] h-[6px] rounded-full bg-cyan-200 shadow-[0_0_8px_rgba(34,211,238,1),0_0_20px_rgba(34,211,238,0.8)] animate-ping" />
            <div className="absolute bottom-[10%] left-[8%] w-[5px] h-[5px] rounded-full bg-purple-300 shadow-[0_0_8px_rgba(168,85,247,1),0_0_18px_rgba(168,85,247,0.8)] animate-ping [animation-delay:700ms]" />
            <div className="absolute top-0 left-0 w-[28px] h-[28px] border-t-2 border-l-2 border-cyan-200 shadow-[-3px_-3px_10px_rgba(34,211,238,0.5)] animate-pulse" />
            <div className="absolute top-0 right-0 w-[28px] h-[28px] border-t-2 border-r-2 border-cyan-200 shadow-[3px_-3px_10px_rgba(34,211,238,0.5)] animate-pulse [animation-delay:300ms]" />
            <div className="absolute bottom-0 left-0 w-[28px] h-[28px] border-b-2 border-l-2 border-purple-300 shadow-[-3px_3px_10px_rgba(168,85,247,0.5)] animate-pulse [animation-delay:500ms]" />
            <div className="absolute bottom-0 right-0 w-[28px] h-[28px] border-b-2 border-r-2 border-purple-300 shadow-[3px_3px_10px_rgba(168,85,247,0.5)] animate-pulse [animation-delay:700ms]" />
          </div>
        )}

        {aiText && (
          <>
            <div className="hidden lg:block absolute inset-[-8px] rounded-[32px] border border-cyan-300/60 shadow-[0_0_10px_rgba(34,211,238,0.8),0_0_25px_rgba(34,211,238,0.4)] animate-pulse" />
            <div className="hidden lg:block absolute inset-[-5px] rounded-[32px] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,rgba(34,211,238,0.9)_290deg,rgba(168,85,247,0.8)_320deg,transparent_350deg)] animate-spin [animation-duration:2.5s] blur-[1px]" />
          </>
        )}

        <div
          className={`relative w-full h-full rounded-4xl overflow-hidden bg-[#52095e64] ${
            aiText ? "ring-2 ring-cyan-300/50" : "ring-1 ring-cyan-300/20"
          } transition-all duration-700`}
        >
          <img
            src={userData?.assistantImage}
            alt="Assistant"
            className={`h-full w-full p-[10px] object-cover rounded-4xl ${
              aiText ? "scale-[1.02]" : "scale-100"
            } transition-transform duration-700`}
          />

          {aiText && (
            <div className="hidden lg:block absolute left-0 top-[-20%] w-full h-[20%] bg-gradient-to-b from-transparent via-cyan-300/40 to-transparent blur-[5px] animate-[ping]" />
          )}
        </div>
      </div>

      <h1 className="relative z-10 text-white text-[18px] font-semibold text-center tracking-[1px] transition-all duration-500 ease-out animate-[fadeIn_0.6s_ease-out]">
        <span className="inline-block relative px-[14px] py-[5px] rounded-xl border border-cyan-300/20 bg-cyan-400/[0.04] backdrop-blur-sm shadow-[0_0_12px_rgba(34,211,238,0.08)] transition-all duration-500">
          <span className="relative z-10">I'm {userData?.assistantName}</span>

          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-cyan-300/15 to-transparent opacity-70 animate-[shimmer_2.5s_linear_infinite] pointer-events-none" />

          <span className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-[4px] h-[4px] rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-pulse" />

          <span className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-[4px] h-[4px] rounded-full bg-purple-300 shadow-[0_0_8px_rgba(168,85,247,0.9)] animate-pulse" />
        </span>
      </h1>

      <div className="relative z-20 w-full min-h-[55px] px-[20px] flex justify-center items-center text-center pointer-events-none">
        {(aiText || userText) && (
          <div className="relative max-w-[90%] px-[16px] py-[9px] rounded-2xl border border-cyan-300/20 bg-black/30 backdrop-blur-md shadow-[0_0_18px_rgba(34,211,238,0.12)] animate-[textAppear_0.5s_ease-out]">
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
              <span className="absolute top-0 left-[-40%] w-[40%] h-full bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent skew-x-[-20deg] animate-[textScan_2.2s_linear_infinite]" />
            </div>

            <span className="absolute top-[-1px] left-[15%] w-[70%] h-[1px] rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_8px_rgba(34,211,238,0.8)] opacity-70" />

            <p
              className={`relative z-10 text-[16px] leading-relaxed font-medium break-words ${
                aiText
                  ? "text-cyan-100 drop-shadow-[0_0_8px_rgba(34,211,238,0.55)]"
                  : "text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.25)]"
              }`}
            >
              {aiText ? aiText : userText ? userText : null}
            </p>

            <span className="absolute bottom-[-1px] left-[25%] w-[50%] h-[1px] rounded-full bg-gradient-to-r from-transparent via-purple-300 to-transparent shadow-[0_0_8px_rgba(168,85,247,0.7)] opacity-60" />
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
