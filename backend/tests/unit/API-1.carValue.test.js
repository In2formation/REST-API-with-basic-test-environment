import calculateCarValue from "../../working-functions/API-1.carValue.js";

//Unit Tests for API 1:

// Initial testing the tested or tester I mean!! //this did what it was supposed to - FAILED :)
test.skip("Tester, sanity check - should fail!", () => {
  expect(true).toBe(false);
});

// Second test run — Function exists and actually exports - thank goodness for that!
  test.skip("exports a function", () => {
    expect(typeof calculateCarValue).toBe("function");
  });


//Some serious no nonsense tests

describe("calculateCarValue()", () => {

  // Test 1 — Missing both inputs
  test("returns error when model and year are missing", () => {
    const result = calculateCarValue();
    expect(result).toEqual({ error: "model and year are required" });
  });

  // Test 2 — Missing model
  test("returns error when model is missing", () => {
    const result = calculateCarValue(undefined, 2014);
    expect(result).toEqual({ error: "model is required" });
  });

  // Test 3 — Missing year 
  test("returns error when year is missing", () => {
    const result = calculateCarValue("Civic");
    expect(result).toEqual({ error: "year is required" });
  });

  // Test 4 — Invalid model type
  test("returns error when model is not a string", () => {
    const result = calculateCarValue(123, 2014);
    expect(result).toEqual({ error: "model must be a string" });
  });

  // Test 5 — Invalid year type (something went wrong here - test passed it but still there was an issue - think it was GET)
  test("returns error when year is not a number", () => {
    const result = calculateCarValue("Civic", "2014");
    expect(result).toEqual({ error: "year must be a number" });
  });

  // Test 6 — Invalid year (not an integer)
  test("returns error when year is not an integer", () => {
    const result = calculateCarValue("Civic", 2014.5);
    expect(result).toEqual({ error: "year must be an integer" });
  });

  // Test 7 — Invalid year (unrealistic)
  test("returns error when year is outside valid range", () => {
    expect(calculateCarValue("Civic", 1500)).toEqual({ error: "year is invalid" });
    expect(calculateCarValue("Civic", 3000)).toEqual({ error: "year is invalid" });
  });

  // Test 8 — Model contains no letters
  test("returns error when model contains no alphabetic characters", () => {
    const result = calculateCarValue("!!!", 2014);
    expect(result).toEqual({ error: "model must contain letters" });
  });

  // Test 9 — Correct calculation for 'Civic' 2014
  test("calculates correct value for 'Civic' 2014", () => {
    const result = calculateCarValue("Civic", 2014);
    expect(result).toEqual({ car_value: 6614 });
  });

  // Test 10 — Case-insensitive model
  test("handles mixed-case model names", () => {
    const result = calculateCarValue("cIvIc", 2014);
    expect(result).toEqual({ car_value: 6614 });
  });

  // Test 11 — Ignores spaces and punctuation
  // test("ignores non-letter characters in model", () => {
  //   const result = calculateCarValue("C!i v-i.c", 2014);
  //   expect(result).toEqual({ car_value: 6614 });
  // });

});














