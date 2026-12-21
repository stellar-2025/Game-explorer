# Game Explorer – Testing Report

## Project Name
Game Explorer

## Testing Environment
- Browser: Microsoft Edge / Google Chrome
- Editor: Visual Studio Code
- Server: Live Server
- Viewports: 360px, 768px and 1280px

## Test Cases

| ID | Scenario | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Homepage loading | Open index.html using Live Server | Homepage should load 
| TC02 | API integration | Open homepage with internet | Game cards should appear 
| TC03 | Game search | Enter an existing game title | Matching games should appear 
| TC04 | Invalid search | Enter xyznotagame123 | No games found message should appear 
| TC05 | Genre filter | Select a genre | Matching games should appear 
| TC06 | Add favourite | Click Add to Favourites | Game should be saved 
| TC07 | Remove favourite | Click Remove Favourite | Game should be removed 
| TC08 | Favourites page | Open Favourites page | Saved games should appear 
| TC09 | Loading state | Refresh homepage | Loading message should appear 
| TC10 | API error | Disconnect internet and refresh | Error message should appear 
| TC11 | Mobile responsiveness | Test at 360px width | Layout should fit the screen 
| TC12 | Navigation | Click navigation links | Correct pages should open 

## Testing Summary

Total Test Cases: 12

Passed: all passed the testcases.

Failed: none: 12

## Conclusion
Testing is being performed to verify the functionality, responsiveness and reliability of the Game Explorer application.
