import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure

class Database:
    def __init__(self):
        self.uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/linksphere")
        self.client = None
        self.db = None
        self.mock_mode = False
        
        # In-memory mock database store for fallback mode
        self.mock_store = {
            "users": [],
            "links": [],
            "clicks": [],
            "qr_codes": [],
            "audit_logs": [],
            "predictions": []
        }
        
        self.connect()

    def connect(self):
        try:
            # Connect to MongoDB with a short timeout so it fails fast if not running
            self.client = MongoClient(self.uri, serverSelectionTimeoutMS=2000)
            # Trigger call to check connection
            self.client.admin.command('ping')
            self.db = self.client.get_database("linksphere")
            self.mock_mode = False
            print("Successfully connected to MongoDB cluster.")
        except (ConnectionFailure, Exception) as e:
            print(f"MongoDB connection failed: {e}. Falling back to in-memory simulation.")
            self.mock_mode = True
            self.db = None

    def get_collection(self, name):
        if self.mock_mode:
            return MockCollection(self.mock_store, name)
        return self.db[name]

# Helper class to mock PyMongo interface for basic CRUD when running in fallback mode
class MockCollection:
    def __init__(self, store, name):
        self.store = store
        self.name = name

    def insert_one(self, document):
        if "_id" not in document:
            document["_id"] = str(len(self.store[self.name]) + 1)
        self.store[self.name].append(document)
        return type('InsertOneResult', (object,), {"inserted_id": document["_id"]})()

    def find_one(self, query):
        for doc in self.store[self.name]:
            if all(doc.get(k) == v for k, v in query.items()):
                return doc
        return None

    def find(self, query=None):
        query = query or {}
        results = []
        for doc in self.store[self.name]:
            if all(doc.get(k) == v for k, v in query.items()):
                results.append(doc)
        return results

    def update_one(self, query, update):
        doc = self.find_one(query)
        if doc and "$set" in update:
            doc.update(update["$set"])
            return type('UpdateResult', (object,), {"modified_count": 1})()
        return type('UpdateResult', (object,), {"modified_count": 0})()

    def delete_one(self, query):
        doc = self.find_one(query)
        if doc in self.store[self.name]:
            self.store[self.name].remove(doc)
            return type('DeleteResult', (object,), {"deleted_count": 1})()
        return type('DeleteResult', (object,), {"deleted_count": 0})()

    def count_documents(self, query):
        return len(self.find(query))

db_instance = Database()
