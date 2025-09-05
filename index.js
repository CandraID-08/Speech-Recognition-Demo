// const express = require('express');
// const cors = require('cors');
// const OpenAI = require('openai');
// require('dotenv').config();

// const app = express();
// const port = process.env.PORT || 3000;

// //midleware
// app.use(cors());
// app.use(express.json());

// const openai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY
// });

// app.post('/chat', async (req, res) => {
//     try{
//         const { message } = req.body;

//         if(!message) {
//             return res.status(400).json({ error: 'message is required' });
//         }

//         const completion = await openai.chat.completions.create({
//             messages: [{ role: 'user', content: message }],
//             model: "gpt-4.1-mini"
//         });

//         const response = completion.choices[0].message.content;
//         res.json({ response });

//     } catch (error) {
//         console.error('Error:', error);
//         res.status(500).json({ error: 'something went wrong' });
//     }
// });

// app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
// });
const express = require('express');
const cors = require('cors');
const { Groq } = require('groq-sdk');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// pakai Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'message is required' });
    }

    // request ke Groq
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // atau model lain yang disupport Groq
      messages: [
        { role: "system", content: "Kamu adalah asisten AI yang selalu menjawab dengan bahasa indonesia dengan nada karismatik." },
        { role: "user", content: message }]
    });

    const response = completion.choices[0].message.content;
    res.json({ response });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
