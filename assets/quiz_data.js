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
     "q": "A student scored 95, but the program prints something unexpected. What is the output?<pre class='qz-code'>score = 95\nif score &gt;= 50:\n    print(&quot;PASS&quot;)\nelif score &gt;= 90:\n    print(&quot;DISTINCTION&quot;)</pre>",
     "options": [
      "PASS\nDISTINCTION",
      "PASS",
      "DISTINCTION",
      "Nothing is printed"
     ],
     "answer": 1,
     "explain": "elif runs only if every earlier condition was False. 95 >= 50 is True first, so DISTINCTION is never checked: put the strictest condition first.",
     "level": "code"
    },
    {
     "q": "Two separate if statements (not elif). What is the output?<pre class='qz-code'>t = 30\nif t &gt; 20:\n    print(&quot;warm&quot;)\nif t &gt; 25:\n    print(&quot;hot&quot;)</pre>",
     "options": [
      "warm\nhot",
      "Nothing is printed",
      "hot",
      "warm"
     ],
     "answer": 0,
     "explain": "Each separate if is checked on its own, so both can run. With elif, only the first true block would run.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>crop = &quot;apple&quot;\nmonth = 4\nif crop == &quot;apple&quot;:\n    if month in (3, 4):\n        print(&quot;spray before bloom&quot;)\n    else:\n        print(&quot;no spray&quot;)\nelse:\n    print(&quot;not apple&quot;)</pre>",
     "options": [
      "spray before bloom",
      "not apple",
      "spray before bloom\nno spray",
      "no spray"
     ],
     "answer": 0,
     "explain": "The outer if is True (crop is apple); inside it, month 4 is in (3, 4), so the inner if runs.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>stock = []\nprint(&quot;In stock&quot; if stock else &quot;Empty&quot;)</pre>",
     "options": [
      "Empty",
      "[]",
      "In stock",
      "False"
     ],
     "answer": 0,
     "explain": "An empty list counts as False, so the one-line if-else gives the value after else.",
     "level": "code"
    },
    {
     "q": "Spray only when there is no rain AND the wind is below 15 km/h. What is the output?<pre class='qz-code'>rain = False\nwind_kmph = 25\nif not rain and wind_kmph &lt; 15:\n    print(&quot;Spray today&quot;)\nelse:\n    print(&quot;Do not spray&quot;)</pre>",
     "options": [
      "Spray today",
      "Do not spray",
      "True",
      "Error"
     ],
     "answer": 1,
     "explain": "not rain is True, but 25 < 15 is False; and needs both to be True, so the else block runs.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>x = 5\nif x = 5:\n    print(&quot;five&quot;)</pre>",
     "options": [
      "NameError",
      "SyntaxError",
      "No error, it prints five",
      "TypeError"
     ],
     "answer": 1,
     "explain": "A condition needs == (compare). A single = (store) is not allowed after if.",
     "level": "code"
    },
    {
     "q": "The score is exactly 90. What is the output?<pre class='qz-code'>n = 90\nif n &gt; 90:\n    print(&quot;A&quot;)\nelif n &gt;= 75:\n    print(&quot;B&quot;)\nelse:\n    print(&quot;C&quot;)</pre>",
     "options": [
      "C",
      "A\nB",
      "A",
      "B"
     ],
     "answer": 3,
     "explain": "90 > 90 is False (90 is not greater than itself); 90 >= 75 is True, so B.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>total = 0\nfor x in [3, 5, 2]:\n    total = total + x * 2\nprint(total)</pre>",
     "options": [
      "30",
      "60",
      "20",
      "10"
     ],
     "answer": 2,
     "explain": "Each turn adds x * 2: 6 + 10 + 4 = 20.",
     "level": "code"
    },
    {
     "q": "A countdown. What is the output?<pre class='qz-code'>for i in range(5, 0, -1):\n    print(i, end=&quot; &quot;)</pre>",
     "options": [
      "5 4 3 2 1 0",
      "Nothing is printed",
      "1 2 3 4 5",
      "5 4 3 2 1"
     ],
     "answer": 3,
     "explain": "range(5, 0, -1) starts at 5, steps down by 1 and stops BEFORE 0.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>word = &quot;banana&quot;\nn = 0\nfor ch in word:\n    if ch == &quot;a&quot;:\n        n += 1\nprint(n)</pre>",
     "options": [
      "3",
      "1",
      "6",
      "2"
     ],
     "answer": 0,
     "explain": "The loop looks at each letter of \"banana\" and counts the a's: there are three.",
     "level": "code"
    },
    {
     "q": "Finding the warmest day without max(). What is the output?<pre class='qz-code'>temps = [4, -2, 7, 1]\nbest = temps[0]\nfor t in temps:\n    if t &gt; best:\n        best = t\nprint(best)</pre>",
     "options": [
      "4",
      "7",
      "-2",
      "1"
     ],
     "answer": 1,
     "explain": "best starts as the first value and is replaced whenever a bigger value appears: 4, then 7.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>x = 100\nsteps = 0\nwhile x &gt; 1:\n    x = x // 2\n    steps += 1\nprint(steps, x)</pre>",
     "options": [
      "7 0",
      "50 6",
      "5 3",
      "6 1"
     ],
     "answer": 3,
     "explain": "100 → 50 → 25 → 12 → 6 → 3 → 1: six halvings; the loop stops when x is no longer > 1.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>n = 10\nwhile n &lt; 5:\n    print(n)\n    n += 1\nprint(&quot;end&quot;)</pre>",
     "options": [
      "end",
      "10 11 12 13 14\nend",
      "Nothing is printed",
      "10\nend"
     ],
     "answer": 0,
     "explain": "10 < 5 is False at the very start, so the loop body never runs.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>evens = []\nfor i in range(1, 7):\n    if i % 2 == 0:\n        evens.append(i * i)\nprint(evens)</pre>",
     "options": [
      "[4, 16, 36]",
      "[1, 9, 25]",
      "[2, 4, 6]",
      "[4, 16, 36, 64]"
     ],
     "answer": 0,
     "explain": "Only the even numbers 2, 4 and 6 pass the if, and their squares are appended.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def area(l, w=2):\n    return l * w\n\nprint(area(5), area(5, 3))</pre>",
     "options": [
      "TypeError",
      "10 15",
      "10 10",
      "7 8"
     ],
     "answer": 1,
     "explain": "area(5) uses the default w = 2 (5 x 2); area(5, 3) replaces it with 3 (5 x 3).",
     "level": "code"
    },
    {
     "q": "Rs 2 lakh repaid over 10 years, but the arguments were given in the wrong order. What is the output?<pre class='qz-code'>def rate(amount, years):\n    return amount / years\n\nprint(rate(2, 10))</pre>",
     "options": [
      "20",
      "TypeError",
      "5.0",
      "0.2"
     ],
     "answer": 3,
     "explain": "Positional arguments follow the ORDER of the call: amount = 2, years = 10, so 2 / 10 = 0.2. No error is raised, the answer is just wrong.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def show(x):\n    x * 2\n\nprint(show(4))</pre>",
     "options": [
      "4",
      "8",
      "None",
      "Error"
     ],
     "answer": 2,
     "explain": "x * 2 is calculated but neither returned nor printed, so the function gives back None.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def avg(*v):\n    return sum(v) / len(v)\n\nprint(avg(4, 6, 8))</pre>",
     "options": [
      "18",
      "TypeError",
      "6",
      "6.0"
     ],
     "answer": 3,
     "explain": "*v collects 4, 6, 8 into a tuple; sum is 18 and len is 3, and / always gives a float: 6.0.",
     "level": "code"
    },
    {
     "q": "A function used inside a loop. What is the output?<pre class='qz-code'>def is_frost(t):\n    return t &lt; 0\n\nnights = [-2, 3, -1, 0]\ncount = 0\nfor t in nights:\n    if is_frost(t):\n        count += 1\nprint(count)</pre>",
     "options": [
      "2",
      "4",
      "3",
      "1"
     ],
     "answer": 0,
     "explain": "is_frost returns True for -2 and -1 only (0 is not below 0), so count becomes 2.",
     "level": "code"
    },
    {
     "q": "A lambda that converts °C to °F. What is the output?<pre class='qz-code'>to_f = lambda c: c * 9 / 5 + 32\nprint(to_f(-5))</pre>",
     "options": [
      "-41.0",
      "23",
      "23.0",
      "-5"
     ],
     "answer": 2,
     "explain": "-5 * 9 / 5 + 32 = -9.0 + 32 = 23.0 (a float, because of /).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>words = [&quot;kiwi&quot;, &quot;banana&quot;, &quot;fig&quot;]\nprint(sorted(words, key=lambda w: len(w)))</pre>",
     "options": [
      "[&#x27;kiwi&#x27;, &#x27;banana&#x27;, &#x27;fig&#x27;]",
      "[&#x27;banana&#x27;, &#x27;kiwi&#x27;, &#x27;fig&#x27;]",
      "[&#x27;fig&#x27;, &#x27;kiwi&#x27;, &#x27;banana&#x27;]",
      "[&#x27;banana&#x27;, &#x27;fig&#x27;, &#x27;kiwi&#x27;]"
     ],
     "answer": 2,
     "explain": "key=lambda w: len(w) sorts by the number of letters (3, 4, 6), not alphabetically.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>nums = [-3, 0, 4, -1, 6]\nprint(list(filter(lambda n: n &gt; 0, nums)))</pre>",
     "options": [
      "[-3, -1]",
      "[True, False]",
      "[4, 6]",
      "[0, 4, 6]"
     ],
     "answer": 2,
     "explain": "filter keeps the items for which the test is True; 0 > 0 is False, so 0 is dropped.",
     "level": "code"
    },
    {
     "q": "A lambda with an if-else inside it. What is the output?<pre class='qz-code'>pick = lambda a, b: a if a &gt; b else b\nprint(pick(3, 8))</pre>",
     "options": [
      "8",
      "True",
      "(3, 8)",
      "3"
     ],
     "answer": 0,
     "explain": "The lambda returns a if a > b, otherwise b. 3 > 8 is False, so it returns 8.",
     "level": "code"
    },
    {
     "q": "Sort crops by price with a lambda key. What is the output?<pre class='qz-code'>crops = [(&quot;rice&quot;, 30), (&quot;apple&quot;, 120), (&quot;maize&quot;, 20)]\nprint(sorted(crops, key=lambda c: c[1])[0])</pre>",
     "options": [
      "(&#x27;maize&#x27;, 20)",
      "(&#x27;apple&#x27;, 120)",
      "20",
      "(&#x27;rice&#x27;, 30)"
     ],
     "answer": 0,
     "explain": "key=lambda c: c[1] sorts by the second item (the price): 20, 30, 120. [0] is the cheapest pair.",
     "level": "code"
    },
    {
     "q": "A list and an array are both multiplied by 2. What is the output?<pre class='qz-code'>import numpy as np\ntemps = [2, 4]\nprint(temps * 2, np.array(temps) * 2)</pre>",
     "options": [
      "TypeError",
      "[2, 4, 2, 4] [2 4 2 4]",
      "[2, 4, 2, 4] [4 8]",
      "[4, 8] [4 8]"
     ],
     "answer": 2,
     "explain": "* 2 repeats a list, but multiplies every element of a NumPy array (a vectorised operation).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\nprint(np.arange(1, 10, 3))</pre>",
     "options": [
      "[1 2 3]",
      "[1 4 7]",
      "[3 6 9]",
      "[1 4 7 10]"
     ],
     "answer": 1,
     "explain": "arange(1, 10, 3) starts at 1, steps by 3 and stops BEFORE 10: 1, 4, 7.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import numpy as np\nz = np.zeros((2, 3, 4))\nprint(z.ndim, z.shape)</pre>",
     "options": [
      "3 (2, 3, 4)",
      "24 (2, 3, 4)",
      "2 (3, 4)",
      "3 (24,)"
     ],
     "answer": 0,
     "explain": "The shape (2, 3, 4) has three numbers, so the array has 3 dimensions (2 blocks, 3 rows, 4 columns).",
     "level": "code"
    },
    {
     "q": "A 3 x 3 grid of the numbers 1 to 9. What is the output?<pre class='qz-code'>import numpy as np\nm = np.arange(1, 10).reshape(3, 3)\nprint(m[2, 0], m[0, 2])</pre>",
     "options": [
      "3 7",
      "7 3",
      "8 6",
      "IndexError"
     ],
     "answer": 1,
     "explain": "Rows are [1 2 3], [4 5 6], [7 8 9]. m[2, 0] is row 3, column 1 = 7; m[0, 2] is row 1, column 3 = 3.",
     "level": "code"
    },
    {
     "q": "Rainfall (mm) at two stations over three days. What is the output?<pre class='qz-code'>import numpy as np\nrain = np.array([[5, 0, 12], [8, 3, 0]])\nprint(rain[:, 2])</pre>",
     "options": [
      "[12  0]",
      "[5 0 12]",
      "[0 3]",
      "[8 3 0]"
     ],
     "answer": 0,
     "explain": "[:, 2] means all rows, column index 2 (the third day): 12 from station 1 and 0 from station 2.",
     "level": "code"
    },
    {
     "q": "An array holds 18 numbers. Which reshape raises a ValueError?",
     "options": [
      "a.reshape(2, 3, 3)",
      "a.reshape(3, 6)",
      "a.reshape(2, 9)",
      "a.reshape(4, 5)"
     ],
     "answer": 3,
     "explain": "The new shape must hold exactly 18 items. 4 x 5 = 20, so it fails; 3 x 6, 2 x 9 and 2 x 3 x 3 all equal 18.",
     "level": "concept"
    }
   ]
  },
  "s04": {
   "title": "Day 4 · pandas",
   "page": "s04.html",
   "questions": [
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;maize&quot;, &quot;wheat&quot;, &quot;rice&quot;],\n                   &quot;yield_t&quot;: [4.2, 5.1, 3.8, 4.6],\n                   &quot;area_ha&quot;: [2, 1, 3, 2]})\nprint(df.shape)</pre>",
     "options": [
      "(4, 3)",
      "[4, 3]",
      "(3, 4)",
      "12"
     ],
     "answer": 0,
     "explain": "shape is (rows, columns): 4 rows (one per record) and 3 columns. It is a tuple, written with round brackets.",
     "level": "code"
    },
    {
     "q": "Your data is in an Excel file, yield.xlsx. Which line reads it into a DataFrame?",
     "options": [
      "df.to_excel(&quot;yield.xlsx&quot;)",
      "pd.open_excel(&quot;yield.xlsx&quot;)",
      "pd.read_csv(&quot;yield.xlsx&quot;)",
      "pd.read_excel(&quot;yield.xlsx&quot;)"
     ],
     "answer": 3,
     "explain": "read_excel reads an Excel sheet. read_csv is for comma-separated text files, and to_excel goes the other way: it writes a file.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;maize&quot;, &quot;wheat&quot;, &quot;rice&quot;],\n                   &quot;yield_t&quot;: [4.2, 5.1, 3.8, 4.6],\n                   &quot;area_ha&quot;: [2, 1, 3, 2]})\nprint(len(df.columns), df.columns[1])</pre>",
     "options": [
      "4 yield_t",
      "3 yield_t",
      "3 crop",
      "2 area_ha"
     ],
     "answer": 1,
     "explain": "There are 3 columns. Column positions start at 0, so columns[1] is the second name, yield_t.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;maize&quot;, &quot;wheat&quot;, &quot;rice&quot;],\n                   &quot;yield_t&quot;: [4.2, 5.1, 3.8, 4.6],\n                   &quot;area_ha&quot;: [2, 1, 3, 2]})\nprint(df.head(2)[&quot;crop&quot;].tolist())</pre>",
     "options": [
      "[&#x27;maize&#x27;, &#x27;wheat&#x27;]",
      "[&#x27;rice&#x27;, &#x27;maize&#x27;, &#x27;wheat&#x27;]",
      "[&#x27;rice&#x27;, &#x27;maize&#x27;]",
      "[&#x27;wheat&#x27;, &#x27;rice&#x27;]"
     ],
     "answer": 2,
     "explain": "head(2) keeps the first 2 rows. Without a number, head() shows 5.",
     "level": "code"
    },
    {
     "q": "In the table that describe() prints, which row holds the median?",
     "options": [
      "median",
      "std",
      "mean",
      "50%"
     ],
     "answer": 3,
     "explain": "The median is the 50th percentile: half the values are below it. describe() labels the quartiles 25%, 50% and 75%.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;rain&quot;: [0.0, None, 12.5, None],\n                   &quot;tmax&quot;: [21, 23, None, 25]})\nprint(df.isna().sum().tolist())</pre>",
     "options": [
      "[2, 1]",
      "[1, 2]",
      "3",
      "[2, 2]"
     ],
     "answer": 0,
     "explain": "isna() marks every blank as True and sum() counts the Trues in each column: rain has 2 blanks, tmax has 1.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([4, None, 8])\nprint(s.mean())</pre>",
     "options": [
      "TypeError",
      "4.0",
      "6.0",
      "nan"
     ],
     "answer": 2,
     "explain": "pandas leaves blanks out of mean(): (4 + 8) / 2 = 6.0. Blanks do not make the answer blank, which is exactly why you count them first.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([10, None, 20])\nprint(s.fillna(s.mean()).tolist())</pre>",
     "options": [
      "[10.0, nan, 20.0]",
      "[10.0, 30.0, 20.0]",
      "[10.0, 15.0, 20.0]",
      "[10.0, 0.0, 20.0]"
     ],
     "answer": 2,
     "explain": "s.mean() is 15.0 (blanks left out), and fillna puts it in the blank. The column holds decimals because it had a blank.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([&quot;UPI&quot;, &quot;Card&quot;, &quot;UPI&quot;, &quot;Cash&quot;, &quot;UPI&quot;, &quot;Card&quot;])\nvc = s.value_counts()\nprint(vc.index[0], vc.iloc[0])</pre>",
     "options": [
      "Card 2",
      "Cash 1",
      "UPI 3",
      "UPI 6"
     ],
     "answer": 2,
     "explain": "value_counts() lists each category with its count, the most common first: UPI appears 3 times.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;srinagar&quot;, &quot;Jammu&quot;])\nprint(s.nunique())</pre>",
     "options": [
      "3",
      "4",
      "2",
      "1"
     ],
     "answer": 0,
     "explain": "nunique() counts the different values. \"Srinagar\" and \"srinagar\" differ by one capital letter, so pandas counts them as two cities. Spelling must be cleaned first.",
     "level": "code"
    },
    {
     "q": "The dates are written month/day/year. What is the output?<pre class='qz-code'>import pandas as pd\nd = pd.to_datetime(pd.Series([&quot;03/07/2024&quot;, &quot;12/25/2024&quot;]), format=&quot;%m/%d/%Y&quot;)\nprint(d.dt.month.tolist())</pre>",
     "options": [
      "[7, 25]",
      "[3, 12]",
      "[7, 12]",
      "[3, 25]"
     ],
     "answer": 1,
     "explain": "format=\"%m/%d/%Y\" says the month comes first, so 03/07/2024 is 7 March and 12/25/2024 is 25 December. dt.month gives 3 and 12.",
     "level": "code"
    },
    {
     "q": "How many rows are marked High?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;amt&quot;: [500, 12000, 9999, 10000]})\ndf[&quot;cls&quot;] = &quot;Normal&quot;\ndf.loc[df[&quot;amt&quot;] &gt;= 10000, &quot;cls&quot;] = &quot;High&quot;\nprint(df[&quot;cls&quot;].tolist().count(&quot;High&quot;))</pre>",
     "options": [
      "2",
      "4",
      "1",
      "3"
     ],
     "answer": 0,
     "explain": "loc[condition, column] changes only the rows where the condition is True: 12000 and 10000 are >= 10000. 9999 is not.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;maize&quot;, &quot;wheat&quot;, &quot;rice&quot;],\n                   &quot;yield_t&quot;: [4.2, 5.1, 3.8, 4.6],\n                   &quot;area_ha&quot;: [2, 1, 3, 2]})\nprint(type(df[&quot;crop&quot;]).__name__, type(df[[&quot;crop&quot;]]).__name__)</pre>",
     "options": [
      "Series Series",
      "list DataFrame",
      "Series DataFrame",
      "DataFrame DataFrame"
     ],
     "answer": 2,
     "explain": "One name in single brackets gives one column, a Series. A list of names in double brackets gives a table, a DataFrame, even with one name in the list.",
     "level": "code"
    },
    {
     "q": "How many rows are kept?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;city&quot;: [&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;Srinagar&quot;, &quot;Leh&quot;],\n                   &quot;qty&quot;: [3, 1, 5, 2]})\nkept = df[(df[&quot;city&quot;] == &quot;Srinagar&quot;) &amp; (df[&quot;qty&quot;] &gt; 3)]\nprint(len(kept))</pre>",
     "options": [
      "2",
      "1",
      "3",
      "0"
     ],
     "answer": 1,
     "explain": "& means and: both must be True. Srinagar rows have qty 3 and 5; only 5 is more than 3.",
     "level": "code"
    },
    {
     "q": "How many rows are kept?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;city&quot;: [&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;Srinagar&quot;, &quot;Leh&quot;],\n                   &quot;qty&quot;: [3, 1, 5, 2]})\nkept = df[(df[&quot;city&quot;] == &quot;Leh&quot;) | (df[&quot;qty&quot;] &gt;= 3)]\nprint(len(kept))</pre>",
     "options": [
      "2",
      "4",
      "3",
      "1"
     ],
     "answer": 2,
     "explain": "| means or: one of them is enough. Leh (qty 2) passes the first test; the two Srinagar rows (3 and 5) pass the second. Jammu (1) fails both.",
     "level": "code"
    },
    {
     "q": "The round brackets around each condition are missing. What happens?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;city&quot;: [&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;Srinagar&quot;, &quot;Leh&quot;],\n                   &quot;qty&quot;: [3, 1, 5, 2]})\nprint(len(df[df[&quot;city&quot;] == &quot;Leh&quot; &amp; df[&quot;qty&quot;] &gt; 1]))</pre>",
     "options": [
      "1",
      "2",
      "TypeError",
      "KeyError"
     ],
     "answer": 2,
     "explain": "& is done before == and >, so Python first tries \"Leh\" & df[\"qty\"], which is not allowed: TypeError. Put every condition in its own ( ).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;city&quot;: [&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;Srinagar&quot;, &quot;Leh&quot;],\n                   &quot;qty&quot;: [3, 1, 5, 2]})\nprint(df[df[&quot;city&quot;].isin([&quot;Jammu&quot;, &quot;Leh&quot;])][&quot;qty&quot;].sum())</pre>",
     "options": [
      "8",
      "1",
      "3",
      "2"
     ],
     "answer": 2,
     "explain": "isin keeps rows whose city is one of the list: Jammu (1) and Leh (2). Their qty adds to 3.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;city&quot;: [&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;Srinagar&quot;, &quot;Leh&quot;],\n                   &quot;qty&quot;: [3, 1, 5, 2]})\nr = df[&quot;qty&quot;].idxmax()\nprint(r, df.loc[r, &quot;city&quot;])</pre>",
     "options": [
      "1 Jammu",
      "3 Srinagar",
      "2 Srinagar",
      "5 Srinagar"
     ],
     "answer": 2,
     "explain": "idxmax() gives the row label of the largest value (5 is in row 2, counting from 0), not the value itself. loc then reads the city in that row.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;city&quot;: [&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;Srinagar&quot;, &quot;Leh&quot;],\n                   &quot;qty&quot;: [3, 1, 5, 2]})\nprint(df.sort_values(&quot;qty&quot;)[&quot;qty&quot;].tolist())</pre>",
     "options": [
      "[5, 3, 2, 1]",
      "[3, 1, 5, 2]",
      "[1, 3, 2, 5]",
      "[1, 2, 3, 5]"
     ],
     "answer": 3,
     "explain": "sort_values sorts from smallest to largest unless you write ascending=False.",
     "level": "code"
    },
    {
     "q": "What happens?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;city&quot;: [&quot;Srinagar&quot;, &quot;Jammu&quot;, &quot;Srinagar&quot;, &quot;Leh&quot;],\n                   &quot;qty&quot;: [3, 1, 5, 2]})\nprint(df[&quot;City&quot;])</pre>",
     "options": [
      "NameError",
      "TypeError",
      "It prints the city column",
      "KeyError"
     ],
     "answer": 3,
     "explain": "Column names are case-sensitive: the column is \"city\", not \"City\". A missing column name gives KeyError. Check df.columns.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;wheat&quot;, &quot;rice&quot;, &quot;wheat&quot;, &quot;maize&quot;],\n                   &quot;t&quot;: [4, 3, 6, 5, 7]})\nprint(df.groupby(&quot;crop&quot;)[&quot;t&quot;].sum().tolist())</pre>",
     "options": [
      "[10, 8, 7, 3]",
      "[10, 8, 7]",
      "[8, 7, 10]",
      "[7, 10, 8]"
     ],
     "answer": 3,
     "explain": "groupby puts the groups in alphabetical order: maize (7), rice (4 + 6 = 10), wheat (3 + 5 = 8).",
     "level": "code"
    },
    {
     "q": "Which crop has the highest average? What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;wheat&quot;, &quot;rice&quot;, &quot;wheat&quot;, &quot;maize&quot;],\n                   &quot;t&quot;: [4, 3, 6, 5, 7]})\ng = df.groupby(&quot;crop&quot;)[&quot;t&quot;].mean()\nprint(g.idxmax(), g.max())</pre>",
     "options": [
      "maize 7.0",
      "rice 10",
      "rice 5.0",
      "wheat 4.0"
     ],
     "answer": 0,
     "explain": "The means are maize 7.0, rice 5.0, wheat 4.0. rice has the highest total, but maize has the highest average: sum and mean answer different questions.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;wheat&quot;, &quot;rice&quot;, &quot;wheat&quot;, &quot;maize&quot;],\n                   &quot;t&quot;: [4, 3, 6, 5, 7]})\nprint(df.groupby(&quot;crop&quot;)[&quot;t&quot;].count()[&quot;rice&quot;])</pre>",
     "options": [
      "10",
      "5.0",
      "2",
      "1"
     ],
     "answer": 2,
     "explain": "count() gives the number of rows in each group, not their total. rice appears in 2 rows.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;wheat&quot;, &quot;rice&quot;, &quot;wheat&quot;, &quot;maize&quot;],\n                   &quot;t&quot;: [4, 3, 6, 5, 7]})\nr = df.groupby(&quot;crop&quot;)[&quot;t&quot;].agg([&quot;sum&quot;, &quot;mean&quot;])\nprint(r.shape)</pre>",
     "options": [
      "(3, 2)",
      "(5, 2)",
      "(2, 3)",
      "(3, 1)"
     ],
     "answer": 0,
     "explain": "agg makes one row per group (3 crops) and one column per summary (sum and mean).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;district&quot;: [&quot;Anantnag&quot;, &quot;Baramulla&quot;, &quot;Anantnag&quot;, &quot;Pulwama&quot;, &quot;Anantnag&quot;],\n                   &quot;crop&quot;: [&quot;apple&quot;, &quot;rice&quot;, &quot;rice&quot;, &quot;apple&quot;, &quot;apple&quot;],\n                   &quot;t&quot;: [12, 4, 5, 10, 14]})\nprint(df[&quot;crop&quot;].value_counts(normalize=True).iloc[0])</pre>",
     "options": [
      "0.6",
      "0.2",
      "60",
      "3"
     ],
     "answer": 0,
     "explain": "normalize=True turns counts into shares: apple is in 3 of the 5 rows, 3 / 5 = 0.6. The shares of all crops add up to 1.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;district&quot;: [&quot;Anantnag&quot;, &quot;Baramulla&quot;, &quot;Anantnag&quot;, &quot;Pulwama&quot;, &quot;Anantnag&quot;],\n                   &quot;crop&quot;: [&quot;apple&quot;, &quot;rice&quot;, &quot;rice&quot;, &quot;apple&quot;, &quot;apple&quot;],\n                   &quot;t&quot;: [12, 4, 5, 10, 14]})\nprint(len(df.groupby([&quot;district&quot;, &quot;crop&quot;])[&quot;t&quot;].sum()))</pre>",
     "options": [
      "6",
      "4",
      "5",
      "3"
     ],
     "answer": 1,
     "explain": "Grouping by two columns gives one row for every pair that occurs: (Anantnag, apple), (Anantnag, rice), (Baramulla, rice), (Pulwama, apple). The two Anantnag apple rows join into one group.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;district&quot;: [&quot;Anantnag&quot;, &quot;Baramulla&quot;, &quot;Anantnag&quot;, &quot;Pulwama&quot;, &quot;Anantnag&quot;],\n                   &quot;crop&quot;: [&quot;apple&quot;, &quot;rice&quot;, &quot;rice&quot;, &quot;apple&quot;, &quot;apple&quot;],\n                   &quot;t&quot;: [12, 4, 5, 10, 14]})\nct = pd.crosstab(df[&quot;district&quot;], df[&quot;crop&quot;])\nprint(ct.loc[&quot;Baramulla&quot;, &quot;apple&quot;])</pre>",
     "options": [
      "KeyError",
      "0",
      "nan",
      "1"
     ],
     "answer": 1,
     "explain": "crosstab counts the rows for every pair of district (down) and crop (across). Baramulla has no apple row, so its cell is 0, not blank.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;district&quot;: [&quot;Anantnag&quot;, &quot;Baramulla&quot;, &quot;Anantnag&quot;, &quot;Pulwama&quot;, &quot;Anantnag&quot;],\n                   &quot;crop&quot;: [&quot;apple&quot;, &quot;rice&quot;, &quot;rice&quot;, &quot;apple&quot;, &quot;apple&quot;],\n                   &quot;t&quot;: [12, 4, 5, 10, 14]})\npt = df.pivot_table(index=&quot;district&quot;, columns=&quot;crop&quot;, values=&quot;t&quot;, aggfunc=&quot;mean&quot;)\nprint(pt.loc[&quot;Anantnag&quot;, &quot;apple&quot;])</pre>",
     "options": [
      "13.0",
      "26",
      "2",
      "12"
     ],
     "answer": 0,
     "explain": "pivot_table takes the mean of t for each pair: the Anantnag apple rows are 12 and 14, so (12 + 14) / 2 = 13.0. 26 would be aggfunc=\"sum\", and 2 is the count.",
     "level": "code"
    },
    {
     "q": "to_csv() without a file name returns the text it would write. What is the first line?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;wheat&quot;, &quot;rice&quot;, &quot;wheat&quot;, &quot;maize&quot;],\n                   &quot;t&quot;: [4, 3, 6, 5, 7]})\ntext = df.to_csv(index=False)\nprint(text.splitlines()[0])</pre>",
     "options": [
      "crop,t",
      "0,rice,4",
      ",crop,t",
      "crop t"
     ],
     "answer": 0,
     "explain": "With index=False the row numbers are not written, so the first line is just the column names.",
     "level": "code"
    },
    {
     "q": "The same table, but without index=False. What is the first line now?<pre class='qz-code'>import pandas as pd\ndf = pd.DataFrame({&quot;crop&quot;: [&quot;rice&quot;, &quot;wheat&quot;, &quot;rice&quot;, &quot;wheat&quot;, &quot;maize&quot;],\n                   &quot;t&quot;: [4, 3, 6, 5, 7]})\ntext = df.to_csv()\nprint(text.splitlines()[0])</pre>",
     "options": [
      "crop,t",
      "index,crop,t",
      ",crop,t",
      "0,1,2"
     ],
     "answer": 2,
     "explain": "By default to_csv also writes the row labels as an extra first column with no name. Read the file back and you get an unwanted 'Unnamed: 0' column, which is why we write index=False.",
     "level": "code"
    }
   ]
  },
  "s05": {
   "title": "Day 5 · Descriptive statistics and EDA",
   "page": "s05.html",
   "questions": [
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([2, 3, 3, 4, 18])\nprint(s.mean(), s.median())</pre>",
     "options": [
      "6.0 3.0",
      "6.0 6.0",
      "3.0 3.0",
      "3.0 6.0"
     ],
     "answer": 0,
     "explain": "The mean adds all values and divides by 5: 30 / 5 = 6.0. The median is the middle value of the sorted list: 3.0. One large value (18) pulls the mean up but hardly moves the median.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([&quot;Tall&quot;, &quot;Dwarf&quot;, &quot;Tall&quot;, &quot;Medium&quot;])\nprint(s.mode()[0])</pre>",
     "options": [
      "Tall",
      "2",
      "Dwarf",
      "Medium"
     ],
     "answer": 0,
     "explain": "The mode is the most frequent value. Tall appears twice. The mode is the only centre that works for categories.",
     "level": "code"
    },
    {
     "q": "Rainfall data has a few very heavy cloudburst days. Which pair should you report for a typical day?",
     "options": [
      "mode with range",
      "mean with range",
      "median with IQR",
      "mean with SD"
     ],
     "answer": 2,
     "explain": "The median and IQR are robust: a few extreme values barely move them. Report the mean with SD only for roughly symmetric data.",
     "level": "concept"
    },
    {
     "q": "A population grows 2 times in year 1 and 8 times in year 2. The average growth factor is the geometric mean. What is the output?<pre class='qz-code'>from scipy import stats\nprint(round(stats.gmean([2, 8]), 2))</pre>",
     "options": [
      "3.2",
      "4.0",
      "5.0",
      "16.0"
     ],
     "answer": 1,
     "explain": "Geometric mean = (2 x 8)^(1/2) = 4.0. For growth rates and ratios, the arithmetic mean (5.0) overstates the average change.",
     "level": "code"
    },
    {
     "q": "A tractor ploughs one field at 4 ha/h and an equal field at 6 ha/h. The average rate is the harmonic mean. What is the output?<pre class='qz-code'>from scipy import stats\nprint(round(stats.hmean([4, 6]), 2))</pre>",
     "options": [
      "4.9",
      "10.0",
      "4.8",
      "5.0"
     ],
     "answer": 2,
     "explain": "Harmonic mean = 2 / (1/4 + 1/6) = 4.8. It is the right average for rates over equal amounts of work; the slower field takes longer, so it pulls the average down.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([12, 7, 15, 9])\nprint(s.max() - s.min())</pre>",
     "options": [
      "7",
      "10.75",
      "15",
      "8"
     ],
     "answer": 3,
     "explain": "Range = max - min = 15 - 7 = 8. It uses only two values, so one extreme value changes it completely.",
     "level": "code"
    },
    {
     "q": "pandas divides by n - 1 for the sample variance. What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([2, 4, 6])\nprint(s.var())</pre>",
     "options": [
      "2.0",
      "2.6666666666666665",
      "4.0",
      "8.0"
     ],
     "answer": 2,
     "explain": "Mean = 4. Squared deviations: 4 + 0 + 4 = 8. Divided by n - 1 = 2 gives 4.0. Variance is in squared units.",
     "level": "code"
    },
    {
     "q": "Two varieties have mean yields of 50 and 25 q/ha and the same SD of 5 q/ha. Which is relatively more variable?",
     "options": [
      "both equally: the SD is the same",
      "the 50 q/ha variety: it has the bigger mean",
      "the 25 q/ha variety: CV 20 % against 10 %",
      "it cannot be compared without the range"
     ],
     "answer": 2,
     "explain": "CV = SD / mean x 100 removes the scale: 5/50 = 10 % and 5/25 = 20 %. Use CV to compare variability between means of different size.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([40, 50, 60])\nprint(round(s.std() / s.mean() * 100, 1))</pre>",
     "options": [
      "10.0",
      "20.0",
      "16.33",
      "0.2"
     ],
     "answer": 1,
     "explain": "SD = 10 (sample SD of 40, 50, 60) and mean = 50, so CV = 10 / 50 x 100 = 20.0 %.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([1, 2, 3, 4, 5, 6, 7, 8, 9])\nprint(s.quantile(0.75) - s.quantile(0.25))</pre>",
     "options": [
      "2.0",
      "8",
      "4.0",
      "5.0"
     ],
     "answer": 2,
     "explain": "Q1 = 3 and Q3 = 7, so IQR = Q3 - Q1 = 4.0: the spread of the middle 50 % of the values.",
     "level": "code"
    },
    {
     "q": "A sample of n = 9 plants has SD = 6 cm. What is the standard error of the mean?<pre class='qz-code'>sd, n = 6, 9\nprint(sd / n ** 0.5)</pre>",
     "options": [
      "2.0",
      "6.0",
      "18.0",
      "0.67"
     ],
     "answer": 0,
     "explain": "SE = SD / sqrt(n) = 6 / 3 = 2.0 cm. SE tells how precise the sample mean is; SD tells how much single plants vary.",
     "level": "code"
    },
    {
     "q": "A histogram of farm incomes has a long tail to the right. Which is true?",
     "options": [
      "skewness is negative and the mean is below the median",
      "skewness is 0 because the data are normal",
      "skewness is positive and the mean is usually above the median",
      "kurtosis is negative, so there are no extreme values"
     ],
     "answer": 2,
     "explain": "A longer right tail means positive skewness. The few large values pull the mean above the median (a rule of thumb, not a law).",
     "level": "concept"
    },
    {
     "q": "Excess kurtosis of a variable is +2.5. What does this mean?",
     "options": [
      "the data are perfectly symmetric",
      "the right tail is longer than the left",
      "the variance is 2.5",
      "heavier tails than a normal distribution: more extreme values"
     ],
     "answer": 3,
     "explain": "Kurtosis is about tail heaviness. Excess kurtosis above 0 means more values far from the centre than a normal distribution would give. Asymmetry is skewness, not kurtosis.",
     "level": "concept"
    },
    {
     "q": "You count the number of aphids per yellow sticky trap. Which distribution fits such counts, with mean = variance?",
     "options": [
      "Poisson",
      "Exponential",
      "Binomial",
      "Normal"
     ],
     "answer": 0,
     "explain": "Counts of events per unit (insects per trap, lesions per leaf) follow the Poisson; its mean and variance are both lambda. Binomial is successes out of a fixed n (germinated out of 50).",
     "level": "concept"
    },
    {
     "q": "A Shapiro-Wilk test on leaf length gives p = 0.31. What do you conclude at the 5 % level?",
     "options": [
      "the data are proven to be normal",
      "there are outliers in the data",
      "the data depart from normality",
      "no evidence against normality"
     ],
     "answer": 3,
     "explain": "p > 0.05: no evidence against normality. A test never proves normality; check the Q-Q plot as well.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([5, None, 7, None, 9])\nprint(s.isnull().mean() * 100)</pre>",
     "options": [
      "2",
      "60.0",
      "0.4",
      "40.0"
     ],
     "answer": 3,
     "explain": "isnull() marks the 2 blanks as True; mean() of True/False gives the share 2/5 = 0.4; x 100 = 40.0 % missing.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\ns = pd.Series([3, None, 5, 100])\nprint(s.fillna(s.median()).tolist())</pre>",
     "options": [
      "[3.0, 5.0, 5.0, 100.0]",
      "[3.0, nan, 5.0, 100.0]",
      "[3.0, 36.0, 5.0, 100.0]",
      "[3.0, 0.0, 5.0, 100.0]"
     ],
     "answer": 0,
     "explain": "The median of 3, 5 and 100 is 5.0, and fillna puts it in the blank. The mean (36) would be pulled up by the 100: that is why the median is preferred for filling.",
     "level": "code"
    },
    {
     "q": "In a yield survey, farmers with very poor harvests did not report their yield. What kind of missingness is this?",
     "options": [
      "MAR: missing at random",
      "MNAR: missing not at random",
      "not missing data at all",
      "MCAR: missing completely at random"
     ],
     "answer": 1,
     "explain": "The value is missing because of the unrecorded value itself (a low yield). Filling with the median would bias the mean upwards.",
     "level": "concept"
    },
    {
     "q": "A few soil samples were lost because the courier van broke down, unrelated to the soil. What kind of missingness is this?",
     "options": [
      "MCAR: missing completely at random",
      "MAR: missing at random",
      "systematic error",
      "MNAR: missing not at random"
     ],
     "answer": 0,
     "explain": "The loss has nothing to do with any recorded or unrecorded value, so it is missing completely at random. Deleting these rows loses data but does not bias the results.",
     "level": "concept"
    },
    {
     "q": "Using the IQR rule (fences at Q1 - 1.5 IQR and Q3 + 1.5 IQR), which values are flagged?<pre class='qz-code'>import pandas as pd\ns = pd.Series([10, 12, 13, 14, 15, 16, 40])\nQ1, Q3 = s.quantile(0.25), s.quantile(0.75)\nIQR = Q3 - Q1\nlow, high = Q1 - 1.5 * IQR, Q3 + 1.5 * IQR\nprint(s[(s &lt; low) | (s &gt; high)].tolist())</pre>",
     "options": [
      "[16, 40]",
      "[]",
      "[10, 40]",
      "[40]"
     ],
     "answer": 3,
     "explain": "Q1 = 12.5, Q3 = 15.5, IQR = 3. The fences are 8.0 and 20.0, so only 40 lies outside.",
     "level": "code"
    },
    {
     "q": "What is the z-score of the value 9?<pre class='qz-code'>import pandas as pd\ns = pd.Series([3, 5, 7])\nz = (9 - s.mean()) / s.std()\nprint(z)</pre>",
     "options": [
      "9.0",
      "1.0",
      "3.0",
      "2.0"
     ],
     "answer": 3,
     "explain": "z = (x - mean) / SD = (9 - 5) / 2 = 2.0. The rule flags |z| > 3, so 9 is not flagged here.",
     "level": "code"
    },
    {
     "q": "In a small sample, one extreme value has z = 2.6, so the z-score rule misses it, but the IQR rule flags it. Why?",
     "options": [
      "the IQR rule always flags more values",
      "the value must be a typing mistake",
      "the extreme value inflates the mean and SD, which hides it (masking)",
      "the z-score rule only works for counts"
     ],
     "answer": 2,
     "explain": "The mean and SD include the outlier itself, so it makes its own z smaller. The IQR and the median-based (modified z) rules are robust to this.",
     "level": "concept"
    },
    {
     "q": "A plant height of 310 cm is flagged in a wheat trial. What should you do first?",
     "options": [
      "keep it and say nothing",
      "replace it with the mean straight away",
      "check the field book, units and data entry before changing anything",
      "delete the row: it spoils the analysis"
     ],
     "answer": 2,
     "explain": "Investigate first. Correct it only if a recording error is confirmed; keep genuine extremes. Never delete a value only because it is inconvenient, and report the analysis with and without it.",
     "level": "concept"
    },
    {
     "q": "The true weight is 250 g and the balance reads 245 g. What is the percentage error?<pre class='qz-code'>true, measured = 250, 245\nprint(abs(measured - true) / true * 100)</pre>",
     "options": [
      "5",
      "98.0",
      "0.02",
      "2.0"
     ],
     "answer": 3,
     "explain": "Absolute error = |245 - 250| = 5 g; relative error = 5 / 250 = 0.02; percentage error = 0.02 x 100 = 2.0 %.",
     "level": "code"
    },
    {
     "q": "A balance was not set to zero and reads 3 g too high every time. What kind of error is this, and does replication remove it?",
     "options": [
      "systematic error; replication does not remove it",
      "random error; replication removes it",
      "random error; replication does not remove it",
      "gross error; replication removes it"
     ],
     "answer": 0,
     "explain": "A consistent shift in one direction is systematic error (bias). Averaging many readings keeps the same 3 g shift: fix it by calibrating. Replication reduces random error.",
     "level": "concept"
    },
    {
     "q": "A Type I error is:",
     "options": [
      "an error that always goes in one direction",
      "not rejecting H0 when H0 is false",
      "rejecting H0 when H0 is true",
      "a mistake in typing a value"
     ],
     "answer": 2,
     "explain": "Type I (probability alpha) = a false alarm: declaring an effect that is not there. Type II (beta) = missing a real effect.",
     "level": "concept"
    },
    {
     "q": "You want to compare the spread of yield across three varieties, showing the median, quartiles and outliers. Which chart fits?",
     "options": [
      "a count plot of the varieties",
      "a pie chart of the varieties",
      "a line plot of yield against plot number",
      "a box plot: sns.boxplot(data=df, x=&quot;variety&quot;, y=&quot;yield&quot;)"
     ],
     "answer": 3,
     "explain": "Comparing groups is a box, violin or strip plot. The box shows the median, the IQR (box) and outliers (points).",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots(2, 3)\nprint(ax.shape)</pre>",
     "options": [
      "2",
      "(3, 2)",
      "(2, 3)",
      "6"
     ],
     "answer": 2,
     "explain": "plt.subplots(2, 3) makes one figure (the canvas) with 2 rows x 3 columns of Axes (plots); ax is a 2 x 3 array, and ax[0, 1] is the second plot in the first row.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>import pandas as pd\nx = pd.Series([1, 2, 3, 4])\ny = pd.Series([10, 8, 6, 4])\nprint(round(x.corr(y), 2))</pre>",
     "options": [
      "1.0",
      "0.0",
      "-0.5",
      "-1.0"
     ],
     "answer": 3,
     "explain": "y falls by exactly 2 every time x rises by 1: a perfect straight-line, downward relation, so Pearson r = -1.0.",
     "level": "code"
    },
    {
     "q": "Four data sets have almost the same mean, SD and correlation, yet their scatter plots look completely different (Anscombe 1973). What is the lesson?",
     "options": [
      "use a pie chart instead of numbers",
      "always plot the data before trusting summary numbers",
      "correlation proves causation when it is high",
      "the mean is wrong for small samples"
     ],
     "answer": 1,
     "explain": "Summary statistics can hide curves, outliers and clusters. Look before you model: plot first.",
     "level": "concept"
    }
   ]
  }
 }
};
