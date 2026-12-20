window.QUIZ = {
 "sets": {
  "s01": {
   "title": "Session 1 · Python programming and computational environments",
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
      "1991",
      "2000",
      "1985",
      "2008"
     ],
     "answer": 0,
     "explain": "Python was first released in 1991; Python 3 followed in 2008.",
     "level": "concept"
    },
    {
     "q": "Where does the name 'Python' come from?",
     "options": [
      "A British comedy show, Monty Python&#x27;s Flying Circus",
      "The python snake",
      "A Greek god",
      "The first computer that ran it"
     ],
     "answer": 0,
     "explain": "Guido van Rossum named it after the comedy show, not the snake.",
     "level": "concept"
    },
    {
     "q": "Python is an <b>interpreted</b> language. What does this mean for you?",
     "options": [
      "It can be used only through a chatbot",
      "It runs only inside a web browser",
      "You can run one line, see the result at once, and then decide the next line",
      "The code must first be turned into an .exe file"
     ],
     "answer": 2,
     "explain": "The interpreter reads and runs the code line by line, which is why notebooks let you explore step by step.",
     "level": "concept"
    },
    {
     "q": "Which environment do we use in this winter school, with nothing to install?",
     "options": [
      "Anaconda",
      "Microsoft Excel",
      "VS Code",
      "Google Colab"
     ],
     "answer": 3,
     "explain": "Google Colab runs notebooks on a Google computer in your browser; you need only a Google account.",
     "level": "concept"
    },
    {
     "q": "In Google Colab, what does <b>Shift + Enter</b> do?",
     "options": [
      "Saves the notebook to Google Drive",
      "Deletes the current cell",
      "Runs the current cell and moves to the next cell",
      "Restarts the session"
     ],
     "answer": 2,
     "explain": "Shift + Enter runs the cell and moves on; Ctrl + Enter runs it and stays.",
     "level": "concept"
    },
    {
     "q": "Which line is a <b>comment</b> that Python ignores?",
     "options": [
      "&quot;tmin&quot;",
      "print(tmin)",
      "# tmin is in degrees Celsius",
      "tmin = -6.0"
     ],
     "answer": 2,
     "explain": "A comment starts with #. Everything after it on that line is ignored by Python.",
     "level": "concept"
    },
    {
     "q": "Which of these is a <b>valid</b> variable name?",
     "options": [
      "rain_mm",
      "class",
      "2024_yield",
      "apple-variety"
     ],
     "answer": 0,
     "explain": "Names may not start with a digit, may not contain -, and may not be keywords such as class.",
     "level": "concept"
    },
    {
     "q": "Which type would Python give to the value <code>-6.0</code>?",
     "options": [
      "int",
      "float",
      "str",
      "bool"
     ],
     "answer": 1,
     "explain": "Any number written with a decimal point is a float, even when the decimals are zero.",
     "level": "concept"
    },
    {
     "q": "A researcher wants to store the fixed latitude and longitude of a field station so that they cannot be changed by mistake. Which type fits best?",
     "options": [
      "dictionary",
      "list",
      "tuple",
      "set"
     ],
     "answer": 2,
     "explain": "A tuple cannot be changed after it is made, which protects fixed values such as coordinates.",
     "level": "concept"
    },
    {
     "q": "Which collection keeps <b>each value only once</b>, so it gives the distinct apple varieties found in a survey?",
     "options": [
      "string",
      "set",
      "list",
      "tuple"
     ],
     "answer": 1,
     "explain": "A set removes duplicates automatically.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(7 // 2, 7 % 2)</pre>",
     "options": [
      "1 3",
      "3.5 1",
      "3 1",
      "3 0"
     ],
     "answer": 2,
     "explain": "// gives the whole part of the division (3) and % gives the remainder (1).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(type(6 / 2))</pre>",
     "options": [
      "&lt;class &#x27;float&#x27;&gt;",
      "3",
      "&lt;class &#x27;int&#x27;&gt;",
      "&lt;class &#x27;str&#x27;&gt;"
     ],
     "answer": 0,
     "explain": "The / operator always gives a float, even when the division is exact.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(type(&quot;1587&quot;))</pre>",
     "options": [
      "1587",
      "&lt;class &#x27;float&#x27;&gt;",
      "&lt;class &#x27;int&#x27;&gt;",
      "&lt;class &#x27;str&#x27;&gt;"
     ],
     "answer": 3,
     "explain": "Anything inside quotes is text (str), even if it looks like a number.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>x = &quot;25&quot;\nprint(x * 2)</pre>",
     "options": [
      "TypeError",
      "25 25",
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
      "-2.5",
      "-4.5",
      "TypeError"
     ],
     "answer": 0,
     "explain": "Both values are text, so + joins them. Use float(reading) + 1 to add.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(int(27.9))</pre>",
     "options": [
      "27",
      "28",
      "27.9",
      "ValueError"
     ],
     "answer": 0,
     "explain": "int() cuts off the decimals; it does not round.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(10 - 4 / 2)</pre>",
     "options": [
      "3.0",
      "6.0",
      "8",
      "8.0"
     ],
     "answer": 3,
     "explain": "Division is done before subtraction: 4 / 2 = 2.0, then 10 - 2.0 = 8.0.",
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
     "q": "What is the output?<pre class='qz-code'>crop = &quot;saffron&quot;\nprint(crop[2])</pre>",
     "options": [
      "r",
      "f",
      "a",
      "s"
     ],
     "answer": 1,
     "explain": "Positions start at 0: s=0, a=1, f=2.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>crop = &quot;saffron&quot;\nprint(crop[-2])</pre>",
     "options": [
      "n",
      "r",
      "o",
      "s"
     ],
     "answer": 2,
     "explain": "Negative positions count from the end: -1 is n, -2 is o.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>station = &quot;Shalimar, Srinagar&quot;\nprint(station[0:8])</pre>",
     "options": [
      "Shalimar",
      "Shalima",
      "halimar",
      "Shalimar,"
     ],
     "answer": 0,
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
     "q": "What is the output?<pre class='qz-code'>tmin = -6.0\nrh = 59\nprint(tmin &lt; 0 and rh &gt; 80)</pre>",
     "options": [
      "False",
      "True",
      "59",
      "-6.0"
     ],
     "answer": 0,
     "explain": "and needs both parts to be True. -6.0 < 0 is True, but 59 > 80 is False.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nprint(tmin_week[1:4])</pre>",
     "options": [
      "[-1.7, -3.3, -5.5, -4.9]",
      "[-1.7, -3.3, -5.5]",
      "[-6.0, -1.7, -3.3]",
      "[-3.3, -5.5, -4.9]"
     ],
     "answer": 1,
     "explain": "[1:4] takes positions 1, 2 and 3.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nprint(min(tmin_week), max(tmin_week), len(tmin_week))</pre>",
     "options": [
      "-31.2 -1.7 7",
      "-6.0 -1.7 7",
      "-1.7 -6.0 7",
      "-6.0 -1.7 6"
     ],
     "answer": 1,
     "explain": "min() gives the smallest (coldest), max() the largest, len() the number of values.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>fruits = [&quot;apple&quot;, &quot;cherry&quot;]\nresult = fruits.append(&quot;walnut&quot;)\nprint(result)</pre>",
     "options": [
      "walnut",
      "[&#x27;apple&#x27;, &#x27;cherry&#x27;, &#x27;walnut&#x27;]",
      "3",
      "None"
     ],
     "answer": 3,
     "explain": ".append() changes the list in place and gives back nothing (None). Print the list itself to see the change.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>station = {&quot;name&quot;: &quot;Srinagar&quot;, &quot;elevation_m&quot;: 1587}\nprint(station.get(&quot;rain_mm&quot;, &quot;not recorded&quot;))</pre>",
     "options": [
      "KeyError",
      "not recorded",
      "None",
      "rain_mm"
     ],
     "answer": 1,
     "explain": ".get(key, default) returns the default when the key is missing, instead of an error.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin = 2.0\nif tmin &lt;= -4:\n    print(&quot;Severe frost&quot;)\nelif tmin &lt;= 0:\n    print(&quot;Frost&quot;)\nelif tmin &lt;= 4:\n    print(&quot;Cold night&quot;)\nelse:\n    print(&quot;No cold stress&quot;)</pre>",
     "options": [
      "Cold night",
      "Frost",
      "No cold stress",
      "Severe frost"
     ],
     "answer": 0,
     "explain": "2.0 is not ≤ −4 and not ≤ 0, but it is ≤ 4, so the third branch runs. Python stops at the first true condition.",
     "level": "code"
    },
    {
     "q": "Which error does this code raise?<pre class='qz-code'>print(&quot;Frost nights: &quot; + 5)</pre>",
     "options": [
      "TypeError",
      "SyntaxError",
      "NameError",
      "IndexError"
     ],
     "answer": 0,
     "explain": "Text cannot be joined to a number with +. Use str(5), or print(\"Frost nights:\", 5).",
     "level": "code"
    }
   ]
  }
 }
};
