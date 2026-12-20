window.QUIZ = {
 "sets": {
  "s01": {
   "title": "Day 1 · Introduction to Python: variables and operators",
   "page": "s01.html",
   "questions": [
    {
     "q": "Who created the Python programming language?",
     "options": [
      "James Gosling",
      "Bjarne Stroustrup",
      "Dennis Ritchie",
      "Guido van Rossum"
     ],
     "answer": 3,
     "explain": "Guido van Rossum released Python in 1991. Ritchie created C, Gosling Java and Stroustrup C++.",
     "level": "concept"
    },
    {
     "q": "In which year was Python first released?",
     "options": [
      "2000",
      "2008",
      "1985",
      "1991"
     ],
     "answer": 3,
     "explain": "Python was first released in 1991; Python 3 followed in 2008.",
     "level": "concept"
    },
    {
     "q": "Where does the name 'Python' come from?",
     "options": [
      "The python snake",
      "A British comedy show, Monty Python&#x27;s Flying Circus",
      "A Greek god",
      "The first computer that ran it"
     ],
     "answer": 1,
     "explain": "Guido van Rossum named it after the comedy show, not the snake.",
     "level": "concept"
    },
    {
     "q": "Python is an <b>interpreted</b> language. What does this mean for you?",
     "options": [
      "It runs only inside a web browser",
      "The code must first be turned into an .exe file",
      "You can run one line, see the result at once, and then decide the next line",
      "It can be used only through a chatbot"
     ],
     "answer": 2,
     "explain": "The interpreter reads and runs the code line by line, which is why notebooks let you explore step by step.",
     "level": "concept"
    },
    {
     "q": "Which environment do we use in this winter school, with nothing to install?",
     "options": [
      "Google Colab",
      "Anaconda",
      "Microsoft Excel",
      "VS Code"
     ],
     "answer": 0,
     "explain": "Google Colab runs notebooks on a Google computer in your browser; you need only a Google account.",
     "level": "concept"
    },
    {
     "q": "In Google Colab, what does <b>Shift + Enter</b> do?",
     "options": [
      "Restarts the session",
      "Deletes the current cell",
      "Saves the notebook to Google Drive",
      "Runs the current cell and moves to the next cell"
     ],
     "answer": 3,
     "explain": "Shift + Enter runs the cell and moves on; Ctrl + Enter runs it and stays.",
     "level": "concept"
    },
    {
     "q": "Why do we choose <b>File → Save a copy in Drive</b> when we open the course notebook?",
     "options": [
      "To share the notebook with Google",
      "To make the code run faster",
      "So that we have our own copy and everything we type is saved",
      "To install Python on the laptop"
     ],
     "answer": 2,
     "explain": "Your copy lives in your Google Drive, so your work is kept.",
     "level": "concept"
    },
    {
     "q": "Which line is a <b>comment</b> that Python ignores?",
     "options": [
      "&quot;tmin&quot;",
      "# tmin is in degrees Celsius",
      "print(tmin)",
      "tmin = -6.0"
     ],
     "answer": 1,
     "explain": "A comment starts with #. Everything after it on that line is ignored by Python.",
     "level": "concept"
    },
    {
     "q": "Which of these is a <b>valid</b> variable name?",
     "options": [
      "rain_mm",
      "class",
      "apple-variety",
      "2024_yield"
     ],
     "answer": 0,
     "explain": "Names may not start with a digit, may not contain -, and may not be keywords such as class.",
     "level": "concept"
    },
    {
     "q": "Which of these is the best variable name for a minimum temperature in degrees Celsius?",
     "options": [
      "TheMinimumTemperatureOfTheDay",
      "t2",
      "tmin_c",
      "x"
     ],
     "answer": 2,
     "explain": "Short, lower case, with the unit: tmin_c tells a reader what it holds.",
     "level": "concept"
    },
    {
     "q": "What does <code>=</code> do in <code>tmin = -6.0</code>?",
     "options": [
      "Prints tmin",
      "Stores the value -6.0 under the name tmin",
      "Checks whether tmin equals -6.0",
      "Deletes tmin"
     ],
     "answer": 1,
     "explain": "One = stores a value. Two == compare two values.",
     "level": "concept"
    },
    {
     "q": "Which type would Python give to the value <code>-6.0</code>?",
     "options": [
      "float",
      "str",
      "int",
      "bool"
     ],
     "answer": 0,
     "explain": "Any number written with a decimal point is a float, even when the decimals are zero.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(&quot;Srinagar is at&quot;, 1587, &quot;m&quot;)</pre>",
     "options": [
      "Srinagar is at1587m",
      "&quot;Srinagar is at&quot; 1587 &quot;m&quot;",
      "Error",
      "Srinagar is at 1587 m"
     ],
     "answer": 3,
     "explain": "print() puts a space between the items separated by commas.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(&quot;25 + 12&quot;)</pre>",
     "options": [
      "25 + 12",
      "Error",
      "37",
      "2512"
     ],
     "answer": 0,
     "explain": "Inside quotes it is text, printed exactly as written.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(&quot;25&quot; + &quot;12&quot;)</pre>",
     "options": [
      "TypeError",
      "25 12",
      "37",
      "2512"
     ],
     "answer": 3,
     "explain": "+ joins two pieces of text; it does not add them.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(7 // 2, 7 % 2)</pre>",
     "options": [
      "3.5 1",
      "3 1",
      "3 0",
      "1 3"
     ],
     "answer": 1,
     "explain": "// gives the whole part of the division (3) and % gives the remainder (1).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(6 / 2)</pre>",
     "options": [
      "3.5",
      "3.0",
      "6/2",
      "3"
     ],
     "answer": 1,
     "explain": "The / operator always gives a decimal (float), even when the division is exact.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(2 ** 4)</pre>",
     "options": [
      "32",
      "8",
      "6",
      "16"
     ],
     "answer": 3,
     "explain": "** is the power: 2 × 2 × 2 × 2 = 16.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(2 + 3 * 4)</pre>",
     "options": [
      "24",
      "9",
      "20",
      "14"
     ],
     "answer": 3,
     "explain": "Multiplication is done before addition: 3 × 4 = 12, then 2 + 12 = 14.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmax = 33.4\ntmin = 18.6\nprint(tmax + tmin / 2)</pre>",
     "options": [
      "33.4",
      "16.0",
      "42.7",
      "26.0"
     ],
     "answer": 2,
     "explain": "tmin / 2 is calculated first (9.3) and then added to tmax. For the mean you need brackets: (tmax + tmin) / 2.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>days = 135\nprint(days // 7, &quot;weeks and&quot;, days % 7, &quot;days&quot;)</pre>",
     "options": [
      "19.3 weeks and 2 days",
      "19 weeks and 2 days",
      "2 weeks and 19 days",
      "19 weeks and 0 days"
     ],
     "answer": 1,
     "explain": "135 // 7 = 19 whole weeks; 135 % 7 = 2 days left over.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\ntmin = -1.7\nprint(tmin)</pre>",
     "options": [
      "-6.0",
      "Error",
      "-6.0 -1.7",
      "-1.7"
     ],
     "answer": 3,
     "explain": "A new value replaces the old one.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>x = 10\nx -= 4\nx *= 2\nprint(x)</pre>",
     "options": [
      "12",
      "16",
      "6",
      "10"
     ],
     "answer": 0,
     "explain": "x = 10, then x -= 4 gives 6, then x *= 2 gives 12.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>stock_kg = 500\nstock_kg -= 120\nstock_kg -= 95\nprint(stock_kg)</pre>",
     "options": [
      "500",
      "715",
      "-285",
      "285"
     ],
     "answer": 3,
     "explain": "-= subtracts from the variable's old value: 500 − 120 − 95 = 285.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\nprint(tmin &lt; 0)</pre>",
     "options": [
      "0",
      "False",
      "-6.0",
      "True"
     ],
     "answer": 3,
     "explain": "-6.0 is less than 0, so the comparison is True.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(5 == 5.0)</pre>",
     "options": [
      "True",
      "False",
      "Error",
      "5"
     ],
     "answer": 0,
     "explain": "== compares values: 5 and 5.0 have the same value.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\nrh = 59\nprint(tmin &lt; 0 and rh &gt; 80)</pre>",
     "options": [
      "False",
      "-6.0",
      "True",
      "59"
     ],
     "answer": 0,
     "explain": "and needs both parts to be True. -6.0 < 0 is True, but 59 > 80 is False.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\nrh = 59\nprint(tmin &lt; 0 or rh &gt; 80)</pre>",
     "options": [
      "True",
      "None",
      "Error",
      "False"
     ],
     "answer": 0,
     "explain": "or needs only one part to be True: -6.0 < 0 is True.",
     "level": "code"
    },
    {
     "q": "A crop-cutting plot of 20 m² gave 12 kg of grain. What does this code print (yield in t/ha)?<pre class='qz-code'>print(12 / 20 * 10000 / 1000)</pre>",
     "options": [
      "6.0",
      "60.0",
      "600.0",
      "0.6"
     ],
     "answer": 0,
     "explain": "kg per m² × 10,000 gives kg per ha; ÷ 1,000 gives tonnes per ha.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>print(&quot;Frost nights: &quot; + 5)</pre>",
     "options": [
      "ZeroDivisionError",
      "TypeError",
      "NameError",
      "SyntaxError"
     ],
     "answer": 1,
     "explain": "Text cannot be joined to a number with +. Use a comma: print(\"Frost nights:\", 5).",
     "level": "code"
    }
   ]
  },
  "s02": {
   "title": "Day 2 · Data types and conditions",
   "page": "s02.html",
   "questions": [
    {
     "q": "Which brackets create a <b>list</b>?",
     "options": [
      "( )",
      "&lt; &gt;",
      "[ ]",
      "{ }"
     ],
     "answer": 2,
     "explain": "Lists use square brackets; tuples round brackets; sets and dictionaries curly brackets.",
     "level": "concept"
    },
    {
     "q": "What is the main difference between a list and a tuple?",
     "options": [
      "A list can be changed; a tuple cannot be changed after it is made",
      "There is no difference",
      "A tuple can hold only numbers",
      "A list cannot hold text"
     ],
     "answer": 0,
     "explain": "Lists are changeable (mutable); tuples are fixed (immutable).",
     "level": "concept"
    },
    {
     "q": "A researcher wants to store the fixed latitude and longitude of a field station so that they cannot be changed by mistake. Which type fits best?",
     "options": [
      "dictionary",
      "tuple",
      "set",
      "list"
     ],
     "answer": 1,
     "explain": "A tuple cannot be changed after it is made, which protects fixed values such as coordinates.",
     "level": "concept"
    },
    {
     "q": "Which collection keeps <b>each value only once</b>, so it gives the distinct apple varieties found in a survey?",
     "options": [
      "set",
      "tuple",
      "string",
      "list"
     ],
     "answer": 0,
     "explain": "A set removes duplicates automatically.",
     "level": "concept"
    },
    {
     "q": "A dictionary stores data as:",
     "options": [
      "positions only",
      "lines of text",
      "unique values without keys",
      "key: value pairs"
     ],
     "answer": 3,
     "explain": "A dictionary looks values up by key, like a record card.",
     "level": "concept"
    },
    {
     "q": "Values read from a text file or typed with <code>input()</code> arrive as which type?",
     "options": [
      "bool",
      "float",
      "str",
      "int"
     ],
     "answer": 2,
     "explain": "They are text, even when they look like numbers. Convert them with float() or int().",
     "level": "concept"
    },
    {
     "q": "In an <code>if / elif / else</code> chain, which block runs?",
     "options": [
      "Only the else block",
      "The first block whose condition is True",
      "Every block whose condition is True",
      "The last block whose condition is True"
     ],
     "answer": 1,
     "explain": "Python checks from the top and stops at the first true condition.",
     "level": "concept"
    },
    {
     "q": "What must come at the end of an <code>if</code> line, and what must the next line have?",
     "options": [
      "A semicolon, and nothing else",
      "A colon, and an indent of 4 spaces",
      "Brackets, and a comment",
      "A full stop, and capital letters"
     ],
     "answer": 1,
     "explain": "if tmin < 0: then the block under it is indented. Missing either gives a SyntaxError or IndentationError.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(type(&quot;1587&quot;))</pre>",
     "options": [
      "&lt;class &#x27;str&#x27;&gt;",
      "&lt;class &#x27;int&#x27;&gt;",
      "&lt;class &#x27;float&#x27;&gt;",
      "1587"
     ],
     "answer": 0,
     "explain": "Anything inside quotes is text (str), even if it looks like a number.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>x = &quot;25&quot;\nprint(x * 2)</pre>",
     "options": [
      "25 25",
      "TypeError",
      "50",
      "2525"
     ],
     "answer": 3,
     "explain": "x is text, so * 2 repeats the text; it does not double a number.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>reading = &quot;-3.5&quot;\nprint(reading + &quot;1&quot;)</pre>",
     "options": [
      "-3.51",
      "-4.5",
      "-2.5",
      "TypeError"
     ],
     "answer": 0,
     "explain": "Both values are text, so + joins them. Use float(reading) + 1 to add.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(int(27.9))</pre>",
     "options": [
      "27.9",
      "27",
      "ValueError",
      "28"
     ],
     "answer": 1,
     "explain": "int() cuts off the decimals; it does not round.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>crop = &quot;saffron&quot;\nprint(crop[2])</pre>",
     "options": [
      "r",
      "f",
      "s",
      "a"
     ],
     "answer": 1,
     "explain": "Positions start at 0: s=0, a=1, f=2.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>crop = &quot;saffron&quot;\nprint(crop[-2])</pre>",
     "options": [
      "s",
      "n",
      "o",
      "r"
     ],
     "answer": 2,
     "explain": "Negative positions count from the end: -1 is n, -2 is o.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>station = &quot;Shalimar, Srinagar&quot;\nprint(station[0:8])</pre>",
     "options": [
      "halimar",
      "Shalimar",
      "Shalima",
      "Shalimar,"
     ],
     "answer": 1,
     "explain": "The slice [0:8] takes positions 0 to 7: the end position is not included.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>place = &quot;Pampore saffron fields&quot;\nprint(place.replace(&quot;saffron&quot;, &quot;Kesar&quot;))</pre>",
     "options": [
      "Pampore Kesar fields",
      "Pampore saffron fields",
      "Pampore Kesar",
      "Kesar"
     ],
     "answer": 0,
     "explain": ".replace() gives a new string with the old text replaced.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>t = -1.81\nprint(f&quot;Tmin: {t:.1f} °C&quot;)</pre>",
     "options": [
      "Tmin: -1.8 °C",
      "Tmin: {t:.1f} °C",
      "Tmin: -2 °C",
      "Tmin: -1.81 °C"
     ],
     "answer": 0,
     "explain": "In an f-string, :.1f shows one decimal place.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nprint(tmin_week[1:4])</pre>",
     "options": [
      "[-3.3, -5.5, -4.9]",
      "[-1.7, -3.3, -5.5]",
      "[-1.7, -3.3, -5.5, -4.9]",
      "[-6.0, -1.7, -3.3]"
     ],
     "answer": 1,
     "explain": "[1:4] takes positions 1, 2 and 3.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nprint(min(tmin_week), max(tmin_week), len(tmin_week))</pre>",
     "options": [
      "-31.2 -1.7 7",
      "-1.7 -6.0 7",
      "-6.0 -1.7 6",
      "-6.0 -1.7 7"
     ],
     "answer": 3,
     "explain": "min() gives the smallest (coldest), max() the largest, len() the number of values.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nprint(tmin_week[-1])</pre>",
     "options": [
      "-4.5",
      "IndexError",
      "7",
      "-6.0"
     ],
     "answer": 0,
     "explain": "Position -1 is the last item.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>fruits = [&quot;apple&quot;, &quot;cherry&quot;]\nresult = fruits.append(&quot;walnut&quot;)\nprint(result)</pre>",
     "options": [
      "None",
      "walnut",
      "[&#x27;apple&#x27;, &#x27;cherry&#x27;, &#x27;walnut&#x27;]",
      "3"
     ],
     "answer": 0,
     "explain": ".append() changes the list in place and gives back nothing (None). Print the list itself to see the change.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>v = [&quot;Delicious&quot;, &quot;Golden&quot;, &quot;Ambri&quot;]\nv.sort()\nprint(v)</pre>",
     "options": [
      "[&#x27;Ambri&#x27;, &#x27;Delicious&#x27;, &#x27;Golden&#x27;]",
      "[&#x27;Ambri&#x27;, &#x27;Delicious&#x27;]",
      "[&#x27;Golden&#x27;, &#x27;Delicious&#x27;, &#x27;Ambri&#x27;]",
      "[&#x27;Delicious&#x27;, &#x27;Ambri&#x27;, &#x27;Golden&#x27;]"
     ],
     "answer": 0,
     "explain": ".sort() puts text in alphabetical order.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(len(set([1, 1, 2, 3, 3, 3])))</pre>",
     "options": [
      "3",
      "4",
      "2",
      "6"
     ],
     "answer": 0,
     "explain": "set() keeps each value once: 1, 2 and 3.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>p = (34.08, 74.83)\nprint(p[1])</pre>",
     "options": [
      "IndexError",
      "34.08",
      "(34.08, 74.83)",
      "74.83"
     ],
     "answer": 3,
     "explain": "Position 1 is the second item of the tuple.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>station = {&quot;name&quot;: &quot;Srinagar&quot;, &quot;elevation_m&quot;: 1587}\nprint(station.get(&quot;rain_mm&quot;, &quot;not recorded&quot;))</pre>",
     "options": [
      "None",
      "rain_mm",
      "KeyError",
      "not recorded"
     ],
     "answer": 3,
     "explain": ".get(key, default) returns the default when the key is missing, instead of an error.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>station = {&quot;name&quot;: &quot;Srinagar&quot;, &quot;elevation_m&quot;: 1587}\nstation[&quot;elevation_m&quot;] = 1590\nprint(station[&quot;elevation_m&quot;])</pre>",
     "options": [
      "None",
      "1590",
      "KeyError",
      "1587"
     ],
     "answer": 1,
     "explain": "Assigning to an existing key replaces its value.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = 2.0\nif tmin &lt;= -4:\n    print(&quot;Severe frost&quot;)\nelif tmin &lt;= 0:\n    print(&quot;Frost&quot;)\nelif tmin &lt;= 4:\n    print(&quot;Cold night&quot;)\nelse:\n    print(&quot;No cold stress&quot;)</pre>",
     "options": [
      "No cold stress",
      "Frost",
      "Severe frost",
      "Cold night"
     ],
     "answer": 3,
     "explain": "2.0 is not ≤ −4 and not ≤ 0, but it is ≤ 4, so the third branch runs. Python stops at the first true condition.",
     "level": "code"
    },
    {
     "q": "What is the output? (watch the boundary)<pre class='qz-code'>mm = 64.5\nif mm &lt; 15.6:\n    print(&quot;Light rain&quot;)\nelif mm &lt; 64.5:\n    print(&quot;Moderate rain&quot;)\nelif mm &lt; 115.6:\n    print(&quot;Heavy rain&quot;)\nelse:\n    print(&quot;Very heavy rain&quot;)</pre>",
     "options": [
      "Moderate rain",
      "Very heavy rain",
      "Heavy rain",
      "Light rain"
     ],
     "answer": 2,
     "explain": "64.5 is not below 64.5, so the 'Moderate' line is false; it is below 115.6, so 'Heavy rain'.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>crop = &quot;wheat&quot;\nif crop in [&quot;wheat&quot;, &quot;mustard&quot;, &quot;oats&quot;]:\n    print(crop, &quot;is a rabi crop&quot;)</pre>",
     "options": [
      "Nothing is printed",
      "True",
      "wheat",
      "wheat is a rabi crop"
     ],
     "answer": 3,
     "explain": "in checks membership in the list; the condition is True.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>station = {&quot;name&quot;: &quot;Srinagar&quot;}\nprint(station[&quot;rain_mm&quot;])</pre>",
     "options": [
      "NameError",
      "IndexError",
      "TypeError",
      "KeyError"
     ],
     "answer": 3,
     "explain": "The key rain_mm is not in the dictionary. Use .get() or check with in first.",
     "level": "code"
    }
   ]
  },
  "s03": {
   "title": "Day 3 · Loops and functions",
   "page": "s03.html",
   "questions": [
    {
     "q": "Why do we use a loop?",
     "options": [
      "To store values with a key",
      "To repeat the same steps for every value without writing them again",
      "To make a program run only once",
      "To add comments"
     ],
     "answer": 1,
     "explain": "A loop repeats its indented block for each value, whether there are 7 values or 3,653.",
     "level": "concept"
    },
    {
     "q": "In a counting loop, where must the counter (for example <code>n = 0</code>) be set?",
     "options": [
      "Before the loop",
      "Inside the if block",
      "After the loop",
      "Inside the loop"
     ],
     "answer": 0,
     "explain": "If it is set inside the loop it is reset to 0 on every round.",
     "level": "concept"
    },
    {
     "q": "When is a <code>while</code> loop the natural choice?",
     "options": [
      "When you repeat until a condition is met, such as &#x27;until 50 growing degree days are reached&#x27;",
      "When you define a function",
      "When you store key: value pairs",
      "When you go through every item of a list once"
     ],
     "answer": 0,
     "explain": "while repeats as long as its condition is True.",
     "level": "concept"
    },
    {
     "q": "What can make a <code>while</code> loop run for ever?",
     "options": [
      "Nothing inside the loop changes the condition",
      "Using print inside the loop",
      "Using a list",
      "A comment in the loop"
     ],
     "answer": 0,
     "explain": "Something inside the loop must move the condition towards False.",
     "level": "concept"
    },
    {
     "q": "What does <code>break</code> do?",
     "options": [
      "Skips to the next value",
      "Leaves the loop at once",
      "Ends the program",
      "Restarts the loop"
     ],
     "answer": 1,
     "explain": "break stops the loop; continue skips the rest of this round and goes to the next value.",
     "level": "concept"
    },
    {
     "q": "Which keyword starts a function definition?",
     "options": [
      "function",
      "def",
      "define",
      "func"
     ],
     "answer": 1,
     "explain": "def name(parameters): followed by an indented body.",
     "level": "concept"
    },
    {
     "q": "What is the difference between <code>return</code> and <code>print</code> in a function?",
     "options": [
      "print gives the value back; return only shows it",
      "return ends the whole program",
      "There is no difference",
      "return gives the value back so it can be stored and used; print only shows it"
     ],
     "answer": 3,
     "explain": "A function without return gives back None.",
     "level": "concept"
    },
    {
     "q": "Why write a function instead of copying the same formula many times?",
     "options": [
      "Copying formulas is not allowed",
      "Functions are needed for every print",
      "The formula is written once, has a clear name, and is changed in one place",
      "Functions make Python install faster"
     ],
     "answer": 2,
     "explain": "Write once, use everywhere, with no copy-paste mistakes.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>for t in [1, 2, 3]:\n    print(t * 2)</pre>",
     "options": [
      "6",
      "2 4 6",
      "[2, 4, 6]",
      "2\n4\n6"
     ],
     "answer": 3,
     "explain": "The loop prints one value per round, each on its own line.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(list(range(4)))</pre>",
     "options": [
      "[0, 1, 2, 3]",
      "[0, 1, 2, 3, 4]",
      "[1, 2, 3, 4]",
      "[1, 2, 3]"
     ],
     "answer": 0,
     "explain": "range(4) starts at 0 and stops before 4.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(list(range(2, 10, 3)))</pre>",
     "options": [
      "[2, 5, 8, 11]",
      "[2, 5, 8]",
      "[3, 6, 9]",
      "[2, 3, 4]"
     ],
     "answer": 1,
     "explain": "range(start, stop, step): 2, 5, 8; it stops before 10.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>n = 0\nfor t in [-1, 2, -3, 0]:\n    if t &lt;= 0:\n        n += 1\nprint(n)</pre>",
     "options": [
      "2",
      "4",
      "1",
      "3"
     ],
     "answer": 3,
     "explain": "-1, -3 and 0 are ≤ 0: three values.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>total = 0\nfor t in [4, 5, 6]:\n    total += t\nprint(total)</pre>",
     "options": [
      "15",
      "456",
      "0",
      "6"
     ],
     "answer": 0,
     "explain": "The total grows 4, 9, 15.",
     "level": "code"
    },
    {
     "q": "How many lines does this print?<pre class='qz-code'>n = 0\nfor i in range(5):\n    n += 1\nprint(n)</pre>",
     "options": [
      "5",
      "6",
      "4",
      "1"
     ],
     "answer": 0,
     "explain": "range(5) gives 0, 1, 2, 3, 4: five rounds.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>for a, b in zip([1, 2], [10, 20]):\n    print(a + b)</pre>",
     "options": [
      "[11, 22]",
      "11\n22",
      "1 10\n2 20",
      "33"
     ],
     "answer": 1,
     "explain": "zip pairs the lists: (1, 10) and (2, 20).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>x = []\nfor t in [3, 4]:\n    x.append(t * t)\nprint(x)</pre>",
     "options": [
      "[6, 8]",
      "25",
      "[3, 4]",
      "[9, 16]"
     ],
     "answer": 3,
     "explain": "Each value is squared and appended.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print([t for t in [5, -2, 0, -7] if t &lt; 0])</pre>",
     "options": [
      "[-2, 0, -7]",
      "[5, 0]",
      "[-2, -7]",
      "[5, -2, 0, -7]"
     ],
     "answer": 2,
     "explain": "The list comprehension keeps only the values below 0.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nsevere = []\nfor t in tmin_week:\n    if t &lt;= -5:\n        severe.append(t)\nprint(severe)</pre>",
     "options": [
      "[-6.0]",
      "3",
      "[-1.7, -3.3]",
      "[-6.0, -5.5, -5.3]"
     ],
     "answer": 3,
     "explain": "Only nights at −5 °C or colder are appended.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>n = 0\nwhile n &lt; 3:\n    n += 1\nprint(n)</pre>",
     "options": [
      "3",
      "0",
      "2",
      "4"
     ],
     "answer": 0,
     "explain": "The loop runs while n < 3: n becomes 1, 2, 3, then the condition is False.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>for t in [-6, -1, 2, -5]:\n    if t &gt; 0:\n        break\n    print(t)</pre>",
     "options": [
      "-6\n-1\n2",
      "-6\n-1\n-5",
      "-6\n-1",
      "2"
     ],
     "answer": 2,
     "explain": "When t is 2 (> 0) the loop breaks before printing it.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>for t in [-6, -1, 2, -5]:\n    if t &gt; 0:\n        continue\n    print(t)</pre>",
     "options": [
      "2",
      "-6\n-1\n2\n-5",
      "-6\n-1\n-5",
      "-6\n-1"
     ],
     "answer": 2,
     "explain": "continue skips only the value 2; the loop goes on.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def f(x):\n    return x + 1\n\nprint(f(4))</pre>",
     "options": [
      "41",
      "None",
      "5",
      "4"
     ],
     "answer": 2,
     "explain": "The function returns 4 + 1.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def f(x):\n    print(x + 1)\n\ny = f(4)\nprint(y)</pre>",
     "options": [
      "5\nNone",
      "None",
      "5",
      "5\n5"
     ],
     "answer": 0,
     "explain": "The function prints 5 but has no return, so y is None.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def area(l, w=2):\n    return l * w\n\nprint(area(5))</pre>",
     "options": [
      "10",
      "7",
      "Error",
      "5"
     ],
     "answer": 0,
     "explain": "w uses its default value 2: 5 × 2 = 10.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def area(l, w=2):\n    return l * w\n\nprint(area(5, w=3))</pre>",
     "options": [
      "Error",
      "8",
      "15",
      "10"
     ],
     "answer": 2,
     "explain": "w is given by name as 3: 5 × 3 = 15.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def gdd_day(tmax, tmin, base=10):\n    g = (tmax + tmin) / 2 - base\n    if g &lt; 0:\n        g = 0\n    return g\n\nprint(gdd_day(33.4, 18.6), gdd_day(7.6, -6.0))</pre>",
     "options": [
      "16 0",
      "16.0 0",
      "26.0 0.8",
      "16.0 -9.2"
     ],
     "answer": 1,
     "explain": "Mean 26.0 − 10 = 16.0 for July; for December the mean is below 10, so 0.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def frost_label(t):\n    if t &lt;= -4:\n        return &quot;Severe frost&quot;\n    elif t &lt;= 0:\n        return &quot;Frost&quot;\n    return &quot;No frost&quot;\n\nprint(frost_label(-0.5))</pre>",
     "options": [
      "Frost",
      "Severe frost",
      "No cold stress",
      "Cold night"
     ],
     "answer": 0,
     "explain": "−0.5 is not ≤ −4 but it is ≤ 0.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\ndef count_frost(temps):\n    n = 0\n    for t in temps:\n        if t &lt;= 0:\n            n += 1\n    return n\n\nprint(count_frost(tmin_week))</pre>",
     "options": [
      "0",
      "7",
      "3",
      "-31.2"
     ],
     "answer": 1,
     "explain": "All seven nights of the week are at or below 0 °C.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>def gdd_day(tmax, tmin, base):\n    return (tmax + tmin) / 2 - base\n\ngdd_day(33.4, 18.6)</pre>",
     "options": [
      "TypeError",
      "SyntaxError",
      "ValueError",
      "NameError"
     ],
     "answer": 0,
     "explain": "The function needs three values but got two: 'missing 1 required positional argument'.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>for t in [1, 2]:\nprint(t)</pre>",
     "options": [
      "KeyError",
      "TypeError",
      "NameError",
      "IndentationError"
     ],
     "answer": 3,
     "explain": "The line under for must be indented.",
     "level": "code"
    }
   ]
  }
 }
};
