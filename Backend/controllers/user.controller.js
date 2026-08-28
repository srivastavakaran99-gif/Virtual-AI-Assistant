import User from "../models/user.model.js";
import uploadOnCloudinary from "../config/cloudinary.js";
import geminiResponse from "../gemini.js";
import moment from "moment";
export const getCurrentUser = async (req, res, next) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({
      message: "Get current User Error",
    });
  }
};

export const updateAssistant = async (req, res) => {
  try {
    const { assistantName, imageUrl } = req.body;
    console.log({ assistanName: assistantName, imageUrl: imageUrl });
    // console.log("req.userId:", req.userId);
    // console.log("req.body:", req.body);
    // console.log("req.file:", req.file);
    let assistantImage;
    if (req.file) {
      // console.log("req fiel run---------");
      assistantImage = await uploadOnCloudinary(req.file.path);
      // console.log("assistantImage1 :", assistantImage);
    } else {
      assistantImage = imageUrl;
      // console.log("assistantImage2 :", assistantImage);
    }
    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        assistantName,
        assistantImage,
      },
      { returnDocument: "after" },
    ).select("-password");
    // console.log("user", user);
    return res.status(200).json(user);
  } catch (error) {
    // console.error("Update Assistant Error:", error);

    return res.status(400).json({
      message: error.message,
    });
  }
};

export const askToAssistant = async (req, res) => {
  console.log("AsktoAssis. Run------------");
  try {
    const { command } = req.body;
    if (!command || typeof command !== "string") {
      return res.status(400).json({
        response: "Command is required",
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        response: "User not found",
      });
    }
    // user.history.push(command)
    // await user.save()
    await User.findByIdAndUpdate(req.userId, {
      $push: {
        history: command,
      },
    });
    const userName = user.name;
    const assistantName = user.assistantName;
    const start = performance.now();
    const result = await geminiResponse(command, assistantName, userName);
    console.log(
      "🤖 Gemini API Time:",
      ((performance.now() - start) / 1000).toFixed(2),
      "seconds",
    );
    if (typeof result.message !== "string") {
      return res.status(500).json({
        response: "Invalid response received from Gemini",
      });
    }
    // console.log("result:", result);
    console.log("message:", result.message);
    let retryTime = null;
    if (result.status === 429) {
      const retryMatch = result.message.match(/Please retry in ([\d.]+)s/);
      retryTime = retryMatch ? parseFloat(retryMatch[1]).toFixed(2) : null;

      console.log("Retry Time:", retryTime, "seconds");
    }
    console.log("status:", result.status);
    if (result.status !== 200) {
      return res.status(result.status || 500).json({
        response: result.message || "Gemini API error",
        time: retryTime,
      });
    }
    const jsonMatch = result.message.match(/{[\s\S]*}/);

    if (!jsonMatch) {
      return res.status(400).json({
        response: "Sorry, i can't understand",
      });
    }
    // console.log({
    //   user: user,
    //   userName: user.name,
    //   assistantName: user.assistantName,
    //   result: result.message,
    //   status: result.status,
    //   jsonMatch: jsonMatch,
    // });
    const gemResult = JSON.parse(jsonMatch[0]);
    const type = gemResult.type;
    console.log(gemResult);
    switch (type) {
      case "get_time":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current time is ${moment().format("hh:mm:ss A")}`,
        });

      case "get_date":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current date is ${moment().format("DD MMMM YYYY")}`,
        });

      case "get_day":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Today is ${moment().format("dddd")}`,
        });

      case "get_month":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current month is ${moment().format("MMMM")}`,
        });

      case "get_year":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current year is ${moment().format("YYYY")}`,
        });

      case "google_search":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      case "youtube_search":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      case "youtube_play":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      case "general":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      case "calculator_open":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      case "instagram_open":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      case "facebook_open":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      case "weather_show":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });
      case "youtube_open":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });
      default:
        return res.status(400).json({
          response: "Sorry, I can't understand your command....",
        });
    }
  } catch (err) {
    console.error("❌ askToAssistant Error:", err);

    return res.status(500).json({
      response: "ask assistant error",
      error: err.message,
    });
  }
};
