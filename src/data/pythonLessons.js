
export const pythonLessons = [
  {
    id: "introduction",
    title: "Introduction to Python",
    duration: "8 min",
    content:
      "Python is a high-level, interpreted programming language known for its readable syntax. It is widely used in web development, automation, data science, artificial intelligence and competitive programming.",
    syntax: `print("Hello, World!")`,
    example:
      "The print() function displays information on the screen. Python executes instructions from top to bottom.",
    tip:
      "Python uses indentation to define code blocks. Unlike Java, you generally do not need semicolons at the end of statements.",
  },
  {
    id: "variables",
    title: "Variables and Assignment",
    duration: "10 min",
    content:
      "A variable is a named reference to a value. Python creates a variable when you assign a value to it. You do not need to declare its type beforehand.",
    syntax: `name = "Amrit"\nage = 22\ncgpa = 7.8\nis_student = True`,
    example:
      "Here, name stores text, age stores an integer, cgpa stores a decimal number and is_student stores a Boolean value.",
    tip:
      "Use descriptive variable names. Python conventionally uses snake_case, such as student_name or total_marks.",
  },
  {
    id: "data-types",
    title: "Python Data Types",
    duration: "12 min",
    content:
      "Python provides several built-in data types. The most common are int for integers, float for decimal numbers, str for text, bool for Boolean values, list for mutable sequences, tuple for immutable sequences, set for unique elements and dict for key-value pairs.",
    syntax: `age = 22                  # int\nprice = 99.5              # float\nname = "Python"           # str\nactive = True             # bool\nmarks = [80, 90, 85]      # list\npoint = (10, 20)          # tuple\nunique = {1, 2, 3}        # set\nstudent = {"name": "A"}   # dict\n\nprint(type(age))`,
    example:
      "The type() function tells you the type of a value. For example, type(99.5) returns float.",
    tip:
      "Remember: lists can be modified, tuples cannot, sets store unique elements, and dictionaries map keys to values.",
  },
  {
    id: "operators",
    title: "Operators",
    duration: "12 min",
    content:
      "Operators perform calculations and comparisons. Arithmetic operators include +, -, *, /, //, %, and **. Comparison operators include ==, !=, >, <, >= and <=. Logical operators are and, or and not.",
    syntax: `a = 10\nb = 3\n\nprint(a + b)   # 13\nprint(a // b)  # 3\nprint(a % b)   # 1\nprint(a ** b)  # 1000\nprint(a > b)   # True`,
    example:
      "The // operator performs floor division, % returns the remainder, and ** calculates a power.",
    tip:
      "Do not confuse = (assignment) with == (equality comparison). This distinction is important in coding questions.",
  },
  {
    id: "input-output",
    title: "Input and Output",
    duration: "10 min",
    content:
      "The input() function reads user input as a string. Use int() or float() to convert numeric input before performing calculations. The print() function displays output.",
    syntax: `name = input("Enter your name: ")\nage = int(input("Enter your age: "))\n\nprint("Hello", name)\nprint(f"You are {age} years old.")`,
    example:
      "If the user enters 22, int() converts the input string into the integer 22. An f-string allows variables to be inserted directly into text.",
    tip:
      "A common beginner mistake is adding a number to an input string without converting it first.",
  },
  {
    id: "conditionals",
    title: "Conditional Statements",
    duration: "12 min",
    content:
      "Conditional statements allow a program to make decisions. Python uses if, elif and else to execute different blocks depending on whether conditions are true or false.",
    syntax: `marks = 75\n\nif marks >= 90:\n    print("Grade A")\nelif marks >= 60:\n    print("Grade B")\nelse:\n    print("Needs improvement")`,
    example:
      "For marks = 75, the first condition is false, but the second condition is true. Therefore, Grade B is printed.",
    tip:
      "Indentation is essential. Statements belonging to a condition must be indented consistently.",
  },
  {
    id: "loops",
    title: "Loops: for and while",
    duration: "15 min",
    content:
      "Loops repeat a block of code. A for loop is commonly used to iterate over a sequence or range. A while loop continues as long as its condition remains true.",
    syntax: `for i in range(1, 6):\n    print(i)\n\ncount = 1\nwhile count <= 5:\n    print(count)\n    count += 1`,
    example:
      "Both examples print numbers from 1 to 5. range(1, 6) includes 1 but excludes 6.",
    tip:
      "Use break to exit a loop and continue to skip the current iteration. Always make sure a while loop can eventually terminate.",
  },
  {
    id: "functions",
    title: "Functions",
    duration: "15 min",
    content:
      "Functions are reusable blocks of code. Define a function using def, provide inputs through parameters, and return a result using return. Functions help break large problems into smaller parts.",
    syntax: `def add_numbers(a, b):\n    return a + b\n\nresult = add_numbers(10, 20)\nprint(result)`,
    example:
      "The function accepts two arguments, adds them and returns 30. The returned value is stored in result.",
    tip:
      "Understand the difference between print() and return. Print displays a value, whereas return sends a value back to the caller.",
  },
];
