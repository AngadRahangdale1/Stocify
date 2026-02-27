import axios from "axios";


export const getMultipleQuotes = async (req, res) => {
  try {
    const { symbols } = req.query;

    const response = await axios.get(
      `https://api.twelvedata.com/quote?symbol=${symbols}&apikey=${process.env.TWELVE_API_KEY}`
    );

    res.json(response.data);

  } catch (error) {
    res.status(500).json({ message: "Error fetching quotes" });
  }
};

export const searchStock = async (req, res) => {
  try {
    const { symbol } = req.query;

    const response = await axios.get(
      `https://api.twelvedata.com/quote?symbol=${symbol}&apikey=${process.env.TWELVE_API_KEY}`
    );

    res.json(response.data);

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Error fetching stock data" });
  }
};