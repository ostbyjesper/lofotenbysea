"""Backend tests for Lofoten By Sea API - bookings & contact endpoints."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://sea-experiences.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"


# ---------- Bookings ----------
class TestBookings:
    def test_create_booking_and_persist(self, client):
        unique = f"TEST_{uuid.uuid4().hex[:6]}"
        payload = {
            "name": f"{unique} User",
            "email": f"{unique.lower()}@example.com",
            "phone": "+4791234567",
            "guests": 2,
            "activity": "whale-safari",
            "date": "2026-03-15",
            "message": "Looking forward to it",
        }
        r = client.post(f"{API}/bookings", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str)
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["guests"] == 2
        assert data["activity"] == "whale-safari"
        assert data["status"] == "pending"
        assert "_id" not in data

        # Verify it appears in list and no _id leaking
        r2 = client.get(f"{API}/bookings")
        assert r2.status_code == 200
        items = r2.json()
        assert isinstance(items, list)
        for it in items:
            assert "_id" not in it
        ids = [it["id"] for it in items]
        assert data["id"] in ids

    def test_invalid_email_rejected(self, client):
        payload = {
            "name": "Bad Email",
            "email": "not-an-email",
            "phone": "+4791234567",
            "guests": 2,
            "activity": "whale-safari",
            "date": "2026-03-15",
        }
        r = client.post(f"{API}/bookings", json=payload)
        assert r.status_code == 422

    def test_guests_out_of_range(self, client):
        payload = {
            "name": "Range Test",
            "email": "range@example.com",
            "phone": "+4791234567",
            "guests": 0,
            "activity": "whale-safari",
            "date": "2026-03-15",
        }
        r = client.post(f"{API}/bookings", json=payload)
        assert r.status_code == 422

        payload["guests"] = 51
        r2 = client.post(f"{API}/bookings", json=payload)
        assert r2.status_code == 422


# ---------- Contact ----------
class TestContact:
    def test_create_contact_and_persist(self, client):
        unique = f"TEST_{uuid.uuid4().hex[:6]}"
        payload = {
            "name": f"{unique} Contact",
            "email": f"{unique.lower()}@example.com",
            "subject": "Hello",
            "message": "Test inquiry",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data
        assert data["name"] == payload["name"]
        assert "_id" not in data

        r2 = client.get(f"{API}/contact")
        assert r2.status_code == 200
        items = r2.json()
        for it in items:
            assert "_id" not in it
        assert data["id"] in [it["id"] for it in items]

    def test_invalid_email_rejected(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "x", "email": "bad", "message": "hi"
        })
        assert r.status_code == 422
