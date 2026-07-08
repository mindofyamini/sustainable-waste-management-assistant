import os
import json
import datetime
import firebase_admin
from firebase_admin import credentials, firestore

class DBService:
    def __init__(self):
        # Prevent initializing multiple times
        if not firebase_admin._apps:
            cred_path = os.environ.get('FIREBASE_CREDENTIALS_PATH')
            cred_json = os.environ.get('FIREBASE_CREDENTIALS_JSON')
            
            if cred_json:
                cred_dict = json.loads(cred_json)
                cred = credentials.Certificate(cred_dict)
            elif cred_path and os.path.exists(cred_path):
                cred = credentials.Certificate(cred_path)
            else:
                raise ValueError("Firebase credentials not found in environment variables (FIREBASE_CREDENTIALS_PATH or FIREBASE_CREDENTIALS_JSON).")
                
            firebase_admin.initialize_app(cred)
            
        self.db = firestore.client()

    # ==========================
    # USERS COLLECTION
    # ==========================
    def create_user(self, user_id, user_data):
        user_data['created_at'] = datetime.datetime.utcnow()
        self.db.collection('users').document(user_id).set(user_data)
        return user_id

    def get_user(self, user_id):
        doc = self.db.collection('users').document(user_id).get()
        return doc.to_dict() if doc.exists else None

    def update_user(self, user_id, update_data):
        update_data['updated_at'] = datetime.datetime.utcnow()
        self.db.collection('users').document(user_id).update(update_data)
        return True

    # ==========================
    # SCAN HISTORY COLLECTION
    # ==========================
    def add_scan_history(self, user_id, scan_result):
        record = {
            "user_id": user_id,
            "scan_result": scan_result,
            "timestamp": datetime.datetime.utcnow()
        }
        _, doc_ref = self.db.collection('scan_history').add(record)
        
        # Trigger analytics update asynchronously or directly
        self.increment_analytics()
        
        return doc_ref.id

    def get_user_history(self, user_id, limit=50):
        docs = (self.db.collection('scan_history')
                .where('user_id', '==', user_id)
                .order_by('timestamp', direction=firestore.Query.DESCENDING)
                .limit(limit)
                .stream())
        return [{"id": doc.id, **doc.to_dict()} for doc in docs]

    # ==========================
    # ANALYTICS COLLECTION
    # ==========================
    def increment_analytics(self):
        """Increments global usage counters."""
        analytics_ref = self.db.collection('analytics').document('global_stats')
        
        # Use Firestore increment to avoid race conditions
        analytics_ref.set({
            "total_scans": firestore.Increment(1),
            "last_updated": datetime.datetime.utcnow()
        }, merge=True)

    def get_analytics(self):
        doc = self.db.collection('analytics').document('global_stats').get()
        if doc.exists:
            return doc.to_dict()
        return {"total_scans": 0}

    # ==========================
    # COLLECTION CENTERS COLLECTION
    # ==========================
    def add_collection_center(self, center_data):
        center_data['created_at'] = datetime.datetime.utcnow()
        _, doc_ref = self.db.collection('collection_centers').add(center_data)
        return doc_ref.id

    def get_collection_centers(self):
        docs = self.db.collection('collection_centers').stream()
        return [{"id": doc.id, **doc.to_dict()} for doc in docs]

    def update_collection_center(self, center_id, update_data):
        update_data['updated_at'] = datetime.datetime.utcnow()
        self.db.collection('collection_centers').document(center_id).update(update_data)
        return True

    def delete_collection_center(self, center_id):
        self.db.collection('collection_centers').document(center_id).delete()
        return True
