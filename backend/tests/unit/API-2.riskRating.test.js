import riskRating from "../../working-functions/API-2.riskRating.js";

// Test Case: 1 - Returns 3 when multiple keywords are detected //
describe("Risk Rating", () => {
  test("multiple keyword occurrence", () => {
    const input =
      "My only claim was a crash into my house's garage door that left a scratch on my car.  There are no other crashes.";
    const result = riskRating(input);
    expect(result).toBe(3);
  });

  // Test Case: 2 - returns Error: wrong type when an empty string is detected //
  test("empty string (whitespace)", () => {
    const input = " ";
    const result = riskRating(input);
    expect(result).toBe("Error: claim history must be provided as text, and cannot be empty");
  });

  // Test Case: 3 - returns 1 as the minimum risk rating when no keywords are detected within the string //
  test("Received minimum risk rating", () => {
    const input = "No history.";
    const result = riskRating(input);
    expect(result).toBe(1);
  });

  // Test Case: 4 - returns 1 as the minimum risk rating when one keyword is detected within the string //
  test("Single keyword detected", () => {
    const input = "Never had a crash or claimed before.";
    const result = riskRating(input);
    expect(result).toBe(1);
  });

  // Test Case: 5 - returns Error: wrong type, when an invalid input type of 0 is entered //
  test("Invalid input type (number not text entered)", () => {
    const input = 0;
    const result = riskRating(input);
    expect(result).toBe("Error: claim history must be provided as text, and cannot be empty");
  });

  // Test Case: 6 - returns 1, the minimal risk rating when no keywords are detected within the string  //
  test("Receive minimum risk rating", () => {
    const input = "N/A";
    const result = riskRating(input);
    expect(result).toBe(1);
  });

  // Test Case: 7 - returns Error: wrong type when an invalid input type of 3 is entered  //
  test("Invalid input type (number entered, not text)", () => {
    const input = 3;
    const result = riskRating(input);
    expect(result).toBe("Error: claim history must be provided as text, and cannot be empty");
  });

  // Test Case: 8 - returns Error: wrong type when an invalid input type of 2015 is entered  //
  // test("Invalid input type (not text)", () => {
  //   const input = 2015;
  //   const result = riskRating(input);
  //   expect(result).toBe("Error: please type claim history using text");
  // });

  // Test Case: 9 - returns 2 when multiple keyword occurrences are detected  //
  test("Multiple keywords detected", () => {
    const input = "I have only claimed from one crash. I haven't crashed more than once before.";
    const result = riskRating(input);
    expect(result).toBe(2);
  });


    // Test Case: 10 - returns 5 when multiple keyword occurrences are detected  //
  test("Multiple keywords detected, receive maximum risk rating of 5", () => {
    const input = "I crashed one year ago and claimed. And I had another crash where I scratched my car and claimed a couple of years ago. My neighbour crashed into me and scratched my car last year too.";
    const result = riskRating(input);
    expect(result).toBe(5);
  });
});
