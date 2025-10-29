import { write,read } from "/firebase.js";
const quizData = {
    web: {
        basics: {
            torf: [
                {
                    question: "Python can be used for web development.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "Functions in Python are defined using the def keyword.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "Functions help make your code more modular in web development.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "Loops are used to define new modules in Python.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Loops are used for repetition, not for defining modules. Modules are Python files you import."
                  },
                  {
                    question: "Modules in Python must always be installed using pip.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Built-in modules or custom ones do not require installation with pip."
                  },
                  {
                    question: "The print() function cannot be used in Python web development.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "print() is often used for logging and debugging in web development, especially during backend development."
                  },
                  {
                    question: "You activate a virtual environment differently on Windows and Linux.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "Using a virtual environment keeps your project’s dependencies isolated.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "Python doesn’t support iteration over a range of values.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Python fully supports iteration with functions like range(), which is commonly used in loops."
                  },
                  {
                    question: "To create a function in Python, you must use the function keyword.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Python uses the keyword def, not function, to define a function."
                  },
                  {
                    question: "A virtual environment installs Python on your machine.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Virtual environments use an existing Python installation and create isolated spaces for dependencies."
                  },
                  {
                    question: "Python modules allow code to be reused across files.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "You can use virtual environments to manage dependencies in Python.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "Python does not support reusable code.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Python is known for its support of reusable code using functions and modules."
                  },
                  {
                    question: "Functions in Python always return None.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Functions return None only if there’s no explicit return statement. Otherwise, they return the specified value."
                  },
                  {
                    question: "Modules cannot be imported in Python web projects.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "Modules are regularly used in web projects to organize code and functionality."
                  },
                  {
                    question: "Loops help in automating repetitive tasks in web applications.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "The 'import' statement is used to load a Python module.",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "print(greet_user('Alice')) will print: Hello, Alice!",
                    a: "true",
                    b: "false",
                    correct: "a"
                  },
                  {
                    question: "Python web apps don’t require virtual environments.",
                    a: "true",
                    b: "false",
                    correct: "b",
                    reason: "While not strictly required, using a virtual environment is a best practice for dependency management."
                  }
            ],
            multiplechoice: [
                {
                    question: "What is the purpose of a virtual environment in Python?",
                    a: "To improve performance",
                    b: "To manage dependencies in isolation",
                    c: "To install Python",
                    correct: "b"
                  },
                  {
                    question: "How do you define a function in Python?",
                    a: "function myFunc()",
                    b: "def myFunc():",
                    c: "func myFunc():",
                    correct: "b"
                  },
                  {
                    question: "Which keyword is used to import a module in Python?",
                    a: "use",
                    b: "include",
                    c: "import",
                    correct: "c"
                  },
                  {
                    question: "Which of the following is used to create a virtual environment?",
                    a: "python3 -m venv myenv",
                    b: "python create env",
                    c: "pip init venv",
                    correct: "a"
                  },
                  {
                    question: "What does a for loop do in Python?",
                    a: "It defines a module",
                    b: "It repeats a block of code",
                    c: "It creates a class",
                    correct: "b"
                  },
                  {
                    question: "Which of the following is a valid way to activate a virtual environment on Linux/Mac?",
                    a: "activate myenv",
                    b: "source myenv/bin/activate",
                    c: "start venv myenv",
                    correct: "b"
                  },
                  {
                    question: "Where would you typically define reusable functions in a web app?",
                    a: "In loops",
                    b: "In modules",
                    c: "In conditions",
                    correct: "b"
                  },
                  {
                    question: "Which of the following is a benefit of using functions?",
                    a: "Avoiding loops",
                    b: "Minimizing indentation",
                    c: "Reusing code",
                    correct: "c"
                  },
                  {
                    question: "What will this code output: print(greet_user('Alice'))?",
                    a: "Hello, Alice!",
                    b: "Hi, Alice!",
                    c: "Welcome, Alice!",
                    correct: "a"
                  },
                  {
                    question: "What does the range(5) function return?",
                    a: "A list from 1 to 5",
                    b: "An iterable from 0 to 4",
                    c: "An iterable from 1 to 5",
                    correct: "b"
                  }
        ]
        },
        flask: {
            torf: [
                    { question: "Flask is a lightweight web framework used for building web applications.", a: "true", b: "false", correct: "a" },
                    { question: "Flask requires a separate web server like Apache to run locally.", a: "true", b: "false", correct: "b", reason: "Flask includes a built-in development server." },
                    { question: "The @app.route() decorator in Flask is used to define URL routes.", a: "true", b: "false", correct: "a" },
                    { question: "Flask uses Django templates for rendering HTML.", a: "true", b: "false", correct: "b", reason: "Flask uses Jinja2, not Django templates." },
                    { question: "You can return HTML templates with dynamic content using Jinja2 in Flask.", a: "true", b: "false", correct: "a" },
                    { question: "The @app.route() decorator can only be used once per application.", a: "true", b: "false", correct: "b", reason: "You can define multiple routes in a Flask app." },
                    { question: "render_template() loads and renders HTML files stored in the templates/ directory.", a: "true", b: "false", correct: "a" },
                    { question: "Flask apps must be written entirely in HTML.", a: "true", b: "false", correct: "b", reason: "Flask apps are written in Python; HTML is used for the frontend." },
                    { question: "The debug=True option in app.run() enables live-reloading during development.", a: "true", b: "false", correct: "a" },
                    { question: "Variables inside {{ }} in templates cannot be replaced with dynamic values.", a: "true", b: "false", correct: "b", reason: "Jinja2 replaces these placeholders with actual values." },
                    { question: "A single Flask application can serve multiple routes.", a: "true", b: "false", correct: "a" },
                    { question: "Flask only supports GET requests.", a: "true", b: "false", correct: "b", reason: "Flask supports GET, POST, PUT, DELETE, etc." },
                    { question: "The function tied to @app.route('/') runs when a user visits the homepage.", a: "true", b: "false", correct: "a" },
                    { question: "Flask requires the use of SQL databases for every app.", a: "true", b: "false", correct: "b", reason: "Using a database is optional in Flask apps." },
                    { question: "Flask routes can include dynamic segments such as <name>.", a: "true", b: "false", correct: "a" },
                    { question: "The render_template() function cannot pass variables to templates.", a: "true", b: "false", correct: "b", reason: "It can pass variables as keyword arguments." },
                    { question: "Flask(__name__) creates an instance of a Flask application.", a: "true", b: "false", correct: "a" },
                    { question: "@app.route() cannot be used to define routes with parameters.", a: "true", b: "false", correct: "b", reason: "Route parameters can be used via <param> in the route." },
                    { question: "You can use pip install flask to install Flask.", a: "true", b: "false", correct: "a" },
                    { question: "Flask apps must always be deployed using app.run(debug=True) in production.", a: "true", b: "false", correct: "b", reason: "In production, use WSGI servers like Gunicorn instead." }
            ],
            multiplechoice: [
                { question: "What command installs Flask in your environment?", a: "pip install django", b: "pip install flask", c: "python install flask", correct: "b" },
                { question: "What does @app.route('/') define?", a: "The URL for the favicon", b: "The default home route", c: "A POST route for login", correct: "b" },
                { question: "What is the purpose of app.run(debug=True)?", a: "It runs unit tests", b: "It disables error logs", c: "It starts the server with debug mode", correct: "c" },
                { question: "What is used to return HTML templates in Flask?", a: "return_html()", b: "render_template()", c: "html_return()", correct: "b" },
                { question: "Which statement correctly creates a Flask app?", a: "app = FlaskApp()", b: "app = WebApp(__name__)", c: "app = Flask(__name__)", correct: "c" },
                { question: "What file extension do Jinja2 templates typically use?", a: ".txt", b: ".html", c: ".flask", correct: "b" },
                { question: "What is placed inside {{ name }} in a template?", a: "Python comments", b: "Variables from Flask", c: "HTML tags", correct: "b" },
                { question: "Which function maps URLs to Python functions in Flask?", a: "flask.link()", b: "@app.route()", c: "router.map()", correct: "b" },
                { question: "What directory should your HTML templates be placed in for Flask?", a: "html/", b: "static/", c: "templates/", correct: "c" },
                { question: "How do you define a dynamic route parameter in Flask?", a: "@app.route('/<name>')", b: "@app.route('/{name}')", c: "@app.route('$name')", correct: "a" }
            ]
        },
        databases: {
            torf: [
                { question: "SQLite stores data in a single file, making it ideal for small projects.", a: "true", b: "false", correct: "a" },
                { question: "The sqlite3.connect('site.db') command connects to a SQLite database.", a: "true", b: "false", correct: "a" },
                { question: "The SQLAlchemy ORM lets you interact with a database using Python classes.", a: "true", b: "false", correct: "a" },
                { question: "The SQL command CREATE TABLE is used to insert a new row.", a: "true", b: "false", correct: "b", reason: "CREATE TABLE defines a new table, not a row." },
                { question: "db.Column() in SQLAlchemy defines a field in a database table.", a: "true", b: "false", correct: "a" },
                { question: "The method conn.commit() is used to save changes in SQLite.", a: "true", b: "false", correct: "a" },
                { question: "Flask cannot use SQLAlchemy with SQLite databases.", a: "true", b: "false", correct: "b", reason: "SQLAlchemy works well with SQLite and other databases." },
                { question: "The query User.query.all() returns all rows from the users table.", a: "true", b: "false", correct: "a" },
                { question: "app.config['SQLALCHEMY_DATABASE_URI'] is used to define the database location.", a: "true", b: "false", correct: "a" },
                { question: "Using an ORM like SQLAlchemy means you no longer need to know SQL.", a: "true", b: "false", correct: "b", reason: "You should still understand SQL to use ORMs effectively." },
                { question: "In SQLAlchemy, db.Model must be inherited to define a table.", a: "true", b: "false", correct: "a" },
                { question: "sqlite3.connect() is used to start the Flask development server.", a: "true", b: "false", correct: "b", reason: "sqlite3.connect() connects to the database, not the server." },
                { question: "You must use SQLAlchemy to connect SQLite with Flask.", a: "true", b: "false", correct: "b", reason: "You can use either SQLAlchemy or the sqlite3 module." },
                { question: "db.String(100) creates a field that can hold up to 100 integer values.", a: "true", b: "false", correct: "b", reason: "db.String(100) is for strings, not integers." },
                { question: "Flask routes are unrelated to the database and can't access query results.", a: "true", b: "false", correct: "b", reason: "Flask routes can access and return database query results." },
                { question: "conn.close() ensures that your connection to SQLite is properly terminated.", a: "true", b: "false", correct: "a" },
                { question: "Flask-SQLAlchemy is a built-in Python library and needs no installation.", a: "true", b: "false", correct: "b", reason: "You must install Flask-SQLAlchemy separately using pip." },
                { question: "To define a primary key in SQLAlchemy, you use primary_key=True.", a: "true", b: "false", correct: "a" },
                { question: "The users = User.query.all() statement deletes all users.", a: "true", b: "false", correct: "b", reason: "It fetches all users; it does not delete them." },
                { question: "After inserting records in SQLite, you must commit to save changes.", a: "true", b: "false", correct: "a" }
            ],
            multiplechoice: [
                { question: "Which command connects to a SQLite database file?", a: "sqlite.connect()", b: "sqlite3.connect('site.db')", c: "connect.db()", correct: "b" },
                { question: "What does conn.commit() do in SQLite?", a: "Closes the database", b: "Rolls back changes", c: "Saves all changes to the database", correct: "c" },
                { question: "What does db.Column(db.String(100)) define?", a: "An integer field", b: "A text field up to 100 characters", c: "A list of strings", correct: "b" },
                { question: "What is the role of db.Model in SQLAlchemy?", a: "It starts the Flask app", b: "It creates a database URI", c: "It defines a database table schema", correct: "c" },
                { question: "Which statement is used to retrieve all rows in SQLAlchemy?", a: "User.fetch()", b: "User.query.all()", c: "User.all()", correct: "b" },
                { question: "What file format does SQLite use to store data?", a: ".sql3", b: ".sqlite", c: ".db", correct: "c" },
                { question: "How do you define a database URI in Flask for SQLite?", a: "app.db_uri = 'sqlite:///site.db'", b: "app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///site.db'", c: "config.sqlite_db = 'site.db'", correct: "b" },
                { question: "Which library helps Flask interact with a database using Python classes?", a: "sqlmodel", b: "sqlite3", c: "SQLAlchemy", correct: "c" },
                { question: "Which of the following creates a table in SQLite?", a: "CREATE DATABASE users", b: "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)", c: "INSERT INTO users (name) VALUES ('Alice')", correct: "b" },
                { question: "What is the correct way to define a primary key in SQLAlchemy?", a: "id = db.Integer()", b: "id = db.PrimaryKey()", c: "id = db.Column(db.Integer, primary_key=True)", correct: "c" }
            ]
        }
    },
    data:{
        files: {
            torf: [
                {
                    question: "Using 'a' mode will overwrite the file from the beginning",
                    a: "true", b: "false", correct: "b",
                    reason: "'a' mode appends data to the end of the file without overwriting existing content."
                  },
                  {
                    question: "file.tell() returns the current position of the file pointer",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "Using 'a' mode will append content to the end of the file",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "The read() method can be used in 'w' mode",
                    a: "true", b: "false", correct: "b",
                    reason: "'w' mode is for writing only; reading is not allowed and will raise an error."
                  },
                  {
                    question: "file.seek() can only move the cursor to the start or end of the file",
                    a: "true", b: "false", correct: "b",
                    reason: "file.seek() can move the cursor to any byte position, not just the start or end."
                  },
                  {
                    question: "file.seek(0) moves the file cursor to the beginning",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "You can read binary files using 'rb' mode",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "You must manually close the file even when using a with block",
                    a: "true", b: "false", correct: "b",
                    reason: "The with statement automatically handles closing the file when the block ends."
                  },
                  {
                    question: "The with statement automatically closes the file after the block ends",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "Files opened in 'rb' mode return strings instead of bytes",
                    a: "true", b: "false", correct: "b",
                    reason: "'rb' mode returns data as bytes, not strings."
                  },
                  {
                    question: "open('file.txt', 'r') opens a file for reading",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "file.write(\"Hello\") returns the number of characters written",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "file.readline() returns all lines in the file as a list",
                    a: "true", b: "false", correct: "b",
                    reason: "file.readline() returns a single line; file.readlines() returns a list of lines."
                  },
                  {
                    question: "open('file.txt', 'r') will create the file if it does not exist",
                    a: "true", b: "false", correct: "b",
                    reason: "Opening a non-existent file in 'r' mode raises a FileNotFoundError."
                  },
                  {
                    question: "'w' mode in open() will create the file if it doesn’t exist",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "The write() method works with both strings and integers",
                    a: "true", b: "false", correct: "b",
                    reason: "write() only accepts strings or bytes; integers must be converted to strings first."
                  },
                  {
                    question: "You cannot write to a file unless you open it in 'r' mode",
                    a: "true", b: "false", correct: "b",
                    reason: "'r' mode is for reading only. Use 'w', 'a', or 'r+' modes for writing."
                  },
                  {
                    question: "file.read() reads the entire file content as a string",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "file.readlines() returns a list of lines from the file",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "Using 'w' mode preserves the existing content of the file",
                    a: "true", b: "false", correct: "b",
                    reason: "'w' mode overwrites the entire file if it exists, erasing all previous content."
                  }
            ],
            multiplechoice: [
                {
                    question: "What does 'r' mode do in open('file.txt', 'r')?",
                    a: "Opens file for writing",
                    b: "Opens file for reading",
                    c: "Opens file for appending",
                    correct: "b"
                  },
                  {
                    question: "What happens when you open a file in 'w' mode?",
                    a: "File is read-only",
                    b: "File is deleted",
                    c: "File is overwritten",
                    correct: "c"
                  },
                  {
                    question: "What is the correct method to read all lines of a file into a list?",
                    a: "file.readlines()",
                    b: "file.readline()",
                    c: "file.readlines(5)",
                    correct: "a"
                  },
                  {
                    question: "What does the with statement do when opening a file?",
                    a: "Keeps file open after block ends",
                    b: "Automatically closes the file",
                    c: "Appends data to the file",
                    correct: "b"
                  },
                  {
                    question: "What does file.write(\"Hello\") return?",
                    a: "Nothing",
                    b: "The string written",
                    c: "Number of characters written",
                    correct: "c"
                  },
                  {
                    question: "Which mode is used to read binary files?",
                    a: "'w'",
                    b: "'rb'",
                    c: "'br'",
                    correct: "b"
                  },
                  {
                    question: "What does file.seek(0) do?",
                    a: "Deletes file content",
                    b: "Moves pointer to end",
                    c: "Moves pointer to beginning",
                    correct: "c"
                  },
                  {
                    question: "Which of the following modes allows both reading and writing?",
                    a: "'r'",
                    b: "'w'",
                    c: "'r+'",
                    correct: "c"
                  },
                  {
                    question: "What happens if you try to write to a file opened in 'r' mode?",
                    a: "It writes successfully",
                    b: "File gets corrupted",
                    c: "An io.UnsupportedOperation error is raised",
                    correct: "c"
                  },
                  {
                    question: "What does file.tell() return?",
                    a: "File size",
                    b: "Line number",
                    c: "Current file pointer position",
                    correct: "c"
                  }
            ]
        },
        csv_json: {
            torf: [
                {
                    question: "CSV files can store complex nested data structures like dictionaries and lists.",
                    a: "true", b: "false", correct: "b",
                    reason: "CSV files store flat tabular data. They do not support complex nested structures like JSON does."
                  },
                  {
                    question: "The csv.writer() function can write rows to a CSV file using writerow().",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "You need to open a file in 'w' mode before using json.dump().",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "JSON requires all keys in the object to be integers.",
                    a: "true", b: "false", correct: "b",
                    reason: "JSON keys must be strings. Integer keys are not allowed in standard JSON objects."
                  },
                  {
                    question: "CSV files are plain text files with values separated by delimiters, often commas.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "csv.DictReader reads a CSV file into a dictionary using headers as keys.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "JSON supports basic data types like strings, numbers, lists, and dictionaries.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "To read a CSV file, you must use the json module.",
                    a: "true", b: "false", correct: "b",
                    reason: "To work with CSV files, you must use the `csv` module, not `json`."
                  },
                  {
                    question: "json.load() is used to convert a JSON string, not a file.",
                    a: "true", b: "false", correct: "b",
                    reason: "`json.load()` reads from a file. Use `json.loads()` to parse a JSON string."
                  },
                  {
                    question: "The csv.reader() function reads CSV files line by line as lists.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "You can use json.load() to parse a JSON file into a Python dictionary.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "csv.writer() automatically closes the file after writing.",
                    a: "true", b: "false", correct: "b",
                    reason: "`csv.writer()` does not automatically close the file. You must use `with` or close it manually."
                  },
                  {
                    question: "json.dumps() writes directly to a file.",
                    a: "true", b: "false", correct: "b",
                    reason: "`json.dumps()` returns a JSON string. Use `json.dump()` to write directly to a file."
                  },
                  {
                    question: "You can specify a custom delimiter in csv.reader() or csv.writer().",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "When writing a CSV file, rows must be dictionaries.",
                    a: "true", b: "false", correct: "b",
                    reason: "`writer.writerow()` accepts lists or tuples. Dictionaries are used with `DictWriter`, not `writer`."
                  },
                  {
                    question: "CSV and JSON are interchangeable without conversion.",
                    a: "true", b: "false", correct: "b",
                    reason: "CSV and JSON have different formats and structures; conversion is needed between them."
                  },
                  {
                    question: "json.loads() converts a JSON string into a Python object.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "json.dump() writes a Python object to a file in JSON format.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "csv.reader() returns a dictionary by default.",
                    a: "true", b: "false", correct: "b",
                    reason: "`csv.reader()` returns rows as lists. Use `csv.DictReader()` for dictionary output."
                  },
                  {
                    question: "JSON files support comments like Python dictionaries.",
                    a: "true", b: "false", correct: "b",
                    reason: "JSON does not support comments. Any comment-like content will raise a parsing error."
                  }
            ],
            multiplechoice: [
                {
                    question: "Which module is commonly used to work with JSON data in Python?",
                    a: "pickle",
                    b: "csv",
                    c: "json",
                    correct: "c"
                  },
                  {
                    question: "What does json.load(f) do?",
                    a: "Converts a Python dict to JSON string",
                    b: "Parses JSON string from a file object",
                    c: "Loads a CSV file",
                    correct: "b"
                  },
                  {
                    question: "Which method writes Python data to a JSON file?",
                    a: "json.dumps()",
                    b: "json.write()",
                    c: "json.dump()",
                    correct: "c"
                  },
                  {
                    question: "What type of object does csv.reader() return when reading a row?",
                    a: "Dictionary",
                    b: "List",
                    c: "String",
                    correct: "b"
                  },
                  {
                    question: "Which method is used to convert a Python dictionary into a JSON-formatted string?",
                    a: "json.dump()",
                    b: "json.dumps()",
                    c: "json.loads()",
                    correct: "b"
                  },
                  {
                    question: "What is required before using csv.DictReader() effectively?",
                    a: "A binary file",
                    b: "A JSON file",
                    c: "A CSV file with headers",
                    correct: "c"
                  },
                  {
                    question: "What does csv.writer(f) allow you to do?",
                    a: "Read rows from a CSV file",
                    b: "Write rows to a CSV file",
                    c: "Convert JSON to CSV",
                    correct: "b"
                  },
                  {
                    question: "Which of the following data types is not supported in JSON format?",
                    a: "String",
                    b: "Dictionary",
                    c: "Set",
                    correct: "c"
                  },
                  {
                    question: "Which function should you use to convert a JSON string into a Python object?",
                    a: "json.load()",
                    b: "json.loads()",
                    c: "json.dump()",
                    correct: "b"
                  },
                  {
                    question: "What is the default delimiter in a CSV file processed by Python’s csv module?",
                    a: "Semicolon (;)",
                    b: "Pipe (|)",
                    c: "Comma (,)",
                    correct: "c"
                  }
            ]
        },
        database: {
            torf: [
                {
                    question: "cursor.execute() automatically commits data to the database.",
                    a: "true", b: "false", correct: "b",
                    reason: "You need to call `conn.commit()` to save changes; `execute()` alone doesn't commit."
                  },
                  {
                    question: "A cursor is used to execute SQL queries in Python.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "SQLAlchemy is an ORM that allows Python classes to represent database tables.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "SQLite stores the entire database in a single .db file.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "Using plain string formatting in SQL queries is safe against SQL injection.",
                    a: "true", b: "false", correct: "b",
                    reason: "Plain string formatting can expose your database to SQL injection attacks."
                  },
                  {
                    question: "You must call conn.commit() to save changes when inserting or updating data.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "MySQL requires an external driver like mysql-connector-python to connect in Python.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "You can connect to an SQLite database without importing any module in Python.",
                    a: "true", b: "false", correct: "b",
                    reason: "You must import the `sqlite3` module to use SQLite in Python."
                  },
                  {
                    question: "conn.close() is used to close the database connection.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "SQLite supports multi-user simultaneous write operations like PostgreSQL.",
                    a: "true", b: "false", correct: "b",
                    reason: "SQLite supports limited concurrent writes and is not optimized for multi-user write access."
                  },
                  {
                    question: "MySQL can be accessed without a running server.",
                    a: "true", b: "false", correct: "b",
                    reason: "MySQL is a client-server database; it requires a running MySQL server to connect."
                  },
                  {
                    question: "The sqlite3 module is included in the Python Standard Library.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "cursor.fetchone() returns a list of all rows.",
                    a: "true", b: "false", correct: "b",
                    reason: "`fetchone()` returns a single row, not all rows. Use `fetchall()` for all rows."
                  },
                  {
                    question: "Every database connection in Python shares the same cursor object.",
                    a: "true", b: "false", correct: "b",
                    reason: "Each connection can create its own independent cursor objects."
                  },
                  {
                    question: "Parameterized queries help prevent SQL injection in Python.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "You can use cursor.fetchall() to get all query results at once.",
                    a: "true", b: "false", correct: "a"
                  },
                  {
                    question: "SQLAlchemy replaces SQL syntax completely with its own commands.",
                    a: "true", b: "false", correct: "b",
                    reason: "SQLAlchemy supports ORM and also allows raw SQL queries."
                  },
                  {
                    question: "You can use a .json file as a database using SQLite.",
                    a: "true", b: "false", correct: "b",
                    reason: "SQLite only works with .db files and cannot treat JSON as a database directly."
                  },
                  {
                    question: "You must compile SQL queries before using them in Python.",
                    a: "true", b: "false", correct: "b",
                    reason: "You write SQL queries as strings; Python and the DB API handle compiling them internally."
                  },
                  {
                    question: "cursor.execute() is used to run SQL statements in Python.",
                    a: "true", b: "false", correct: "a"
                  }
                ],
            multiplechoice: [
                {
                    question: "Which module is included in Python to work with SQLite databases?",
                    a: "sqlite",
                    b: "sqldb",
                    c: "sqlite3",
                    correct: "c"
                  },
                  {
                    question: "What is the purpose of cursor.execute() in Python database programming?",
                    a: "To open a database",
                    b: "To execute SQL statements",
                    c: "To commit changes",
                    correct: "b"
                  },
                  {
                    question: "What function is used to permanently save changes made to a database?",
                    a: "cursor.save()",
                    b: "db.flush()",
                    c: "conn.commit()",
                    correct: "c"
                  },
                  {
                    question: "Which of the following is a correct way to avoid SQL injection in Python?",
                    a: "Use string concatenation",
                    b: "Use formatted strings",
                    c: "Use parameterized queries",
                    correct: "c"
                  },
                  {
                    question: "Which function returns all rows from the last executed query?",
                    a: "cursor.fetchone()",
                    b: "cursor.readall()",
                    c: "cursor.fetchall()",
                    correct: "c"
                  },
                  {
                    question: "What is the file extension typically used for SQLite database files?",
                    a: ".sql",
                    b: ".db",
                    c: ".sqlite3",
                    correct: "b"
                  },
                  {
                    question: "What does conn.close() do?",
                    a: "Commits the transaction",
                    b: "Deletes the database",
                    c: "Closes the database connection",
                    correct: "c"
                  },
                  {
                    question: "Which Python library is an ORM for databases?",
                    a: "sqlite3",
                    b: "mysql-connector",
                    c: "sqlalchemy",
                    correct: "c"
                  },
                  {
                    question: "Which of the following is not a valid SQL command used with cursor.execute()?",
                    a: "SELECT",
                    b: "INSERT",
                    c: "FETCH",
                    correct: "c"
                  },
                  {
                    question: "Which of the following connectors would you typically use for MySQL in Python?",
                    a: "sqlite3",
                    b: "psycopg2",
                    c: "mysql-connector-python",
                    correct: "c"
                  }
            ]
        }
    }
};
const backBtn = document.getElementById("back-btn");
if (backBtn) {
    backBtn.addEventListener("click", async () => {
        history.back();
    });
}
const params = new URLSearchParams(window.location.search);
const section = params.get('section');
const subsection = params.get('subsection');
const quizTitle = document.getElementById('quiz-title');
const questionsDiv = document.getElementById('questions');
const form = document.getElementById('quiz-form');
if (quizData[section] && quizData[section][subsection]) {
    quizTitle.innerText = `Quiz: ${getQuizName(subsection)}`;
    const data = quizData[section][subsection];
    const tf = data["torf"];
    if (tf && tf.length > 0) {
        questionsDiv.innerHTML += '<div style="display:flex;justify-content:center;"><h2><b>True or False</b></h2></div>';
        shuffleArray(tf).forEach((q, index) => {
            questionsDiv.innerHTML += `
            <div class="question-block">
                <p>${q.question} <span name="rs${index}"></span></p>
                <label><input type="radio" name="q${index}" value="a"> ${q.a}</label><br>
                <label><input type="radio" name="q${index}" value="b"> ${q.b}</label><br>
                `
                if (q.reason) {
                    questionsDiv.innerHTML += `
                        <p class="reason-block"><b>Reason: <span name="r${index}"></span></b></p>
                        <hr>
                    `;
                }
                else{
                    questionsDiv.innerHTML += `
                        <hr>
                    `;
                }
                
            });
    }
        const mc = data["multiplechoice"];
        if (mc && mc.length > 0) {
            questionsDiv.innerHTML += '<div style="display:flex;justify-content:center;"><h2><b>Multiple Choice</b></h2></div>';
            shuffleArray(mc).forEach((q, index) => {
                questionsDiv.innerHTML += `
                <div class="question-block">
                    <p>${q.question} <span name="rs${index+data["torf"].length}"></span></p>
                    <label><input type="radio" name="q${index+data["torf"].length}" value="a"> ${q.a}</label><br>
                    <label><input type="radio" name="q${index+data["torf"].length}" value="b"> ${q.b}</label><br>
                    <label><input type="radio" name="q${index+data["torf"].length}" value="c"> ${q.c}</label><br>
                    </div>
                    <hr>
                        `;
                    document.querySelector(`input[name="q${index+data["torf"].length}"][value="${q.correct}"]`).parentElement.innerHTML += `<span name="c${index+data["torf"].length}"></span>`;
                });
        }
    } 
    else if (subsection =="revision"){
      if (section == "web"){
        showLoader();
        quizTitle.innerText = `Quiz: Web Development Revision`;
        const {tfquestions, mcquestions} = await getRevisionQuestions("web");
    if (tfquestions && tfquestions.length > 0) {
        questionsDiv.innerHTML += '<div style="display:flex;justify-content:center;"><h2><b>True or False</b></h2></div>';
        tfquestions.forEach((q, index) => {
            questionsDiv.innerHTML += `
            <div class="question-block">
                <p>${q.question} <span name="rs${index}"></span></p>
                <label><input type="radio" name="q${index}" value="a"> ${q.a}</label><br>
                <label><input type="radio" name="q${index}" value="b"> ${q.b}</label><br>
                `
                if (q.reason) {
                    questionsDiv.innerHTML += `
                        <p class="reason-block"><b>Reason: <span name="r${index}"></span></b></p>
                        <hr>
                    `;
                }
                else{
                    questionsDiv.innerHTML += `
                        <hr>
                    `;
                }
                
            });
    }
        if (mcquestions && mcquestions.length > 0) {
            questionsDiv.innerHTML += '<div style="display:flex;justify-content:center;"><h2><b>Multiple Choice</b></h2></div>';
            mcquestions.forEach((q, index) => {
                questionsDiv.innerHTML += `
                <div class="question-block">
                    <p>${q.question} <span name="rs${index+tfquestions.length}"></span></p>
                    <label><input type="radio" name="q${index+tfquestions.length}" value="a"> ${q.a}</label><br>
                    <label><input type="radio" name="q${index+tfquestions.length}" value="b"> ${q.b}</label><br>
                    <label><input type="radio" name="q${index+tfquestions.length}" value="c"> ${q.c}</label><br>
                    </div>
                    <hr>
                        `;
                    document.querySelector(`input[name="q${index+tfquestions.length}"][value="${q.correct}"]`).parentElement.innerHTML += `<span name="c${index+tfquestions.length}"></span>`;
                });
        }
        hideLoader();
      }
      else if (section == "data"){
        showLoader();
        quizTitle.innerText = `Quiz: Web Development Revision`;
        const {tfquestions, mcquestions} = await getRevisionQuestions("data");
    if (tfquestions && tfquestions.length > 0) {
        questionsDiv.innerHTML += '<div style="display:flex;justify-content:center;"><h2><b>True or False</b></h2></div>';
        tfquestions.forEach((q, index) => {
            questionsDiv.innerHTML += `
            <div class="question-block">
                <p>${q.question} <span name="rs${index}"></span></p>
                <label><input type="radio" name="q${index}" value="a"> ${q.a}</label><br>
                <label><input type="radio" name="q${index}" value="b"> ${q.b}</label><br>
                `
                if (q.reason) {
                    questionsDiv.innerHTML += `
                        <p class="reason-block"><b>Reason: <span name="r${index}"></span></b></p>
                        <hr>
                    `;
                }
                else{
                    questionsDiv.innerHTML += `
                        <hr>
                    `;
                }
                
            });
    }
        if (mcquestions && mcquestions.length > 0) {
            questionsDiv.innerHTML += '<div style="display:flex;justify-content:center;"><h2><b>Multiple Choice</b></h2></div>';
            mcquestions.forEach((q, index) => {
                questionsDiv.innerHTML += `
                <div class="question-block">
                    <p>${q.question} <span name="rs${index+tfquestions.length}"></span></p>
                    <label><input type="radio" name="q${index+tfquestions.length}" value="a"> ${q.a}</label><br>
                    <label><input type="radio" name="q${index+tfquestions.length}" value="b"> ${q.b}</label><br>
                    <label><input type="radio" name="q${index+tfquestions.length}" value="c"> ${q.c}</label><br>
                    </div>
                    <hr>
                        `;
                    document.querySelector(`input[name="q${index+tfquestions.length}"][value="${q.correct}"]`).parentElement.innerHTML += `<span name="c${index+tfquestions.length}"></span>`;
                });
        }
        hideLoader();

      }
    }
    else {
            questionsDiv.innerHTML = "<p>No quiz found.</p>";
        }
form.addEventListener('submit', async function(event) {
    event.preventDefault();
    showLoader();
    let data = null;
    if (subsection == "revision"){
      const {tfquestions, mcquestions} = await getRevisionQuestions(section);
      data = tfquestions.concat(mcquestions);
    }
    else{
      data = quizData[section][subsection]["torf"].concat(quizData[section][subsection]["multiplechoice"]);
    }
    let score = 0;
    let tfscore = 0;
    let mcscore = 0;
    data.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.correct) {
            score++;
            if (q.c){
                mcscore++;
            }
            else{
                tfscore++;
            }
        }
    });
    const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
    if (!userId) {
        hideLoader();
        quizTitle.style.color = "red";
        showMessageBox("Error", "You must be logged in to save your results.", ["Ok"]);
        return;
    }
    const lesson = section == "web" ? "web" : "data";
    if (subsection == "revision"){
        await write(`${userId}/revision/${lesson}`, {score: Math.ceil(score/data.length * 100), tfscore: Math.ceil(tfscore/20 * 100), mcscore: Math.ceil(mcscore/10 * 100)});
    }
    else{
      await write(`${userId}/completed/${lesson}/${getQuizName(subsection)}`, {score: Math.ceil(score/data.length * 100), tfscore: Math.ceil(tfscore/quizData[section][subsection]["torf"].length * 100), mcscore: Math.ceil(mcscore/quizData[section][subsection]["multiplechoice"].length * 100)});
    }
    let title = "Quiz Results";
    let message = `You got ${score} questions right out of ${data.length}`
    const msgboxtitle = document.getElementById("messageBoxTitle");
    if (Math.ceil(score / data.length * 100) >= 50) {
        msgboxtitle.style.color = "green";
        title = "Congratulations!";
        message += ` and passed with <div class=score><i>${Math.ceil(score / data.length * 100)}%</i></div>!`;
    }  
    else {
        msgboxtitle.style.color = "red";
        title = "Better luck next time!";
        message +=  ` and failed with <div class=score><i>${Math.ceil(score / data.length * 100)}%</i></div>!`;
    }
    hideLoader();
    showMessageBox(title, message, ["Review", "Ok"]);
});
function showLoader() {
document.getElementById("loader").style.display = "flex";
}

// Hide loader
function hideLoader() {
document.getElementById("loader").style.display = "none";
}
function shuffleArray(array) {
for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
}
return array;
}
function showMessageBox(title, message, buttons = ["Ok"]) {
    document.getElementById("messageBoxTitle").innerText = title;
    document.getElementById("messageBoxMessage").innerHTML = message;

    const buttonsContainer = document.getElementById("messageBoxButtons");
    buttonsContainer.innerHTML = ""; // Clear previous buttons

    buttons.forEach(button => {
      const btn = document.createElement("button");
      btn.classList.add("msg-btn");

      switch (button.toLowerCase()) {
        case "ok":
          btn.classList.add("ok-btn");
          btn.innerText = "OK";
          btn.onclick = () => {
            closeMessageBox();
            history.back();
          };
          break;
        case "close":
          btn.classList.add("close-btn");
          btn.innerText = "Close";
          btn.onclick = () => {
            closeMessageBox();
          };
          break;
        case "review":
            btn.classList.add("review-btn");
            btn.innerText = "Review";
            btn.onclick = async () => {
            for (let el of form.elements) {
                el.disabled = true;
            }
            const btn = document.getElementById("submit-btn");
            btn.disabled = true;
            let data = null;
            if (subsection == "revision"){  
                const {tfquestions, mcquestions} = await getRevisionQuestions(section);
                data = tfquestions.concat(mcquestions);
            }
            else{
                data = quizData[section][subsection]["torf"].concat(quizData[section][subsection]["multiplechoice"]);
            }
            data.forEach((q, index) => {
                const result = document.querySelector(`span[name="rs${index}"]`);
                const selected = document.querySelector(`input[name="q${index}"]:checked`);
                const correct = document.querySelector(`span[name="c${index}"]`);
                if (selected && selected.value != q.correct) {
                    if (q.reason) {
                    const reason = document.querySelector(`span[name="r${index}"]`);
                    reason.parentElement.parentElement.style.display = "block";
                    reason.parentElement.parentElement.style.visibility = "visible";
                    reason.innerText = q.reason;
                    }
                    result.style.color = "red";
                    result.innerText = "✘";
                    if (q.c){
                      correct.innerText = " ✔";
                      correct.style.color = "green";
                    }
                }
                else if (selected && selected.value == q.correct) {
                    result.style.color = "green";
                    result.innerText = "✔";
                }
            });
            closeMessageBox();
            };
            break;
        default:
            btn.innerText = button;
            btn.onclick = () => closeMessageBox();
        }
        buttonsContainer.appendChild(btn);
    });

    document.getElementById("messageBoxOverlay").style.display = "flex";
  }

  function closeMessageBox() {
    document.getElementById("messageBoxOverlay").style.display = "none";
  }
  form.addEventListener("change", (event) => {
    if (event.target.type === "radio") {
        if (document.querySelectorAll(`input:checked`).length == 30) {
            document.getElementById("submit-btn").disabled = false;
        }
    }
  });
  function getQuizName(subsection){
    switch (subsection) {
        case "files":
            return "Reading and Writing Files";
        case "csv_json":
            return "Working with CSV and JSON";
        case "database":
            return "Using Databases in Python";
        case "basics":
            return "Python Basics for Web";
        case "flask":
            return "Flask Web Framework";
        case "databases":
            return "Connecting to a Database with Flask";
        case "revision":
            return "Revision";
        default:
            return "Quiz";
    }
  }
  async function getRevisionQuestions(section){
    const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
    if (!userId) {
        hideLoader();
        quizTitle.style.color = "red";
        showMessageBox("Error", "You must be logged in to save your results.", ["Ok"]);
        return;
    }
    const data = await read(`${userId}/completed/${section}`);
    let minscore ={name:"", score:Infinity};
    let mintfscore = {name:"", score:Infinity};
    let minmcscore = {name:"", score:Infinity};
    Object.entries(data).forEach(([key, value]) => {
      if (minscore.score >= value.score) {
        minscore.name = key;
        minscore.score = value.score;
      }
      if (mintfscore.score >= value.tfscore) {
        mintfscore.name = key;
        mintfscore.score = value.tfscore;
      }
      if (minmcscore.score >= value.mcscore) {
        minmcscore.name = key;
        minmcscore.score = value.mcscore;
      }
    });
    const tfquestions = quizData[section][getsubsection(minscore.name)]["torf"].slice(0,10).concat(quizData[section][getsubsection(mintfscore.name)]["torf"].slice(-10));
    const mcquestions = quizData[section][getsubsection(minscore.name)]["multiplechoice"].slice(0,10);
    return {tfquestions, mcquestions};
  }
  function getsubsection(param) {
    if (param == "Reading and Writing Files") {
        return "files";
    }
    else if (param == "Working with CSV and JSON") {
        return "csv_json";
    } else if (param == "Using Databases in Python") {
        return "database";
    } else if (param == "Python Basics for Web") {
        return "basics";
    } else if (param == "Flask Web Framework") {
        return "flask";
    } else if (param == "Connecting to a Database with Flask") {
        return "databases";
    }
    else{
        return "basics";
    }
}