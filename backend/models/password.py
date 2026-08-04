from extensions import db


class Password(db.Model):
    __tablename__ = "passwords"

    id = db.Column(db.Integer, primary_key=True)

    website = db.Column(db.String(100), nullable=False)

    website_url = db.Column(db.String(255))

    account_username = db.Column(db.String(100), nullable=False)

    encrypted_password = db.Column(db.String(255), nullable=False)

    notes = db.Column(db.Text)

    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)