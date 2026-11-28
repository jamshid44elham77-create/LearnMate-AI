
// ==========================================
// LEARNMATE AI - PYTHON QUESTION BANK
// ==========================================

function makeQuestion(topic, difficulty, question,
                      options, correct, explanation) {
    return {
        topic,
        difficulty,
        question,
        options,
        correct,
        explanation
    };
}

const Q = makeQuestion;

const QUESTION_BANK = [

    // ======================================
    // DATA TYPES - BEGINNER
    // ======================================

    Q("Data Types", 1,
        "Which value is a Python string?",
        ["25", "True", '"Hello"', "3.14"],
        2,
        "Strings are text values enclosed in quotation marks."
    ),

    Q("Data Types", 1,
        "Which value is an integer?",
        ["4.5", '"7"', "42", "False"],
        2,
        "An integer is a whole number."
    ),

    Q("Data Types", 1,
        "Which value is a Boolean?",
        ['"True"', "True", "100", "3.5"],
        1,
        "Boolean values are True and False."
    ),

    // DATA TYPES - INTERMEDIATE

    Q("Data Types", 2,
        'What does int("12") return?',
        ['"12"', "12", "12.0", "An error"],
        1,
        "int() converts a valid numeric string into an integer."
    ),

    Q("Data Types", 2,
        "What is the result of 7 // 2?",
        ["3.5", "4", "3", "2"],
        2,
        "The // operator performs floor division."
    ),

    Q("Data Types", 2,
        "What is the result of bool(0)?",
        ["True", "False", "0", "None"],
        1,
        "Zero is considered false in a Boolean context."
    ),

    // DATA TYPES - ADVANCED

    Q("Data Types", 3,
        'What is the result of "3" * 2?',
        ["6", '"6"', '"33"', "An error"],
        2,
        "Multiplying a string by an integer repeats the string."
    ),

    Q("Data Types", 3,
        'What is the result of bool("False")?',
        ["False", "True", "None", "An error"],
        1,
        "A nonempty string evaluates to True."
    ),

    Q("Data Types", 3,
        "What is the result of -7 // 2?",
        ["-3", "-3.5", "-4", "4"],
        2,
        "Floor division rounds toward negative infinity."
    ),

    // ======================================
    // CONDITIONS - BEGINNER
    // ======================================

    Q("Conditions", 1,
        "Which keyword starts a conditional statement?",
        ["when", "if", "check", "condition"],
        1,
        "The if keyword starts a conditional statement."
    ),

    Q("Conditions", 1,
        "Which operator checks equality?",
        ["=", "!=", "==", ">"],
        2,
        "The == operator compares two values for equality."
    ),

    Q("Conditions", 1,
        "Which keyword handles the alternative case?",
        ["then", "else", "otherwise", "switch"],
        1,
        "The else block runs when preceding conditions are false."
    ),

    // CONDITIONS - INTERMEDIATE

    Q("Conditions", 2,
        "What is the result of True and False?",
        ["True", "False", "None", "1"],
        1,
        "Both operands must be true for Boolean and to be true."
    ),

    Q("Conditions", 2,
        "What is the result of 5 > 3 or 2 > 8?",
        ["True", "False", "None", "An error"],
        0,
        "The or expression is true when at least one condition is true."
    ),

    Q("Conditions", 2,
        "What does not True evaluate to?",
        ["True", "False", "0.0", "None"],
        1,
        "The not operator reverses a Boolean value."
    ),

    // CONDITIONS - ADVANCED

    Q("Conditions", 3,
        "What is the result of 1 < 3 < 5?",
        ["True", "False", "An error", "3"],
        0,
        "Python supports chained comparisons."
    ),

    Q("Conditions", 3,
        "What is the result of False or True and False?",
        ["True", "False", "None", "An error"],
        1,
        "Python evaluates and before or."
    ),

    Q("Conditions", 3,
        'What is the result of 10 if 4 > 7 else 20?',
        ["10", "20", "False", "An error"],
        1,
        "The condition is false, so the else value is selected."
    ),

    // ======================================
    // LOOPS - BEGINNER
    // ======================================

    Q("Loops", 1,
        "How many values does range(5) produce?",
        ["4", "5", "6", "0"],
        1,
        "range(5) produces the numbers 0 through 4."
    ),

    Q("Loops", 1,
        "Which keyword is used to iterate over a list?",
        ["if", "def", "for", "class"],
        2,
        "A for loop iterates over items in an iterable."
    ),

    Q("Loops", 1,
        "A while loop continues when its condition is:",
        ["False", "True", "None", "Empty"],
        1,
        "A while loop continues while its condition is true."
    ),

    // LOOPS - INTERMEDIATE

    Q("Loops", 2,
        "Which numbers are produced by range(2, 8, 2)?",
        ["2, 4, 6, 8", "2, 4, 6", "0, 2, 4, 6", "2, 8"],
        1,
        "The stop value is excluded from range()."
    ),

    Q("Loops", 2,
        "Which keyword immediately exits a loop?",
        ["stop", "continue", "break", "pass"],
        2,
        "break exits the nearest enclosing loop."
    ),

    Q("Loops", 2,
        "What does continue do inside a loop?",
        [
            "Ends the program",
            "Exits the loop",
            "Skips to the next iteration",
            "Restarts the program"
        ],
        2,
        "continue skips the remaining code in the current iteration."
    ),

    // LOOPS - ADVANCED

    Q("Loops", 3,
        "An outer loop runs 3 times and its inner loop runs 4 times. How many inner iterations occur?",
        ["7", "12", "3", "4"],
        1,
        "The inner loop runs four times for each outer iteration."
    ),

    Q("Loops", 3,
        "What is sum(range(1, 5))?",
        ["15", "10", "5", "6"],
        1,
        "The numbers 1, 2, 3 and 4 add up to 10."
    ),

    Q("Loops", 3,
        "Which values does range(5, 0, -2) produce?",
        ["5, 3, 1", "5, 3, 1, 0", "5, 4, 3", "1, 3, 5"],
        0,
        "A negative step counts downward, excluding the stop value."
    ),

    // ======================================
    // LISTS - BEGINNER
    // ======================================

    Q("Lists", 1,
        "Which expression creates a list?",
        ["(1, 2)", "{1, 2}", "[1, 2]", '"1, 2"'],
        2,
        "Python lists are created using square brackets."
    ),

    Q("Lists", 1,
        "What is len([1, 2, 3])?",
        ["2", "3", "4", "1"],
        1,
        "len() returns the number of items."
    ),

    Q("Lists", 1,
        "What is the index of the first list item?",
        ["1", "-1", "0", "2"],
        2,
        "Python uses zero-based indexing."
    ),

    // LISTS - INTERMEDIATE

    Q("Lists", 2,
        "What is [10, 20, 30][-1]?",
        ["10", "20", "30", "An error"],
        2,
        "Index -1 accesses the final list item."
    ),

    Q("Lists", 2,
        "Which method adds one item to the end of a list?",
        ["add()", "append()", "push()", "insertEnd()"],
        1,
        "append() adds one item to the end of a list."
    ),

    Q("Lists", 2,
        "What is [1, 2, 3, 4][1:3]?",
        ["[1, 2]", "[2, 3]", "[2, 3, 4]", "[1, 2, 3]"],
        1,
        "Slicing includes the start index but excludes the stop index."
    ),

    // LISTS - ADVANCED

    Q("Lists", 3,
        "What is [x * 2 for x in range(3)]?",
        ["[2, 4, 6]", "[0, 2, 4]", "[0, 1, 2]", "[2, 2, 2]"],
        1,
        "The comprehension doubles each value from 0 through 2."
    ),

    Q("Lists", 3,
        "If a = [1, 2], b = a, and b.append(3), what is a?",
        ["[1, 2]", "[3]", "[1, 2, 3]", "An error"],
        2,
        "Both variables refer to the same list object."
    ),

    Q("Lists", 3,
        "What is [1, 2, 3, 4][::-1]?",
        ["[1, 2, 3, 4]", "[4, 3, 2, 1]", "[4]", "[1]"],
        1,
        "A slice with step -1 reverses the list."
    ),

    // ======================================
    // FUNCTIONS - BEGINNER
    // ======================================

    Q("Functions", 1,
        "Which keyword defines a function?",
        ["function", "define", "def", "func"],
        2,
        "Python uses def to define a function."
    ),

    Q("Functions", 1,
        "Which keyword sends a value back from a function?",
        ["print", "return", "send", "output"],
        1,
        "return sends a value back to the caller."
    ),

    Q("Functions", 1,
        "How do you call a function named greet?",
        ["call greet", "greet()", "def greet", "run greet"],
        1,
        "Parentheses are used to call a function."
    ),

    // FUNCTIONS - INTERMEDIATE

    Q("Functions", 2,
        "If add(a, b) returns a + b, what is add(3, 4)?",
        ["12", "7", "34", "1"],
        1,
        "The arguments are assigned to the parameters and added."
    ),

    Q("Functions", 2,
        "What does a function return if it has no return statement?",
        ["0", "False", "None", "An error"],
        2,
        "Python functions implicitly return None."
    ),

    Q("Functions", 2,
        "If a function has parameter x=5, what value is used when x is omitted?",
        ["0", "None", "5", "An error"],
        2,
        "The default parameter value is used."
    ),

    // FUNCTIONS - ADVANCED

    Q("Functions", 3,
        "What is (lambda x: x * 2)(5)?",
        ["5", "10", "25", "2"],
        1,
        "A lambda expression creates a small anonymous function."
    ),

    Q("Functions", 3,
        "What does *args collect inside a function?",
        ["A list", "A tuple", "A string", "A dictionary"],
        1,
        "*args collects extra positional arguments into a tuple."
    ),

    Q("Functions", 3,
        "What does **kwargs collect inside a function?",
        ["A tuple", "A list", "A dictionary", "An integer"],
        2,
        "**kwargs collects extra keyword arguments into a dictionary."
    )

];

console.log(
    `LearnMate question bank: ${QUESTION_BANK.length} questions loaded.`
);
