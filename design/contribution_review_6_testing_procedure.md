# Testing Procedure

Heavily based on `design/user_evaluation_plan.md`


## Testing Setup
* One team member should conduct one test at a time, with the same user
* Ideally, the user should use their own laptop, on Python code they have written. But either of
  these are not available, they can use a tester's laptop and example code with known code smells
* Each test session must be no more than 10 minutes

## Testing Procedure

### Initial Setup
1. Ensure they have VS Code installed and a Python file is available for checking
2. Briefly explain to the user how to use Bear Sniffer and the goal of the test
3. Instruct them to install the extension, either from the VS Code marketplace of directory from the
   GitHub
4. Ask them to open the Python file in VS Code and to use Bear Sniffer

### Using the Prototype
* The facilitator should instruct the user to use Bear Sniffer to identify smells in the Python
  file, and apply fixes so that no smells are detected
* The user should aim to think out loud and verbalise their thoughts, particularly any issues they
  have while using the extension
* The facilitator should record the user's thought as they use the extension, to help identify
  insights
* The facilitator should give no further instructions. The goal is to observer if the user can work
  out:
    * How to start using the extension
    * If they can find the Bear Sniffer feedback
    * What the identified code smells mean
    * How they can use the provided feedback to fix/improve the code
    * How to navigate additional information provided by Bear Sniffer


### Facilitator Intervention
* The facilitator should not provide guidance or speak, unless the user is stuck and does not know
  how to continue. This is to avoid biasing the user
* If the facilitator needs to give guidance, it should be recorded
