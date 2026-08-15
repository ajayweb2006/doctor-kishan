from django.db import models

class EmergencyContact(models.Model):
    CATEGORY_CHOICES = (
        ('ambulance', 'Ambulance Service'),
        ('hospital', 'Emergency Hospital / Trauma'),
        ('helpline', 'National / State Health Helpline'),
        ('police', 'Police Emergency'),
        ('fire', 'Fire & Rescue Service'),
    )

    title = models.CharField(max_length=150)
    title_kn = models.CharField(max_length=150, blank=True, null=True)
    title_hi = models.CharField(max_length=150, blank=True, null=True)
    number = models.CharField(max_length=30)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='ambulance')
    description = models.TextField(blank=True, null=True)
    district = models.CharField(max_length=100, default='All Districts')
    state = models.CharField(max_length=100, default='Karnataka')
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ['category', 'title']

    def __str__(self):
        return f"{self.title} ({self.number}) - {self.district}"
