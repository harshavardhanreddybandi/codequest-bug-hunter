/* =====================================================================
   CodeQuest: Bug Hunter — 30 Verified Python & Java Debugging Questions
   3 Difficulties (Beginner / Intermediate / Advanced) × 2 Languages
   5 Categories: Syntax, Variable, Loop, Logical, Runtime Errors
   ===================================================================== */

const QUESTIONS = [
  /* ==================== BEGINNER — PYTHON (5) ==================== */
  {
    id: 1,
    difficulty: "beginner",
    language: "Python",
    category: "Syntax Errors",
    filename: "greet.py",
    bugLine: 1,
    prompt: "Why will this Python function fail before running?",
    hint: "Look closely at the very end of the function definition line.",
    code: [
      "def greet(name)",
      '    print("Hello, " + name + "!")',
      "",
      'greet("Alex")'
    ],
    options: [
      "Missing colon (:) at the end of the def greet(name) line",
      "Strings cannot be joined with the + operator in Python",
      "print() must use square brackets instead of parentheses",
      "Every Python function requires a return statement"
    ],
    correctIndex: 0,
    explanation:
      "Python requires a colon (:) at the end of compound statement headers like def, if, for, and while to begin an indented block. Without it, Python raises a SyntaxError.",
    fixedLine: "def greet(name):"
  },
  {
    id: 2,
    difficulty: "beginner",
    language: "Python",
    category: "Variable Errors",
    filename: "profile.py",
    bugLine: 2,
    prompt: "Why does line 2 raise a NameError when this script runs?",
    hint: "Compare how the variable is spelled when created vs. when printed.",
    code: [
      'user_name = "Maya"',
      'print("Welcome, " + username)'
    ],
    options: [
      "print() cannot combine a string literal and a variable",
      "username is misspelled; the variable was defined as user_name",
      "Python variable names cannot contain underscores",
      "Strings in Python must be wrapped in single quotes"
    ],
    correctIndex: 1,
    explanation:
      "Variable names must match exactly. Line 1 defines user_name with an underscore, while line 2 references username without one, causing a NameError.",
    fixedLine: 'print("Welcome, " + user_name)'
  },
  {
    id: 3,
    difficulty: "beginner",
    language: "Python",
    category: "Loop Errors",
    filename: "count_five.py",
    bugLine: 2,
    prompt: "The goal is to print numbers 1 through 5, but it stops at 4. Why?",
    hint: "Check whether Python's range() stop value is inclusive or exclusive.",
    code: [
      "# Print numbers 1 through 5",
      "for i in range(1, 5):",
      "    print(i)"
    ],
    options: [
      "Loop variables must be declared before the for loop",
      "for loops require curly braces around the body",
      "range(1, 5) excludes 5; it should be range(1, 6)",
      "range() only accepts one argument in Python"
    ],
    correctIndex: 2,
    explanation:
      "In Python, range(start, stop) stops right before the stop number. range(1, 5) yields 1, 2, 3, and 4. Passing 6 includes 5.",
    fixedLine: "for i in range(1, 6):"
  },
  {
    id: 4,
    difficulty: "beginner",
    language: "Python",
    category: "Logical Errors",
    filename: "average.py",
    bugLine: 5,
    prompt: "This script prints 203.33 instead of 90.0. What caused the wrong result?",
    hint: "Think about the order of operations between + and /.",
    code: [
      "score1 = 80",
      "score2 = 90",
      "score3 = 100",
      "",
      "average = score1 + score2 + score3 / 3",
      'print("Average:", average)'
    ],
    options: [
      "Python cannot divide integers by 3",
      "print() cannot output text alongside a number",
      "Variable names cannot end with digits",
      "Without parentheses, only score3 is divided by 3 before adding"
    ],
    correctIndex: 3,
    explanation:
      "Division has higher precedence than addition, so Python computes 80 + 90 + (100 / 3) ≈ 203.33. Wrapping the sum in parentheses calculates (80 + 90 + 100) / 3 = 90.0.",
    fixedLine: "average = (score1 + score2 + score3) / 3"
  },
  {
    id: 5,
    difficulty: "beginner",
    language: "Python",
    category: "Runtime Errors",
    filename: "age_banner.py",
    bugLine: 2,
    prompt: "Why does this code raise a TypeError at runtime?",
    hint: "Check the data types on both sides of the + operator.",
    code: [
      "age = 21",
      'print("Age: " + age)'
    ],
    options: [
      "Python cannot concatenate a str and an int with +; convert age with str(age)",
      "age must be assigned a negative number",
      "print() only accepts one word inside quotes",
      "Integer values cannot be stored in variables named age"
    ],
    correctIndex: 0,
    explanation:
      "In Python, + cannot join a string and an integer directly, raising TypeError. Convert the integer using str(age) (or use an f-string or comma).",
    fixedLine: 'print("Age: " + str(age))'
  },

  /* ==================== BEGINNER — JAVA (5) ==================== */
  {
    id: 6,
    difficulty: "beginner",
    language: "Java",
    category: "Syntax Errors",
    filename: "Welcome.java",
    bugLine: 3,
    prompt: "Why does Welcome.java fail to compile?",
    hint: "Every Java statement needs a specific ending punctuation mark.",
    code: [
      "public class Welcome {",
      "    public static void main(String[] args) {",
      '        String message = "Ready to debug"',
      "        System.out.println(message);",
      "    }",
      "}"
    ],
    options: [
      "String must be lowercase in Java",
      "Missing semicolon (;) at the end of line 3",
      "System.out.println() cannot print String variables",
      "main must return int instead of void"
    ],
    correctIndex: 1,
    explanation:
      "Java requires every statement to terminate with a semicolon (;). Omitting it on line 3 triggers a compile-time syntax error.",
    fixedLine: '        String message = "Ready to debug";'
  },
  {
    id: 7,
    difficulty: "beginner",
    language: "Java",
    category: "Variable Errors",
    filename: "ScoreCard.java",
    bugLine: 3,
    prompt: "Why does the compiler reject this variable declaration?",
    hint: "Does the assigned value match the declared primitive type?",
    code: [
      "public class ScoreCard {",
      "    public static void main(String[] args) {",
      '        int score = "100";',
      "        System.out.println(score);",
      "    }",
      "}"
    ],
    options: [
      "Variable names cannot be lowercase in Java",
      "System.out.println() only accepts strings",
      'score is declared as int, so it cannot hold the String "100"',
      "Numbers greater than 99 require long"
    ],
    correctIndex: 2,
    explanation:
      'Wrapping 100 in double quotes creates a String, not an int. Java is statically typed and rejects assigning a String to an int variable.',
    fixedLine: "        int score = 100;"
  },
  {
    id: 8,
    difficulty: "beginner",
    language: "Java",
    category: "Loop Errors",
    filename: "Countdown.java",
    bugLine: 3,
    prompt: "Why does this loop never terminate (infinite loop)?",
    hint: "Look at how i changes on every iteration compared to the condition.",
    code: [
      "public class Countdown {",
      "    public static void main(String[] args) {",
      "        for (int i = 5; i > 0; i++) {",
      "            System.out.println(i);",
      "        }",
      "    }",
      "}"
    ],
    options: [
      "for loops cannot start at 5",
      "The condition i > 0 is invalid syntax",
      "System.out.println() resets i to 5",
      "i++ increments i upward instead of decrementing with i--"
    ],
    correctIndex: 3,
    explanation:
      "Because i starts at 5 and increases with i++, the condition i > 0 remains true until integer overflow. Use i-- to count down to 1.",
    fixedLine: "        for (int i = 5; i > 0; i--) {"
  },
  {
    id: 9,
    difficulty: "beginner",
    language: "Java",
    category: "Logical Errors",
    filename: "PassCheck.java",
    bugLine: 4,
    prompt: "Which operator mistake breaks the condition in PassCheck.java?",
    hint: "Check the exact character order of the greater-than-or-equal operator.",
    code: [
      "public class PassCheck {",
      "    public static void main(String[] args) {",
      "        int marks = 75;",
      "        if (marks => 50) {",
      '            System.out.println("Passed");',
      "        }",
      "    }",
      "}"
    ],
    options: [
      "=> is not a valid comparison operator in Java; use >=",
      "marks must be declared as double",
      "if conditions cannot compare an int to 50",
      "A semicolon is required after the closing brace"
    ],
    correctIndex: 0,
    explanation:
      'In Java, "greater than or equal to" is written >=. Reversing it as => causes a compilation error.',
    fixedLine: "        if (marks >= 50) {"
  },
  {
    id: 10,
    difficulty: "beginner",
    language: "Java",
    category: "Runtime Errors",
    filename: "DivideNums.java",
    bugLine: 5,
    prompt: "Why does DivideNums.java crash with ArithmeticException?",
    hint: "Look at the value of the denominator on line 4.",
    code: [
      "public class DivideNums {",
      "    public static void main(String[] args) {",
      "        int total = 100;",
      "        int count = 0;",
      "        int avg = total / count;",
      "        System.out.println(avg);",
      "    }",
      "}"
    ],
    options: [
      "total cannot be assigned 100",
      "Integer division by zero (count is 0) throws ArithmeticException",
      "Java does not support the / operator for int",
      "avg must be declared before count"
    ],
    correctIndex: 1,
    explanation:
      "Dividing an integer by 0 is undefined and throws ArithmeticException: / by zero at runtime. Guard against count == 0 or use a positive divisor.",
    fixedLine: "        int count = 1;"
  },

  /* ==================== INTERMEDIATE — PYTHON (5) ==================== */
  {
    id: 11,
    difficulty: "intermediate",
    language: "Python",
    category: "Syntax Errors",
    filename: "check_age.py",
    bugLine: 4,
    prompt: "Why does Python refuse to execute this conditional block?",
    hint: "Inspect the leading whitespace directly under the if statement.",
    code: [
      "age = 20",
      "",
      "if age >= 18:",
      'print("Access granted")',
      "else:",
      '    print("Access denied")'
    ],
    options: [
      "else: cannot follow an if block",
      "age must be cast to str before comparing",
      'print("Access granted") is missing indentation inside the if block',
      "The >= operator is invalid in Python"
    ],
    correctIndex: 2,
    explanation:
      "Python groups code blocks using indentation rather than braces. Line 4 must be indented beneath if age >= 18:, otherwise Python raises an IndentationError.",
    fixedLine: '    print("Access granted")'
  },
  {
    id: 12,
    difficulty: "intermediate",
    language: "Python",
    category: "Variable Errors",
    filename: "login.py",
    bugLine: 3,
    prompt: "Which mistake breaks this password check condition?",
    hint: "Count the equals signs inside the if condition.",
    code: [
      'password = "secret"',
      "",
      'if password = "secret":',
      '    print("Login successful")',
      "else:",
      '    print("Wrong password")'
    ],
    options: [
      "Strings must use single quotes in Python",
      "if statements cannot compare text values",
      "else must appear before if",
      "Assignment (=) is used instead of equality comparison (==)"
    ],
    correctIndex: 3,
    explanation:
      "A single equals sign (=) assigns a value to a variable. Inside an if condition, use == to test whether two values are equal.",
    fixedLine: 'if password == "secret":'
  },
  {
    id: 13,
    difficulty: "intermediate",
    language: "Python",
    category: "Loop Errors",
    filename: "wait_loop.py",
    bugLine: 2,
    prompt: "Why does this while loop run forever instead of stopping at 3?",
    hint: "What happens to the value of count inside the loop body?",
    code: [
      "count = 0",
      "while count < 3:",
      '    print("Step", count)'
    ],
    options: [
      "count is never incremented inside the loop, so count < 3 stays True",
      "while loops cannot print strings in Python",
      "count must start at 1 instead of 0",
      "Python requires a break keyword after every print()"
    ],
    correctIndex: 0,
    explanation:
      "Because count remains 0 on every iteration, the loop condition count < 3 never becomes False. Increment count (count += 1) inside the loop body.",
    fixedLine: '    print("Step", count); count += 1'
  },
  {
    id: 14,
    difficulty: "intermediate",
    language: "Python",
    category: "Logical Errors",
    filename: "discount.py",
    bugLine: 2,
    prompt: "Why does this script print 0.0 for a $200 price with a 20% discount?",
    hint: "Check what // does versus / in Python 3.",
    code: [
      "price = 200",
      "rate = 20 // 100",
      "savings = price * rate",
      "print(savings)"
    ],
    options: [
      "price cannot be multiplied by rate",
      "// performs floor division, turning 20 // 100 into 0 instead of 0.2",
      "print() rounds decimals down to 0",
      "100 must be written as a string"
    ],
    correctIndex: 1,
    explanation:
      "In Python, // is floor division, which drops the fractional part (20 // 100 equals 0). Use single-slash true division (20 / 100) to get 0.2.",
    fixedLine: "rate = 20 / 100"
  },
  {
    id: 15,
    difficulty: "intermediate",
    language: "Python",
    category: "Runtime Errors",
    filename: "list_last.py",
    bugLine: 2,
    prompt: "Why does this code raise an IndexError at runtime?",
    hint: "Remember what index the first element of a Python list uses.",
    code: [
      'items = ["alpha", "beta", "gamma"]',
      "last = items[len(items)]",
      "print(last)"
    ],
    options: [
      "len() cannot be called on a list of strings",
      "Lists must use curly braces { }",
      "List indices are 0-based, so len(items) (3) is out of range",
      "print() cannot display an indexed element"
    ],
    correctIndex: 2,
    explanation:
      "A 3-item list has indices 0, 1, and 2. Accessing index 3 (len(items)) goes past the end and raises IndexError. Use len(items) - 1 or items[-1].",
    fixedLine: "last = items[len(items) - 1]"
  },

  /* ==================== INTERMEDIATE — JAVA (5) ==================== */
  {
    id: 16,
    difficulty: "intermediate",
    language: "Java",
    category: "Syntax Errors",
    filename: "EvenCheck.java",
    bugLine: 4,
    prompt: "Why does this Java conditional fail to compile?",
    hint: "Check the punctuation surrounding the if condition.",
    code: [
      "public class EvenCheck {",
      "    public static void main(String[] args) {",
      "        int n = 4;",
      "        if n % 2 == 0 {",
      '            System.out.println("Even");',
      "        }",
      "    }",
      "}"
    ],
    options: [
      "The % operator is invalid on int values",
      "n must be named num",
      "EvenCheck cannot contain main()",
      "Java requires parentheses around the if condition: if (n % 2 == 0)"
    ],
    correctIndex: 3,
    explanation:
      "Unlike Python, Java requires parentheses around every if, while, and for condition expression.",
    fixedLine: "        if (n % 2 == 0) {"
  },
  {
    id: 17,
    difficulty: "intermediate",
    language: "Java",
    category: "Variable Errors",
    filename: "MatchWord.java",
    bugLine: 4,
    prompt: 'Why does "Welcome, Admin" never print in MatchWord.java?',
    hint: "In Java, how should you compare the characters of two String objects?",
    code: [
      "public class MatchWord {",
      "    public static void main(String[] args) {",
      '        String role = new String("admin");',
      '        if (role == "admin") {',
      '            System.out.println("Welcome, Admin");',
      "        }",
      "    }",
      "}"
    ],
    options: [
      '== compares object references instead of text content; use role.equals("admin")',
      "new String() is invalid syntax in Java",
      "if statements cannot evaluate Strings",
      "The braces around println are disallowed"
    ],
    correctIndex: 0,
    explanation:
      'In Java, == checks whether two references point to the exact same object in memory. Because new String("admin") creates a separate object, use role.equals("admin").',
    fixedLine: '        if (role.equals("admin")) {'
  },
  {
    id: 18,
    difficulty: "intermediate",
    language: "Java",
    category: "Loop Errors",
    filename: "LoopSum.java",
    bugLine: 4,
    prompt: "Why does LoopSum.java throw ArrayIndexOutOfBoundsException?",
    hint: "Trace the last value that i reaches before the loop stops.",
    code: [
      "public class LoopSum {",
      "    public static void main(String[] args) {",
      "        int[] nums = {10, 20, 30};",
      "        for (int i = 0; i <= nums.length; i++) {",
      "            System.out.println(nums[i]);",
      "        }",
      "    }",
      "}"
    ],
    options: [
      "Array loops must begin at i = 1",
      "Using <= runs one index past the end (nums.length is 3, last index is 2)",
      "nums.length must include parentheses nums.length()",
      "i++ is invalid inside a for header"
    ],
    correctIndex: 1,
    explanation:
      "Java arrays are 0-indexed, so valid indices for length 3 are 0, 1, and 2. Change <= to < so the loop stops before index 3.",
    fixedLine: "        for (int i = 0; i < nums.length; i++) {"
  },
  {
    id: 19,
    difficulty: "intermediate",
    language: "Java",
    category: "Logical Errors",
    filename: "HalfPrice.java",
    bugLine: 4,
    prompt: "This prints Discount: 0.0 instead of 50.0. What went wrong?",
    hint: "Check the types of the numbers inside (1 / 2).",
    code: [
      "public class HalfPrice {",
      "    public static void main(String[] args) {",
      "        int original = 100;",
      "        double discount = original * (1 / 2);",
      '        System.out.println("Discount: " + discount);',
      "    }",
      "}"
    ],
    options: [
      "An int cannot be multiplied in a double expression",
      "double cannot hold whole numbers",
      "1 / 2 uses integer division and evaluates to 0",
      "Parentheses around (1 / 2) cause a compile error"
    ],
    correctIndex: 2,
    explanation:
      "Both 1 and 2 are integer literals, so Java truncates 0.5 down to 0 before multiplying. Using 1.0 / 2 produces floating-point division (0.5) and 50.0.",
    fixedLine: "        double discount = original * (1.0 / 2);"
  },
  {
    id: 20,
    difficulty: "intermediate",
    language: "Java",
    category: "Runtime Errors",
    filename: "NameLength.java",
    bugLine: 4,
    prompt: "What happens when NameLength.java runs line 4?",
    hint: "Look closely at the value assigned to name before calling .length().",
    code: [
      "public class NameLength {",
      "    public static void main(String[] args) {",
      "        String name = null;",
      "        System.out.println(name.length());",
      "    }",
      "}"
    ],
    options: [
      "It prints 0",
      "It prints null",
      "It fails to compile because null is not a keyword",
      "Calling .length() on null throws a NullPointerException"
    ],
    correctIndex: 3,
    explanation:
      "Calling any instance method on a null reference triggers a NullPointerException at runtime. Initialize name to a non-null String or check if (name != null) first.",
    fixedLine: '        String name = "";'
  },

  /* ==================== ADVANCED — PYTHON (5) ==================== */
  {
    id: 21,
    difficulty: "advanced",
    language: "Python",
    category: "Syntax Errors",
    filename: "dict_fix.py",
    bugLine: 3,
    prompt: "Why does this Python dictionary definition trigger a SyntaxError?",
    hint: "Look at the separator between the first key-value pair and the second.",
    code: [
      "config = {",
      '    "host": "localhost",',
      '    "port": 8080',
      '    "debug": True',
      "}"
    ],
    options: [
      'Missing comma after "port": 8080 before the next entry',
      "Booleans cannot be dictionary values",
      "Dictionaries must use square brackets [ ]",
      "Keys cannot be enclosed in double quotes"
    ],
    correctIndex: 0,
    explanation:
      "Each key-value pair in a Python dictionary literal must be separated from the next by a comma. Without the comma after 8080, Python raises a SyntaxError.",
    fixedLine: '    "port": 8080,'
  },
  {
    id: 22,
    difficulty: "advanced",
    language: "Python",
    category: "Variable Errors",
    filename: "mutable_arg.py",
    bugLine: 1,
    prompt: 'Calling add_item("a") then add_item("b") returns ["a", "b"] instead of ["b"]. Why?',
    hint: "Think about when Python creates default parameter values.",
    code: [
      "def add_item(item, cart=[]):",
      "    cart.append(item)",
      "    return cart",
      "",
      'print(add_item("a"))',
      'print(add_item("b"))'
    ],
    options: [
      "append() modifies strings instead of lists",
      "The default list [] is created once and shared across all calls",
      "Functions cannot return list objects",
      "return cart must be indented inside append()"
    ],
    correctIndex: 1,
    explanation:
      "Python evaluates default argument values once at function definition time. Using cart=None and initializing a new list inside the function prevents shared state across calls.",
    fixedLine: "def add_item(item, cart=None):"
  },
  {
    id: 23,
    difficulty: "advanced",
    language: "Python",
    category: "Loop Errors",
    filename: "filter_evens.py",
    bugLine: 2,
    prompt: "Why does removing even items while iterating skip consecutive even numbers?",
    hint: "Consider what happens to list indices when remove() shrinks the list mid-loop.",
    code: [
      "nums = [2, 4, 5, 6]",
      "for n in nums:",
      "    if n % 2 == 0:",
      "        nums.remove(n)",
      "print(nums)"
    ],
    options: [
      "remove() deletes odd numbers too",
      "n % 2 == 0 matches every number",
      "Mutating nums during iteration shifts indices and skips 4",
      "for loops cannot iterate over integer lists"
    ],
    correctIndex: 2,
    explanation:
      "Removing 2 shifts 4 into index 0 while the iterator advances to index 1, skipping 4 entirely. Iterate over a shallow copy (nums[:]) or build a new list with a comprehension.",
    fixedLine: "for n in nums[:]:"
  },
  {
    id: 24,
    difficulty: "advanced",
    language: "Python",
    category: "Logical Errors",
    filename: "auth_check.py",
    bugLine: 2,
    prompt: 'Even when role is "guest", this still prints "Full access". Why?',
    hint: "Check how Python evaluates the expression to the right of or.",
    code: [
      'role = "guest"',
      'if role == "admin" or "owner":',
      '    print("Full access")'
    ],
    options: [
      "or is not supported inside if statements",
      '"guest" is automatically equal to "owner"',
      "Double quotes prevent equality checks",
      'The non-empty string "owner" is always truthy, so the condition always passes'
    ],
    correctIndex: 3,
    explanation:
      'Python parses this as (role == "admin") or ("owner"). Because non-empty strings are truthy, the check always succeeds. Compare role explicitly on both sides.',
    fixedLine: 'if role == "admin" or role == "owner":'
  },
  {
    id: 25,
    difficulty: "advanced",
    language: "Python",
    category: "Runtime Errors",
    filename: "counter_scope.py",
    bugLine: 3,
    prompt: "Why does calling bump() raise UnboundLocalError?",
    hint: "Think about Python's local vs. global variable scope rules during assignment.",
    code: [
      "hits = 0",
      "def bump():",
      "    hits += 1",
      "bump()"
    ],
    options: [
      "Assigning hits inside bump() makes it local before it has a value; declare global hits",
      "hits cannot be initialized to 0",
      "Functions cannot contain += operators",
      "bump() requires a numeric parameter"
    ],
    correctIndex: 0,
    explanation:
      "Because hits += 1 assigns to hits inside bump(), Python treats hits as a local variable. Reading its old value before assigning raises UnboundLocalError unless you declare global hits (or return the new value).",
    fixedLine: "    global hits; hits += 1"
  },

  /* ==================== ADVANCED — JAVA (5) ==================== */
  {
    id: 26,
    difficulty: "advanced",
    language: "Java",
    category: "Syntax Errors",
    filename: "GreetUser.java",
    bugLine: 2,
    prompt: "Why does GreetUser.java fail to compile?",
    hint: "Check whether the declared return type matches what greet() actually returns.",
    code: [
      "public class GreetUser {",
      "    public static int greet() {",
      '        System.out.println("Hi!");',
      "    }",
      "}"
    ],
    options: [
      "greet() must be declared private",
      "greet() is declared to return int but has no return statement; use void",
      "System.out.println() cannot appear inside static methods",
      "Class names cannot contain uppercase letters"
    ],
    correctIndex: 1,
    explanation:
      "Because the method header declares return type int, the Java compiler requires every code path to return an int value. Methods that return nothing should be declared void.",
    fixedLine: "    public static void greet() {"
  },
  {
    id: 27,
    difficulty: "advanced",
    language: "Java",
    category: "Variable Errors",
    filename: "Counter.java",
    bugLine: 4,
    prompt: "Why does Counter.java print 0 instead of 1?",
    hint: "Trace what value post-increment (count++) returns before the assignment executes.",
    code: [
      "public class Counter {",
      "    public static void main(String[] args) {",
      "        int count = 0;",
      "        count = count++;",
      "        System.out.println(count);",
      "    }",
      "}"
    ],
    options: [
      "int variables cannot start at 0",
      "count++ is invalid inside main()",
      "count++ returns the old value (0), which overwrites the increment",
      "println() prints before the assignment happens"
    ],
    correctIndex: 2,
    explanation:
      "Post-increment (count++) yields the original value (0), increments count to 1, and then the assignment overwrites count back with 0. Write count++; on its own.",
    fixedLine: "        count++;"
  },
  {
    id: 28,
    difficulty: "advanced",
    language: "Java",
    category: "Loop Errors",
    filename: "SkipEmpty.java",
    bugLine: 3,
    prompt: 'This loop should print "Ping" 3 times, but prints it only once. Why?',
    hint: "Look closely at the character directly after the for(...) header.",
    code: [
      "public class SkipEmpty {",
      "    public static void main(String[] args) {",
      "        for (int i = 0; i < 3; i++); {",
      '            System.out.println("Ping");',
      "        }",
      "    }",
      "}"
    ],
    options: [
      "for loops cannot print string literals",
      "i < 3 runs only once",
      "Braces cannot follow a for loop in Java",
      'The stray semicolon ends the loop early, so "Ping" prints only once outside it'
    ],
    correctIndex: 3,
    explanation:
      'That stray semicolon turns the for loop into an empty statement that runs 3 times doing nothing, and the block below executes once regardless. Removing the semicolon runs the block 3 times.',
    fixedLine: "        for (int i = 0; i < 3; i++) {"
  },
  {
    id: 29,
    difficulty: "advanced",
    language: "Java",
    category: "Logical Errors",
    filename: "AccessGate.java",
    bugLine: 4,
    prompt: 'Even though isMember is false, "Access granted" always prints. Why?',
    hint: "Scan right after the closing parenthesis of the if condition.",
    code: [
      "public class AccessGate {",
      "    public static void main(String[] args) {",
      "        boolean isMember = false;",
      "        if (isMember); {",
      '            System.out.println("Access granted");',
      "        }",
      "    }",
      "}"
    ],
    options: [
      "The stray semicolon after if (isMember) ends the conditional body early",
      "boolean variables cannot hold false",
      "Curly braces { } are invalid after if",
      "isMember must be compared with == true to compile"
    ],
    correctIndex: 0,
    explanation:
      "The semicolon after if (isMember) creates an empty if body. The { ... } block below it becomes an ordinary standalone block that executes unconditionally.",
    fixedLine: "        if (isMember) {"
  },
  {
    id: 30,
    difficulty: "advanced",
    language: "Java",
    category: "Runtime Errors",
    filename: "ParseInput.java",
    bugLine: 4,
    prompt: "Why does ParseInput.java throw NumberFormatException at runtime?",
    hint: "Check whether the input string contains any non-numeric characters.",
    code: [
      "public class ParseInput {",
      "    public static void main(String[] args) {",
      '        String raw = "42px";',
      "        int value = Integer.parseInt(raw);",
      "        System.out.println(value);",
      "    }",
      "}"
    ],
    options: [
      "Integer.parseInt() only accepts negative numbers",
      'raw contains "px", which cannot be parsed as an integer',
      "raw must be declared as a char array",
      "System.out.println() cannot print parsed integers"
    ],
    correctIndex: 1,
    explanation:
      'Integer.parseInt() requires a string made strictly of digits (with optional sign). Strip non-digit suffixes like "px" before parsing, or handle NumberFormatException.',
    fixedLine: '        String raw = "42";'
  }
];

/* Clean single-pass syntax highlighter (HTML-escapes before wrapping tokens) */
const PYTHON_KEYWORDS = new Set([
  "def", "return", "if", "elif", "else", "for", "while", "in",
  "and", "or", "not", "True", "False", "None", "import", "from",
  "class", "global"
]);

const JAVA_KEYWORDS = new Set([
  "public", "private", "protected", "class", "static", "void", "new",
  "if", "else", "for", "while", "return", "true", "false", "null",
  "int", "double", "float", "boolean", "char", "String"
]);

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlightCodeLine(line, language) {
  if (line === "") return "&nbsp;";
  const isPython = language === "Python";
  const keywords = isPython ? PYTHON_KEYWORDS : JAVA_KEYWORDS;

  const tokenRegex = isPython
    ? /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)|([=<>!+\-*/%:]+)/g
    : /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)|([=<>!+\-*/%;]+)/g;

  let result = "";
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(line.slice(lastIndex, match.index));
    }

    const [full, comment, str, num, ident, op] = match;
    if (comment) {
      result += `<span class="tok-com">${escapeHtml(comment)}</span>`;
    } else if (str) {
      result += `<span class="tok-str">${escapeHtml(str)}</span>`;
    } else if (num) {
      result += `<span class="tok-num">${escapeHtml(num)}</span>`;
    } else if (ident) {
      const nextChar = line[match.index + full.length];
      if (keywords.has(ident)) {
        result += `<span class="tok-kw">${escapeHtml(ident)}</span>`;
      } else if (nextChar === "(") {
        result += `<span class="tok-fn">${escapeHtml(ident)}</span>`;
      } else if (!isPython && /^[A-Z]/.test(ident)) {
        result += `<span class="tok-type">${escapeHtml(ident)}</span>`;
      } else {
        result += escapeHtml(ident);
      }
    } else if (op) {
      result += `<span class="tok-op">${escapeHtml(op)}</span>`;
    }

    lastIndex = match.index + full.length;
  }

  if (lastIndex < line.length) {
    result += escapeHtml(line.slice(lastIndex));
  }

  return result;
}
