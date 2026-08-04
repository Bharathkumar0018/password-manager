from flask import Flask
from flask_cors import CORS

from config import Config
from extensions import db
from models.user import User
from routes.auth import auth_bp
from routes.password import password_bp
from models.password import Password
from flask_jwt_extended import JWTManager

app = Flask(__name__)
app.config.from_object(Config)
jwt = JWTManager(app)

CORS(app)

app.register_blueprint(auth_bp)
app.register_blueprint(password_bp)

db.init_app(app)

@app.route("/")
def home():
    return "Password Manager API"

if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(debug=True)