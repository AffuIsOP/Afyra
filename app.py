from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
import random
import time



from werkzeug.security import generate_password_hash, check_password_hash
from functools import wraps


app = Flask(__name__)
app.secret_key = "affuop69"


# ---------------- DEBUG ----------------
@app.route("/debug/session")
def debug_session():
    return dict(session)

@app.route("/debug/users")
def debug_users():
    return users

@app.route("/debug/leaderboard")
def debug_leaderboard():
    return snake_leaderboard


# ---------------- DECLARING USERS ----------------
users = {}

# ---------------- ALLOWED AVATARS ----------------
ALLOWED_AVATARS = {
    f"avatar-{i}.png" for i in range(1, 7)
}


# ---------------- SNAKE GAME STORAGE ----------------
snake_leaderboard = {
    "easy": [],
    "medium": [],
    "hard": []
}

# ---------------- TYPING TEST CONFIG ----------------
SENTENCES = [
    "The quick brown fox jumps over the lazy dog",
    "Typing speed tests help improve keyboard skills",
    "Flask is a lightweight web framework for Python",
    "Practice every day to become a faster typist"
]

# ---------------- LOGIN REQUIRED ----------------
def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "user" not in session:
            flash("Please log in to access this page.", "danger")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated


# ---------------- AUTH ROUTES ----------------
@app.route("/signup", methods=["GET", "POST"])
def signup():
    if request.method == "POST":
        username = request.form.get("username", "").strip()
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password")
        confirm_password = request.form.get("confirm_password")

        avatar = request.form.get("avatar", "").strip()
        if avatar not in ALLOWED_AVATARS:
            flash("Choose Your Avatar.", "danger")
            return redirect(url_for("signup"))

        if not username or not email or not password or not confirm_password:
            flash("All fields are required.", "danger")
            return redirect(url_for("signup"))

        if len(username) < 3:
            flash("Username must be at least 3 characters long.", "danger")
            return redirect(url_for("signup"))

        if "@" not in email or "." not in email:
            flash("Please enter a valid email address.", "danger")
            return redirect(url_for("signup"))

        if email in users:
            flash("This email is already registered.", "danger")
            return redirect(url_for("signup"))

        if len(password) < 6:
            flash("Password must be at least 6 characters long.", "danger")
            return redirect(url_for("signup"))

        if password != confirm_password:
            flash("Passwords do not match.", "danger")
            return redirect(url_for("signup"))

        users[email] = {
            "username": username,
            "password": generate_password_hash(password),
            "avatar": avatar
        }

        flash("Account created successfully! Please log in.", "success")
        return redirect(url_for("login"))

    return render_template("signup.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")

        if not email or not password:
            flash("All fields are required.", "danger")
            return redirect(url_for("login"))

        if "@" not in email or "." not in email:
            flash("Please enter a valid email address.", "danger")
            return redirect(url_for("login"))

        user = users.get(email)
        if not user:
            flash("No account found with this email.", "danger")
            return redirect(url_for("login"))

        if not check_password_hash(user["password"], password):
            flash("Incorrect password.", "danger")
            return redirect(url_for("login"))

        session["user"] = email
        return redirect(url_for("home"))

    return render_template("login.html")


@app.route("/logout")
def logout():
    session.pop("user", None)
    flash("Logged out successfully.", "success")
    return redirect(url_for("login"))


# ---------------- MAIN PAGES ----------------
@app.route("/")
def home():
    user = users.get(session.get("user"))
    return render_template("index.html", user=user)


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")


@app.route("/faq")
def faq():
    return render_template("faq.html")


@app.route("/game")
def game():
    return render_template("game.html")


# ---------------- SNAKE GAME ----------------
@app.route("/snakegame", methods=["GET", "POST"])
@login_required
def snakegame():
    user = users.get(session.get("user"))

    difficulty = request.form.get("difficulty", "medium")
    if difficulty not in snake_leaderboard:
        difficulty = "medium"

    if request.method == "POST" and "score" in request.form:
        try:
            score = int(request.form.get("score"))
        except:
            score = 0

        leaderboard = snake_leaderboard[difficulty]
        user_email = session.get("user")

        existing_entry = None
        for entry in leaderboard:
            if entry["email"] == user_email:
                existing_entry = entry
                break

        if existing_entry:
            if score > existing_entry["score"]:
                existing_entry["score"] = score
        else:
            leaderboard.append({
                "avatar": user["avatar"],
                "username": user["username"],
                "email": user_email,
                "score": score
            })

        leaderboard.sort(key=lambda x: x["score"], reverse=True)
        snake_leaderboard[difficulty] = leaderboard[:10]

    return render_template(
        "snakegame.html",
        user=user,
        leaderboard=snake_leaderboard,
        current_difficulty=difficulty
    )
    
@app.route("/typingtest")
@login_required
def typingtest():
    sentence = random.choice(SENTENCES)
    user = users.get(session.get("user"))
    session["sentence"] = sentence
    session["start_time"] = time.time()
    return render_template("typingtest.html", sentence=sentence, user=user,)


@app.route("/typingtest/submit", methods=["POST"])
def typingtest_submit():
    user_text = request.json["text"]
    sentence = session.get("sentence", "")
    start_time = session.get("start_time", time.time())

    end_time = time.time()
    time_taken = max(end_time - start_time, 1)

    words = len(user_text.split())
    wpm = round((words / time_taken) * 60)

    errors = sum(1 for a, b in zip(user_text, sentence) if a != b)
    errors += abs(len(sentence) - len(user_text))

    accuracy = round(((len(sentence) - errors) / len(sentence)) * 100)

    return jsonify({
        "wpm": wpm,
        "errors": errors,
        "accuracy": max(accuracy, 0)
    })


# ---------------- ERROR HANDLER ----------------
@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(debug=True)
