## Bug 1: No error handling when lesson generation request fails

**Steps to Reproduce:**
1. Open the application
2. Open DevTools → Network tab
3. Block the `/api/chat` request (or simulate a network failure)
4. Enter a lesson topic and submit the request

**Expected Behavior:**
If the request fails, the application should:
- Display a clear error message to the user
- Stop the loading state
- Allow the user to retry or resubmit the request

**Actual Behavior:**
The UI remains stuck in a loading state (“Generating lesson plan…”) with:
- No error message
- No indication that the request failed
- No way to retry or recover

**Severity:** Critical  
**Why:** This leaves the user in a permanently blocked state and violates the requirement that users should receive clear feedback and be able to try again when something goes wrong.
## Bug 2: User can submit additional messages while a response is still generating

**Steps to Reproduce:**
1. Load the application
2. Enter a lesson topic and submit
3. While the response is still generating, focus the input field again
4. Enter a new topic and submit

**Expected Behavior:**
While a response is generating, the UI should indicate a loading state and prevent the user from submitting additional messages.

**Actual Behavior:**
Although the UI indicates that a response is generating, the input remains active and allows the user to submit additional messages.

**Severity:** High 
**Why:** This violates acceptance criteria and can lead to race conditions, interrupted responses, and inconsistent chat behavior.
## Bug 3: Application allows whitespace-only input to generate a lesson plan

**Steps to Reproduce:**
1. Open the application
2. Click into the input field
3. Enter only whitespace characters (e.g., spaces or multiple spaces)
4. Submit the input (via Enter key or submit button)

**Expected Behavior:**
The application should prevent submission of empty or whitespace-only input and prompt the user to enter a valid lesson topic.

**Actual Behavior:**
Whitespace-only input is accepted and triggers generation of a lesson plan.

**Severity:** Medium  
**Why:** This reduces input validation quality and allows meaningless requests to be processed, which degrades the user experience and wastes system resources.
## Bug 4: Shift + Enter does not create a new line and instead submits the prompt

**Steps to Reproduce:**
1. Open the application
2. Click into the input field
3. Type any text
4. Press `Shift + Enter` instead of Enter

**Expected Behavior:**
Pressing `Shift + Enter` should insert a new line in the input field without submitting the message, allowing the user to format longer or multi-line prompts.

**Actual Behavior:**
Pressing `Shift + Enter` submits the prompt instead of creating a new line.

**Severity:** Medium  
**Why:** This reduces text input flexibility and breaks common chat/AI input conventions, negatively impacting usability for longer prompts.
## Bug 5: Auto-scroll interferes with manual user scrolling during response 
**Steps to Reproduce:**
1. Open the application
2. Enter a lesson topic and submit
3. While the AI response is streaming, attempt to scroll upward in the chat history

**Expected Behavior:**
When the user manually scrolls, auto-scroll should pause and the user should retain full control of their scroll position without interference.

**Actual Behavior:**
The chat auto-scroll continues to partially override user scrolling, causing the view to jump or snap back toward the latest messages. This makes it difficult to read earlier content.

**Severity:** Medium  
**Why:** This reduces usability during streaming responses and violates expected chat behavior where user scroll control should be prioritized over auto-scroll.
## Bug 6: Text input does not wrap and overflows outside the visible input field

**Steps to Reproduce:**
1. Open the application
2. Click into the input field
3. Enter a long sentence without spaces or paste a long string of text
4. Continue typing until the text exceeds the width of the input field

**Expected Behavior:**
Text input should wrap within the visible boundaries of the input field, allowing users to read and edit their full message comfortably.

**Actual Behavior:**
The text continues extending horizontally beyond the visible input field, making parts of the input difficult or impossible to view without scrolling.

**Severity:** Medium  
**Why:** This impacts usability and text readability, especially for longer prompts, but does not block core functionality.
## Bug 7: Arrow keys do not scroll chat messages

**Steps to Reproduce:**
1. Open the application
2. Generate multiple lesson plan messages so the chat has enough content to scroll
3. Click inside the chat area (or ensure it is focused)
4. Use the Up and Down arrow keys on the keyboard

**Expected Behavior:**
Arrow keys should allow the user to scroll through the chat history for easier navigation, especially when reviewing previous messages.

**Actual Behavior:**
Arrow keys do not affect the chat scroll position. The user can only scroll using the mouse or trackpad.

**Severity:** Low / Medium  
**Why:** This reduces accessibility and keyboard navigation support, but does not block core functionality.
## Bug 8 Observation / Design Limitation : AI-generated lesson plans are not meaningfully tailored to the input topic

**Steps to Reproduce:**
1. Load the application
2. Enter a lesson topic (e.g., "math") and submit
3. Observe the generated lesson plan
4. Enter a different topic (e.g., "science" or "high school math") and submit
5. Compare the outputs

**Expected Behavior:**
The generated lesson plan should adapt to the input topic, including relevant content, examples, and appropriate grade level or context.

**Actual Behavior:**
All generated lesson plans follow the same structure, sections, and wording, with only minimal keyword substitution. For example, even when entering "high school math," the output still shows a generic grade level (e.g., "grades 3–8") and identical structure.

**Severity:** Low / Product Quality Concern  

**Why:**
Reduces the usefulness and credibility of the feature by not meaningfully adapting to user input.

**Note:**
This may be a design limitation or result of a templated/mock AI implementation rather than a functional defect. Across multiple inputs, the output remains highly consistent with only minor keyword changes, reducing perceived adaptability.

-----------------------------------------------------------------

## If the team can only fix two of these before the next release, which two and why?
**1**
The first issue is Bug 1: no error handling when the request fails. This completely breaks the recovery flow and leaves the user stuck indefinitely.

violates explicit requirement: “user should see clear feedback and be able to try again”

Impact:App becomes unusable when something goes wrong (real production risk)
**2**
The second issue is Bug 2: users are able to submit a new message while a response is still generating.

When this occurs, it introduces race conditions and can lead to overlapping or broken responses. The first AI response gets interrupted mid-stream, and the system immediately begins processing the second input. As a result, the initial response is never fully completed.

**Impact:**
This behavior breaks the integrity of the chat flow and makes the core messaging logic unreliable under normal usage conditions.

**Note:**
The bugs listed above are ordered from highest to lowest priority based on user impact and system stability.