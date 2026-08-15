from django.db import models
from django.conf import settings

class HealthcareFacility(models.Model):
    FACILITY_TYPES = (
        ('hospital', 'Hospital'),
        ('clinic', 'Clinic'),
        ('pharmacy', 'Pharmacy'),
        ('diagnostic', 'Diagnostic Center'),
        ('govt_health_center', 'Government Health Center (PHC/CHC)'),
        ('emergency_center', 'Emergency Center'),
    )

    name = models.CharField(max_length=200)
    facility_type = models.CharField(max_length=50, choices=FACILITY_TYPES, default='hospital')
    description = models.TextField(blank=True, null=True)
    address = models.TextField()
    village = models.CharField(max_length=100, blank=True, null=True)
    town = models.CharField(max_length=100, blank=True, null=True)
    district = models.CharField(max_length=100, db_index=True)
    state = models.CharField(max_length=100, default='Karnataka')
    pincode = models.CharField(max_length=10, db_index=True)
    
    latitude = models.FloatField(db_index=True, blank=True, null=True)
    longitude = models.FloatField(db_index=True, blank=True, null=True)
    
    phone = models.CharField(max_length=20)
    emergency_phone = models.CharField(max_length=20, blank=True, null=True)
    
    opening_time = models.CharField(max_length=50, default="08:00 AM")
    closing_time = models.CharField(max_length=50, default="08:00 PM")
    emergency_available = models.BooleanField(default=False)
    
    services = models.TextField(help_text="Comma-separated or bullet list of services provided")
    verified = models.BooleanField(default=True, db_index=True)
    
    provider = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        related_name='facilities',
        blank=True,
        null=True
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-verified', 'name']
        verbose_name_plural = 'Healthcare Facilities'
        indexes = [
            models.Index(fields=['facility_type', 'district']),
            models.Index(fields=['pincode']),
            models.Index(fields=['latitude', 'longitude']),
        ]

    def __str__(self):
        return f"{self.name} ({self.get_facility_type_display()}) - {self.district}"
