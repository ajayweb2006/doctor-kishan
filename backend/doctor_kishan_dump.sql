BEGIN TRANSACTION;
CREATE TABLE "auth_group" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "name" varchar(150) NOT NULL UNIQUE);
CREATE TABLE "auth_group_permissions" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "group_id" integer NOT NULL REFERENCES "auth_group" ("id") DEFERRABLE INITIALLY DEFERRED, "permission_id" integer NOT NULL REFERENCES "auth_permission" ("id") DEFERRABLE INITIALLY DEFERRED);
CREATE TABLE "auth_permission" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "content_type_id" integer NOT NULL REFERENCES "django_content_type" ("id") DEFERRABLE INITIALLY DEFERRED, "codename" varchar(100) NOT NULL, "name" varchar(255) NOT NULL);
INSERT INTO "auth_permission" VALUES(1,1,'add_logentry','Can add log entry');
INSERT INTO "auth_permission" VALUES(2,1,'change_logentry','Can change log entry');
INSERT INTO "auth_permission" VALUES(3,1,'delete_logentry','Can delete log entry');
INSERT INTO "auth_permission" VALUES(4,1,'view_logentry','Can view log entry');
INSERT INTO "auth_permission" VALUES(5,2,'add_permission','Can add permission');
INSERT INTO "auth_permission" VALUES(6,2,'change_permission','Can change permission');
INSERT INTO "auth_permission" VALUES(7,2,'delete_permission','Can delete permission');
INSERT INTO "auth_permission" VALUES(8,2,'view_permission','Can view permission');
INSERT INTO "auth_permission" VALUES(9,3,'add_group','Can add group');
INSERT INTO "auth_permission" VALUES(10,3,'change_group','Can change group');
INSERT INTO "auth_permission" VALUES(11,3,'delete_group','Can delete group');
INSERT INTO "auth_permission" VALUES(12,3,'view_group','Can view group');
INSERT INTO "auth_permission" VALUES(13,4,'add_contenttype','Can add content type');
INSERT INTO "auth_permission" VALUES(14,4,'change_contenttype','Can change content type');
INSERT INTO "auth_permission" VALUES(15,4,'delete_contenttype','Can delete content type');
INSERT INTO "auth_permission" VALUES(16,4,'view_contenttype','Can view content type');
INSERT INTO "auth_permission" VALUES(17,5,'add_session','Can add session');
INSERT INTO "auth_permission" VALUES(18,5,'change_session','Can change session');
INSERT INTO "auth_permission" VALUES(19,5,'delete_session','Can delete session');
INSERT INTO "auth_permission" VALUES(20,5,'view_session','Can view session');
INSERT INTO "auth_permission" VALUES(21,6,'add_user','Can add user');
INSERT INTO "auth_permission" VALUES(22,6,'change_user','Can change user');
INSERT INTO "auth_permission" VALUES(23,6,'delete_user','Can delete user');
INSERT INTO "auth_permission" VALUES(24,6,'view_user','Can view user');
INSERT INTO "auth_permission" VALUES(25,7,'add_healthcarefacility','Can add healthcare facility');
INSERT INTO "auth_permission" VALUES(26,7,'change_healthcarefacility','Can change healthcare facility');
INSERT INTO "auth_permission" VALUES(27,7,'delete_healthcarefacility','Can delete healthcare facility');
INSERT INTO "auth_permission" VALUES(28,7,'view_healthcarefacility','Can view healthcare facility');
INSERT INTO "auth_permission" VALUES(29,8,'add_healthguidance','Can add health guidance');
INSERT INTO "auth_permission" VALUES(30,8,'change_healthguidance','Can change health guidance');
INSERT INTO "auth_permission" VALUES(31,8,'delete_healthguidance','Can delete health guidance');
INSERT INTO "auth_permission" VALUES(32,8,'view_healthguidance','Can view health guidance');
INSERT INTO "auth_permission" VALUES(33,9,'add_symptom','Can add symptom');
INSERT INTO "auth_permission" VALUES(34,9,'change_symptom','Can change symptom');
INSERT INTO "auth_permission" VALUES(35,9,'delete_symptom','Can delete symptom');
INSERT INTO "auth_permission" VALUES(36,9,'view_symptom','Can view symptom');
INSERT INTO "auth_permission" VALUES(37,10,'add_symptomcheckhistory','Can add symptom check history');
INSERT INTO "auth_permission" VALUES(38,10,'change_symptomcheckhistory','Can change symptom check history');
INSERT INTO "auth_permission" VALUES(39,10,'delete_symptomcheckhistory','Can delete symptom check history');
INSERT INTO "auth_permission" VALUES(40,10,'view_symptomcheckhistory','Can view symptom check history');
INSERT INTO "auth_permission" VALUES(41,11,'add_symptomguidancemapping','Can add symptom guidance mapping');
INSERT INTO "auth_permission" VALUES(42,11,'change_symptomguidancemapping','Can change symptom guidance mapping');
INSERT INTO "auth_permission" VALUES(43,11,'delete_symptomguidancemapping','Can delete symptom guidance mapping');
INSERT INTO "auth_permission" VALUES(44,11,'view_symptomguidancemapping','Can view symptom guidance mapping');
INSERT INTO "auth_permission" VALUES(45,12,'add_emergencycontact','Can add emergency contact');
INSERT INTO "auth_permission" VALUES(46,12,'change_emergencycontact','Can change emergency contact');
INSERT INTO "auth_permission" VALUES(47,12,'delete_emergencycontact','Can delete emergency contact');
INSERT INTO "auth_permission" VALUES(48,12,'view_emergencycontact','Can view emergency contact');
INSERT INTO "auth_permission" VALUES(49,13,'add_healtharticle','Can add health article');
INSERT INTO "auth_permission" VALUES(50,13,'change_healtharticle','Can change health article');
INSERT INTO "auth_permission" VALUES(51,13,'delete_healtharticle','Can delete health article');
INSERT INTO "auth_permission" VALUES(52,13,'view_healtharticle','Can view health article');
CREATE TABLE "django_admin_log" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "object_id" text NULL, "object_repr" varchar(200) NOT NULL, "action_flag" smallint unsigned NOT NULL CHECK ("action_flag" >= 0), "change_message" text NOT NULL, "content_type_id" integer NULL REFERENCES "django_content_type" ("id") DEFERRABLE INITIALLY DEFERRED, "user_id" bigint NOT NULL REFERENCES "users_user" ("id") DEFERRABLE INITIALLY DEFERRED, "action_time" datetime NOT NULL);
CREATE TABLE "django_content_type" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "app_label" varchar(100) NOT NULL, "model" varchar(100) NOT NULL);
INSERT INTO "django_content_type" VALUES(1,'admin','logentry');
INSERT INTO "django_content_type" VALUES(2,'auth','permission');
INSERT INTO "django_content_type" VALUES(3,'auth','group');
INSERT INTO "django_content_type" VALUES(4,'contenttypes','contenttype');
INSERT INTO "django_content_type" VALUES(5,'sessions','session');
INSERT INTO "django_content_type" VALUES(6,'users','user');
INSERT INTO "django_content_type" VALUES(7,'facilities','healthcarefacility');
INSERT INTO "django_content_type" VALUES(8,'symptoms','healthguidance');
INSERT INTO "django_content_type" VALUES(9,'symptoms','symptom');
INSERT INTO "django_content_type" VALUES(10,'symptoms','symptomcheckhistory');
INSERT INTO "django_content_type" VALUES(11,'symptoms','symptomguidancemapping');
INSERT INTO "django_content_type" VALUES(12,'emergency','emergencycontact');
INSERT INTO "django_content_type" VALUES(13,'health_info','healtharticle');
CREATE TABLE "django_migrations" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "app" varchar(255) NOT NULL, "name" varchar(255) NOT NULL, "applied" datetime NOT NULL);
INSERT INTO "django_migrations" VALUES(1,'contenttypes','0001_initial','2026-08-15 16:13:55.938120');
INSERT INTO "django_migrations" VALUES(2,'contenttypes','0002_remove_content_type_name','2026-08-15 16:13:55.951318');
INSERT INTO "django_migrations" VALUES(3,'auth','0001_initial','2026-08-15 16:13:55.973077');
INSERT INTO "django_migrations" VALUES(4,'auth','0002_alter_permission_name_max_length','2026-08-15 16:13:55.990028');
INSERT INTO "django_migrations" VALUES(5,'auth','0003_alter_user_email_max_length','2026-08-15 16:13:56.006560');
INSERT INTO "django_migrations" VALUES(6,'auth','0004_alter_user_username_opts','2026-08-15 16:13:56.018359');
INSERT INTO "django_migrations" VALUES(7,'auth','0005_alter_user_last_login_null','2026-08-15 16:13:56.031144');
INSERT INTO "django_migrations" VALUES(8,'auth','0006_require_contenttypes_0002','2026-08-15 16:13:56.038493');
INSERT INTO "django_migrations" VALUES(9,'auth','0007_alter_validators_add_error_messages','2026-08-15 16:13:56.051491');
INSERT INTO "django_migrations" VALUES(10,'auth','0008_alter_user_username_max_length','2026-08-15 16:13:56.065028');
INSERT INTO "django_migrations" VALUES(11,'auth','0009_alter_user_last_name_max_length','2026-08-15 16:13:56.078364');
INSERT INTO "django_migrations" VALUES(12,'auth','0010_alter_group_name_max_length','2026-08-15 16:13:56.092540');
INSERT INTO "django_migrations" VALUES(13,'auth','0011_update_proxy_permissions','2026-08-15 16:13:56.102261');
INSERT INTO "django_migrations" VALUES(14,'auth','0012_alter_user_first_name_max_length','2026-08-15 16:13:56.115455');
INSERT INTO "django_migrations" VALUES(15,'users','0001_initial','2026-08-15 16:13:56.139804');
INSERT INTO "django_migrations" VALUES(16,'admin','0001_initial','2026-08-15 16:13:56.160578');
INSERT INTO "django_migrations" VALUES(17,'admin','0002_logentry_remove_auto_add','2026-08-15 16:13:56.182282');
INSERT INTO "django_migrations" VALUES(18,'admin','0003_logentry_add_action_flag_choices','2026-08-15 16:13:56.196557');
INSERT INTO "django_migrations" VALUES(19,'emergency','0001_initial','2026-08-15 16:13:56.208964');
INSERT INTO "django_migrations" VALUES(20,'facilities','0001_initial','2026-08-15 16:13:56.225533');
INSERT INTO "django_migrations" VALUES(21,'facilities','0002_initial','2026-08-15 16:13:56.271630');
INSERT INTO "django_migrations" VALUES(22,'health_info','0001_initial','2026-08-15 16:13:56.281941');
INSERT INTO "django_migrations" VALUES(23,'sessions','0001_initial','2026-08-15 16:13:56.296892');
INSERT INTO "django_migrations" VALUES(24,'symptoms','0001_initial','2026-08-15 16:13:56.316968');
INSERT INTO "django_migrations" VALUES(25,'symptoms','0002_initial','2026-08-15 16:13:56.350219');
CREATE TABLE "django_session" ("session_key" varchar(40) NOT NULL PRIMARY KEY, "session_data" text NOT NULL, "expire_date" datetime NOT NULL);
CREATE TABLE "emergency_emergencycontact" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "title" varchar(150) NOT NULL, "title_kn" varchar(150) NULL, "title_hi" varchar(150) NULL, "number" varchar(30) NOT NULL, "category" varchar(50) NOT NULL, "description" text NULL, "district" varchar(100) NOT NULL, "state" varchar(100) NOT NULL, "active" bool NOT NULL);
INSERT INTO "emergency_emergencycontact" VALUES(1,'108 National Ambulance Service','108 ಉಚಿತ ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ','108 नि:शुल्क एम्बुलेंस सेवा','108','ambulance','Toll-free 24x7 emergency medical response & ambulance transport across Karnataka and India.','All Districts','Karnataka',1);
INSERT INTO "emergency_emergencycontact" VALUES(2,'104 State Health Advice Helpline','104 ಆರೋಗ್ಯ ಮಾಹಿತಿ ಸಹಾಯವಾಣಿ','104 स्वास्थ्य सलाह हेल्पलाइन','104','helpline','24x7 free medical guidance, doctor advice, and psychological counseling for rural citizens.','All Districts','Karnataka',1);
INSERT INTO "emergency_emergencycontact" VALUES(3,'102 Janani Shishu Suraksha (Mother-Child)','102 ತಾಯಿ-ಮಗು ಉಚಿತ ವಾಹನ ಸೇವೆ','102 जननी शिशु सुरक्षा सेवा','102','ambulance','Dedicated free transport for pregnant mothers and newborns to government hospitals.','All Districts','Karnataka',1);
INSERT INTO "emergency_emergencycontact" VALUES(4,'112 Emergency Response System','112 ಏಕೀಕೃತ ತುರ್ತು ಸಹಾಯವಾಣಿ','112 एकीकृत आपातकालीन प्रतिक्रिया','112','police','Single unified emergency number for Police, Fire, and Ambulance.','All Districts','Karnataka',1);
INSERT INTO "emergency_emergencycontact" VALUES(5,'Mandya District Hospital Emergency Desk','ಮಂಡ್ಯ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ ತುರ್ತು ವಿಭಾಗ','मंड्या जिला अस्पताल आपातकालीन','08232-224025','hospital','Mandya District Hospital casualty and ICU emergency helpline.','Mandya','Karnataka',1);
INSERT INTO "emergency_emergencycontact" VALUES(6,'Hassan District Hospital Casualty','ಹಾಸನ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ ತುರ್ತು ಘಟಕ','हासन जिला अस्पताल कैजुअल्टी','08172-268452','hospital','Hassan Casualty trauma hotline.','Hassan','Karnataka',1);
CREATE TABLE "facilities_healthcarefacility" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "name" varchar(200) NOT NULL, "facility_type" varchar(50) NOT NULL, "description" text NULL, "address" text NOT NULL, "village" varchar(100) NULL, "town" varchar(100) NULL, "district" varchar(100) NOT NULL, "state" varchar(100) NOT NULL, "pincode" varchar(10) NOT NULL, "latitude" real NULL, "longitude" real NULL, "phone" varchar(20) NOT NULL, "emergency_phone" varchar(20) NULL, "opening_time" varchar(50) NOT NULL, "closing_time" varchar(50) NOT NULL, "emergency_available" bool NOT NULL, "services" text NOT NULL, "verified" bool NOT NULL, "created_at" datetime NOT NULL, "updated_at" datetime NOT NULL, "provider_id" bigint NULL REFERENCES "users_user" ("id") DEFERRABLE INITIALLY DEFERRED);
INSERT INTO "facilities_healthcarefacility" VALUES(1,'Mandya District Government Hospital','hospital','300-bed government multi-specialty hospital with 24x7 emergency room, blood bank, maternity ward, and intensive care.','M.G. Road, District Hospital Campus, Mandya','Mandya Town','Mandya','Mandya','Karnataka','571401',12.5234,76.8967,'08232-224025','108','24 Hours Open','24 Hours Open',1,'24x7 Emergency, ICU, Maternity Care, Dialysis, Surgery, X-Ray & Ultrasound, Free OPD',1,'2026-08-15 16:14:16.865603','2026-08-15 16:14:16.865603',NULL);
INSERT INTO "facilities_healthcarefacility" VALUES(2,'Koppa Primary Health Centre (PHC)','govt_health_center','Government primary health center providing free consultation, vaccination, prenatal checkups, and basic lab tests.','Main Road, Koppa Gram Panchayat','Koppa','Maddur','Mandya','Karnataka','571425',12.5842,77.0421,'08232-278100','08232-278100','08:30 AM','04:30 PM',1,'General Consultation, Immunization, Maternal Health, Free Essential Medicines, Malaria & Fever Test',1,'2026-08-15 16:14:16.872596','2026-08-15 16:14:16.872596',NULL);
INSERT INTO "facilities_healthcarefacility" VALUES(3,'Janata Jan Aushadhi Kendriya Pharmacy','pharmacy','Government subsidized generic medicine pharmacy offering high quality medicines at 50%-80% low cost.','Near Bus Stand, Maddur Main Road','Maddur Town','Maddur','Mandya','Karnataka','571428',12.5891,77.0456,'9845198451','','08:00 AM','09:30 PM',0,'Generic Medicines, ORS, Syrups, BP & Blood Sugar Test Strips, First Aid Supplies',1,'2026-08-15 16:14:16.880414','2026-08-15 16:14:16.880414',NULL);
INSERT INTO "facilities_healthcarefacility" VALUES(4,'Sanjeevini Rural Clinic & Diagnostic Lab','clinic','Private rural doctor clinic specializing in general medicine, fever diagnosis, ECG, and blood sampling.','Church Extension Road, Channarayapatna','Channarayapatna','Channarayapatna','Hassan','Karnataka','573116',12.9024,76.3912,'08176-252100','9900112233','09:00 AM','08:00 PM',1,'Doctor OPD, Blood & Urine Testing, ECG, Nebulizer, Wound Dressing, IV Fluids',1,'2026-08-15 16:14:16.886426','2026-08-15 16:14:33.907232',3);
INSERT INTO "facilities_healthcarefacility" VALUES(5,'Community Health Centre (CHC) Channapatna','govt_health_center','100-bed government Community Health Centre equipped with surgeon, pediatrician, gynecologist, and emergency care.','BM Road, Channapatna','Channapatna Town','Channapatna','Ramanagara','Karnataka','562160',12.6511,77.2089,'080-27251234','108','24 Hours Open','24 Hours Open',1,'Emergency Casualty, Child Delivery Ward, Pediatric Care, X-Ray, Free Medicine Counter',1,'2026-08-15 16:14:16.898616','2026-08-15 16:14:16.898616',NULL);
INSERT INTO "facilities_healthcarefacility" VALUES(6,'Sri Lakshmi Diagnostic & Blood Testing Center','diagnostic','Modern diagnostic center providing fast automated blood tests, urine profile, dengue NS1, and typhoid fever tests.','Opposite Taluk Office, Malavalli','Malavalli Town','Malavalli','Mandya','Karnataka','571430',12.3855,77.0544,'08231-242555','','07:00 AM','08:00 PM',0,'Complete Blood Count (CBC), Dengue & Malaria Test, Blood Sugar (HbA1c), Thyroid, Urine Analysis',1,'2026-08-15 16:14:16.905990','2026-08-15 16:14:16.905990',NULL);
INSERT INTO "facilities_healthcarefacility" VALUES(7,'KR Hospital & Medical College','hospital','Major tertiary care government hospital attached to Mysore Medical College.','Sayyaji Rao Road, Visveswaraya Circle, Mysuru','Mysuru City','Mysuru','Mysuru','Karnataka','570001',12.3106,76.6496,'0821-2420800','0821-2420800','24 Hours Open','24 Hours Open',1,'Trauma Care, Cardiology, Surgery, Orthopedics, Pediatrics, Radiology, CT Scan',1,'2026-08-15 16:14:16.913105','2026-08-15 16:14:16.913105',NULL);
INSERT INTO "facilities_healthcarefacility" VALUES(8,'Manoj','diagnostic','','M.G Road,Bangaluru','','Katruguppe','bengaluru','Karnataka','560010',12.5234,76.8967,'8217560429','9900852634','08:00 AM','08:00 PM',1,'Doctor OPD, Emergency, Lab Tests',1,'2026-08-15 16:34:47.016022','2026-08-15 16:44:29.997639',3);
CREATE TABLE "health_info_healtharticle" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "title" varchar(200) NOT NULL, "title_kn" varchar(200) NULL, "title_hi" varchar(200) NULL, "category" varchar(50) NOT NULL, "summary" text NOT NULL, "content" text NOT NULL, "warning_signs" text NULL, "when_to_see_doctor" text NULL, "prevention_tips" text NULL, "icon_name" varchar(50) NOT NULL, "created_at" datetime NOT NULL);
INSERT INTO "health_info_healtharticle" VALUES(1,'Fever Management in Villages: Safe Steps & Warning Signs','ಹಳ್ಳಿಗಳಲ್ಲಿ ಜ್ವರದ ನಿರ್ವಹಣೆ: ಸುರಕ್ಷಿತ ಕ್ರಮಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು','गांवों में बुखार का प्रबंधन: सुरक्षित कदम और चेतावनी के संकेत','fever','Learn how to manage mild fever safely at home using clean water sponge, ORS, and rest, and when to visit the Primary Health Centre (PHC).','Fever is the body''s natural response to fighting infections such as viral flu, seasonal cold, or dengue.

Key Home Steps:
1. Drink plenty of safe, boiled water, rice water, or ORS solution to prevent dehydration.
2. Wipe forehead, neck, and arms with a cloth soaked in lukewarm water (lukewarm sponging). Never use ice cold water.
3. Wear light, breathable cotton clothes.
4. Get plenty of rest in a cool, clean room.

When to See a Doctor Immediately:
- Fever stays above 102°F or lasts more than 3 days.
- Accompanied by severe headache, neck stiffness, severe vomiting, or red spots on skin.
- Child or elderly person becomes unusually sleepy or unresponsive.','Fever > 102°F, persistent vomiting, severe throat or chest pain, skin rash.','Visit the nearest PHC if fever continues past 48 hours or if accompanied by severe shivering or body pain.','Wash hands with soap before meals, drink boiled water, keep surroundings clean to avoid mosquitoes.','Thermometer','2026-08-15 16:14:16.920000');
INSERT INTO "health_info_healtharticle" VALUES(2,'Maternal Care During Pregnancy: Essential Nutrition & Tests','ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ತಾಯಿಯ ಆರೈಕೆ: ಪೌಷ್ಟಿಕ ಆಹಾರ ಮತ್ತು ಪರೀಕ್ಷೆಗಳು','गर्भावस्था के दौरान मातृ देखभाल: आवश्यक पोषण और परीक्षण','maternal_health','Guide for pregnant mothers on free ANC checkups, iron-folic acid tablets, nutritious local foods, and emergency delivery planning.','A healthy mother ensures a healthy baby. Every pregnant woman in rural areas should register at the nearest Anganwadi or PHC under the Mother-Child Tracking System.

Important Steps:
1. Schedule at least 4 Antenatal Checkups (ANC) during pregnancy.
2. Consume iron and folic acid tablets provided free at PHCs to prevent anemia.
3. Eat green leafy vegetables (spinach, drumstick leaves), ragi, lentils, milk, and seasonal fruits.
4. Receive Tetanus Toxoid (TT) vaccinations on time.
5. Plan hospital delivery using 102 Janani Shishu Suraksha vehicles.','Swelling in feet/face, severe headache, blurred vision, vaginal bleeding, reduced baby movements.','Seek emergency care immediately if any bleeding, severe stomach cramps, or high blood pressure occurs.','Avoid heavy physical lifting, stay hydrated, and take prescribed prenatal iron supplements.','Heart','2026-08-15 16:14:16.926350');
INSERT INTO "health_info_healtharticle" VALUES(3,'First Aid for Snakes & Insect Bites in Rural Farms','ಗದ್ದೆ ಮತ್ತು ಹೊಲಗಳಲ್ಲಿ ಹಾವು ಹಾಗೂ ಕೀಟ ಕಡಿತಕ್ಕೆ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ','ग्रामीण खेतों में सांप और कीड़े के काटने का प्राथमिक उपचार','first_aid','Crucial first aid do''s and don''ts for snakebites and insect stings in farm fields.','Snakebites require immediate transport to a government hospital equipped with Anti-Snake Venom (ASV).

Immediate DO''s:
1. Keep the victim calm and still. Movement spreads venom faster.
2. Immobilize the bitten limb using a wooden splint or cloth bandage gently.
3. Transport immediately to the nearest District Hospital or PHC in a vehicle.
4. Call 108 Ambulance right away.

DON''Ts (Danger Mistakes):
- Do NOT cut the bite wound with blades or try to suck out venom.
- Do NOT tie tight tourniquets (tight strings) as it can cause limb gangrene.
- Do NOT waste time going to unverified faith healers or quacks.','Fang marks, severe pain, swelling, difficulty breathing, slurred speech, drooping eyelids.','IMMEDIATE EMERGENCY: Go straight to hospital with Anti-Snake Venom (ASV).','Wear high rubber boots and carry a flashlight when walking near fields or tall grass at night.','ShieldAlert','2026-08-15 16:14:16.933047');
INSERT INTO "health_info_healtharticle" VALUES(4,'Child Diarrhea & Dehydration: The Life-Saving ORS & Zinc','ಮಕ್ಕಳ ಭೇದಿ ಮತ್ತು ನಿರ್ಜಲೀಕರಣ: ಜೀವ ರಕ್ಷಕ ORS ಮತ್ತು ಝಿಂಕ್','बच्चों में दस्त और निर्जलीकरण: जीवन रक्षक ओआरएस और जिंक','child_health','How to treat diarrhea in babies and children using Oral Rehydration Salts (ORS) packet and Zinc syrup to prevent dehydration.','Diarrhea can cause rapid loss of water and salts in young children, leading to dangerous dehydration.

How to Prepare ORS:
1. Mix 1 full packet of ORS into 1 Liter of clean, boiled and cooled drinking water.
2. Mix thoroughly until fully dissolved.
3. Give small sips frequently after every loose stool.
4. Use within 24 hours. Prepare fresh solution every day.

Zinc Supplement:
- Give Zinc tablets/syrup prescribed at the PHC daily for 14 days to rebuild intestinal strength.','Sunken eyes, extreme thirst, dry tongue/mouth, no urine output for 6 hours, blood in stool.','Visit doctor immediately if child is unable to drink, vomits repeatedly, or shows extreme lethargy.','Wash hands with soap before feeding children, boil drinking water, and keep food covered.','Droplets','2026-08-15 16:14:16.940040');
DELETE FROM "sqlite_sequence";
INSERT INTO "sqlite_sequence" VALUES('django_migrations',25);
INSERT INTO "sqlite_sequence" VALUES('django_content_type',13);
INSERT INTO "sqlite_sequence" VALUES('auth_permission',52);
INSERT INTO "sqlite_sequence" VALUES('auth_group',0);
INSERT INTO "sqlite_sequence" VALUES('django_admin_log',0);
INSERT INTO "sqlite_sequence" VALUES('symptoms_symptomguidancemapping',0);
INSERT INTO "sqlite_sequence" VALUES('users_user',3);
INSERT INTO "sqlite_sequence" VALUES('symptoms_symptom',14);
INSERT INTO "sqlite_sequence" VALUES('emergency_emergencycontact',6);
INSERT INTO "sqlite_sequence" VALUES('facilities_healthcarefacility',8);
INSERT INTO "sqlite_sequence" VALUES('health_info_healtharticle',4);
INSERT INTO "sqlite_sequence" VALUES('symptoms_symptomcheckhistory',1);
CREATE TABLE "symptoms_healthguidance" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "title" varchar(200) NOT NULL, "title_kn" varchar(200) NULL, "title_hi" varchar(200) NULL, "description" text NOT NULL, "recommended_action" varchar(50) NOT NULL, "warning_signs" text NOT NULL, "disclaimer" text NOT NULL);
CREATE TABLE "symptoms_symptom" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "name" varchar(100) NOT NULL UNIQUE, "name_kn" varchar(100) NULL, "name_hi" varchar(100) NULL, "description" text NULL, "category" varchar(50) NOT NULL, "severity_level" integer NOT NULL, "icon_name" varchar(50) NOT NULL);
INSERT INTO "symptoms_symptom" VALUES(1,'Fever','ಜ್ವರ','बुखार',NULL,'Infection',2,'Thermometer');
INSERT INTO "symptoms_symptom" VALUES(2,'Cough','ಕೆಮ್ಮು','खांसी',NULL,'Respiratory',1,'Wind');
INSERT INTO "symptoms_symptom" VALUES(3,'Cold','ನೆಗಡಿ','सर्दी',NULL,'Respiratory',1,'Snowflake');
INSERT INTO "symptoms_symptom" VALUES(4,'Headache','ತಲೆನೋವು','सिरदर्द',NULL,'General',1,'Brain');
INSERT INTO "symptoms_symptom" VALUES(5,'Stomach Pain','ಹೊಟ್ಟೆ ನೋವು','पेट दर्द',NULL,'Digestive',2,'Activity');
INSERT INTO "symptoms_symptom" VALUES(6,'Vomiting','ವಾಂತಿ','उल्टी',NULL,'Digestive',2,'AlertCircle');
INSERT INTO "symptoms_symptom" VALUES(7,'Diarrhea','ಭೇದಿ','दस्त',NULL,'Digestive',2,'Droplets');
INSERT INTO "symptoms_symptom" VALUES(8,'Body Pain','ಮೈ ಕೈ ನೋವು','शरीर में दर्द',NULL,'General',1,'UserCheck');
INSERT INTO "symptoms_symptom" VALUES(9,'Sore Throat','ಗಂಟಲು ನೋವು','गले में खराश',NULL,'Respiratory',1,'MicOff');
INSERT INTO "symptoms_symptom" VALUES(10,'Breathing Difficulty','ಉಸಿರಾಟದ ತೊಂದರೆ','सांस लेने में तकलीफ',NULL,'Respiratory',3,'ShieldAlert');
INSERT INTO "symptoms_symptom" VALUES(11,'Chest Pain','ಎದೆ ನೋವು','छाती में दर्द',NULL,'Cardiac',3,'HeartPulse');
INSERT INTO "symptoms_symptom" VALUES(12,'Dizziness','ತಲೆಸುತ್ತು','चक्कर आना',NULL,'Neurological',2,'Compass');
INSERT INTO "symptoms_symptom" VALUES(13,'Skin Problems','ಚರ್ಮದ ಸಮಸ್ಯೆಗಳು','त्वचा की समस्याएं',NULL,'Dermatology',1,'Sparkles');
INSERT INTO "symptoms_symptom" VALUES(14,'Unconsciousness','ಮೂರ್ಛೆ ತಪ್ಪುವುದು','बेहोशी',NULL,'Emergency',3,'ZapOff');
CREATE TABLE "symptoms_symptomcheckhistory" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "symptoms_selected" text NOT NULL CHECK ((JSON_VALID("symptoms_selected") OR "symptoms_selected" IS NULL)), "followup_inputs" text NULL CHECK ((JSON_VALID("followup_inputs") OR "followup_inputs" IS NULL)), "risk_level" varchar(50) NOT NULL, "guidance_title" varchar(200) NOT NULL, "guidance_summary" text NOT NULL, "recommended_action" text NOT NULL, "created_at" datetime NOT NULL, "user_id" bigint NULL REFERENCES "users_user" ("id") DEFERRABLE INITIALLY DEFERRED);
INSERT INTO "symptoms_symptomcheckhistory" VALUES(1,'["Breathing Difficulty", "Sore Throat"]','{"age_group": "adult", "duration": "1_3_days", "severity": "moderate", "temperature": "mild_fever", "is_pregnant": false}','EMERGENCY','🚨 Emergency Care Required','You reported critical symptom(s): Breathing Difficulty. These symptoms may indicate an urgent emergency.','Go immediately to the nearest hospital emergency room or call 108 Ambulance immediately.','2026-08-15 16:28:06.761088',2);
CREATE TABLE "symptoms_symptomguidancemapping" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "guidance_id" bigint NOT NULL REFERENCES "symptoms_healthguidance" ("id") DEFERRABLE INITIALLY DEFERRED, "symptom_id" bigint NOT NULL REFERENCES "symptoms_symptom" ("id") DEFERRABLE INITIALLY DEFERRED);
CREATE TABLE "users_user" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "password" varchar(128) NOT NULL, "last_login" datetime NULL, "is_superuser" bool NOT NULL, "username" varchar(150) NOT NULL UNIQUE, "first_name" varchar(150) NOT NULL, "last_name" varchar(150) NOT NULL, "email" varchar(254) NOT NULL, "is_staff" bool NOT NULL, "is_active" bool NOT NULL, "date_joined" datetime NOT NULL, "role" varchar(20) NOT NULL, "mobile_number" varchar(15) NULL, "village_town" varchar(100) NULL, "district" varchar(100) NULL, "state" varchar(100) NOT NULL, "preferred_language" varchar(10) NOT NULL);
INSERT INTO "users_user" VALUES(1,'pbkdf2_sha256$720000$bUiUNfLQSLjGxUOBwHsr6b$r1bQFY7zX1oMEe0zNfmjbYCVDjeHp07L8dHp9jSvI6A=',NULL,1,'admin@dokishan.com','System','Admin','admin@dokishan.com',1,1,'2026-08-15 16:14:15.778076','admin','9876543210','Mandya Town','Mandya','Karnataka','en');
INSERT INTO "users_user" VALUES(2,'pbkdf2_sha256$720000$n2SkLHwO2WVi5QFZhrOyM5$AVumQfBFgoQbM0XD5oc5Zlc+5/G1lkPDkZCLvGjPeeE=',NULL,0,'patient@dokishan.com','Ramesh','Gowda','patient@dokishan.com',0,1,'2026-08-15 16:14:16.093110','patient','9845012345','Koppa Village','Mandya','Karnataka','kn');
INSERT INTO "users_user" VALUES(3,'pbkdf2_sha256$720000$n0f5UIzGBf84jevUCchl9S$cpnDkksg0ilq3MAbPeJscBI/9+S7dk0I5nWvKKBUKsI=',NULL,0,'provider@dokishan.com','Dr. Suresh','Kumar','provider@dokishan.com',0,1,'2026-08-15 16:14:16.408836','provider','9900112233','Channarayapatna','Hassan','Karnataka','en');
CREATE TABLE "users_user_groups" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "user_id" bigint NOT NULL REFERENCES "users_user" ("id") DEFERRABLE INITIALLY DEFERRED, "group_id" integer NOT NULL REFERENCES "auth_group" ("id") DEFERRABLE INITIALLY DEFERRED);
CREATE TABLE "users_user_user_permissions" ("id" integer NOT NULL PRIMARY KEY AUTOINCREMENT, "user_id" bigint NOT NULL REFERENCES "users_user" ("id") DEFERRABLE INITIALLY DEFERRED, "permission_id" integer NOT NULL REFERENCES "auth_permission" ("id") DEFERRABLE INITIALLY DEFERRED);
CREATE UNIQUE INDEX "django_content_type_app_label_model_76bd3d3b_uniq" ON "django_content_type" ("app_label", "model");
CREATE UNIQUE INDEX "auth_group_permissions_group_id_permission_id_0cd325b0_uniq" ON "auth_group_permissions" ("group_id", "permission_id");
CREATE INDEX "auth_group_permissions_group_id_b120cbf9" ON "auth_group_permissions" ("group_id");
CREATE INDEX "auth_group_permissions_permission_id_84c5c92e" ON "auth_group_permissions" ("permission_id");
CREATE UNIQUE INDEX "auth_permission_content_type_id_codename_01ab375a_uniq" ON "auth_permission" ("content_type_id", "codename");
CREATE INDEX "auth_permission_content_type_id_2f476e4b" ON "auth_permission" ("content_type_id");
CREATE UNIQUE INDEX "users_user_groups_user_id_group_id_b88eab82_uniq" ON "users_user_groups" ("user_id", "group_id");
CREATE INDEX "users_user_groups_user_id_5f6f5a90" ON "users_user_groups" ("user_id");
CREATE INDEX "users_user_groups_group_id_9afc8d0e" ON "users_user_groups" ("group_id");
CREATE UNIQUE INDEX "users_user_user_permissions_user_id_permission_id_43338c45_uniq" ON "users_user_user_permissions" ("user_id", "permission_id");
CREATE INDEX "users_user_user_permissions_user_id_20aca447" ON "users_user_user_permissions" ("user_id");
CREATE INDEX "users_user_user_permissions_permission_id_0b93982e" ON "users_user_user_permissions" ("permission_id");
CREATE INDEX "django_admin_log_content_type_id_c4bce8eb" ON "django_admin_log" ("content_type_id");
CREATE INDEX "django_admin_log_user_id_c564eba6" ON "django_admin_log" ("user_id");
CREATE INDEX "facilities_healthcarefacility_district_fa952769" ON "facilities_healthcarefacility" ("district");
CREATE INDEX "facilities_healthcarefacility_pincode_487d7082" ON "facilities_healthcarefacility" ("pincode");
CREATE INDEX "facilities_healthcarefacility_latitude_45f5db9c" ON "facilities_healthcarefacility" ("latitude");
CREATE INDEX "facilities_healthcarefacility_longitude_a9ae6eb1" ON "facilities_healthcarefacility" ("longitude");
CREATE INDEX "facilities_healthcarefacility_verified_b7b49974" ON "facilities_healthcarefacility" ("verified");
CREATE INDEX "facilities__facilit_a18e8b_idx" ON "facilities_healthcarefacility" ("facility_type", "district");
CREATE INDEX "facilities__pincode_50cfa5_idx" ON "facilities_healthcarefacility" ("pincode");
CREATE INDEX "facilities__latitud_edf648_idx" ON "facilities_healthcarefacility" ("latitude", "longitude");
CREATE INDEX "facilities_healthcarefacility_provider_id_345bfe04" ON "facilities_healthcarefacility" ("provider_id");
CREATE INDEX "django_session_expire_date_a5c62663" ON "django_session" ("expire_date");
CREATE INDEX "symptoms_symptomcheckhistory_user_id_574c2f33" ON "symptoms_symptomcheckhistory" ("user_id");
CREATE INDEX "symptoms_symptomguidancemapping_guidance_id_2aa39a1b" ON "symptoms_symptomguidancemapping" ("guidance_id");
CREATE INDEX "symptoms_symptomguidancemapping_symptom_id_a1f73661" ON "symptoms_symptomguidancemapping" ("symptom_id");
CREATE UNIQUE INDEX "symptoms_symptomguidancemapping_symptom_id_guidance_id_598ba6cc_uniq" ON "symptoms_symptomguidancemapping" ("symptom_id", "guidance_id");
COMMIT;
