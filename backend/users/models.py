from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = (
        ('patient', 'Patient / Rural User'),
        ('provider', 'Healthcare Provider'),
        ('admin', 'Admin'),
    )

    LANGUAGE_CHOICES = (
        ('en', 'English'),
        ('kn', 'Kannada'),
        ('hi', 'Hindi'),
    )

    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='patient')
    mobile_number = models.CharField(max_length=15, blank=True, null=True)
    village_town = models.CharField(max_length=100, blank=True, null=True)
    district = models.CharField(max_length=100, blank=True, null=True)
    state = models.CharField(max_length=100, default='Karnataka')
    preferred_language = models.CharField(max_length=10, choices=LANGUAGE_CHOICES, default='en')

    def __str__(self):
        return f"{self.get_full_name() or self.username} ({self.role})"
