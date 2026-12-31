// Fearless Lift Log - December 2026
// Source: December 2026.xlsx, Programming worksheet. November definitions retained for history.
window.FEARLESS_PROGRAM = {
 version:'December 2026', month:'December 2026',
 exercises:{...{
    barbell_overhead_press:{name:'Barbell Overhead Press',kind:'weight',label:'Total weight',increment:2.5,multiplier:1,category:'Upper Body Push',equipment:'Barbell',target:'6',cue:'Can sub for DB \nsub for push press if needed'},
    wall_clocks:{name:'Wall Clocks',kind:'band',label:'Band color',increment:null,multiplier:0,category:'Mobility / Prehab',equipment:'Mini band',target:'3-5 each',bandOptions:['Green','Blue','Yellow','Red','Black']},
    goblet_squat:{name:'Goblet Squat',kind:'weight',label:'Goblet weight',increment:2.5,multiplier:1,category:'Lower Body Push',equipment:'Dumbbell',target:'6-8'},
    dumbbell_fly:{name:'Dumbbell Fly',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Upper Body Push',equipment:'Dumbbells',target:'10-12'},
    skull_crushers:{name:'Skull Crushers',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Arms',equipment:'Dumbbells',target:'8-10'},
    dumbbell_sit_up:{name:'DB Sit-Up',kind:'weight',label:'Weight held',increment:2.5,multiplier:1,category:'Core',equipment:'Dumbbell',target:'8-10'},
    push_up:{name:'Push Up',kind:'pushupVariation',label:'Reps',variationLabel:'Push-up variation',variationOptions:['Knee Push-Up','Hybrid (toes down / knees up)','Toe Push-Up'],increment:null,multiplier:0,category:'Upper Body Push',equipment:'Bodyweight',target:'5'},
    hip_cars:{name:'Hip CARs',kind:'reps',label:'Reps',increment:null,multiplier:0,category:'Mobility / Prehab',equipment:'Bodyweight',target:'1x5ea'},
    hex_bar_deadlift:{name:'Hex Bar Deadlift',kind:'weight',label:'Total weight',increment:5,multiplier:1,category:'Hinge',equipment:'Hex bar',target:'5-8'},
    dumbbell_rdl:{name:'Dumbbell RDL',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Hinge',equipment:'Dumbbells',target:'8-10'},
    copenhagen_plank:{name:'Copenhagen Plank',kind:'timeVariation',variationOptions:['Knee on Bench','Calf on Bench','Ankle on Bench'],variationLabel:'Bench position (easiest to hardest)',label:'Seconds',increment:null,multiplier:0,category:'Core',equipment:'Bodyweight / bench',target:'30 sec'},
    strict_bicep_curl:{name:'Strict Curl',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Arms',equipment:'Dumbbells',target:'8-10'},
    reverse_fly:{name:'Reverse Fly',kind:'weight',label:'Weight (each hand)',increment:1.25,multiplier:2,category:'Upper Body Pull',equipment:'Dumbbells',target:'10'},
    landmine_squat_push_press:{name:'Landmine Squat to Push Press',kind:'weight',label:'Landmine weight',increment:2.5,multiplier:1,category:'Power',equipment:'Landmine',target:'5'},
    seated_single_arm_cable_row:{name:'Seated Single-Arm Cable Row',kind:'weight',label:'Cable weight',increment:2.5,multiplier:1,category:'Upper Body Pull',equipment:'Cable',target:'8-10ea'},
    front_foot_elevated_split_squat:{name:'Front-Foot-Elevated Split Squat',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Lower Body Push',equipment:'Dumbbells',target:'8ea'},
    bent_over_ys:{name:'Bent-Over Ys',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Upper Body Pull',equipment:'Dumbbells',target:'8'},
    half_kneeling_single_arm_shoulder_press:{name:'Half-Kneeling Single-Arm Shoulder Press',kind:'weight',label:'Weight',increment:2.5,multiplier:1,category:'Upper Body Push',equipment:'Dumbbell',target:'8ea',cue:'Contralateral Press'},
    plank_rocket:{name:'Plank Rocket',kind:'reps',label:'Reps',increment:null,multiplier:0,category:'Core',equipment:'Bodyweight',target:'8-10'},
    seated_pull_up:{name:'Seated Pull-Up',kind:'pullup',label:'Hook height',increment:null,multiplier:0,category:'Upper Body Pull',equipment:'Rack / hooks (no bands)',target:'8-10',cue:'Pin elbows to waist. Adjust hook height for arm length.'},
    tricep_pushdown:{name:'Tricep Pushdown',kind:'weight',label:'Cable weight',increment:2.5,multiplier:1,category:'Arms',equipment:'Cable',target:'10-12'},
    drop_catch_row:{name:'Drop Catch Row',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Upper Body Pull',equipment:'Dumbbells',target:'6ea'},
    shoulder_around_the_world:{name:'Shoulders Around the World',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Upper Body Push',equipment:'Dumbbells',target:'10'},
    dumbbell_deadlift:{name:'Dumbbell Deadlift',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Hinge',equipment:'Dumbbells',target:'8-10'},
    half_kneeling_rotation_swings:{name:'Half-Kneeling Rotation Swings',kind:'weight',label:'Weight',increment:2.5,multiplier:1,category:'Core',equipment:'Kettlebell / dumbbell',target:'6ea',cue:'https://www.youtube.com/watch?v=SXGPfPnn_CE'},
    back_squat:{name:'Back Squat',kind:'weight',label:'Total weight',increment:2.5,multiplier:1,category:'Lower Body Push',equipment:'Barbell',target:'5-8',cue:"No weight increase if depth isn't maintained"},
    single_leg_calf_raise:{name:'Single-Leg Calf Raise',kind:'calfVariation',variationOptions:['Up on both feet','Up on both, down on one','Single-leg raise'],label:'Weight (optional)',increment:2.5,multiplier:1,category:'Lower Body Push',equipment:'Bodyweight / optional dumbbell',target:'10ea',cue:'It doesn’t count if you are not at your max height on both feet'},
    dumbbell_bench_press:{name:'Dumbbell Bench Press',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Upper Body Push',equipment:'Dumbbells / bench',target:'6-8'},
    zottman_curl:{name:'Zottman Curl',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Arms',equipment:'Dumbbells',target:'10'},
    single_leg_plyo_step_up:{name:'Plyo Step Up',kind:'singleLegPlyo',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Power',equipment:'Box / dumbbells',target:'4ea'},
    lateral_step_up:{name:'Lateral Step Ups',kind:'weightBox',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Lower Body Push',equipment:'Box / dumbbells',target:'6'},
    hip_airplane:{name:'Hip Airplane',kind:'reps',label:'Reps',increment:null,multiplier:0,category:'Mobility / Prehab',equipment:'Bodyweight',target:'5ea'},
    barbell_rdl:{name:'Barbell RDL',kind:'weight',label:'Total weight',increment:2.5,multiplier:1,category:'Hinge',equipment:'Barbell',target:'6-8'},
    dumbbell_snatch:{name:'Dumbbell Snatch',kind:'weight',label:'Weight',increment:2.5,multiplier:1,category:'Power',equipment:'Dumbbell',target:'4ea'},
    dumbbell_pullover:{name:'Dumbbell Pullover',kind:'weight',label:'Weight',increment:2.5,multiplier:1,category:'Upper Body Pull',equipment:'Dumbbell',target:'10'},
    slider_reverse_lunge:{name:'Slider Reverse Lunge',kind:'weight',label:'Weight (each hand)',increment:2.5,multiplier:2,category:'Lower Body Push',equipment:'Dumbbells / slider',target:'8-10',cue:'Complete one sdie at a time'},
    banded_skater_step:{name:'Banded Skater Step',kind:'band',label:'Band color',increment:null,multiplier:0,category:'Lower Body Push',equipment:'Mini band',target:'8ea',bandOptions:['Green','Blue','Yellow','Red','Black']},
    treadmill:{name:'Treadmill',kind:'cardio',label:'Speed',increment:null,multiplier:0,category:'Conditioning',equipment:'Treadmill'}
  },
 ...{
  "hip_cars": {
    "name": "Hip CARs",
    "kind": "reps",
    "label": "Reps",
    "increment": null,
    "multiplier": 0,
    "category": "Mobility / Prehab",
    "equipment": "Bodyweight",
    "target": "1x5ea"
  },
  "barbell_deadlift": {
    "name": "Barbell Deadlift",
    "kind": "weight",
    "label": "Total weight",
    "increment": 5,
    "multiplier": 1,
    "category": "Hinge",
    "equipment": "Barbell",
    "target": "4-6"
  },
  "bench_supported_row": {
    "name": "Bench Supported Row",
    "kind": "weight",
    "label": "Weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Upper Body Pull",
    "equipment": "Dumbbell / bench",
    "target": "6-8ea"
  },
  "overhead_tricep_extension": {
    "name": "Overhead Tricep Extensions",
    "kind": "weight",
    "label": "One dumbbell total",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Arms",
    "equipment": "Dumbbell",
    "target": "10"
  },
  "goblet_cossack_squat": {
    "name": "Goblet Cossack Squat",
    "kind": "weight",
    "label": "Goblet weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Lower Body Push",
    "equipment": "Dumbbell",
    "target": "6ea"
  },
  "prone_mini_band_single_leg_hamstring_curl": {
    "name": "Prone Mini Band Single-Leg Hamstring Curl",
    "kind": "band",
    "label": "Band color",
    "increment": null,
    "multiplier": 0,
    "category": "Hinge",
    "equipment": "Mini band",
    "target": "10ea",
    "bandOptions": [
      "Green",
      "Blue",
      "Yellow",
      "Red",
      "Black"
    ]
  },
  "single_arm_landmine_press": {
    "name": "Single-Arm Landmine Press",
    "kind": "weight",
    "label": "Landmine weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Upper Body Push",
    "equipment": "Landmine",
    "target": "8ea",
    "cue": "Elbow stays tucked in"
  },
  "hanging_knee_raise": {
    "name": "Hanging Knee Raise",
    "kind": "hangingKnee",
    "label": "Reps",
    "increment": null,
    "multiplier": 0,
    "category": "Core",
    "equipment": "Rack / long band",
    "target": "5-12",
    "variationOptions": [
      "Unassisted",
      "Band-supported single knee raise"
    ],
    "bandOptions": [
      "Green",
      "Blue",
      "Orange",
      "Red",
      "Purple"
    ],
    "cue": "Active hang, creating space between shoulders and ears. Regression: band support in hang with single knee raise."
  },
  "single_leg_sit_double_leg_stand": {
    "name": "Single-Leg Sit, Double-Leg Stand",
    "kind": "sitLoad",
    "label": "Weight",
    "increment": 2.5,
    "multiplier": 0,
    "category": "Lower Body Push",
    "equipment": "Box / dumbbells",
    "target": "8ea",
    "variationOptions": [
      "Bodyweight",
      "Goblet",
      "Front Rack"
    ],
    "cue": "Progression: Dumbbell front rack position."
  },
  "dumbbell_fly": {
    "name": "Dumbbell Fly",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Upper Body Push",
    "equipment": "Dumbbells",
    "target": "8-10"
  },
  "goblet_squat": {
    "name": "Goblet Squat",
    "kind": "weight",
    "label": "Goblet weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Lower Body Push",
    "equipment": "Dumbbell",
    "target": "8"
  },
  "kettlebell_swing": {
    "name": "KB Swing",
    "kind": "weight",
    "label": "Kettlebell weight",
    "increment": 5,
    "multiplier": 1,
    "category": "Hinge",
    "equipment": "Kettlebell",
    "target": "10"
  },
  "bear_walkouts": {
    "name": "Bear Walkouts",
    "kind": "reps",
    "label": "Reps",
    "increment": null,
    "multiplier": 0,
    "category": "Core",
    "equipment": "Bodyweight",
    "target": "10"
  },
  "drop_catch_push_up": {
    "name": "Drop Catch Push-Up",
    "kind": "dropCatchPushup",
    "label": "Reps",
    "increment": 2.5,
    "multiplier": 0,
    "category": "Upper Body Push",
    "equipment": "Bodyweight / boxes / bands",
    "target": "4",
    "variationOptions": [
      "Incline at boxes",
      "Knees",
      "Band around elbows",
      "Full"
    ],
    "bandOptions": [
      "Green",
      "Blue",
      "Orange",
      "Red",
      "Purple"
    ],
    "cue": "Regressions: incline at boxes, knees, band around elbows."
  },
  "inverted_row": {
    "name": "Inverted Row",
    "kind": "pullup",
    "label": "Hook height",
    "increment": null,
    "multiplier": 0,
    "category": "Upper Body Pull",
    "equipment": "Rack",
    "target": "6-8"
  },
  "dumbbell_rdl": {
    "name": "Dumbbell RDL",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Hinge",
    "equipment": "Dumbbells",
    "target": "8-10"
  },
  "dumbbell_pullover": {
    "name": "Dumbbell Pullover",
    "kind": "weight",
    "label": "Weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Upper Body Pull",
    "equipment": "Dumbbell",
    "target": "10-12"
  },
  "renegade_row": {
    "name": "Renegade Row",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Upper Body Pull",
    "equipment": "Dumbbells",
    "target": "5ea"
  },
  "tricep_kickback": {
    "name": "Tricep Kickback",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Arms",
    "equipment": "Dumbbells",
    "target": "10"
  },
  "dumbbell_bicep_curls": {
    "name": "Bicep Curl",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Arms",
    "equipment": "Dumbbells",
    "target": "10"
  },
  "wall_clam": {
    "name": "Wall Clam",
    "kind": "band",
    "label": "Band color",
    "increment": null,
    "multiplier": 0,
    "category": "Mobility / Prehab",
    "equipment": "Mini band",
    "target": "2x8ea",
    "bandOptions": [
      "Green",
      "Blue",
      "Yellow",
      "Red",
      "Black"
    ],
    "cue": "Complete the Wall Clam FIRST."
  },
  "back_squat": {
    "name": "Back Squat",
    "kind": "weight",
    "label": "Total weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Lower Body Push",
    "equipment": "Barbell",
    "target": "5",
    "cue": "No weight increase if depth isn't maintained"
  },
  "walking_lunges": {
    "name": "Walking Lunges",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Lower Body Push",
    "equipment": "Dumbbells",
    "target": "20 total (10 down + 10 back)",
    "repsLabel": "Reps (total lunges)",
    "note": "One full set is 10 lunges down and 10 back: log 20 total reps. Enter the weight of one dumbbell; both are counted in volume.",
    "sideMultiplier": 1
  },
  "close_grip_bench_press": {
    "name": "Close-Grip Bench Press",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Upper Body Push",
    "equipment": "Dumbbells",
    "target": "6-8"
  },
  "side_plank_hip_abduction": {
    "name": "Side Plank with Hip Abduction",
    "kind": "reps",
    "label": "Reps",
    "increment": null,
    "multiplier": 0,
    "category": "Core",
    "equipment": "Bodyweight",
    "target": "8-10ea"
  },
  "squat_to_press": {
    "name": "Squat to Press",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Power",
    "equipment": "Dumbbells",
    "target": "6"
  },
  "barbell_rdl": {
    "name": "Barbell RDL",
    "kind": "weight",
    "label": "Total weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Hinge",
    "equipment": "Barbell",
    "target": "6-8"
  },
  "face_pull": {
    "name": "Face Pull",
    "kind": "weight",
    "label": "Cable weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Upper Body Pull",
    "equipment": "Cable / rope",
    "target": "10"
  },
  "single_leg_hip_thrust": {
    "name": "Single-Leg Hip Thrust",
    "kind": "weight",
    "label": "External weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Hinge",
    "equipment": "Bench / external load",
    "target": "8ea"
  },
  "farmer_overhead_carry": {
    "name": "Farmer + Overhead Carry",
    "kind": "dualCarry",
    "label": "Weights",
    "increment": 2.5,
    "multiplier": 0,
    "category": "Core",
    "equipment": "Dumbbells",
    "target": "Down, switch hands, back",
    "cue": "Down, switch hands, back."
  },
  "alternating_v_up": {
    "name": "Alternating V-Up",
    "kind": "reps",
    "label": "Reps",
    "increment": null,
    "multiplier": 0,
    "category": "Core",
    "equipment": "Bodyweight",
    "target": "10"
  },
  "upright_row": {
    "name": "Upright Row",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Upper Body Pull",
    "equipment": "Dumbbells",
    "target": "10"
  },
  "hammer_curl": {
    "name": "Hammer Curl",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Arms",
    "equipment": "Dumbbells",
    "target": "10"
  },
  "seated_vertical_jump": {
    "name": "Seated Vertical Jump",
    "kind": "reps",
    "label": "Reps",
    "increment": null,
    "multiplier": 0,
    "category": "Power",
    "equipment": "Box",
    "target": "4"
  },
  "barbell_bench_press": {
    "name": "Bench Press",
    "kind": "weight",
    "label": "Total weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Upper Body Push",
    "equipment": "Barbell",
    "target": "4-6"
  },
  "seated_shoulder_press": {
    "name": "Seated Shoulder Press",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Upper Body Push",
    "equipment": "Dumbbells",
    "target": "6-8"
  },
  "heels_elevated_goblet_squat": {
    "name": "Heels Elevated Goblet Squat",
    "kind": "weight",
    "label": "Goblet weight",
    "increment": 2.5,
    "multiplier": 1,
    "category": "Lower Body Push",
    "equipment": "Dumbbell / heel wedges",
    "target": "8-10"
  },
  "forward_step_up": {
    "name": "Forward Step-Up",
    "kind": "weightBox",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Lower Body Push",
    "equipment": "Box / dumbbells",
    "target": "6ea",
    "cue": "3-second lower",
    "sideMultiplier": 2
  },
  "lateral_raise": {
    "name": "Lateral Raise",
    "kind": "weight",
    "label": "Weight (each hand)",
    "increment": 2.5,
    "multiplier": 2,
    "category": "Upper Body Push",
    "equipment": "Dumbbells",
    "target": "10"
  }
}},
 programs:{
  "Monday": {
    "title": "Pull LB",
    "month": "December 2026",
    "stations": {
      "1": {
        "name": "Rack",
        "duration": "9.5 min",
        "exercises": [
          "hip_cars",
          "barbell_deadlift"
        ],
        "note": "Safety arms at 5; blue foam pads out. Rest 90 sec."
      },
      "2": {
        "name": "Treadmill",
        "duration": "9.5 min",
        "exercises": [
          "treadmill"
        ]
      },
      "3": {
        "name": "Bench",
        "duration": "9.5 min",
        "exercises": [
          "bench_supported_row",
          "overhead_tricep_extension"
        ],
        "note": "3 benches in row."
      },
      "4": {
        "name": "Floor",
        "duration": "9.5 min",
        "exercises": [
          "goblet_cossack_squat",
          "prone_mini_band_single_leg_hamstring_curl"
        ],
        "note": "Mats out; bands out."
      }
    }
  },
  "Tuesday": {
    "title": "Accessory",
    "month": "December 2026",
    "stations": {
      "1": {
        "name": "Rack",
        "duration": "9.5 min",
        "exercises": [
          "single_arm_landmine_press",
          "hanging_knee_raise"
        ],
        "note": "Box inside each rack; hooks at 10; red and orange resistance bands out; landmine out. Rest 60–90 sec."
      },
      "2": {
        "name": "Treadmill",
        "duration": "9.5 min",
        "exercises": [
          "treadmill"
        ]
      },
      "3": {
        "name": "Bench",
        "duration": "9.5 min",
        "exercises": [
          "single_leg_sit_double_leg_stand",
          "dumbbell_fly"
        ],
        "note": "3 benches in row."
      },
      "4": {
        "name": "Floor",
        "duration": "9.5 min",
        "exercises": [
          "goblet_squat",
          "kettlebell_swing",
          "bear_walkouts"
        ],
        "circuit": {
          "type": "rounds",
          "roundReps": {
            "goblet_squat": 8,
            "kettlebell_swing": 10,
            "bear_walkouts": 10
          },
          "roundsTarget": "4–5 rounds",
          "amrapFromWeek": 4
        },
        "note": "Mats away; KB handles. Weeks 1–3: 4–5 rounds. Weeks 4–5: AMRAP."
      }
    }
  },
  "Wednesday": {
    "title": "Pull UB",
    "month": "December 2026",
    "stations": {
      "1": {
        "name": "Rack",
        "duration": "9.5 min",
        "exercises": [
          "drop_catch_push_up",
          "inverted_row"
        ],
        "note": "One box on each side of rack; safety arms at 10. Rest 60–90 sec."
      },
      "2": {
        "name": "Treadmill",
        "duration": "9.5 min",
        "exercises": [
          "treadmill"
        ]
      },
      "3": {
        "name": "Bench",
        "duration": "9.5 min",
        "exercises": [
          "dumbbell_rdl",
          "dumbbell_pullover"
        ],
        "note": "3 benches in row."
      },
      "4": {
        "name": "Floor",
        "duration": "9.5 min",
        "exercises": [
          "renegade_row",
          "tricep_kickback",
          "dumbbell_bicep_curls"
        ],
        "note": "Mats out."
      }
    }
  },
  "Thursday": {
    "title": "Push LB",
    "month": "December 2026",
    "stations": {
      "1": {
        "name": "Rack",
        "duration": "9.5 min",
        "exercises": [
          "wall_clam",
          "back_squat"
        ],
        "note": "Squat setup; mini bands out. Complete Wall Clam FIRST. Rest 90 sec."
      },
      "2": {
        "name": "Treadmill",
        "duration": "9.5 min",
        "exercises": [
          "treadmill"
        ]
      },
      "3": {
        "name": "Bench",
        "duration": "9.5 min",
        "exercises": [
          "walking_lunges",
          "close_grip_bench_press"
        ],
        "note": "3 benches in row."
      },
      "4": {
        "name": "Floor",
        "duration": "9.5 min",
        "exercises": [
          "side_plank_hip_abduction",
          "squat_to_press"
        ],
        "note": "Mats out."
      }
    }
  },
  "Friday": {
    "title": "Hinge",
    "month": "December 2026",
    "stations": {
      "1": {
        "name": "Rack",
        "duration": "9.5 min",
        "exercises": [
          "barbell_rdl",
          "face_pull"
        ],
        "note": "Safety arms at 5; rope attachment; cable set high. Rest 60–90 sec."
      },
      "2": {
        "name": "Treadmill",
        "duration": "9.5 min",
        "exercises": [
          "treadmill"
        ]
      },
      "3": {
        "name": "Bench",
        "duration": "9.5 min",
        "exercises": [
          "single_leg_hip_thrust",
          "farmer_overhead_carry"
        ],
        "note": "3 benches staggered."
      },
      "4": {
        "name": "Floor",
        "duration": "9.5 min",
        "exercises": [
          "alternating_v_up",
          "upright_row",
          "hammer_curl"
        ],
        "note": ""
      }
    }
  },
  "Saturday": {
    "title": "Push UB",
    "month": "December 2026",
    "stations": {
      "1": {
        "name": "Rack",
        "duration": "9.5 min",
        "exercises": [
          "seated_vertical_jump",
          "barbell_bench_press"
        ],
        "note": "One box; flat benches for bench press; hooks at 12. Rest 60–90 sec."
      },
      "2": {
        "name": "Treadmill",
        "duration": "9.5 min",
        "exercises": [
          "treadmill"
        ]
      },
      "3": {
        "name": "Bench",
        "duration": "9.5 min",
        "exercises": [
          "seated_shoulder_press",
          "heels_elevated_goblet_squat"
        ],
        "note": "Incline benches set; heel wedges out."
      },
      "4": {
        "name": "Floor",
        "duration": "9.5 min",
        "exercises": [
          "forward_step_up",
          "lateral_raise"
        ],
        "note": "Mats away; 3 boxes out."
      }
    }
  }
}
};
