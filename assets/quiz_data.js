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
  },
  "s02": {
   "title": "Day 2 · Data structures: list, tuple, dict, set",
   "page": "s02.html",
   "questions": [
    {
     "q": "Which brackets create a list?",
     "options": [
      "( )",
      "&lt; &gt;",
      "[ ]",
      "{ }"
     ],
     "answer": 2,
     "explain": "Lists use square brackets; tuples round brackets; dictionaries and sets curly brackets.",
     "level": "concept"
    },
    {
     "q": "What is the main difference between a list and a tuple?",
     "options": [
      "A list can be changed; a tuple cannot be changed after it is made",
      "There is no difference",
      "A tuple can hold only numbers",
      "A list cannot hold duplicate values"
     ],
     "answer": 0,
     "explain": "Lists are mutable; tuples are immutable (and use less memory).",
     "level": "concept"
    },
    {
     "q": "Which data structure keeps each value only once, for example the distinct varieties found in a survey?",
     "options": [
      "dictionary",
      "set",
      "tuple",
      "list"
     ],
     "answer": 1,
     "explain": "A set removes duplicate values automatically.",
     "level": "concept"
    },
    {
     "q": "A dictionary stores data as:",
     "options": [
      "key: value pairs",
      "unique values without keys",
      "rows and columns",
      "positions only"
     ],
     "answer": 0,
     "explain": "You reach a value through its key, so indexing by position and slicing are not used.",
     "level": "concept"
    },
    {
     "q": "Most list methods such as sort(), append() and reverse() return:",
     "options": [
      "the new list",
      "the length",
      "True",
      "None"
     ],
     "answer": 3,
     "explain": "They change the list in place and give back None.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>lst1 = [10, 20, 30, 40, 50, 20]\nprint(lst1[2], lst1[-1], lst1[::2])</pre>",
     "options": [
      "40 50 [10, 30, 50]",
      "30 20 [20, 40, 20]",
      "30 20 [10, 30, 50]",
      "20 10 [10, 30, 50]"
     ],
     "answer": 2,
     "explain": "Positions start at 0, so lst1[2] is 30; -1 is the last item (20); [::2] takes every second item.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>lst1 = [10, 20, 30, 40, 50, 20]\nprint(lst1[2:5])</pre>",
     "options": [
      "[20, 30, 40]",
      "[30, 40, 50]",
      "[20, 30, 40, 50]",
      "[30, 40, 50, 20]"
     ],
     "answer": 1,
     "explain": "A slice [2:5] starts at position 2 and stops BEFORE position 5: positions 2, 3, 4.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>num = [1, 2, 3]\nnum.append([4, 5])\nprint(num, len(num))</pre>",
     "options": [
      "[1, 2, 3, 4, 5] 5",
      "[1, 2, 3, [4, 5]] 4",
      "[1, 2, 3, 4, 5] 4",
      "[1, 2, 3, [4, 5]] 5"
     ],
     "answer": 1,
     "explain": "append() adds ONE item; here that item is the whole list [4, 5], so the list now has 4 items.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>flower = [&quot;Rose&quot;, &quot;jasmine&quot;, &quot;lily&quot;]\nflower.extend([3, 4])\nprint(flower)</pre>",
     "options": [
      "[&#x27;Rose&#x27;, &#x27;jasmine&#x27;, &#x27;lily&#x27;, 3, 4]",
      "[&#x27;Rose&#x27;, &#x27;jasmine&#x27;, &#x27;lily&#x27;, [3, 4]]",
      "[3, 4, &#x27;Rose&#x27;, &#x27;jasmine&#x27;, &#x27;lily&#x27;]",
      "None"
     ],
     "answer": 0,
     "explain": "extend() adds each element of the other list separately at the end.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>flower = [&quot;Rose&quot;, &quot;jasmine&quot;, &quot;lily&quot;]\nflower.insert(0, 22)\nprint(flower)</pre>",
     "options": [
      "[&#x27;Rose&#x27;, &#x27;jasmine&#x27;, &#x27;lily&#x27;, 22]",
      "[22]",
      "[&#x27;Rose&#x27;, 22, &#x27;jasmine&#x27;, &#x27;lily&#x27;]",
      "[22, &#x27;Rose&#x27;, &#x27;jasmine&#x27;, &#x27;lily&#x27;]"
     ],
     "answer": 3,
     "explain": "insert(0, 22) puts 22 at position 0 and shifts the rest to the right.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>flower = [&quot;Rose&quot;, &quot;jasmine&quot;, &quot;lily&quot;, &quot;Rose&quot;]\nflower.remove(&quot;Rose&quot;)\nprint(flower)</pre>",
     "options": [
      "[&#x27;jasmine&#x27;, &#x27;lily&#x27;, &#x27;Rose&#x27;]",
      "[&#x27;Rose&#x27;, &#x27;jasmine&#x27;, &#x27;lily&#x27;]",
      "[&#x27;jasmine&#x27;, &#x27;lily&#x27;]",
      "ValueError"
     ],
     "answer": 0,
     "explain": "remove() deletes only the FIRST matching item, from left to right.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>flower = [&quot;Jasmine&quot;, &quot;lily&quot;]\nflower.remove(&quot;Rose&quot;)</pre>",
     "options": [
      "IndexError",
      "ValueError",
      "No error",
      "KeyError"
     ],
     "answer": 1,
     "explain": "remove() raises ValueError when the value is not in the list.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>lst = [&quot;p&quot;, &quot;y&quot;, &quot;t&quot;, &quot;h&quot;, &quot;o&quot;, &quot;n&quot;]\nx = lst.pop(1)\nprint(x, lst)</pre>",
     "options": [
      "n [&#x27;p&#x27;, &#x27;y&#x27;, &#x27;t&#x27;, &#x27;h&#x27;, &#x27;o&#x27;]",
      "y [&#x27;p&#x27;, &#x27;t&#x27;, &#x27;h&#x27;, &#x27;o&#x27;, &#x27;n&#x27;]",
      "None [&#x27;p&#x27;, &#x27;t&#x27;, &#x27;h&#x27;, &#x27;o&#x27;, &#x27;n&#x27;]",
      "p [&#x27;y&#x27;, &#x27;t&#x27;, &#x27;h&#x27;, &#x27;o&#x27;, &#x27;n&#x27;]"
     ],
     "answer": 1,
     "explain": "pop(1) removes the item at position 1 and gives it back, so x is 'y'.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>lst = [&#x27;p&#x27;, &#x27;y&#x27;, &#x27;t&#x27;, &#x27;h&#x27;, &#x27;o&#x27;, &#x27;n&#x27;, &#x27;p&#x27;]\nprint(lst.count(&#x27;p&#x27;), lst.index(&#x27;p&#x27;, 1))</pre>",
     "options": [
      "6 2",
      "1 0",
      "2 6",
      "2 0"
     ],
     "answer": 2,
     "explain": "count('p') finds 2 p's. index('p', 1) starts searching at position 1, so it finds the second 'p' at position 6.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>lst = [&#x27;p&#x27;, &#x27;y&#x27;, &#x27;t&#x27;, &#x27;h&#x27;, &#x27;o&#x27;, &#x27;n&#x27;, &#x27;p&#x27;]\nlst.sort(reverse=True)\nprint(lst)</pre>",
     "options": [
      "[&#x27;p&#x27;, &#x27;n&#x27;, &#x27;o&#x27;, &#x27;h&#x27;, &#x27;t&#x27;, &#x27;y&#x27;, &#x27;p&#x27;]",
      "[&#x27;y&#x27;, &#x27;t&#x27;, &#x27;p&#x27;, &#x27;p&#x27;, &#x27;o&#x27;, &#x27;n&#x27;, &#x27;h&#x27;]",
      "[&#x27;h&#x27;, &#x27;n&#x27;, &#x27;o&#x27;, &#x27;p&#x27;, &#x27;p&#x27;, &#x27;t&#x27;, &#x27;y&#x27;]",
      "None"
     ],
     "answer": 1,
     "explain": "sort(reverse=True) sorts from largest to smallest; for letters that means z to a.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>lst = [&#x27;p&#x27;, &#x27;y&#x27;]\nprint(lst.clear(), lst)</pre>",
     "options": [
      "None []",
      "[] []",
      "Error",
      "None [&#x27;p&#x27;, &#x27;y&#x27;]"
     ],
     "answer": 0,
     "explain": "clear() empties the list and returns None.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>a = (&quot;apple&quot;)\nb = (&quot;apple&quot;,)\nprint(type(a), type(b))</pre>",
     "options": [
      "&lt;class &#x27;str&#x27;&gt; &lt;class &#x27;tuple&#x27;&gt;",
      "&lt;class &#x27;tuple&#x27;&gt; &lt;class &#x27;str&#x27;&gt;",
      "&lt;class &#x27;str&#x27;&gt; &lt;class &#x27;str&#x27;&gt;",
      "&lt;class &#x27;tuple&#x27;&gt; &lt;class &#x27;tuple&#x27;&gt;"
     ],
     "answer": 0,
     "explain": "Brackets alone do not make a tuple. A one-item tuple needs a trailing comma: (\"apple\",).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tp1 = tuple(&quot;pythonp&quot;)\nprint(tp1[1:3], tp1.count(&quot;p&quot;))</pre>",
     "options": [
      "(&#x27;y&#x27;, &#x27;t&#x27;) 1",
      "(&#x27;y&#x27;, &#x27;t&#x27;) 2",
      "(&#x27;p&#x27;, &#x27;y&#x27;) 1",
      "(&#x27;y&#x27;, &#x27;t&#x27;, &#x27;h&#x27;) 2"
     ],
     "answer": 1,
     "explain": "[1:3] gives positions 1 and 2; count('p') counts the p's in 'pythonp'.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>user = (&quot;GVR&quot;, 25, &quot;Engineer&quot;, &quot;python&quot;)\nname, age, job, tech = user\nprint(age, tech)</pre>",
     "options": [
      "ValueError",
      "GVR 25",
      "Engineer python",
      "25 python"
     ],
     "answer": 3,
     "explain": "Unpacking gives each item of the tuple to the name in the same position.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>user = (&quot;GVR&quot;, 25, &quot;Engineer&quot;, &quot;python&quot;)\nuser[0] = &quot;a&quot;</pre>",
     "options": [
      "TypeError",
      "No error",
      "IndexError",
      "ValueError"
     ],
     "answer": 0,
     "explain": "Tuples are immutable: an item cannot be changed after the tuple is created.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>n = ((4, 5), (6, 7))\nprint(n[0][0])</pre>",
     "options": [
      "4",
      "5",
      "(4, 5)",
      "6"
     ],
     "answer": 0,
     "explain": "n[0] is the inner tuple (4, 5), and [0] of that is 4.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>scores = {&quot;Alice&quot;: 90, &quot;Boby&quot;: 85, &quot;Charlie&quot;: 92}\nprint(scores.get(&quot;Dan&quot;))</pre>",
     "options": [
      "None",
      "False",
      "0",
      "KeyError"
     ],
     "answer": 0,
     "explain": "get() returns None when the key is missing, instead of raising an error.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>scores = {&quot;Alice&quot;: 90, &quot;Boby&quot;: 85, &quot;Charlie&quot;: 92}\nprint(scores[&quot;Dan&quot;])</pre>",
     "options": [
      "KeyError",
      "NameError",
      "No error, it prints None",
      "IndexError"
     ],
     "answer": 0,
     "explain": "Square brackets with a missing key raise KeyError. Use get() when the key may not be there.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>scores = {&quot;Alice&quot;: 90, &quot;Boby&quot;: 85, &quot;Charlie&quot;: 92}\nv = scores.pop(&quot;Boby&quot;)\nprint(v, scores)</pre>",
     "options": [
      "85 {&#x27;Alice&#x27;: 90, &#x27;Boby&#x27;: 85, &#x27;Charlie&#x27;: 92}",
      "{&#x27;Alice&#x27;: 90, &#x27;Charlie&#x27;: 92} 85",
      "Boby {&#x27;Alice&#x27;: 90, &#x27;Charlie&#x27;: 92}",
      "85 {&#x27;Alice&#x27;: 90, &#x27;Charlie&#x27;: 92}"
     ],
     "answer": 3,
     "explain": "pop(key) removes that key and gives back its value.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>scores = {&quot;Alice&quot;: 90, &quot;Boby&quot;: 85, &quot;Charlie&quot;: 92}\nscores.pop(&quot;Boby&quot;)\nprint(scores.pop(&quot;Boby&quot;))</pre>",
     "options": [
      "No error, it prints 85",
      "TypeError",
      "ValueError",
      "KeyError"
     ],
     "answer": 3,
     "explain": "After the first pop, 'Boby' is no longer in the dictionary, so the second pop raises KeyError.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>dt = {&quot;k1&quot;: &quot;1&quot;, &quot;k2&quot;: [2, 3, 4], &quot;k3&quot;: {&quot;ik&quot;: 3}, &quot;k4&quot;: (1, 2)}\nprint(dt[&quot;k3&quot;][&quot;ik&quot;])</pre>",
     "options": [
      "ik",
      "3",
      "KeyError",
      "{&#x27;ik&#x27;: 3}"
     ],
     "answer": 1,
     "explain": "dt[\"k3\"] is the inner dictionary {'ik': 3}; [\"ik\"] of that is 3.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>s1 = {10, 20, 3, 10, 10, &quot;a&quot;, &quot;BB&quot;}\nprint(len(s1))</pre>",
     "options": [
      "3",
      "7",
      "6",
      "5"
     ],
     "answer": 3,
     "explain": "A set keeps only unique values: 10 appears three times but is kept once, leaving 10, 20, 3, 'a' and 'BB'.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>x = {}\nprint(type(x))</pre>",
     "options": [
      "&lt;class &#x27;set&#x27;&gt;",
      "&lt;class &#x27;list&#x27;&gt;",
      "&lt;class &#x27;dict&#x27;&gt;",
      "&lt;class &#x27;tuple&#x27;&gt;"
     ],
     "answer": 2,
     "explain": "Empty curly braces make an empty dictionary. For an empty set use set().",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>lang = {&quot;python&quot;}\nlang.update(&quot;java&quot;)\nprint(len(lang))</pre>",
     "options": [
      "5",
      "1",
      "2",
      "4"
     ],
     "answer": 3,
     "explain": "update(\"java\") adds the LETTERS j, a, v, a (a only once), so the set has python, j, a, v. Use add(\"java\") for the word.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>car = {&quot;indica&quot;, &quot;sumo&quot;, &quot;safari&quot;, &quot;punch&quot;, &quot;curvv&quot;}\nsuvs = {&quot;harrier&quot;, &quot;safari&quot;}\nprint(sorted(car &amp; suvs), sorted(car - suvs))</pre>",
     "options": [
      "[&#x27;safari&#x27;] [&#x27;harrier&#x27;]",
      "[&#x27;harrier&#x27;, &#x27;safari&#x27;] [&#x27;curvv&#x27;, &#x27;indica&#x27;, &#x27;punch&#x27;, &#x27;sumo&#x27;]",
      "[] [&#x27;curvv&#x27;, &#x27;indica&#x27;, &#x27;punch&#x27;, &#x27;sumo&#x27;]",
      "[&#x27;safari&#x27;] [&#x27;curvv&#x27;, &#x27;indica&#x27;, &#x27;punch&#x27;, &#x27;sumo&#x27;]"
     ],
     "answer": 3,
     "explain": "& keeps the items in BOTH sets; - keeps the items of car that are not in suvs. sorted() gives a fixed order.",
     "level": "code"
    }
   ]
  },
  "s03": {
   "title": "Day 3 · Conditions, loops, functions and NumPy",
   "page": "s03.html",
   "questions": [
    {
     "q": "What is the output?<pre class='qz-code'>a = 10\nb = 55\nif a &gt; b:\n    print(&quot;A is Largest&quot;)\nelse:\n    print(&quot;B is largest&quot;)</pre>",
     "options": [
      "A is Largest\nB is largest",
      "B is largest",
      "A is Largest",
      "Nothing is printed"
     ],
     "answer": 1,
     "explain": "10 > 55 is False, so the else block runs.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>score = 75\nif score &gt;= 90:\n    print(&quot;DISTINCTION&quot;)\nelif score &gt;= 80:\n    print(&quot;FIRST CLASS&quot;)\nelif score &gt;= 70:\n    print(&quot;SECOND CLASS&quot;)\nelif score &gt;= 50:\n    print(&quot;PASS&quot;)\nelse:\n    print(&quot;FAIL&quot;)</pre>",
     "options": [
      "SECOND CLASS",
      "SECOND CLASS\nPASS",
      "PASS",
      "FIRST CLASS"
     ],
     "answer": 0,
     "explain": "Python checks each condition from the top and runs only the FIRST block that is True: 75 >= 70.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>n = 0\nif n &gt; 0:\n    print(&quot;Positive&quot;)\nelif n &lt; 0:\n    print(&quot;Negative&quot;)\nelse:\n    print(&quot;ORIGIN&quot;)</pre>",
     "options": [
      "ORIGIN",
      "Negative",
      "Nothing is printed",
      "Positive"
     ],
     "answer": 0,
     "explain": "0 > 0 and 0 < 0 are both False, so the else block runs.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>num = 7\nresult = &quot;Even&quot; if num % 2 == 0 else &quot;Odd&quot;\nprint(result)</pre>",
     "options": [
      "Odd",
      "1",
      "Even",
      "True"
     ],
     "answer": 0,
     "explain": "7 % 2 is 1, not 0, so the one-line if-else gives 'Odd'.",
     "level": "code"
    },
    {
     "q": "The user typed n (for No). What is the output?<pre class='qz-code'>sports = &quot;n&quot;\nif sports:\n    print(&quot;Seat reserved&quot;)</pre>",
     "options": [
      "Nothing is printed",
      "Seat reserved",
      "False",
      "Error"
     ],
     "answer": 1,
     "explain": "Any non-empty text counts as True, even \"n\". To test the answer, compare it: if sports == \"y\":",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>if 5 &gt; 2:\nprint(&quot;yes&quot;)</pre>",
     "options": [
      "TypeError",
      "IndentationError",
      "No error, it prints yes",
      "NameError"
     ],
     "answer": 1,
     "explain": "The code inside an if block must be indented (usually 4 spaces).",
     "level": "code"
    },
    {
     "q": "Largest of three numbers with nested if-else. What is the output?<pre class='qz-code'>A, B, C = 4, 9, 7\nif A &gt;= B:\n    if A &gt;= C:\n        largest = A\n    else:\n        largest = C\nelse:\n    if B &gt;= C:\n        largest = B\n    else:\n        largest = C\nprint(&quot;The largest number is:&quot;, largest)</pre>",
     "options": [
      "The largest number is: 4",
      "Nothing is printed",
      "The largest number is: 7",
      "The largest number is: 9"
     ],
     "answer": 3,
     "explain": "A >= B is False, so the outer else runs; there B >= C (9 >= 7) is True, so largest = B = 9.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>for i in range(1, 6):\n    print(i, end=&quot; &quot;)</pre>",
     "options": [
      "1 2 3 4 5 6",
      "0 1 2 3 4",
      "1 2 3 4 5",
      "0 1 2 3 4 5"
     ],
     "answer": 2,
     "explain": "range(1, 6) starts at 1 and stops BEFORE 6.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>for i in range(0, 20, 5):\n    print(i, end=&quot; &quot;)</pre>",
     "options": [
      "0 5 10 15 20",
      "0 1 2 3 4",
      "5 10 15 20",
      "0 5 10 15"
     ],
     "answer": 3,
     "explain": "range(start, stop, step): start at 0, jump by 5, stop BEFORE 20.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>word = &quot;python&quot;\nfor ch in word:\n    print(ch, end=&quot;-&quot;)</pre>",
     "options": [
      "p-y-t-h-o-n-",
      "p y t h o n",
      "python-",
      "-p-y-t-h-o-n"
     ],
     "answer": 0,
     "explain": "A for loop over text visits one character at a time; end=\"-\" prints - after each one instead of a new line.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>for i in range(3):\n    print(i, end=&quot; &quot;)\nelse:\n    print(&quot;done&quot;)</pre>",
     "options": [
      "0 1 2",
      "0 1 2 done",
      "done",
      "0 1 2 3 done"
     ],
     "answer": 1,
     "explain": "The else block of a for loop runs once, after the loop finishes normally.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>n = [10, 15, 20]\nfor i in n:\n    if i % 2 == 0:\n        print(&quot;EVEN&quot;, i)\n    else:\n        print(&quot;ODD&quot;, i)</pre>",
     "options": [
      "EVEN 10\nEVEN 20",
      "ODD 15",
      "EVEN 10\nODD 15\nEVEN 20\nODD 25",
      "EVEN 10\nODD 15\nEVEN 20"
     ],
     "answer": 3,
     "explain": "The loop takes each number in turn, and the if-else inside the loop tests it.",
     "level": "code"
    },
    {
     "q": "After this loop ends, what is the output?<pre class='qz-code'>count = 0\nwhile count &lt;= 5:\n    count += 1\nprint(count)</pre>",
     "options": [
      "6",
      "0",
      "The loop never ends",
      "5"
     ],
     "answer": 0,
     "explain": "The loop runs while count <= 5. It stops when count becomes 6, which is then printed.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>total, i = 0, 1\nwhile i &lt;= 10:\n    if i % 2 == 0:\n        total += i\n    i += 1\nprint(total)</pre>",
     "options": [
      "30",
      "25",
      "55",
      "20"
     ],
     "answer": 0,
     "explain": "The loop adds only the even numbers from 1 to 10: 2 + 4 + 6 + 8 + 10 = 30.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tasks = [&quot;email&quot;, &quot;debug&quot;, &quot;lunch&quot;]\nwhile tasks:\n    print(tasks.pop(), end=&quot; &quot;)</pre>",
     "options": [
      "email",
      "lunch debug email",
      "email debug lunch",
      "lunch"
     ],
     "answer": 1,
     "explain": "pop() takes the LAST item each time, and the loop stops when the list is empty.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def person(name, age):\n    print(&quot;Name {} Age {}&quot;.format(name, age))\n\nperson(60, &quot;GVR&quot;)</pre>",
     "options": [
      "TypeError",
      "Name GVR Age GVR",
      "Name GVR Age 60",
      "Name 60 Age GVR"
     ],
     "answer": 3,
     "explain": "Positional arguments are matched by ORDER: the first value goes to name, the second to age.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>def person(name, age):\n    print(&quot;Name {} Age {}&quot;.format(name, age))\n\nperson(&quot;GVR&quot;)</pre>",
     "options": [
      "ValueError",
      "NameError",
      "TypeError",
      "No error"
     ],
     "answer": 2,
     "explain": "The function needs two positional arguments; the call gives only one.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def pre_fruit(name, style=&quot;sliced&quot;):\n    print(f&quot;your {name} is served {style}&quot;)\n\npre_fruit(&quot;apple&quot;)\npre_fruit(&quot;Orange&quot;, &quot;as juice&quot;)</pre>",
     "options": [
      "your apple is served\nyour Orange is served as juice",
      "TypeError",
      "your apple is served sliced\nyour Orange is served sliced",
      "your apple is served sliced\nyour Orange is served as juice"
     ],
     "answer": 3,
     "explain": "The default 'sliced' is used when no style is given, and replaced when one is given.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def add(a, b):\n    print(a + b)\n\nx = add(2, 3)\nprint(x)</pre>",
     "options": [
      "5\nNone",
      "None",
      "5\n5",
      "5"
     ],
     "answer": 0,
     "explain": "add() PRINTS 5 but has no return, so x gets None. Use return a + b to keep the result.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def sumnum(*a):\n    s = 0\n    for i in a:\n        s += i\n    print(s)\n\nsumnum(1, 2, 3, 4, 5)</pre>",
     "options": [
      "(1, 2, 3, 4, 5)",
      "5",
      "15",
      "TypeError"
     ],
     "answer": 2,
     "explain": "*a collects all the arguments into one tuple, and the loop adds them up.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>square = lambda x: x ** 2\nadd = lambda a, b: a + b\nprint(square(3), add(10, 2))</pre>",
     "options": [
      "9 102",
      "3 12",
      "9 12",
      "6 12"
     ],
     "answer": 2,
     "explain": "A lambda is a one-line function without a name: square(3) = 3 ** 2 = 9 and add(10, 2) = 12.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>fruits = [&quot;Apple&quot;, &quot;Banana&quot;, &quot;Kiwi&quot;, &quot;Pear&quot;]\nfruits.sort(key=lambda x: len(x))\nprint(fruits)</pre>",
     "options": [
      "[&#x27;Banana&#x27;, &#x27;Apple&#x27;, &#x27;Pear&#x27;, &#x27;Kiwi&#x27;]",
      "[&#x27;Pear&#x27;, &#x27;Kiwi&#x27;, &#x27;Banana&#x27;, &#x27;Apple&#x27;]",
      "[&#x27;Kiwi&#x27;, &#x27;Pear&#x27;, &#x27;Apple&#x27;, &#x27;Banana&#x27;]",
      "[&#x27;Apple&#x27;, &#x27;Banana&#x27;, &#x27;Kiwi&#x27;, &#x27;Pear&#x27;]"
     ],
     "answer": 2,
     "explain": "key=lambda x: len(x) sorts by the LENGTH of each name: 4, 4, 5, 6 letters (ties keep their order).",
     "level": "code"
    },
    {
     "q": "Why is a NumPy array faster than a Python list for numbers?",
     "options": [
      "Its core is written in C and it stores items of one type side by side in memory",
      "It runs only on Google computers",
      "It removes duplicate values",
      "It stores numbers as text"
     ],
     "answer": 0,
     "explain": "NumPy (Travis Oliphant, 2005) keeps same-type values in one block of memory and runs the maths in optimised C code.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\nprint(np.arange(10, 23, 2))</pre>",
     "options": [
      "[10 12 14 16 18 20 22]",
      "[10 12 14 16 18 20 22 24]",
      "[12 14 16 18 20 22]",
      "[10 12 14 16 18 20]"
     ],
     "answer": 0,
     "explain": "arange(start, stop, step) stops BEFORE 23, counting up in steps of 2.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\narr2 = np.array([[1, 2], [3, 4]])\nprint(arr2.ndim, arr2.shape)</pre>",
     "options": [
      "1 (2, 2)",
      "2 (4,)",
      "2 (2, 2)",
      "4 (2, 2)"
     ],
     "answer": 2,
     "explain": "Two levels of brackets give a 2-dimensional array with 2 rows and 2 columns.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\narr = np.array(42)\nprint(arr.ndim, arr.shape)</pre>",
     "options": [
      "1 ()",
      "0 ()",
      "0 (1,)",
      "1 (1,)"
     ],
     "answer": 1,
     "explain": "np.array(42) is a 0-D array (a scalar): no dimensions and an empty shape.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\na = np.array([10, 20, 30, 40, 50, 60])\nb = a.reshape(2, 3)\nprint(b[1, 2])</pre>",
     "options": [
      "60",
      "30",
      "IndexError",
      "50"
     ],
     "answer": 0,
     "explain": "reshape(2, 3) makes 2 rows of 3: [[10 20 30] [40 50 60]]. b[1, 2] is row 1, column 2.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>import numpy as np\naz = np.zeros(12)\naz.reshape(2, 2, 2, 2)</pre>",
     "options": [
      "TypeError",
      "ValueError",
      "IndexError",
      "No error"
     ],
     "answer": 1,
     "explain": "12 zeros cannot fill a 2 x 2 x 2 x 2 shape (16 places); the new shape must hold exactly the same number of items.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\na = np.array([10, 20, 30, 40, 50, 60, 70, 80])\nprint(np.full(4, 7), a[::-1])</pre>",
     "options": [
      "[7 7 7 7] [80 70 60 50 40 30 20 10]",
      "[7 7 7 7] [10 20 30 40 50 60 70 80]",
      "[7. 7. 7. 7.] [10 80]",
      "[4 4 4 4 4 4 4] [80 70 60 50 40 30 20 10]"
     ],
     "answer": 0,
     "explain": "full(4, 7) fills 4 places with 7; [::-1] reads the array backwards.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\nprint(np.identity(2))</pre>",
     "options": [
      "[[1 2]\n [3 4]]",
      "[[1. 1.]\n [1. 1.]]",
      "[[0. 1.]\n [1. 0.]]",
      "[[1. 0.]\n [0. 1.]]"
     ],
     "answer": 3,
     "explain": "identity(2) gives a 2 x 2 matrix with 1 on the main diagonal and 0 elsewhere (as floats, hence the dots).",
     "level": "code"
    }
   ]
  }
 }
};
