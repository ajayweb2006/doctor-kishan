from django.db import models
from django.conf import settings

class Symptom(models.Model):
    SEVERITY_LEVELS = (
        (1, 'Mild'),
        (2, 'Moderate'),
        (3, 'Severe / Red Flag'),
    )

    name = models.CharField(max_length=100, unique=True)
    name_kn = models.CharField(max_length=100, blank=True, null=True, help_text="Kannada translation")
    name_hi = models.CharField(max_length=100, blank=True, null=True, help_text="Hindi translation")
    description = models.TextField(blank=True, null=True)
    category = models.CharField(max_length=50, default='General')
    severity_level = models.IntegerField(choices=SEVERITY_LEVELS, default=1)
    icon_name = models.CharField(max_length=50, default='Activity', help_text="Lucide icon name")

    class Meta:
        ordering = ['-severity_level', 'name']

    def __str__(self):
        return f"{self.name} (Level {self.severity_level})"

class HealthGuidance(models.Model):
    ACTION_CHOICES = (
        ('emergency', 'Emergency Care Required'),
        ('doctor_visit', 'Doctor Visit Recommended'),
        ('self_care', 'General Self-Care'),
    )

    title = models.CharField(max_length=200)
    title_kn = models.CharField(max_length=200, blank=True, null=True)
    title_hi = models.CharField(max_length=200, blank=True, null=True)
    description = models.TextField()
    recommended_action = models.CharField(max_length=50, choices=ACTION_CHOICES, default='doctor_visit')
    warning_signs = models.TextField(help_text="Key danger symptoms to watch out for")
    disclaimer = models.TextField(default="This guidance is for general informational purposes only and does not constitute a medical diagnosis. Always consult a qualified healthcare professional for medical concerns.")

    def __str__(self):
        return f"[{self.get_recommended_action_display()}] {self.title}"

class SymptomGuidanceMapping(models.Model):
    symptom = models.ForeignKey(Symptom, on_delete=models.CASCADE, related_name='guidance_mappings')
    guidance = models.ForeignKey(HealthGuidance, on_delete=models.CASCADE, related_name='symptom_mappings')

    class Meta:
        unique_together = ('symptom', 'guidance')

    def __str__(self):
        return f"{self.symptom.name} -> {self.guidance.title}"

class SymptomCheckHistory(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='symptom_checks',
        blank=True,
        null=True
    )
    symptoms_selected = models.JSONField(help_text="List of symptom names selected")
    followup_inputs = models.JSONField(blank=True, null=True, help_text="Age, duration, severity, temperature, etc.")
    risk_level = models.CharField(max_length=50) # EMERGENCY, DOCTOR_VISIT, SELF_CARE
    guidance_title = models.CharField(max_length=200)
    guidance_summary = models.TextField()
    recommended_action = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        user_str = self.user.username if self.user else "Anonymous"
        return f"Check by {user_str} on {self.created_at.strftime('%Y-%m-%d %H:%M')}"
