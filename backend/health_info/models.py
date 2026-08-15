from django.db import models

class HealthArticle(models.Model):
    CATEGORY_CHOICES = (
        ('maternal_health', 'Maternal & Pregnancy Care'),
        ('child_health', 'Child & Infant Health'),
        ('nutrition', 'Rural Nutrition & Diet'),
        ('fever', 'Fever & Infection Care'),
        ('hygiene', 'Sanitation & Hygiene'),
        ('diabetes', 'Diabetes Management'),
        ('blood_pressure', 'Blood Pressure & Heart'),
        ('mental_wellbeing', 'Mental Wellbeing'),
        ('first_aid', 'First Aid & Emergency Remedies'),
        ('seasonal', 'Seasonal Illnesses (Monsoon/Summer)'),
        ('preventive_care', 'Preventive Care & Vaccines'),
    )

    title = models.CharField(max_length=200)
    title_kn = models.CharField(max_length=200, blank=True, null=True)
    title_hi = models.CharField(max_length=200, blank=True, null=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='fever')
    summary = models.TextField(help_text="Simple 2-3 line summary in plain language")
    content = models.TextField(help_text="Full article body")
    warning_signs = models.TextField(blank=True, null=True, help_text="Danger signs")
    when_to_see_doctor = models.TextField(blank=True, null=True, help_text="Doctor consultation guidance")
    prevention_tips = models.TextField(blank=True, null=True, help_text="Prevention tips")
    icon_name = models.CharField(max_length=50, default='HeartPulse')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['category', 'title']

    def __str__(self):
        return f"[{self.get_category_display()}] {self.title}"
