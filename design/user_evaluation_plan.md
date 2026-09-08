# User Evaluation Plan

## 1. Aims

The goal of the user evaluation is to determine how effectively the prototype is meeting the project's goals, based on feedback from people representing our primary target audience of beginner student Python programmers.

The evaluation should help identify problems with the current prototype and give us evidence for what should be changed or improved.

The main questions we want to answer are:

- Do users understand what the purpose of the tool is?
- Do users understand why the code smells identified by the tool are a problem?
- Do users understand how they could fix the code smells identified?
- Can users understand and navigate the interface without being explicitly shown how to use it?
- Is the feedback provided by the tool clear and useful?
- Are there parts of the interface or feedback that confuse users?

The evaluation will mainly be qualitative. The number of participants will be relatively small for practical reasons, so the focus will be on observing users, listening to their comments, and identifying recurring problems rather than trying to produce statistically significant results.

There will still be quantitative survey questions used however, IN SUPPORT of the qualitative findings.

## 2. Participants

### 2.1 Participant Criteria

A participant should ideally meet the following criteria:

- They are currently a university student (not necessarily UQ).
- They have less than one year of ACTIVE programming experience (can be lenient with this if desperate).
- They have at least some experience writing Python code.
- They have access to Python code they have previously written which they are willing to use during the test.

### 2.2 Number of Participants

We will aim to test approximately **5 participants**.

If more suitable participants are available, additional tests may be conducted, but due to time limitations we do not expect to test more than **10 participants**.

Again, the priority is getting useful, detailed feedback from a smaller number of representative users rather than collecting a large number of shallow responses.

## 3. Finding Participants

Students completing **CSSE1001** are likely to be suitable participants because the course teaches introductory programming using Python.

However, students will still need to meet the participant criteria, since some CSSE1001 students may already have significant programming experience.

We will contact Paul Vrbik to ask whether an advertisement for the user evaluation can be posted on the CSSE1001 Ed Discussion board.

Other UQ courses may also provide suitable participants. These include:

- **ENGG1001**, which introduces programming using Python.
- **CSSE7030**, a postgraduate introductory programming course that assumes no prior programming experience.
- **FINM3422**, which uses Python and does not require prior coding experience, although it is primarily a finance course rather than an introductory programming course.

Team members may also recruit suitable participants through their personal connections.

When recruiting participants, they will be told beforehand that:

- The test will take no more than 15 minutes.
- They will need to bring their own laptop.
- They should have VS Code installed.
- They should have at least one Python file they have written previously that they are comfortable using during the test.

## 4. Schedule

User testing will begin in **Week 8**.

The goal is to have all planned user testing completed by the **end of Week 9**.

This gives the team time after testing to analyse the results and make changes to the prototype based on the feedback received.

## 5. Prototype Version

All participants should test the EXACT same version of the prototype, even if there are updates midway through the testing phase. This way the aggregated results are balanced.

## 6. Testing Setup

Testing will be conducted in person.

A specific place and time will be organised with each participant. A good location might be **Building 78** for example.

Only one team member should facilitate each test. This reduces the chance of making the participant uncomfortable or having multiple people influence their behaviour.

The participant will use **their own laptop** and their own previously written Python code. Using their own code should make the test closer to how they could realistically use the tool outside of the evaluation.

Each testing session must take **no more than 15 minutes**. A timer should be used to ensure sessions remain within this limit.

## 7. Testing Procedure

Each test should follow roughly the same process.

### 7.1 Initial Setup

The facilitator should:

1. Confirm that the participant meets the participant criteria.
2. Confirm that they have VS Code and a suitable Python file available.
3. Tell the participant briefly what they will be doing.
4. Instruct them to install the correct version of the Bear Sniffer extension.
5. Ask them to open Python code they have previously written.

The participant should not be given a detailed explanation of how Bear Sniffer works before they begin using it.

### 7.2 Using the Prototype

After installation, the participant should be asked to try using Bear Sniffer on their code.

The facilitator should then remain as quiet as possible.

We want to observe whether the participant can work out:

- How to start using the extension.
- Where Bear Sniffer's feedback appears.
- What the identified code smell means.
- Why the identified code smell might be a problem.
- What they could do to improve their code.
- How to navigate any additional information provided by the extension.

The participant will be encouraged to think aloud where possible. For example, they can say what they think something means or what they are trying to do.

### 7.3 Facilitator Intervention

The facilitator should avoid providing guidance unless necessary.

If the participant becomes genuinely stuck, or explicitly asks for help, the facilitator may provide enough guidance to allow the test to continue.

Any intervention should be recorded in the testing notes.

This is important because needing assistance may itself indicate a usability problem.

## 8. What to Observe

During the session, the facilitator should pay attention to:

- Whether the participant knows what to do after installing the extension.
- Whether they notice the feedback produced by Bear Sniffer.
- Whether they understand the term "code smell".
- Whether they understand what is wrong with the code.
- Whether they understand why the issue matters.
- Whether they understand how they could fix the issue.
- Any parts of the interface they misunderstand.
- Any points where they hesitate or become stuck.
- Questions they ask while using the prototype.
- Features or information they expect to exist but cannot find.
- Any feedback or comments they give while using the tool.

The facilitator should take brief notes during or immediately after the session.

## 9. Post-Test Survey

After using the prototype, the participant will complete a short survey.

The survey will collect both quantitative and qualitative feedback.

Areas that might be worth measuring include:

- Ease of use.
- Clarity of the feedback.
- Understanding of the identified code smells.
- Understanding of why the issues matter.
- Understanding of how to improve the code.
- Usefulness of the tool for learning Python.
- Overall usefulness of the prototype.

The survey should also contain open-ended questions asking:

- What they found useful.
- What they found confusing.
- What they think should be improved.

The survey should remain short so that the entire testing process stays within the 15-minute limit.

## 10. Recording Results

For each participant, we should record:

- Main observations from the session.
- Any points where facilitator intervention was required.
- Survey responses.
- Important comments or suggestions made verbally by the participant.

The survey will also ask for data about the participant, such as demographics (age and gender), general programming experience level (in years), Python programming experience level (in years), and whether they are currently doing any of the introductory UQ programming courses.

## 11. Using the Results

After testing is complete, the team will compare the results across participants and look for recurring issues.

Particular attention should be given to problems that occur for multiple participants.

The findings will be used to decide:

- What parts of the prototype need to be changed.
- What feedback needs to be rewritten or clarified.
- Whether the interface needs to be changed.
- Whether users need more explanation about code smells.
- Whether the prototype overall is successfully meeting the project's goals.

Testing should ideally be completed by the end of Week 9 so that there is enough time to make improvements based on these findings.
