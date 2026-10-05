# Code Smell Metadata

Note that each heading below is the `smellName`, and `{{...}}` marks text that needs to be filled in dynamically.

## Redundant Boolean Return

**severity:** `minor`

**description:** This code only chooses between returning True and False. Simplify it to `{{replacement}}`.

| Context in the query | `{{replacement}}` |
| --- | --- |
| Pattern 0 or 2 (True when the condition passes) | `return bool(condition)` |
| Pattern 1 or 3 (False when the condition passes) | `return not (condition)` |

Replace `condition` with the actual condition expression.

## Redundant Indexing

**severity:** `minor`

**description:** This loop accesses items through an unnecessary index. Iterate over the items directly, or use `enumerate` if their positions are also needed.

## Duplicate Logic

**severity:** `major`

**description:** This block repeats logic found elsewhere. Consider moving the shared logic into a function so changes only need to be made in one place.

## Avoidable Nested Conditionals

**severity:** `minor`

**description:** These nested conditions make the code harder to follow. Consider combining conditions with `and` or handling an early exit first.

## Unnecessary Global State

**severity:** `critical`

**description:** This function depends on shared global state, which can make its behaviour harder to predict and test. Consider passing values as arguments and returning results.

Note that the description above is written assuming MUTABLE global state.

## Mutable Default Arguments

**severity:** `critical`

**description:** This mutable default is shared between calls, so changes can affect later calls. Consider using `None` as the default and creating a fresh value inside the function.

## Redundant Boolean Comparisons

**severity:** `minor`

**description:** If this value is boolean, simplify the comparison to `{{replacement}}` to make the condition easier to read.

| Comparison | `{{replacement}}` |
| --- | --- |
| `value == True` or `value != False` | `value` |
| `value == False` or `value != True` | `not (value)` |

In which `value` is the actual compared expression. Also note that the same rules apply with the operands reversed!

## Built-in Name Shadowing

**severity:** `major`

**description:** This name hides a Python built-in. Choose a different name to avoid confusion and accidental use of the wrong value.

## Unused/Dead Code

**severity:** `minor`

| Detected case | Description |
| --- | --- |
| Unused assigned value | This assigned value appears unused. Check whether it was meant to be used before removing the assignment, and keep any necessary side effects. |
| Unused import | This import appears unused. Unnecessary imports make the code harder to read and may increase loading time. Consider removing it if it is not needed. |
| Unreachable statement | This code cannot be reached. Consider removing it, or correct the control flow if it should run. |

## Unnecessary Else

**severity:** `minor`

**description:** The if branch always exits with `{{exit_keyword}}`, so the else adds unnecessary nesting. Consider moving the else body after the if and reduce its indentation.

`{{exit_keyword}}` is the matched `return`, `raise`, `break`, or `continue`.

## Long Functions / Poor Decomposition

**severity:** `minor`

**description:** This function contains {{count}} {{unit}}, exceeding the configured limit of {{limit}}. Consider moving separate tasks into smaller functions.

Fill in the measured `{{count}}`, the `{{unit}}` (lines or statements), and its configured `{{limit}}`. Not sure if the unit is fixed/hardcoded or not. If it is, just manually replace it in the string above.

## Broad/Swallowed Exceptions

**severity:** `major`

Choose the FIRST matching case:

| Context | Description |
| --- | --- |
| Handler body contains only `pass` | This handler silently ignores an exception. Consider handling the failure explicitly, or let the exception propagate. |
| Bare `except:` or `except BaseException` | This handler catches all exceptions, including attempts to stop the program. Consider catching specific expected exceptions. |
| `except Exception` | This handler catches a broad range of errors and may hide bugs. Consider catching the specific exceptions you expect. |


## Redundant boolean comparisons
**severity:** `minor`

**description:** Redundant comparison against a boolean expresion. Consider removing the comparison and negating the result if necessary."
