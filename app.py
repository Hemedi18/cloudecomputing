from flask import Flask
from flask import render_template, send_from_directory

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/portrait.jpg")
def portrait():
    return send_from_directory(app.root_path + "/images", "2025-08-17-211353.jpg")


if __name__ == "__main__":
    app.run()
