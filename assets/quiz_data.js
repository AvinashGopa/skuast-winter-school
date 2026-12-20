window.QUIZ = {
 "sets": {
  "s01": {
   "title": "Session 1 · Python programming and computational environments",
   "page": "s01.html",
   "questions": [
    {
     "q": "Who created the Python programming language?",
     "options": [
      "Guido van Rossum",
      "Bjarne Stroustrup",
      "James Gosling",
      "Dennis Ritchie"
     ],
     "answer": 0,
     "explain": "Guido van Rossum released Python in 1991. Ritchie created C, Gosling Java and Stroustrup C++.",
     "level": "concept"
    },
    {
     "q": "Python is called an <b>interpreted</b> language. What does this mean in practice?",
     "options": [
      "The interpreter reads and runs the code statement by statement, so you can run one line and see the result",
      "It can only be used through a chatbot",
      "It only runs inside a web browser",
      "The code must be compiled into an .exe file before it can run"
     ],
     "answer": 0,
     "explain": "The interpreter translates and executes the code as it goes, which is why notebooks let you explore data one step at a time.",
     "level": "concept"
    },
    {
     "q": "In Google Colab, what does <b>Shift + Enter</b> do?",
     "options": [
      "Runs the current cell and moves to the next cell",
      "Deletes the current cell",
      "Saves the notebook to Google Drive",
      "Restarts the runtime"
     ],
     "answer": 0,
     "explain": "Shift + Enter runs the cell and moves on; Ctrl + Enter runs it and stays.",
     "level": "concept"
    },
    {
     "q": "You uploaded a CSV with the folder icon in Colab yesterday. Today the file is gone. Why?",
     "options": [
      "Google Drive was full",
      "The file was too large for Python",
      "Files in the Colab session storage are deleted when the session ends",
      "Colab deletes CSV files automatically after reading them"
     ],
     "answer": 2,
     "explain": "Session storage is temporary. Keep data in Google Drive (drive.mount) or read it from a web link.",
     "level": "concept"
    },
    {
     "q": "A notebook works on your screen, but a colleague who opens it fresh gets <code>NameError</code>. What is the most likely cause?",
     "options": [
      "Python notebooks only work for the person who made them",
      "The notebook has too many text cells",
      "Your colleague uses a different web browser",
      "A variable was created in a cell that was later deleted or is run out of order"
     ],
     "answer": 3,
     "explain": "All cells share one memory. Before sharing, use Runtime → Restart session and Run all.",
     "level": "concept"
    },
    {
     "q": "Which command installs a package from the Python Package Index (PyPI) inside a Colab cell?",
     "options": [
      "install(pymannkendall)",
      "import install pymannkendall",
      "!pip install pymannkendall",
      "pip.get(&#x27;pymannkendall&#x27;)"
     ],
     "answer": 2,
     "explain": "Lines starting with ! go to the computer's terminal; pip installs from PyPI. After installing you still import it.",
     "level": "concept"
    },
    {
     "q": "What is the main purpose of a <b>virtual environment</b> (conda or venv) on your own laptop?",
     "options": [
      "To translate Python into English",
      "To make Python run faster",
      "To keep a separate Python and set of package versions for each project",
      "To connect Python to the internet"
     ],
     "answer": 2,
     "explain": "Separate environments stop projects from breaking each other and let you record exact versions (pip freeze).",
     "level": "concept"
    },
    {
     "q": "Which of these is a <b>valid</b> variable name in Python?",
     "options": [
      "rain_mm",
      "class",
      "2024_yield",
      "apple-variety"
     ],
     "answer": 0,
     "explain": "Names cannot start with a digit, cannot contain '-', and cannot be keywords such as class.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(type(6 / 2))</pre>",
     "options": [
      "&lt;class &#x27;int&#x27;&gt;",
      "&lt;class &#x27;float&#x27;&gt;",
      "&lt;class &#x27;str&#x27;&gt;",
      "3"
     ],
     "answer": 1,
     "explain": "The / operator always gives a float, even when the division is exact.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>reading = &quot;-3.5&quot;\nprint(reading + &quot;1&quot;)</pre>",
     "options": [
      "TypeError",
      "-2.5",
      "-3.51",
      "-4.5"
     ],
     "answer": 2,
     "explain": "Both values are strings, so + joins them. Convert first with float() to do arithmetic.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(int(27.9))</pre>",
     "options": [
      "ValueError",
      "27",
      "28",
      "27.9"
     ],
     "answer": 1,
     "explain": "int() cuts off the decimals; it does not round.",
     "level": "code"
    },
    {
     "q": "What happens when this line runs?<pre class='qz-code'>try:\n    int(&quot;27.9&quot;)\nexcept Exception as e:\n    print(type(e).__name__)</pre>",
     "options": [
      "27.9",
      "27",
      "ValueError",
      "28"
     ],
     "answer": 2,
     "explain": "A decimal written as text cannot go straight to int(); use int(float('27.9')).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(17 // 5, 17 % 5)</pre>",
     "options": [
      "3 2",
      "3 0",
      "3.4 2",
      "2 3"
     ],
     "answer": 0,
     "explain": "// is floor division (5 goes into 17 three times) and % is the remainder (2).",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(0.1 + 0.2 == 0.3)</pre>",
     "options": [
      "Error",
      "0.3",
      "True",
      "False"
     ],
     "answer": 3,
     "explain": "Decimals are stored in binary, so 0.1 + 0.2 is 0.30000000000000004. Never compare decimals with ==.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin, rh = -2.4, 86\nprint(tmin &lt; 0 and rh &gt; 80)</pre>",
     "options": [
      "86",
      "-2.4",
      "False",
      "True"
     ],
     "answer": 3,
     "explain": "Both comparisons are True, so and gives True.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin, tmax = 6, 20\nprint(tmin + tmax / 2)</pre>",
     "options": [
      "16.0",
      "21.0",
      "11.0",
      "26.0"
     ],
     "answer": 0,
     "explain": "Division happens before addition: 6 + 20/2 = 16.0. Use brackets, (6 + 20) / 2, for the mean.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>s = &quot;Shalimar, Srinagar&quot;\nprint(s[0:8])</pre>",
     "options": [
      "Shalimar",
      "Shalima",
      "halimar",
      "Shalimar,"
     ],
     "answer": 0,
     "explain": "Slicing [0:8] takes characters 0 to 7: the end index is excluded.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(&quot;2026-12-21&quot;.split(&quot;-&quot;))</pre>",
     "options": [
      "2026 12 21",
      "(&#x27;2026&#x27;, &#x27;12&#x27;, &#x27;21&#x27;)",
      "[&#x27;2026-12-21&#x27;]",
      "[&#x27;2026&#x27;, &#x27;12&#x27;, &#x27;21&#x27;]"
     ],
     "answer": 3,
     "explain": ".split('-') cuts the text at every '-' and returns a list of strings.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>t = -1.81\nprint(f&quot;Tmin: {t:.1f} °C&quot;)</pre>",
     "options": [
      "Tmin: {t:.1f} °C",
      "Tmin: -2 °C",
      "Tmin: -1.8 °C",
      "Tmin: -1.81 °C"
     ],
     "answer": 2,
     "explain": "In an f-string, :.1f shows one decimal place.",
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
     "explain": "Indexing starts at 0, and [1:4] gives items 1, 2 and 3.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nprint(tmin_week[-1])</pre>",
     "options": [
      "-6.0",
      "7",
      "-4.5",
      "IndexError"
     ],
     "answer": 2,
     "explain": "A negative index counts from the end: [-1] is the last item.",
     "level": "code"
    },
    {
     "q": "Which collection keeps <b>each value only once</b>, so it is the natural choice for the list of distinct apple varieties found in a survey?",
     "options": [
      "set",
      "list",
      "tuple",
      "string"
     ],
     "answer": 0,
     "explain": "A set removes duplicates automatically: set(['Ambri', 'Ambri', 'Delicious']) has two items.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>station = {&quot;name&quot;: &quot;Srinagar&quot;, &quot;elevation_m&quot;: 1587}\nprint(station.get(&quot;rain_mm&quot;, &quot;not recorded&quot;))</pre>",
     "options": [
      "not recorded",
      "None",
      "rain_mm",
      "KeyError"
     ],
     "answer": 0,
     "explain": ".get() returns the default you give when the key is missing, instead of raising KeyError.",
     "level": "code"
    },
    {
     "q": "You need to store a station's latitude and longitude so that they cannot be changed by mistake. Which type fits best?",
     "options": [
      "tuple, e.g. (34.08, 74.83)",
      "list, e.g. [34.08, 74.83]",
      "string, e.g. &#x27;34.08, 74.83&#x27;",
      "set, e.g. {34.08, 74.83}"
     ],
     "answer": 0,
     "explain": "A tuple is ordered and unchangeable; it can also be unpacked: lat, lon = location.",
     "level": "concept"
    },
    {
     "q": "What is the output?<pre class='qz-code'>mm = 23.0\nif mm &lt; 2.5:\n    print(&quot;Very light rain&quot;)\nelif mm &lt; 15.6:\n    print(&quot;Light rain&quot;)\nelif mm &lt; 64.5:\n    print(&quot;Moderate rain&quot;)\nelse:\n    print(&quot;Heavy rain&quot;)</pre>",
     "options": [
      "Heavy rain",
      "Moderate rain",
      "Light rain",
      "Very light rain"
     ],
     "answer": 1,
     "explain": "The checks run from the top; 23.0 is not below 15.6 but is below 64.5, so the IMD category is moderate rain.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>tmin_week = [-6.0, -1.7, -3.3, -5.5, -4.9, -5.3, -4.5]\nn = 0\nfor t in tmin_week:\n    if t &lt;= 0:\n        n += 1\nprint(n)</pre>",
     "options": [
      "-31.2",
      "7",
      "0",
      "6"
     ],
     "answer": 1,
     "explain": "Every night of that week was at or below 0 °C, so the counter reaches 7.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>print(list(range(0, 30, 10)))</pre>",
     "options": [
      "[10, 20, 30]",
      "[0, 10, 20, 30]",
      "[0, 1, 2]",
      "[0, 10, 20]"
     ],
     "answer": 3,
     "explain": "range(start, stop, step) stops before stop: 0, 10, 20.",
     "level": "code"
    },
    {
     "q": "What is the output?<pre class='qz-code'>def gdd(tmax, tmin, base=10):\n    return round(max((tmax + tmin) / 2 - base, 0), 2)\nprint(gdd(28.9, 19.4), gdd(7.6, -6.0))</pre>",
     "options": [
      "24.15 0",
      "14.15 0",
      "14.15 -9.2",
      "14 0"
     ],
     "answer": 1,
     "explain": "(28.9 + 19.4)/2 − 10 = 14.15; on the winter day the average is below the base, so max(…, 0) gives 0.",
     "level": "code"
    },
    {
     "q": "Which error does this line raise: <code>\"Frost nights: \" + 5</code>?",
     "options": [
      "TypeError",
      "SyntaxError",
      "IndexError",
      "NameError"
     ],
     "answer": 0,
     "explain": "A string cannot be joined to a number. Use str(5) or an f-string: f\"Frost nights: {5}\".",
     "level": "concept"
    },
    {
     "q": "In the Srinagar ERA5 file (2015–2024), how many nights had a minimum temperature at or below 0 °C?",
     "options": [
      "507",
      "107",
      "3",
      "3653"
     ],
     "answer": 0,
     "explain": "(df['tmin'] <= 0).sum() counts the True values of the comparison: one per frost night.",
     "level": "practical"
    }
   ]
  }
 }
};
