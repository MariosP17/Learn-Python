import { write } from "/firebase.js";
const lessons = {
    data:{
        files: {
            title: "Reading and Writing Files",
            description: "Master the fundamentals of file handling in Python including reading, writing, and working with different file modes.",
            content: `
              <h2>📘 Introduction to File Handling</h2>
              <p>File handling is essential for most programs — from saving user settings to logging data and processing large datasets. Python makes it easy with built-in functions and context managers.</p>
          
              <hr/>
          
              <h3>📖 Reading a File</h3>
              <p>You can read a file using <code>open()</code> in read mode <code>'r'</code>. Use <code>with</code> to automatically close the file after reading:</p>
              <pre><code>with open('example.txt', 'r') as file:
              content = file.read()
              print(content)</code></pre>
          
              <p><strong>Other ways to read:</strong></p>
              <ul>
                <li><code>readline()</code> - reads a single line</li>
                <li><code>readlines()</code> - returns a list of lines</li>
                <li>Iterate directly: <code>for line in file:</code></li>
              </ul>
          
              <h3>✏️ Writing to a File</h3>
              <p>To write data, open the file in <code>'w'</code> mode. This will overwrite the file if it exists:</p>
              <pre><code>with open('example.txt', 'w') as file:
              file.write("This is a new line.")</code></pre>
          
              <h3>➕ Appending to a File</h3>
              <p>To add content without deleting existing content, use <code>'a'</code> mode:</p>
              <pre><code>with open('example.txt', 'a') as file:
              file.write("\\nAppended line.")</code></pre>
          
              <hr/>
          
              <h2>🧰 File Modes in Python</h2>
              <table>
                <thead>
                  <tr><th>Mode</th><th>Description</th></tr>
                </thead>
                <tbody>
                  <tr><td><code>'r'</code></td><td>Read (default), file must exist</td></tr>
                  <tr><td><code>'w'</code></td><td>Write, creates/overwrites file</td></tr>
                  <tr><td><code>'a'</code></td><td>Append, creates file if not exists</td></tr>
                  <tr><td><code>'b'</code></td><td>Binary mode</td></tr>
                  <tr><td><code>'x'</code></td><td>Create new file, fails if exists</td></tr>
                  <tr><td><code>'r+'</code></td><td>Read and write</td></tr>
                </tbody>
              </table>
          
              <hr/>
          
              <h2>📂 Binary Files</h2>
              <p>For non-text files (images, videos, etc.), use binary mode <code>'rb'</code> or <code>'wb'</code>:</p>
              <pre><code>with open('image.png', 'rb') as file:
              data = file.read()</code></pre>
          
              <hr/>
          
              <h2>🧪 Practical Example: Copying a File</h2>
              <pre><code>with open('source.txt', 'r') as src, open('copy.txt', 'w') as dest:
              for line in src:
                  dest.write(line)</code></pre>
          
              <h2>📌 Best Practices</h2>
              <ul>
                <li>Use <code>with</code> to auto-close files</li>
                <li>Always handle errors (e.g., file not found)</li>
                <li>Use <code>os</code> and <code>pathlib</code> for cross-platform paths</li>
              </ul>
          
              <h2>❓ Common Errors</h2>
              <ul>
                <li><code>FileNotFoundError</code> - File does not exist</li>
                <li><code>PermissionError</code> - No permission to read/write</li>
                <li><code>UnicodeDecodeError</code> - Wrong encoding</li>
              </ul>
          
              <h2>📷 Diagram: File Operations Lifecycle</h2>
              <img src="/images/file-lifecycle-diagram.png" alt="File Handling Flowchart" style="max-width: 100%; border-radius: 10px;" />
              <h3> 📝 Practice</h3>
              <p>To solidify your understanding, attempt the following quiz:</p>
              <div class="quiz-container">
              <a href="/quiz?section=data&subsection=files" class="button">Quiz</a>
              </div>
            `
          },
    
          csv_json: {
            title: "Working with CSV and JSON",
            description: "Use Python to read, write, and manage structured data using CSV and JSON formats.",
            content: `
              <h2>🔍 Why Structured Data?</h2>
              <p>CSV and JSON are two of the most common file formats for storing structured data. They're used in web APIs, data exports, spreadsheets, and more.</p>
              
              <hr/>
          
              <h2>📑 CSV Files (Comma-Separated Values)</h2>
              <h3>Reading CSV Files</h3>
              <pre><code>import csv
          
          with open('data.csv', newline='') as f:
              reader = csv.reader(f)
              for row in reader:
                  print(row)</code></pre>
          
              <p><strong>Sample Output:</strong> <code>['Name', 'Age']</code>, <code>['Alice', '23']</code></p>
          
              <h3>Reading with Headers</h3>
              <pre><code>import csv
          
          with open('data.csv') as f:
              reader = csv.DictReader(f)
              for row in reader:
                  print(row["Name"], row["Age"])</code></pre>
          
              <h3>Writing to CSV</h3>
              <pre><code>with open('output.csv', 'w', newline='') as f:
              writer = csv.writer(f)
              writer.writerow(['Name', 'Age'])
              writer.writerow(['Bob', 30])</code></pre>
          
              <hr/>
          
              <h2>🔗 JSON Files (JavaScript Object Notation)</h2>
              <p>JSON is used to transmit structured data — especially between client-server systems.</p>
          
              <h3>Reading JSON</h3>
              <pre><code>import json
          
          json_str = '{"name": "Alice", "age": 25}'
          data = json.loads(json_str)
          print(data["name"])</code></pre>
          
              <h3>Reading from a JSON File</h3>
              <pre><code>with open('data.json') as f:
              data = json.load(f)
              print(data)</code></pre>
          
              <h3>Writing JSON</h3>
              <pre><code>data = {'name': 'Charlie', 'age': 28}
          
          with open('data.json', 'w') as f:
              json.dump(data, f, indent=4)</code></pre>
          
              <hr/>
          
              <h2>📌 Tips</h2>
              <ul>
                <li>Use <code>indent=4</code> for human-readable JSON</li>
                <li>Use <code>newline=''</code> for CSV on Windows</li>
                <li>Always validate JSON format with <a href="https://jsonlint.com">JSONLint</a></li>
              </ul>
          
              <h2>📷 Diagram</h2>
              <img src="/images/json-vs-csv.jpeg" alt="CSV vs JSON" style="max-width: 100%; border-radius: 10px;">
              <h3> 📝 Practice</h3>
              <p>To solidify your understanding, attempt the following quiz:</p>
              <div class="quiz-container">
              <a href="/quiz?section=data&subsection=csv_json" class="button">Quiz</a>
              </div>
            `
          },
    
          databases: {
            title: "Using Databases in Python",
            description: "Learn to connect to and query databases using SQLite and SQLAlchemy.",
            content: `
              <h2>📘 Why Use a Database?</h2>
              <p>Databases allow structured, persistent data storage. Unlike CSV or JSON, they support advanced queries, constraints, and large-scale operations.</p>
          
              <hr/>
          
              <h2>🗂 SQLite — Built-in Database</h2>
              <p>SQLite is a serverless database included with Python. Ideal for prototyping and small projects.</p>
          
              <h3>Create and Connect</h3>
              <pre><code>import sqlite3
          
          conn = sqlite3.connect('site.db')
          cursor = conn.cursor()</code></pre>
          
              <h3>Create Table and Insert</h3>
              <pre><code>cursor.execute('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT)')
          cursor.execute('INSERT INTO users (name) VALUES (?)', ('Alice',))
          conn.commit()</code></pre>
          
              <h3>Read from Table</h3>
              <pre><code>cursor.execute('SELECT * FROM users')
          rows = cursor.fetchall()
          for row in rows:
              print(row)</code></pre>
          
              <hr/>
          
              <h2>⚙️ SQLAlchemy — Python ORM</h2>
              <p>SQLAlchemy allows you to define database models as Python classes. It’s used in web frameworks like Flask and Django.</p>
          
              <pre><code>from flask_sqlalchemy import SQLAlchemy
          db = SQLAlchemy(app)
          
          class User(db.Model):
              id = db.Column(db.Integer, primary_key=True)
              name = db.Column(db.String(50))</code></pre>
          
              <p><strong>Creating:</strong> <code>db.create_all()</code></p>
              <p><strong>Adding:</strong> <code>db.session.add(User(name="Bob"))</code></p>
          
              <hr/>
          
              <h2>📌 Best Practices</h2>
              <ul>
                <li>Use parameterized queries to avoid SQL injection</li>
                <li>Use <code>try/except</code> around DB code</li>
                <li>Close connections or use <code>with</code></li>
              </ul>
          
              <h2>📷 Diagram: SQL vs ORM</h2>
              <img src="/images/sql-vs-orm.png" alt="SQL vs ORM in Python" style="max-width: 100%; border-radius: 10px;">
              <h3> 📝 Practice</h3>
              <p>To solidify your understanding, attempt the following quiz:</p>
              <div class="quiz-container">
              <a href="/quiz?section=data&subsection=database" class="button">Quiz</a>
              </div>
            `
          },
          datarevision: {
  title: "Working with Data in Python - Revision",
  description: "Review how to manage and process data in Python, including file handling, JSON, CSV, and databases.",
  content: `
<h2>🔁 Revision: Working with Data in Python</h2>

<h3>📌 Description</h3>
<p>This lesson revisits key data management concepts in Python including file I/O, JSON, CSV, and SQLite database interaction.</p>

<h3>📖 Key Concepts</h3>

<h4>📂 Reading and Writing Files</h4>
<pre><code># Reading a file
with open('data.txt', 'r') as f:
    content = f.read()

# Writing to a file
with open('data.txt', 'w') as f:
    f.write("Hello, world!")</code></pre>

<h4>🧾 Working with JSON</h4>
<pre><code>import json

# Load JSON from file
with open('data.json') as f:
    data = json.load(f)

# Convert Python dict to JSON string
json_str = json.dumps(data)</code></pre>

<h4>📑 Working with CSV</h4>
<pre><code>import csv

# Reading CSV
with open('data.csv') as f:
    reader = csv.reader(f)
    for row in reader:
        print(row)

# Writing CSV
with open('data.csv', 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(['name', 'age'])</code></pre>

<h4>🗄️ SQLite Basics</h4>
<pre><code>import sqlite3
conn = sqlite3.connect('mydata.db')
c = conn.cursor()

# Creating table
c.execute('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)')

# Inserting data
c.execute("INSERT INTO users (name) VALUES ('Alice')")

conn.commit()
conn.close()</code></pre>

<div class="video-container">
  <iframe
    src="https://www.youtube.com/embed/BRrem1k3904"
    title="Python Data Handling Tutorial"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>
`
}

        } ,   
    web : {
        basics: {
            title: "Basics for Web with Python",
            description: "Learn how Python fits into the web development world.",
            content: `
            <h2>🔹 Basics of Python for Web Development</h2>

<h3>📌 Description</h3>
<p>Learn the core Python concepts required to build web applications, including functions, loops, and modules.</p>

<h3>📖 Lesson Content</h3>

<h4>🔧 Setting Up Python for Web Development</h4>
<p>Before starting, ensure you have Python installed and set up a virtual environment for managing dependencies.</p>
<pre><code># Install virtualenv
pip install virtualenv

# Create a virtual environment
python3 -m venv myenv

# Activate the environment
source myenv/bin/activate  # on Windows, use 'myenv\Scripts\activate'</code></pre>

<h4>🛠 Functions in Python</h4>
<p>Functions allow you to reuse code and make your web application more modular.</p>
<pre><code>def greet_user(name):
    return f"Hello, {name}!"

# Calling the function
print(greet_user("Alice"))</code></pre>

<h4>🔄 Loops</h4>
<p>Loops help in automating repetitive tasks, such as processing user inputs or iterating over data.</p>
<pre><code>for i in range(5):
    print(f"Loop iteration {i}")</code></pre>

<h4>📦 Modules</h4>
<p>Modules let you organize your code and reuse it across different files.</p>
<pre><code># mymodule.py
def greet(name):
    return f"Hello, {name}!"

# app.py
import mymodule
print(mymodule.greet("Bob"))</code></pre>

<h3>🖼 Images </h3>
<img src="/images/dev-diagram.jpeg" style="max-width: 100%; border: 1px solid #ccc; border-radius: 10px;" />
<img src="/images/web-basics.jpeg" style="max-width: 100%; border: 1px solid #ccc; border-radius: 10px;" />
<div class="video-container">
  <iframe
    src="https://www.youtube.com/embed/jQjjqEjZK58"
    title="Python Tutorial"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>
<h3> 📝 Practice</h3>
<p>To solidify your understanding, attempt the following quiz:</p>
<div class="quiz-container">
<a href="/quiz?section=web&subsection=basics" class="button">Quiz</a>
</div>

            `
        },
        
        flask: {
            title: "Web Development with Flask",
            description: "Build dynamic websites using the lightweight Flask framework.",
            content: `
            <h2>🔹 Python Web Frameworks (Flask)</h2>

<h3>📌 Description</h3>
<p>Explore the Flask framework, a lightweight Python web framework, and how to use it to build web applications.</p>

<h3>📖 Lesson Content</h3>

<h4>🔥 What is Flask?</h4>
<p>Flask is a minimalistic web framework for Python that allows you to quickly build web applications.</p>

<p><strong>Installing Flask:</strong></p>
<pre><code>pip install flask</code></pre>

<h4>🚀 Hello World with Flask</h4>
<p>This is a simple "Hello, World!" example to get started with Flask.</p>
<pre><code>from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    return "Hello, World!"

if __name__ == '__main__':
    app.run(debug=True)</code></pre>

<p>The <code>@app.route()</code> decorator maps URLs to functions. The <code>run()</code> method starts the Flask development server.</p>

<h4>📜 URL Routing</h4>
<p>In Flask, URLs are mapped to functions using decorators.</p>
<pre><code>@app.route('/about')
def about():
    return "This is the about page."</code></pre>

<h4>🌐 Templates in Flask</h4>
<p>Flask uses <strong>Jinja2</strong> for templating, which allows you to use dynamic content in HTML files.</p>
<pre><code><!-- templates/hello.html -->
<h1>Hello, {{ name }}!</h1></code></pre>

<p>In your Flask app:</p>
<pre><code>from flask import render_template

@app.route('/greet/<name>')
def greet(name):
    return render_template('hello.html', name=name)</code></pre>

<h3>🖼 Images </h3>
<img src="/images/flask-diagram.png" style="max-width: 100%; border: 1px solid #ccc; border-radius: 10px;" />
<img src="/images/flask_request.png" style="max-width: 100%; border: 1px solid #ccc; border-radius: 10px;" />
<div class="video-container">
  <iframe
    src="https://www.youtube.com/embed/jQjjqEjZK58"
    title="Python Tutorial"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>
<h3> 📝 Practice</h3>
<p>To solidify your understanding, attempt the following quiz:</p>
<div class="quiz-container">
<a href="/quiz?section=web&subsection=flask" class="button">Quiz</a>
</div>

            `
        },
        
        database: {
            title: "Connecting to a Database with Flask",
            description: "Learn how to integrate a database into your Python web application.",
            content: `
            <h2>🔹 Using Databases in Python</h2>

<h3>📌 Description</h3>
<p>Learn how to interact with databases using Python. This includes using SQLite and SQLAlchemy for working with relational data.</p>

<h3>📖 Lesson Content</h3>

<h4>📦 SQLite Setup</h4>
<p>SQLite is a simple and lightweight database engine that stores data in a single file. It's great for small projects and learning purposes.</p>
<pre><code>import sqlite3
conn = sqlite3.connect('site.db')
c = conn.cursor()

# Create a table
c.execute('''CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)''')

# Insert a record
c.execute("INSERT INTO users (name) VALUES ('Alice')")

# Commit and close
conn.commit()
conn.close()</code></pre>

<h4>🔧 SQLAlchemy Example</h4>
<p>SQLAlchemy is an ORM (Object-Relational Mapper) that allows you to interact with databases using Python objects.</p>
<pre><code>from flask_sqlalchemy import SQLAlchemy
from flask import Flask

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///site.db'
db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))

@app.route('/')
def index():
    users = User.query.all()
    return str(users)

if __name__ == '__main__':
    app.run(debug=True)</code></pre>

<h3>🖼 Images </h3>
<img src="/images/er-diag.png" style="max-width: 100%; border: 1px solid #ccc; border-radius: 10px;" />
<img src="/images/rawvsalch.png" style="max-width: 100%; border: 1px solid #ccc; border-radius: 10px;" />
<div class="video-container">
  <iframe
    src="https://www.youtube.com/embed/jQjjqEjZK58"
    title="Python Tutorial"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>
<h3> 📝 Practice</h3>
<p>To solidify your understanding, attempt the following quiz:</p>
<div class="quiz-container">
<a href="/quiz?section=web&subsection=databases" class="button">Quiz</a>
</div>
`
        },
        webrevision: {
  title: "Web Development with Python - Revision",
  description: "Review the key concepts of building web applications with Python, including Flask, routing, and templating.",
  content: `
<h2>🔁 Revision: Web Development with Python</h2>

<h3>📌 Description</h3>
<p>This lesson reviews the essential concepts used to build dynamic websites with Python and Flask.</p>

<h3>📖 Key Concepts</h3>

<h4>🔥 Flask Basics</h4>
<p>Flask is a micro web framework for Python that enables fast and easy web application development.</p>
<pre><code>from flask import Flask
app = Flask(__name__)

@app.route('/')
def home():
    return "Welcome to Flask!"

if __name__ == '__main__':
    app.run(debug=True)</code></pre>

<h4>🔧 Routing</h4>
<p>Use the <code>@app.route()</code> decorator to connect URL paths to Python functions.</p>
<pre><code>@app.route('/about')
def about():
    return "About Page"</code></pre>

<h4>🌐 Templates with Jinja2</h4>
<p>Templates allow you to dynamically insert data into HTML.</p>
<pre><code>// hello.html
Hello, {{ name }}!

// Python
from flask import render_template

@app.route('/hello/&lt;name&gt;')
def greet(name):
    return render_template('hello.html', name=name)</code></pre>


<div class="video-container">
  <iframe
    src="https://www.youtube.com/embed/Z1RJmh_OqeA"
    title="Flask Tutorial"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>
`
}

    }
    };

const params = new URLSearchParams(window.location.search);
const sectionKey = params.get("section");
const subsectionKey = params.get("subsection");

const lessondata = lessons[sectionKey];
const lesson = lessondata[subsectionKey];

if (lesson) {
  document.getElementById("lesson-title").innerText = lesson.title;
  document.getElementById("lesson-description").innerText = lesson.description;
  document.getElementById("lesson-content").innerHTML = lesson.content;
} else {
  document.getElementById("lesson-title").innerText = "Lesson Not Found";
  document.getElementById("lesson-description").innerText = "The requested lesson section could not be loaded.";
}

const backBtn = document.getElementById("back-btn");
if (backBtn) {
  backBtn.addEventListener("click", async () => {
    if (subsectionKey === "datarevision") {
      const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
      await write(`${userId}/revision/data/extra`, false);
    }
    else if (subsectionKey === "webrevision") {
      const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
      await write(`${userId}/revision/web/extra`, false);
    }
    history.back();
  });
}
window.addEventListener('pagehide', async function () {
  const navType = performance.getEntriesByType("navigation")[0].type;
  if (navType !== "reload") {
    if (subsectionKey === "datarevision") {
      const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
      await write(`${userId}/revision/data/extra`, false);
    }
    else if (subsectionKey === "webrevision") {
      const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
      await write(`${userId}/revision/web/extra`, false);
    }
  }
});  