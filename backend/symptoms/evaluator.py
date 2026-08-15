from .models import Symptom, HealthGuidance, SymptomGuidanceMapping

EMERGENCY_SYMPTOMS = {
    'Chest Pain', 'Breathing Difficulty', 'Unconsciousness',
    'Severe Bleeding', 'Seizure', 'Suspected Stroke'
}

def evaluate_symptoms(symptom_names, followup_data=None):
    followup = followup_data or {}
    age_group = followup.get('age_group', 'adult') # infant, child, adult, elderly
    duration = followup.get('duration', '1_3_days') # 1_day, 1_3_days, 4_7_days, over_1_week
    severity = followup.get('severity', 'moderate') # mild, moderate, severe
    temperature = followup.get('temperature', 'normal') # normal, mild_fever, high_fever
    is_pregnant = followup.get('is_pregnant', False)

    selected_set = set(symptom_names)
    
    # 1. Check for Emergency Red Flags
    red_flags = selected_set.intersection(EMERGENCY_SYMPTOMS)
    if red_flags or severity == 'severe' or temperature == 'high_fever':
        if red_flags:
            flag_str = ", ".join(red_flags)
            summary = f"You reported critical symptom(s): {flag_str}. These symptoms may indicate an urgent emergency."
        elif severity == 'severe':
            summary = "You reported severe intensity of symptoms requiring immediate emergency medical evaluation."
        else:
            summary = "High temperature / fever with severe systemic distress detected."

        return {
            "risk_level": "EMERGENCY",
            "title": "🚨 Emergency Care Required",
            "title_kn": "🚨 ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು ಅಗತ್ಯವಿದೆ",
            "title_hi": "🚨 आपातकालीन चिकित्सा देखभाल की आवश्यकता है",
            "summary": summary,
            "recommended_action": "Go immediately to the nearest hospital emergency room or call 108 Ambulance immediately.",
            "warning_signs": [
                "Chest pain or feeling heavy pressure in the chest",
                "Severe difficulty breathing or shortness of breath",
                "Fainting, confusion, or loss of consciousness",
                "Uncontrollable bleeding or severe injury",
                "Sudden weakness on one side of the face or arm"
            ],
            "self_care_tips": [],
            "disclaimer": "Doctor Kishan guidance is for assistance only. Do not delay emergency medical treatment."
        }

    # 2. Check for Doctor Visit Recommendation
    is_vulnerable = age_group in ['infant', 'elderly'] or is_pregnant
    is_prolonged = duration in ['4_7_days', 'over_1_week']
    has_fever_or_pain = 'Fever' in selected_set or 'Stomach Pain' in selected_set or 'Vomiting' in selected_set

    if is_vulnerable or is_prolonged or has_fever_or_pain or severity == 'moderate':
        reasons = []
        if is_vulnerable:
            reasons.append(f"Special care advised for {age_group} / pregnant individual")
        if is_prolonged:
            reasons.append("Symptoms persisting for over 3 days")
        if 'Fever' in selected_set:
            reasons.append("Fever present requiring evaluation")

        reason_text = "; ".join(reasons) if reasons else "Symptoms require professional physical examination."

        return {
            "risk_level": "DOCTOR_VISIT",
            "title": "🩺 Doctor Visit Recommended",
            "title_kn": "🩺 ವೈದ್ಯರ ಭೇಟಿ ಸೂಕ್ತ",
            "title_hi": "🩺 डॉक्टर की सलाह लें",
            "summary": f"Your symptoms should be evaluated by a qualified doctor or Primary Health Centre (PHC). ({reason_text})",
            "recommended_action": "Visit your local Primary Health Centre (PHC), Community Health Centre (CHC), or nearby clinic within 24 hours.",
            "warning_signs": [
                "Fever exceeding 102°F or not reducing with medication",
                "Persistent vomiting preventing water or food intake",
                "Spreading skin rash or intense localized pain",
                "Extreme weakness or inability to stand"
            ],
            "self_care_tips": [
                "Drink plenty of clean boiled/filtered water and ORS solution.",
                "Take rest in a well-ventilated, clean environment.",
                "Eat light, easily digestible home-cooked meals (Kichadi, porridge).",
                "Keep track of body temperature and symptom changes."
            ],
            "disclaimer": "This information is for general guidance only and is not a medical diagnosis."
        }

    # 3. General Self-Care
    return {
        "risk_level": "SELF_CARE",
        "title": "🍃 General Self-Care Appropriate",
        "title_kn": "🍃 ಸಾಮಾನ್ಯ ನೈಸರ್ಗಿಕ ಆರೈಕೆ",
        "title_hi": "🍃 सामान्य स्व-देखभाल",
        "summary": "Your reported symptoms appear mild. General home self-care measures and rest may help relieve discomfort.",
        "recommended_action": "Follow basic self-care, rest well, and stay hydrated. Consult a doctor if symptoms worsen or continue past 3 days.",
        "warning_signs": [
            "Sudden increase in body temperature",
            "Difficulty breathing or persistent severe cough",
            "Severe stomach pain developing over time"
        ],
        "self_care_tips": [
            "Get adequate bed rest.",
            "Drink warm fluids, clean water, and herbal tea.",
            "Gargle with warm salt water for sore throat or cold.",
            "Maintain clean hygiene and wash hands frequently."
        ],
        "disclaimer": "This information is for general guidance only. Consult a doctor if you feel unwell."
    }
