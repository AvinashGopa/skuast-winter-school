window.QUIZ = {
 "sets": {
  "s01": {
   "title": "Day 1 · Introduction to Python: data types and operators",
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
     "q": "What does this print?<pre class='qz-code'>print(type(&quot;7.6&quot;))</pre>",
     "options": [
      "&lt;class &#x27;float&#x27;&gt;",
      "&lt;class &#x27;int&#x27;&gt;",
      "7.6",
      "&lt;class &#x27;str&#x27;&gt;"
     ],
     "answer": 3,
     "explain": "Quotes make a value text (str), even when it looks like a number.",
     "level": "code"
    },
    {
     "q": "What does this print?<pre class='qz-code'>print(int(9.9))</pre>",
     "options": [
      "9",
      "9.0",
      "10",
      "9.9"
     ],
     "answer": 0,
     "explain": "int() cuts off the decimal part; it does not round.",
     "level": "code"
    },
    {
     "q": "A temperature arrived as text: <code>reading = \"-3.5\"</code>. Which line adds 1 to it as a number?",
     "options": [
      "str(reading) + 1",
      "reading + &quot;1&quot;",
      "reading + 1",
      "float(reading) + 1"
     ],
     "answer": 3,
     "explain": "Convert the text to a number with float() first. reading + \"1\" joins text, and reading + 1 is a TypeError.",
     "level": "concept"
    },
    {
     "q": "What does this print?<pre class='qz-code'>print(len(&quot;Shalimar&quot;), &quot;Kashmir&quot;[0], &quot;Kashmir&quot;[-1])</pre>",
     "options": [
      "7 K n",
      "8 K r",
      "8 k r",
      "7 K r"
     ],
     "answer": 1,
     "explain": "len() counts characters (Shalimar has 8). Position 0 is the first character and -1 the last.",
     "level": "code"
    },
    {
     "q": "What does this print?<pre class='qz-code'>print(f&quot;Rain: {2.4 * 25.4:.1f} mm&quot;)</pre>",
     "options": [
      "Rain: 61 mm",
      "Rain: 61.0 mm",
      "Rain: {2.4 * 25.4:.1f} mm",
      "Rain: 60.96 mm"
     ],
     "answer": 1,
     "explain": "In an f-string the expression inside { } is calculated; :.1f shows one decimal place.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(&quot;Srinagar is at&quot;, 1587, &quot;m&quot;)</pre>",
     "options": [
      "Error",
      "Srinagar is at1587m",
      "&quot;Srinagar is at&quot; 1587 &quot;m&quot;",
      "Srinagar is at 1587 m"
     ],
     "answer": 3,
     "explain": "print() puts a space between the items separated by commas.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(&quot;25 + 12&quot;)</pre>",
     "options": [
      "2512",
      "Error",
      "37",
      "25 + 12"
     ],
     "answer": 3,
     "explain": "Inside quotes it is text, printed exactly as written.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(&quot;25&quot; + &quot;12&quot;)</pre>",
     "options": [
      "TypeError",
      "25 12",
      "2512",
      "37"
     ],
     "answer": 2,
     "explain": "+ joins two pieces of text; it does not add them.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(7 // 2, 7 % 2)</pre>",
     "options": [
      "3.5 1",
      "3 1",
      "1 3",
      "3 0"
     ],
     "answer": 1,
     "explain": "// gives the whole part of the division (3) and % gives the remainder (1).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(6 / 2)</pre>",
     "options": [
      "3",
      "6/2",
      "3.5",
      "3.0"
     ],
     "answer": 3,
     "explain": "The / operator always gives a decimal (float), even when the division is exact.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(2 ** 4)</pre>",
     "options": [
      "16",
      "6",
      "32",
      "8"
     ],
     "answer": 0,
     "explain": "** is the power: 2 × 2 × 2 × 2 = 16.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(2 + 3 * 4)</pre>",
     "options": [
      "20",
      "24",
      "9",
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
      "26.0",
      "16.0",
      "42.7"
     ],
     "answer": 3,
     "explain": "tmin / 2 is calculated first (9.3) and then added to tmax. For the mean you need brackets: (tmax + tmin) / 2.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>days = 135\nprint(days // 7, &quot;weeks and&quot;, days % 7, &quot;days&quot;)</pre>",
     "options": [
      "19 weeks and 2 days",
      "19.3 weeks and 2 days",
      "2 weeks and 19 days",
      "19 weeks and 0 days"
     ],
     "answer": 0,
     "explain": "135 // 7 = 19 whole weeks; 135 % 7 = 2 days left over.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\ntmin = -1.7\nprint(tmin)</pre>",
     "options": [
      "-1.7",
      "-6.0 -1.7",
      "-6.0",
      "Error"
     ],
     "answer": 0,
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
      "285",
      "715",
      "-285",
      "500"
     ],
     "answer": 0,
     "explain": "-= subtracts from the variable's old value: 500 − 120 − 95 = 285.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\nprint(tmin &lt; 0)</pre>",
     "options": [
      "0",
      "True",
      "-6.0",
      "False"
     ],
     "answer": 1,
     "explain": "-6.0 is less than 0, so the comparison is True.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(5 == 5.0)</pre>",
     "options": [
      "True",
      "False",
      "5",
      "Error"
     ],
     "answer": 0,
     "explain": "== compares values: 5 and 5.0 have the same value.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\nrh = 59\nprint(tmin &lt; 0 and rh &gt; 80)</pre>",
     "options": [
      "-6.0",
      "59",
      "False",
      "True"
     ],
     "answer": 2,
     "explain": "and needs both parts to be True. -6.0 < 0 is True, but 59 > 80 is False.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\nrh = 59\nprint(tmin &lt; 0 or rh &gt; 80)</pre>",
     "options": [
      "Error",
      "None",
      "True",
      "False"
     ],
     "answer": 2,
     "explain": "or needs only one part to be True: -6.0 < 0 is True.",
     "level": "code"
    },
    {
     "q": "A crop-cutting plot of 20 m² gave 12 kg of grain. What does this code print (yield in t/ha)?<pre class='qz-code'>print(12 / 20 * 10000 / 1000)</pre>",
     "options": [
      "6.0",
      "600.0",
      "0.6",
      "60.0"
     ],
     "answer": 0,
     "explain": "kg per m² × 10,000 gives kg per ha; ÷ 1,000 gives tonnes per ha.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>print(&quot;Frost nights: &quot; + 5)</pre>",
     "options": [
      "TypeError",
      "ZeroDivisionError",
      "NameError",
      "SyntaxError"
     ],
     "answer": 0,
     "explain": "Text cannot be joined to a number with +. Use a comma: print(\"Frost nights:\", 5).",
     "level": "code"
    }
   ]
  }
 }
};
