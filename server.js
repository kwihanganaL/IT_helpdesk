
import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __dirname = path.dirname(
    fileURLToPath(import.meta.url)
);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const instructions = `
You are the AI IT Helpdesk Assistant for
Rwanda Polytechnic - Musanze College.

Your users are students, staff and IT technicians.

Help users troubleshoot:
- Wi-Fi and internet problems
- Computer problems
- Printer problems
- Email problems
- Account login problems
- Software installation problems
- Network issues

Give friendly, clear, step-by-step answers.

Important rules:
- Never ask users for passwords.
- Never request verification codes.
- Do not pretend to access college systems.
- Do not claim to create support tickets.
- For serious security issues, advise contacting
  an authorized college IT technician.
`;

function getOfflineReply(message) {
    const question = message.toLowerCase();
    let guidance;

    if (/phish|scam|hack|virus|malware|suspicious|security/.test(question)) {
        guidance = "Do not open suspicious links or attachments, and do not share passwords or verification codes. If you suspect a device is infected, disconnect it from the network and contact an authorized college IT technician.";
    } else if (/wi[\s-]?fi|wireless|internet|network|connectivity/.test(question)) {
        guidance = "1. Check that Wi-Fi is on and airplane mode is off. 2. Disconnect and reconnect to the college network using your own authorized sign-in. 3. Check whether another site or device can connect. 4. If it still fails, contact an IT technician and share your location, device type, and when the issue started. Never send your password.";
    } else if (/password|login|log in|sign in|account|locked out/.test(question)) {
        guidance = "Check Caps Lock and your keyboard layout, then use the college's official password-reset process. If you remain locked out, contact an authorized IT technician. Never share your password or verification codes in chat.";
    } else if (/printer|printing|print/.test(question)) {
        guidance = "1. Check that the printer is powered on and shows no paper or toner warning. 2. Confirm your device is connected to the correct printer. 3. Check the print queue for paused or failed jobs. 4. Try a test page; if the issue continues, contact IT with the printer name and any error shown.";
    } else if (/computer|laptop|slow|freeze|startup|boot/.test(question)) {
        guidance = "Save your work, close unused applications, and restart the computer. Check that it has power and note any error message. Avoid opening the device or installing unfamiliar repair tools; contact IT if the issue continues.";
    } else {
        guidance = "Try restarting the affected device and note any error message and when the issue began. Do not share passwords or verification codes. For tailored troubleshooting, contact an authorized college IT technician and include your device type and the steps you have already tried.";
    }

    return `Offline guidance (the AI service is temporarily out of quota):\n\n${guidance}`;
}

app.get("/api/health", (req, res) => {
    res.json({ status: "Server is running" });
});

app.post("/api/chat", async (req, res) => {
    try {
        const message = req.body.message?.trim();

        if (!message) {
            return res.status(400).json({
                error: "Please enter your question."
            });
        }

        if (message.length > 2000) {
            return res.status(400).json({
                error: "Your message is too long."
            });
        }

        if (!process.env.OPENAI_API_KEY) {
            return res.status(503).json({
                error: "AI chatbot is not configured."
            });
        }

        const client = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY
        });

        const response = await client.responses.create({
            model: process.env.OPENAI_MODEL || "gpt-6",
            instructions: instructions,
            input: message,
            max_output_tokens: 500
        });

        res.json({
            reply: response.output_text
        });

    } catch (error) {
        console.error(error);

        if (error.code === "credit_balance_exhausted" || error.code === "insufficient_quota" || error.status === 429) {
            return res.json({
                reply: getOfflineReply(req.body.message),
                source: "offline"
            });
        }

        if (error.status === 401 || error.status === 403) {
            return res.status(503).json({
                error: "The AI assistant service needs attention. Please contact the IT helpdesk."
            });
        }

        res.status(500).json({
            error: "Sorry, something went wrong. Try again."
        });
    }
});

app.listen(PORT, () => {
    console.log(
        `IT Helpdesk running at http://localhost:${PORT}`
    );
});
