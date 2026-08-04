import os
from cryptography.fernet import Fernet
from dotenv import load_dotenv

load_dotenv()

key = os.getenv("SECRET_KEY").encode()

cipher = Fernet(key)