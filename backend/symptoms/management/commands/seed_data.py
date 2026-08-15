from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from facilities.models import HealthcareFacility
from symptoms.models import Symptom, HealthGuidance, SymptomGuidanceMapping
from emergency.models import EmergencyContact
from health_info.models import HealthArticle

User = get_user_model()

class Command(BaseCommand):
    help = "Seed database with initial rural healthcare facilities, symptoms, emergency contacts, articles, and demo accounts."

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS("Starting Doctor Kishan seed data generation..."))

        # 1. Create Default Users
        admin_user, _ = User.objects.get_or_create(
            username="admin@dokishan.com",
            defaults={
                "email": "admin@dokishan.com",
                "first_name": "System",
                "last_name": "Admin",
                "role": "admin",
                "is_staff": True,
                "is_superuser": True,
                "district": "Mandya",
                "village_town": "Mandya Town",
                "mobile_number": "9876543210"
            }
        )
        admin_user.set_password("Admin@123456")
        admin_user.save()

        patient_user, _ = User.objects.get_or_create(
            username="patient@dokishan.com",
            defaults={
                "email": "patient@dokishan.com",
                "first_name": "Ramesh",
                "last_name": "Gowda",
                "role": "patient",
                "district": "Mandya",
                "village_town": "Koppa Village",
                "mobile_number": "9845012345",
                "preferred_language": "kn"
            }
        )
        patient_user.set_password("Patient@123456")
        patient_user.save()

        provider_user, _ = User.objects.get_or_create(
            username="provider@dokishan.com",
            defaults={
                "email": "provider@dokishan.com",
                "first_name": "Dr. Suresh",
                "last_name": "Kumar",
                "role": "provider",
                "district": "Hassan",
                "village_town": "Channarayapatna",
                "mobile_number": "9900112233"
            }
        )
        provider_user.set_password("Provider@123456")
        provider_user.save()

        self.stdout.write(self.style.SUCCESS("Demo users created: admin@dokishan.com, patient@dokishan.com, provider@dokishan.com"))

        # 2. Seed Symptoms
        symptoms_data = [
            {"name": "Fever", "name_kn": "ಜ್ವರ", "name_hi": "बुखार", "category": "Infection", "severity_level": 2, "icon_name": "Thermometer"},
            {"name": "Cough", "name_kn": "ಕೆಮ್ಮು", "name_hi": "खांसी", "category": "Respiratory", "severity_level": 1, "icon_name": "Wind"},
            {"name": "Cold", "name_kn": "ನೆಗಡಿ", "name_hi": "सर्दी", "category": "Respiratory", "severity_level": 1, "icon_name": "Snowflake"},
            {"name": "Headache", "name_kn": "ತಲೆನೋವು", "name_hi": "सिरदर्द", "category": "General", "severity_level": 1, "icon_name": "Brain"},
            {"name": "Stomach Pain", "name_kn": "ಹೊಟ್ಟೆ ನೋವು", "name_hi": "पेट दर्द", "category": "Digestive", "severity_level": 2, "icon_name": "Activity"},
            {"name": "Vomiting", "name_kn": "ವಾಂತಿ", "name_hi": "उल्टी", "category": "Digestive", "severity_level": 2, "icon_name": "AlertCircle"},
            {"name": "Diarrhea", "name_kn": "ಭೇದಿ", "name_hi": "दस्त", "category": "Digestive", "severity_level": 2, "icon_name": "Droplets"},
            {"name": "Body Pain", "name_kn": "ಮೈ ಕೈ ನೋವು", "name_hi": "शरीर में दर्द", "category": "General", "severity_level": 1, "icon_name": "UserCheck"},
            {"name": "Sore Throat", "name_kn": "ಗಂಟಲು ನೋವು", "name_hi": "गले में खराश", "category": "Respiratory", "severity_level": 1, "icon_name": "MicOff"},
            {"name": "Breathing Difficulty", "name_kn": "ಉಸಿರಾಟದ ತೊಂದರೆ", "name_hi": "सांस लेने में तकलीफ", "category": "Respiratory", "severity_level": 3, "icon_name": "ShieldAlert"},
            {"name": "Chest Pain", "name_kn": "ಎದೆ ನೋವು", "name_hi": "छाती में दर्द", "category": "Cardiac", "severity_level": 3, "icon_name": "HeartPulse"},
            {"name": "Dizziness", "name_kn": "ತಲೆಸುತ್ತು", "name_hi": "चक्कर आना", "category": "Neurological", "severity_level": 2, "icon_name": "Compass"},
            {"name": "Skin Problems", "name_kn": "ಚರ್ಮದ ಸಮಸ್ಯೆಗಳು", "name_hi": "त्वचा की समस्याएं", "category": "Dermatology", "severity_level": 1, "icon_name": "Sparkles"},
            {"name": "Unconsciousness", "name_kn": "ಮೂರ್ಛೆ ತಪ್ಪುವುದು", "name_hi": "बेहोशी", "category": "Emergency", "severity_level": 3, "icon_name": "ZapOff"},
        ]

        for s in symptoms_data:
            Symptom.objects.get_or_create(name=s["name"], defaults=s)

        self.stdout.write(self.style.SUCCESS(f"Seeded {len(symptoms_data)} symptoms."))

        # 3. Seed Emergency Contacts
        emergency_contacts = [
            {"title": "108 National Ambulance Service", "title_kn": "108 ಉಚಿತ ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ", "title_hi": "108 नि:शुल्क एम्बुलेंस सेवा", "number": "108", "category": "ambulance", "description": "Toll-free 24x7 emergency medical response & ambulance transport across Karnataka and India.", "district": "All Districts"},
            {"title": "104 State Health Advice Helpline", "title_kn": "104 ಆರೋಗ್ಯ ಮಾಹಿತಿ ಸಹಾಯವಾಣಿ", "title_hi": "104 स्वास्थ्य सलाह हेल्पलाइन", "number": "104", "category": "helpline", "description": "24x7 free medical guidance, doctor advice, and psychological counseling for rural citizens.", "district": "All Districts"},
            {"title": "102 Janani Shishu Suraksha (Mother-Child)", "title_kn": "102 ತಾಯಿ-ಮಗು ಉಚಿತ ವಾಹನ ಸೇವೆ", "title_hi": "102 जननी शिशु सुरक्षा सेवा", "number": "102", "category": "ambulance", "description": "Dedicated free transport for pregnant mothers and newborns to government hospitals.", "district": "All Districts"},
            {"title": "112 Emergency Response System", "title_kn": "112 ಏಕೀಕೃತ ತುರ್ತು ಸಹಾಯವಾಣಿ", "title_hi": "112 एकीकृत आपातकालीन प्रतिक्रिया", "number": "112", "category": "police", "description": "Single unified emergency number for Police, Fire, and Ambulance.", "district": "All Districts"},
            {"title": "Mandya District Hospital Emergency Desk", "title_kn": "ಮಂಡ್ಯ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ ತುರ್ತು ವಿಭಾಗ", "title_hi": "मंड्या जिला अस्पताल आपातकालीन", "number": "08232-224025", "category": "hospital", "description": "Mandya District Hospital casualty and ICU emergency helpline.", "district": "Mandya"},
            {"title": "Hassan District Hospital Casualty", "title_kn": "ಹಾಸನ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ ತುರ್ತು ಘಟಕ", "title_hi": "हासन जिला अस्पताल कैजुअल्टी", "number": "08172-268452", "category": "hospital", "description": "Hassan Casualty trauma hotline.", "district": "Hassan"},
        ]

        for ec in emergency_contacts:
            EmergencyContact.objects.get_or_create(title=ec["title"], defaults=ec)

        self.stdout.write(self.style.SUCCESS(f"Seeded {len(emergency_contacts)} emergency contacts."))

        # 4. Seed Facilities
        facilities_data = [
            {
                "name": "Mandya District Government Hospital",
                "facility_type": "hospital",
                "description": "300-bed government multi-specialty hospital with 24x7 emergency room, blood bank, maternity ward, and intensive care.",
                "address": "M.G. Road, District Hospital Campus, Mandya",
                "village": "Mandya Town",
                "town": "Mandya",
                "district": "Mandya",
                "state": "Karnataka",
                "pincode": "571401",
                "latitude": 12.5234,
                "longitude": 76.8967,
                "phone": "08232-224025",
                "emergency_phone": "108",
                "opening_time": "24 Hours Open",
                "closing_time": "24 Hours Open",
                "emergency_available": True,
                "services": "24x7 Emergency, ICU, Maternity Care, Dialysis, Surgery, X-Ray & Ultrasound, Free OPD",
                "verified": True
            },
            {
                "name": "Koppa Primary Health Centre (PHC)",
                "facility_type": "govt_health_center",
                "description": "Government primary health center providing free consultation, vaccination, prenatal checkups, and basic lab tests.",
                "address": "Main Road, Koppa Gram Panchayat",
                "village": "Koppa",
                "town": "Maddur",
                "district": "Mandya",
                "state": "Karnataka",
                "pincode": "571425",
                "latitude": 12.5842,
                "longitude": 77.0421,
                "phone": "08232-278100",
                "emergency_phone": "08232-278100",
                "opening_time": "08:30 AM",
                "closing_time": "04:30 PM",
                "emergency_available": True,
                "services": "General Consultation, Immunization, Maternal Health, Free Essential Medicines, Malaria & Fever Test",
                "verified": True
            },
            {
                "name": "Janata Jan Aushadhi Kendriya Pharmacy",
                "facility_type": "pharmacy",
                "description": "Government subsidized generic medicine pharmacy offering high quality medicines at 50%-80% low cost.",
                "address": "Near Bus Stand, Maddur Main Road",
                "village": "Maddur Town",
                "town": "Maddur",
                "district": "Mandya",
                "state": "Karnataka",
                "pincode": "571428",
                "latitude": 12.5891,
                "longitude": 77.0456,
                "phone": "9845198451",
                "emergency_phone": "",
                "opening_time": "08:00 AM",
                "closing_time": "09:30 PM",
                "emergency_available": False,
                "services": "Generic Medicines, ORS, Syrups, BP & Blood Sugar Test Strips, First Aid Supplies",
                "verified": True
            },
            {
                "name": "Sanjeevini Rural Clinic & Diagnostic Lab",
                "facility_type": "clinic",
                "description": "Private rural doctor clinic specializing in general medicine, fever diagnosis, ECG, and blood sampling.",
                "address": "Church Extension Road, Channarayapatna",
                "village": "Channarayapatna",
                "town": "Channarayapatna",
                "district": "Hassan",
                "state": "Karnataka",
                "pincode": "573116",
                "latitude": 12.9024,
                "longitude": 76.3912,
                "phone": "08176-252100",
                "emergency_phone": "9900112233",
                "opening_time": "09:00 AM",
                "closing_time": "08:00 PM",
                "emergency_available": True,
                "services": "Doctor OPD, Blood & Urine Testing, ECG, Nebulizer, Wound Dressing, IV Fluids",
                "verified": True,
                "provider": provider_user
            },
            {
                "name": "Community Health Centre (CHC) Channapatna",
                "facility_type": "govt_health_center",
                "description": "100-bed government Community Health Centre equipped with surgeon, pediatrician, gynecologist, and emergency care.",
                "address": "BM Road, Channapatna",
                "village": "Channapatna Town",
                "town": "Channapatna",
                "district": "Ramanagara",
                "state": "Karnataka",
                "pincode": "562160",
                "latitude": 12.6511,
                "longitude": 77.2089,
                "phone": "080-27251234",
                "emergency_phone": "108",
                "opening_time": "24 Hours Open",
                "closing_time": "24 Hours Open",
                "emergency_available": True,
                "services": "Emergency Casualty, Child Delivery Ward, Pediatric Care, X-Ray, Free Medicine Counter",
                "verified": True
            },
            {
                "name": "Sri Lakshmi Diagnostic & Blood Testing Center",
                "facility_type": "diagnostic",
                "description": "Modern diagnostic center providing fast automated blood tests, urine profile, dengue NS1, and typhoid fever tests.",
                "address": "Opposite Taluk Office, Malavalli",
                "village": "Malavalli Town",
                "town": "Malavalli",
                "district": "Mandya",
                "state": "Karnataka",
                "pincode": "571430",
                "latitude": 12.3855,
                "longitude": 77.0544,
                "phone": "08231-242555",
                "emergency_phone": "",
                "opening_time": "07:00 AM",
                "closing_time": "08:00 PM",
                "emergency_available": False,
                "services": "Complete Blood Count (CBC), Dengue & Malaria Test, Blood Sugar (HbA1c), Thyroid, Urine Analysis",
                "verified": True
            },
            {
                "name": "KR Hospital & Medical College",
                "facility_type": "hospital",
                "description": "Major tertiary care government hospital attached to Mysore Medical College.",
                "address": "Sayyaji Rao Road, Visveswaraya Circle, Mysuru",
                "village": "Mysuru City",
                "town": "Mysuru",
                "district": "Mysuru",
                "state": "Karnataka",
                "pincode": "570001",
                "latitude": 12.3106,
                "longitude": 76.6496,
                "phone": "0821-2420800",
                "emergency_phone": "0821-2420800",
                "opening_time": "24 Hours Open",
                "closing_time": "24 Hours Open",
                "emergency_available": True,
                "services": "Trauma Care, Cardiology, Surgery, Orthopedics, Pediatrics, Radiology, CT Scan",
                "verified": True
            }
        ]

        for f in facilities_data:
            provider = f.pop("provider", None)
            fac_obj, _ = HealthcareFacility.objects.get_or_create(name=f["name"], defaults=f)
            if provider:
                fac_obj.provider = provider
                fac_obj.save()

        self.stdout.write(self.style.SUCCESS(f"Seeded {len(facilities_data)} healthcare facilities."))

        # 5. Seed Health Articles
        articles_data = [
            {
                "title": "Fever Management in Villages: Safe Steps & Warning Signs",
                "title_kn": "ಹಳ್ಳಿಗಳಲ್ಲಿ ಜ್ವರದ ನಿರ್ವಹಣೆ: ಸುರಕ್ಷಿತ ಕ್ರಮಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು",
                "title_hi": "गांवों में बुखार का प्रबंधन: सुरक्षित कदम और चेतावनी के संकेत",
                "category": "fever",
                "summary": "Learn how to manage mild fever safely at home using clean water sponge, ORS, and rest, and when to visit the Primary Health Centre (PHC).",
                "content": """Fever is the body's natural response to fighting infections such as viral flu, seasonal cold, or dengue.

Key Home Steps:
1. Drink plenty of safe, boiled water, rice water, or ORS solution to prevent dehydration.
2. Wipe forehead, neck, and arms with a cloth soaked in lukewarm water (lukewarm sponging). Never use ice cold water.
3. Wear light, breathable cotton clothes.
4. Get plenty of rest in a cool, clean room.

When to See a Doctor Immediately:
- Fever stays above 102°F or lasts more than 3 days.
- Accompanied by severe headache, neck stiffness, severe vomiting, or red spots on skin.
- Child or elderly person becomes unusually sleepy or unresponsive.""",
                "warning_signs": "Fever > 102°F, persistent vomiting, severe throat or chest pain, skin rash.",
                "when_to_see_doctor": "Visit the nearest PHC if fever continues past 48 hours or if accompanied by severe shivering or body pain.",
                "prevention_tips": "Wash hands with soap before meals, drink boiled water, keep surroundings clean to avoid mosquitoes.",
                "icon_name": "Thermometer"
            },
            {
                "title": "Maternal Care During Pregnancy: Essential Nutrition & Tests",
                "title_kn": "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ತಾಯಿಯ ಆರೈಕೆ: ಪೌಷ್ಟಿಕ ಆಹಾರ ಮತ್ತು ಪರೀಕ್ಷೆಗಳು",
                "title_hi": "गर्भावस्था के दौरान मातृ देखभाल: आवश्यक पोषण और परीक्षण",
                "category": "maternal_health",
                "summary": "Guide for pregnant mothers on free ANC checkups, iron-folic acid tablets, nutritious local foods, and emergency delivery planning.",
                "content": """A healthy mother ensures a healthy baby. Every pregnant woman in rural areas should register at the nearest Anganwadi or PHC under the Mother-Child Tracking System.

Important Steps:
1. Schedule at least 4 Antenatal Checkups (ANC) during pregnancy.
2. Consume iron and folic acid tablets provided free at PHCs to prevent anemia.
3. Eat green leafy vegetables (spinach, drumstick leaves), ragi, lentils, milk, and seasonal fruits.
4. Receive Tetanus Toxoid (TT) vaccinations on time.
5. Plan hospital delivery using 102 Janani Shishu Suraksha vehicles.""",
                "warning_signs": "Swelling in feet/face, severe headache, blurred vision, vaginal bleeding, reduced baby movements.",
                "when_to_see_doctor": "Seek emergency care immediately if any bleeding, severe stomach cramps, or high blood pressure occurs.",
                "prevention_tips": "Avoid heavy physical lifting, stay hydrated, and take prescribed prenatal iron supplements.",
                "icon_name": "Heart"
            },
            {
                "title": "First Aid for Snakes & Insect Bites in Rural Farms",
                "title_kn": "ಗದ್ದೆ ಮತ್ತು ಹೊಲಗಳಲ್ಲಿ ಹಾವು ಹಾಗೂ ಕೀಟ ಕಡಿತಕ್ಕೆ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
                "title_hi": "ग्रामीण खेतों में सांप और कीड़े के काटने का प्राथमिक उपचार",
                "category": "first_aid",
                "summary": "Crucial first aid do's and don'ts for snakebites and insect stings in farm fields.",
                "content": """Snakebites require immediate transport to a government hospital equipped with Anti-Snake Venom (ASV).

Immediate DO's:
1. Keep the victim calm and still. Movement spreads venom faster.
2. Immobilize the bitten limb using a wooden splint or cloth bandage gently.
3. Transport immediately to the nearest District Hospital or PHC in a vehicle.
4. Call 108 Ambulance right away.

DON'Ts (Danger Mistakes):
- Do NOT cut the bite wound with blades or try to suck out venom.
- Do NOT tie tight tourniquets (tight strings) as it can cause limb gangrene.
- Do NOT waste time going to unverified faith healers or quacks.""",
                "warning_signs": "Fang marks, severe pain, swelling, difficulty breathing, slurred speech, drooping eyelids.",
                "when_to_see_doctor": "IMMEDIATE EMERGENCY: Go straight to hospital with Anti-Snake Venom (ASV).",
                "prevention_tips": "Wear high rubber boots and carry a flashlight when walking near fields or tall grass at night.",
                "icon_name": "ShieldAlert"
            },
            {
                "title": "Child Diarrhea & Dehydration: The Life-Saving ORS & Zinc",
                "title_kn": "ಮಕ್ಕಳ ಭೇದಿ ಮತ್ತು ನಿರ್ಜಲೀಕರಣ: ಜೀವ ರಕ್ಷಕ ORS ಮತ್ತು ಝಿಂಕ್",
                "title_hi": "बच्चों में दस्त और निर्जलीकरण: जीवन रक्षक ओआरएस और जिंक",
                "category": "child_health",
                "summary": "How to treat diarrhea in babies and children using Oral Rehydration Salts (ORS) packet and Zinc syrup to prevent dehydration.",
                "content": """Diarrhea can cause rapid loss of water and salts in young children, leading to dangerous dehydration.

How to Prepare ORS:
1. Mix 1 full packet of ORS into 1 Liter of clean, boiled and cooled drinking water.
2. Mix thoroughly until fully dissolved.
3. Give small sips frequently after every loose stool.
4. Use within 24 hours. Prepare fresh solution every day.

Zinc Supplement:
- Give Zinc tablets/syrup prescribed at the PHC daily for 14 days to rebuild intestinal strength.""",
                "warning_signs": "Sunken eyes, extreme thirst, dry tongue/mouth, no urine output for 6 hours, blood in stool.",
                "when_to_see_doctor": "Visit doctor immediately if child is unable to drink, vomits repeatedly, or shows extreme lethargy.",
                "prevention_tips": "Wash hands with soap before feeding children, boil drinking water, and keep food covered.",
                "icon_name": "Droplets"
            }
        ]

        for art in articles_data:
            HealthArticle.objects.get_or_create(title=art["title"], defaults=art)

        self.stdout.write(self.style.SUCCESS(f"Seeded {len(articles_data)} health articles."))
        self.stdout.write(self.style.SUCCESS("Doctor Kishan seed data completed successfully!"))

