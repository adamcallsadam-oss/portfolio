from flask import Flask, render_template

app = Flask(__name__)

projects = [
    {
        "title": "Project One",
        "description": "A web app built with Flask and SQLite.",
        "tech": ["Python", "Flask", "SQLite"],
        "github": "#",
        "demo": "#",
    },
    {
        "title": "Project Two",
        "description": "Data analysis dashboard using Pandas and Matplotlib.",
        "tech": ["Python", "Pandas", "Matplotlib"],
        "github": "#",
        "demo": "#",
    },
    {
        "title": "Project Three",
        "description": "REST API with authentication and rate limiting.",
        "tech": ["Python", "Flask", "JWT"],
        "github": "#",
        "demo": "#",
    },
]

skills = {
    "Languages": ["Python", "JavaScript", "HTML", "CSS", "SQL"],
    "Frameworks": ["Flask", "Bootstrap"],
    "Tools": ["Git", "GitHub", "VS Code", "Linux"],
}


@app.route("/")
def index():
    return render_template("index.html", projects=projects, skills=skills)


if __name__ == "__main__":
    app.run(debug=True)
