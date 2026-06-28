from app.database.connection import database


async def init_database():
    print("MongoDB Connected Successfully!")

    collections = await database.list_collection_names()

    print("Collections:", collections)