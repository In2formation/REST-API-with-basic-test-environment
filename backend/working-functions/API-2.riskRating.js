// API 2 - riskRating Function //

// riskRating function is taking a parameter called input, which is the users claim history they have input
// found within my API-2.riskRating.test.js file 10 tests I ran //
function riskRating(input) {
    // the typeof input !== "string" is checking the data type and whether or not it's a string
    //input.trim().length === 0 is checking for empty strings
    //I first check if the input is not a string, or an empty string, and then give the Error: wrong type message //
    if (typeof input !== "string" || input.trim().length === 0) {
    return ("Error: claim history must be provided as text, and cannot be empty");
    }
    // this is ensuring the user input is changed to lower case to pick up all variations that could be entered
    // by the user eg. crash, Crash, CRASH
    const text = input.toLowerCase();
    // This counts how many keywords are found, but starts at 0 //
    let total = 0;
    // storing specific keywords that increase risk rating into an array //
    const keywords = ["crash", "scratch", "dent", "smash", "collide", "bump"];
    // This for loop will loop through all the keywords within the array //
    for (let word of keywords) {
        //the below creates a dynamic regular expression. g = global //
        // text.match will return an array if any keyword matches are found, and add the total number
        // to the total //
        const matches = text.match(new RegExp(word, "g"));
        if (matches) {
            total += matches.length;
        }
    }
    // Even if no 'keywords' are detected, the minimum risk rating must be 1 //
    if (total === 0) {
        return 1;
    }
    // If more than 5 'keywords' are detected, the maximum risk rating will be capped at 5 //
    if (total > 5) {
        return 5;
    }
    // This is saying if the total (of keywords) falls between 1 and 5, it will just 
    // return the total for risk rating eg. 2, 3, or 4 //
    return total
}
// exporting the riskRating function so it can be used in our server.js file for my API routes.
export default riskRating;
