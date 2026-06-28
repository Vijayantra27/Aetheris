from app.database.connection import database

users_collection = database["users"]

lessons_collection = database["lessons"]

sessions_collection = database["sessions"]

memory_collection = database["memory"]

voice_collection = database["voice"]

summary_collection = database["summaries"]