import Array "mo:core/Array";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  type Symptom = Text;

  type Disease = {
    name : Text;
    symptoms : [Symptom];
    confidence : Nat;
    precautions : [Text];
    homeCareTips : [Text];
    urgency : Urgency;
  };

  module Disease {
    public func compare(disease1 : Disease, disease2 : Disease) : Order.Order {
      Text.compare(disease1.name, disease2.name);
    };
  };

  type Urgency = {
    #low;
    #medium;
    #high;
  };

  type Diagnosis = {
    symptoms : [Symptom];
    disease : Disease;
    timestamp : Time.Time;
  };

  module Diagnosis {
    public func compareByTimestamp(diagnosis1 : Diagnosis, diagnosis2 : Diagnosis) : Order.Order {
      Int.compare(diagnosis1.timestamp, diagnosis2.timestamp);
    };
  };

  type Article = {
    title : Text;
    description : Text;
    category : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let diagnosesByUser = Map.empty<Principal, List.List<Diagnosis>>();
  let symptomDatabase = Map.empty<Text, Bool>();

  let articles = [
    {
      title = "Healthy Eating";
      description = "Balanced diet tips for overall health.";
      category = "Nutrition";
    },
    {
      title = "Exercise for Wellness";
      description = "Benefits of regular physical activity.";
      category = "Fitness";
    },
    {
      title = "Stress Management";
      description = "Effective techniques for reducing stress.";
      category = "Mental Health";
    },
    {
      title = "COVID-19 Precautions";
      description = "Safety measures to prevent coronavirus infection.";
      category = "Infectious Disease";
    },
    {
      title = "Heart Health";
      description = "Lifestyle choices for a healthy cardiovascular system.";
      category = "Cardiology";
    },
    {
      title = "Diabetes Awareness";
      description = "Understanding and managing blood sugar levels.";
      category = "Endocrinology";
    },
    {
      title = "Sleep Hygiene";
      description = "Tips for better sleep and improved well-being.";
      category = "Sleep Medicine";
    },
    {
      title = "Back Pain Relief";
      description = "Exercises and techniques to alleviate back pain.";
      category = "Orthopedics";
    },
    {
      title = "Asthma Management";
      description = "Controlling symptoms and triggers for asthma patients.";
      category = "Respiratory Health";
    },
    {
      title = "Preventive Screenings";
      description = "Importance of regular health check-ups and screenings.";
      category = "Preventive Care";
    },
  ];

  let predefinedSymptoms = [
    "Fever",
    "Cough",
    "Headache",
    "Fatigue",
    "Sore Throat",
    "Nausea",
    "Body Aches",
    "Chills",
    "Shortness of Breath",
    "Runny Nose",
    "Vomiting",
    "Diarrhea",
    "Rash",
    "Chest Pain",
    "Dizziness",
  ];

  let predefinedDiseases : [Disease] = [
    {
      name = "Flu";
      symptoms = ["Fever", "Cough", "Body Aches", "Chills", "Fatigue", "Headache"];
      confidence = 0; // To be calculated
      precautions = [
        "Get vaccinated",
        "Wash hands regularly",
        "Use tissues when sneezing",
      ];
      homeCareTips = [
        "Get plenty of rest",
        "Stay hydrated",
        "Take over-the-counter medicines",
      ];
      urgency = #medium;
    },
    {
      name = "Common Cold";
      symptoms = ["Cough", "Runny Nose", "Sore Throat", "Headache"];
      confidence = 0;
      precautions = [
        "Avoid close contact with sick people",
        "Wash hands frequently",
        "Stay hydrated",
      ];
      homeCareTips = [
        "Use saline nasal sprays",
        "Gargle with warm salt water",
        "Rest and stay warm",
      ];
      urgency = #low;
    },
    {
      name = "Dengue";
      symptoms = ["Fever", "Headache", "Body Aches", "Rash", "Fatigue", "Chills"];
      confidence = 0;
      precautions = [
        "Use mosquito repellents",
        "Wear long-sleeved clothing",
        "Eliminate standing water",
      ];
      homeCareTips = [
        "Drink plenty of fluids",
        "Rest as much as possible",
        "Monitor fever closely",
      ];
      urgency = #high;
    },
    {
      name = "COVID-19";
      symptoms = ["Fever", "Cough", "Fatigue", "Shortness of Breath", "Body Aches", "Headache"];
      confidence = 0;
      precautions = [
        "Wear masks in public places",
        "Maintain social distance",
        "Practice good hand hygiene",
      ];
      homeCareTips = [
        "Self-isolate if symptomatic",
        "Monitor oxygen levels regularly",
        "Stay hydrated and well-rested",
      ];
      urgency = #high;
    },
    {
      name = "Gastroenteritis";
      symptoms = ["Nausea", "Vomiting", "Diarrhea", "Fatigue"];
      confidence = 0;
      precautions = [
        "Drink only clean water",
        "Wash fruits and vegetables thoroughly",
        "Practice good hygiene",
      ];
      homeCareTips = [
        "Stay hydrated with oral rehydrants",
        "Avoid dairy and spicy foods",
        "Rest until recovery",
      ];
      urgency = #medium;
    },
    {
      name = "Migraine";
      symptoms = ["Headache", "Nausea", "Dizziness", "Fatigue"];
      confidence = 0;
      precautions = [
        "Avoid known triggers",
        "Maintain a consistent sleep schedule",
        "Monitor stress levels",
      ];
      homeCareTips = [
        "Use cold compresses on forehead",
        "Rest in a dark, quiet room",
        "Stay hydrated at all times",
      ];
      urgency = #medium;
    },
    {
      name = "Pneumonia";
      symptoms = ["Fever", "Cough", "Chest Pain", "Shortness of Breath", "Fatigue"];
      confidence = 0;
      precautions = [
        "Get vaccinated against influenza",
        "Practice good respiratory hygiene",
        "Avoid tobacco and smoke",
      ];
      homeCareTips = [
        "Seek medical care for antibiotics",
        "Use warm compresses on chest",
        "Take frequent breaks, rest in bed",
      ];
      urgency = #high;
    },
    {
      name = "Malaria";
      symptoms = ["Fever", "Chills", "Headache", "Body Aches", "Nausea", "Fatigue"];
      confidence = 0;
      precautions = [
        "Sleep under insecticide-treated nets",
        "Use mosquito repellents",
        "Wear protective clothing",
      ];
      homeCareTips = [
        "Stay hydrated with clean water",
        "Rest and monitor fever closely",
        "Complete prescribed medicine course",
      ];
      urgency = #high;
    },
  ];

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getHealthArticles() : async [Article] {
    articles;
  };

  public query ({ caller }) func getCallerDiagnosisHistory() : async [Diagnosis] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access diagnosis history");
    };
    switch (diagnosesByUser.get(caller)) {
      case (null) {
        [];
      };
      case (?history) {
        let diagnosesArray = history.toArray();
        let limit = if (diagnosesArray.size() < 10) { diagnosesArray.size() } else { 10 };
        diagnosesArray.sliceToArray(0, limit);
      };
    };
  };

  public shared ({ caller }) func submitSymptoms(symptoms : [Symptom]) : async Disease {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit symptoms");
    };

    // Validate and filter submitted symptoms
    let validSymptoms = symptoms.filter(
      func(s) {
        predefinedSymptoms.find(
          func(sym) {
            sym == s;
          }
        ) != null;
      }
    );

    if (validSymptoms.isEmpty()) {
      return {
        name = "Invalid Symptoms";
        symptoms = [];
        confidence = 0;
        precautions = [];
        homeCareTips = [];
        urgency = #low;
      };
    };

    // Compute confidence for each disease
    var bestDisease : ?Disease = null;
    var highestConfidence = 0;

    for (disease in predefinedDiseases.values()) {
      let matchingSymptoms = validSymptoms.filter(
        func(s) {
          disease.symptoms.find(
            func(dSym) {
              dSym == s;
            }
          ) != null;
        }
      );

      let confidence = if (disease.symptoms.size() > 0) {
        (matchingSymptoms.size() * 100) / disease.symptoms.size();
      } else { 0 };

      if (confidence >= 50 and confidence > highestConfidence) {
        highestConfidence := confidence;
        bestDisease := ?{
          disease with
          confidence;
        };
      };
    };

    // Determine urgency
    var urgency : Urgency = #low;

    switch (bestDisease) {
      case (null) { urgency := #low };
      case (?disease) {
        switch (disease.name) {
          case ("Pneumonia" or "COVID-19") {
            if (symptoms.find(func(s) { s == "Chest Pain" }) != null or symptoms.find(func(s) { s == "Shortness of Breath" }) != null) {
              urgency := #high;
            } else {
              urgency := #medium;
            };
          };
          case ("Dengue" or "Malaria") {
            urgency := #high;
          };
          case (_) {
            urgency := #medium;
          };
        };
      };
    };

    // Use most likely disease or fallback to best match
    let finalDisease = switch (bestDisease) {
      case (null) {
        // Return first predefined disease if any
        if (predefinedDiseases.size() > 0) {
          predefinedDiseases[0];
        } else {
          {
            name = "Healthy";
            symptoms = validSymptoms;
            confidence = 100;
            precautions = ["Continue healthy lifestyle"];
            homeCareTips = ["Maintain healthy habits"];
            urgency = #low;
          };
        };
      };
      case (?disease) { { disease with urgency } };
    };

    // Save diagnosis
    let newDiagnosis : Diagnosis = {
      symptoms = validSymptoms;
      disease = finalDisease;
      timestamp = Time.now();
    };

    switch (diagnosesByUser.get(caller)) {
      case (null) {
        let diagnoses = List.empty<Diagnosis>();
        diagnoses.add(newDiagnosis);
        diagnosesByUser.add(caller, diagnoses);
      };
      case (?diagnoses) {
        diagnoses.add(newDiagnosis);
      };
    };

    finalDisease;
  };

  public query ({ caller }) func getUrgencyLevelDescription(urgency : Urgency) : async Text {
    switch (urgency) {
      case (#low) { "Symptoms are mild and manageable at home." };
      case (#medium) { "Symptoms may require medical attention." };
      case (#high) { "Symptoms pose serious health risks; urgent medical care required." };
    };
  };
};
