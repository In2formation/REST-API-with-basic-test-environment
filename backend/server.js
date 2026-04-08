// IMPORTING LIBRARIES
import express from "express";
import calculateCarValue from "./working-functions/API-1.carValue.js";
import riskRating from "./working-functions/API-2.riskRating.js";
import { calculateDiscountRate} from "./working-functions/API-4.discount.js";
// import "./working-functions/API-3.quote.js";



const app = express();
app.use(express.json());






// Adrian's APIs - 1

// GET version of the API — accepts model/year as query parameters (from the URL)
app.get("/car-value", (req, res) => {
  let { model, year } = req.query;

  // Convert year from string to number so validation works correctly
  if (year !== undefined) {
    year = Number(year);
  }

  // Run the core calculation/validation logic
  const result = calculateCarValue(model, year);

  // Send JSON response back to the client
  res.json(result);
});


// POST version of the API — accepts model/year in a JSON request body
app.post("/car-value", (req, res) => {
  let { model, year } = req.body;

  // Convert year from string to number (POST bodies often send numbers as strings)
  if (year !== undefined) {
    year = Number(year);
  }

  // Run the core calculation/validation logic
  const result = calculateCarValue(model, year);

  // Send JSON response back to the client
  res.json(result);
});


































//Katrina's APIs - 2
app.get("/api/risk-rating", (req, res) => {
    const input = req.query.claimHistory;
    const result = riskRating(input);
    res.json({ riskRating: result });
})




























//Eleanor's APIs - 3 (& 4)
app.get ("/health", (req, res)=> {
  res.json({status: "ok"});
});

// ✅ API 4 - Discount Rate
app.get("/discount", (req, res) => {
  console.log("HIT GET /api/discount", req.query);

  const age = Number(req.query.age);
  const drivingExperienceYears = Number(req.query.experience);

  const result = calculateDiscountRate(age, drivingExperienceYears);

  if (!result.ok) return res.status(400).json({ error: result.error });
  return res.json({ discount_rate: result.discountRate });
});

app.post("/discount", (req, res) => {
  console.log("HIT POST /api/discount", req.body);

  const age = Number(req.body.age);
  const drivingExperienceYears = Number(req.body.experience);

  const result = calculateDiscountRate(age, drivingExperienceYears);

  if (!result.ok) return res.status(400).json({ error: result.error });
  return res.json({ discount_rate: result.discountRate });
});


app.use((req, res) => {
  res.status(404).json({ error: "not found", path: req.path });
});

























































app.listen(3000, () => {
  console.log("Server running on port 3000");
});
