from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status
from django.contrib.auth import get_user_model
from facilities.models import HealthcareFacility
from symptoms.models import Symptom
from symptoms.evaluator import evaluate_symptoms

User = get_user_model()

class DoctorKishanBackendTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.patient = User.objects.create_user(
            username="patient_test",
            email="patient_test@example.com",
            password="Password123",
            role="patient",
            district="Mandya"
        )
        self.provider = User.objects.create_user(
            username="provider_test",
            email="provider_test@example.com",
            password="Password123",
            role="provider",
            district="Mandya"
        )
        self.admin = User.objects.create_superuser(
            username="admin_test",
            email="admin_test@example.com",
            password="Password123",
            role="admin"
        )

        self.facility = HealthcareFacility.objects.create(
            name="Test PHC Hospital",
            facility_type="govt_health_center",
            address="Test Address",
            district="Mandya",
            pincode="571401",
            phone="9876543210",
            verified=True
        )

    def test_user_registration(self):
        data = {
            "username": "newuser",
            "email": "newuser@example.com",
            "password": "Password123",
            "confirm_password": "Password123",
            "first_name": "New",
            "last_name": "User",
            "role": "patient",
            "district": "Mandya",
            "village_town": "Koppa"
        }
        response = self.client.post(reverse('register'), data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username="newuser").exists())

    def test_user_login(self):
        data = {
            "username": "patient_test",
            "password": "Password123"
        }
        response = self.client.post(reverse('login'), data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
        self.assertIn("user", response.data)

    def test_facility_list_search(self):
        response = self.client.get(reverse('facility_list') + '?search=Mandya')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(response.data), 1)

    def test_symptom_evaluator_emergency(self):
        result = evaluate_symptoms(["Chest Pain", "Breathing Difficulty"])
        self.assertEqual(result["risk_level"], "EMERGENCY")

    def test_symptom_evaluator_self_care(self):
        result = evaluate_symptoms(["Cold", "Cough"], {"severity": "mild", "duration": "1_day"})
        self.assertEqual(result["risk_level"], "SELF_CARE")

    def test_symptom_check_api(self):
        data = {
            "symptoms": ["Fever", "Cough"],
            "age_group": "adult",
            "severity": "moderate"
        }
        response = self.client.post(reverse('symptom_evaluate'), data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("result", response.data)
