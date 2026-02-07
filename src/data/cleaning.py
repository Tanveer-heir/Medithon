# india pharmaceutical products -- remove discontinued (rest proper --> mostly follow this structure)
# ignore - combined_clinical_dataset.csv
import pandas as pd
from concurrent.futures import ThreadPoolExecutor, as_completed

def process_row(index, row, lookup_dict1, lookup_dict2):
    """Process a single row and return the results"""
    name = row["brand_name"].lower()
    
    try:
        data1 = lookup_dict1[name]
    except KeyError:
        data1 = {
            "Chemical Class": None,
            "Habit Forming": None,
            "Action Class": None,
            "substitutes": None,
            "side_effects": None,
            "uses": None
        }
    try:
        data2 = lookup_dict2[name]
    except KeyError:
        data2 = {
            "medicine_desc": None,
            "side_effects_desc_if_any": None
        }
    
    return index, {
        "chemical_class": data1["Chemical Class"],
        "habit_forming": data1["Habit Forming"],
        "action_class": data1["Action Class"],
        "substitutes": data1["substitutes"],
        "side_effects": data1["side_effects"],
        "uses": data1["uses"],
        "medicine_desc": data2["medicine_desc"],
        "side_effects_desc_if_any": data2["side_effects_desc_if_any"],
    }

def merging_indian_products():
    df1 = pd.read_csv(r"src\data\other\indian_pharmaceutical_products_clean.csv")
    df2 = pd.read_csv(r"src\data\Drugs-Symptom\Drugs-Individual\medicine_dataset.csv")
    df3 = pd.read_csv(r"src\data\other\updated_indian_medicine_data.csv")
    
    # Pre-build lookup dictionary
    lookup_dict1 = {}
    lookup_dict2 = {}
    for _, row in df2.iterrows():
        name = row["name"].lower()
        lookup_dict1[name] = {
            "Chemical Class": row["Chemical Class"],
            "Habit Forming": row["Habit Forming"],
            "Action Class": row["Action Class"],
            "substitutes": [row[f"substitute{i}"] for i in range(0, 5) if str(row[f"substitute{i}"]).lower() not in ["", "nan"]],
            "side_effects": [row[f"sideEffect{i}"] for i in range(0, 42) if str(row[f"sideEffect{i}"]).lower() not in ["", "nan"]],
            "uses": [row[f"use{i}"] for i in range(0, 5) if str(row[f"use{i}"]).lower() not in ["", "nan"]]
        }
    for _, row in df3.iterrows():
        name = row["name"].lower()
        lookup_dict2[name] = {
            "medicine_desc": row["medicine_desc"],
            "side_effects_desc_if_any": row["side_effects"]
        }
    
    df1["chemical_class"] = None
    df1["habit_forming"] = None
    df1["action_class"] = None
    df1["substitutes"] = None
    df1["side_effects"] = None
    df1["uses"] = None
    df1["medicine_desc"] = None
    df1["side_effects_desc_if_any"] = None
    
    total_rows = df1.shape[0]
    processed = 0
    
    with ThreadPoolExecutor(max_workers=8) as executor:
        futures = {executor.submit(process_row, index, row, lookup_dict1, lookup_dict2): index for index, row in df1.iterrows()}
        
        for future in as_completed(futures):
            index, result = future.result()
            if result:
                df1.at[index, "chemical_class"] = result["chemical_class"]
                df1.at[index, "habit_forming"] = result["habit_forming"]
                df1.at[index, "action_class"] = result["action_class"]
                df1.at[index, "substitutes"] = result["substitutes"]
                df1.at[index, "side_effects"] = result["side_effects"]
                df1.at[index, "uses"] = result["uses"]
                df1.at[index, "medicine_desc"] = result["medicine_desc"]
                df1.at[index, "side_effects_desc_if_any"] = result["side_effects_desc_if_any"]
            
            processed += 1
            print(f"Processed {processed}/{total_rows}")
    
    df1.to_csv(r"src\data\main\indian_pharmaceutical_products_enhanced.csv", index=False)

def process_row_2(index, row, lookup_dict):
    """Process a single row and return the results"""
    name = row["brand_name"].lower()
    
    try:
        data = lookup_dict[name]
    except KeyError:
        data = {
            "HOW_TO_USE": None,
            "HOW_WORKS": None,
            "QUICK_TIPS": None,
            "SAFETY_ADVICE_TO_ALCOHOL": None,
            "SAFETY_ADVICE_TO_PREGNANCY": None,
            "SAFETY_ADVICE_TO_BREAST_FEEDING": None,
            "SAFETY_ADVICE_TO_DRIVING": None,
            "SAFETY_ADVICE_TO_KIDNEY": None,
            "SAFETY_ADVICE_TO_LIVER": None
        }
    
    return index, {
        "HOW_TO_USE": data["HOW_TO_USE"],
        "HOW_WORKS": data["HOW_WORKS"],
        "QUICK_TIPS": data["QUICK_TIPS"],
        "SAFETY_ADVICE_TO_ALCOHOL": data["SAFETY_ADVICE_TO_ALCOHOL"],
        "SAFETY_ADVICE_TO_PREGNANCY": data["SAFETY_ADVICE_TO_PREGNANCY"],
        "SAFETY_ADVICE_TO_BREAST_FEEDING": data["SAFETY_ADVICE_TO_BREAST_FEEDING"],
        "SAFETY_ADVICE_TO_DRIVING": data["SAFETY_ADVICE_TO_DRIVING"],
        "SAFETY_ADVICE_TO_KIDNEY": data["SAFETY_ADVICE_TO_KIDNEY"],
        "SAFETY_ADVICE_TO_LIVER": data["SAFETY_ADVICE_TO_LIVER"]
    }

def merging_more_data():
    df1 = pd.read_csv(r"src\data\main\drugs.csv")
    df2 = pd.read_csv(r"src\data\other\MID.csv")

    lookup_dict = {}
    for _, row in df2.iterrows():
        name = row["NAME"].lower()
        lookup_dict[name] = {
            "HOW_TO_USE": row["HOW_TO_USE"],
            "HOW_WORKS": row["HOW_WORKS"],
            "QUICK_TIPS": row["QUICK_TIPS"],
            "SAFETY_ADVICE_TO_ALCOHOL": row["SAFETY_ADVICE_TO_ALCOHOL"],
            "SAFETY_ADVICE_TO_PREGNANCY": row["SAFETY_ADVICE_TO_PREGNANCY"],
            "SAFETY_ADVICE_TO_BREAST_FEEDING": row["SAFETY_ADVICE_TO_BREAST_FEEDING"],
            "SAFETY_ADVICE_TO_DRIVING": row["SAFETY_ADVICE_TO_DRIVING"],
            "SAFETY_ADVICE_TO_KIDNEY": row["SAFETY_ADVICE_TO_KIDNEY"],
            "SAFETY_ADVICE_TO_LIVER": row["SAFETY_ADVICE_TO_LIVER"]
        }
    
    df1["HOW_TO_USE"] = None
    df1["HOW_WORKS"] = None
    df1["QUICK_TIPS"] = None
    df1["SAFETY_ADVICE_TO_ALCOHOL"] = None
    df1["SAFETY_ADVICE_TO_PREGNANCY"] = None
    df1["SAFETY_ADVICE_TO_BREAST_FEEDING"] = None
    df1["SAFETY_ADVICE_TO_DRIVING"] = None
    df1["SAFETY_ADVICE_TO_KIDNEY"] = None
    df1["SAFETY_ADVICE_TO_LIVER"] = None
    
    total_rows = df1.shape[0]
    processed = 0
    
    with ThreadPoolExecutor(max_workers=8) as executor:
        futures = {executor.submit(process_row_2, index, row, lookup_dict): index for index, row in df1.iterrows()}
        
        for future in as_completed(futures):
            index, result = future.result()
            if result:
                df1.at[index, "HOW_TO_USE"] = result["HOW_TO_USE"]
                df1.at[index, "HOW_WORKS"] = result["HOW_WORKS"]
                df1.at[index, "QUICK_TIPS"] = result["QUICK_TIPS"]
                df1.at[index, "SAFETY_ADVICE_TO_ALCOHOL"] = result["SAFETY_ADVICE_TO_ALCOHOL"]
                df1.at[index, "SAFETY_ADVICE_TO_PREGNANCY"] = result["SAFETY_ADVICE_TO_PREGNANCY"]
                df1.at[index, "SAFETY_ADVICE_TO_BREAST_FEEDING"] = result["SAFETY_ADVICE_TO_BREAST_FEEDING"]
                df1.at[index, "SAFETY_ADVICE_TO_DRIVING"] = result["SAFETY_ADVICE_TO_DRIVING"]
                df1.at[index, "SAFETY_ADVICE_TO_KIDNEY"] = result["SAFETY_ADVICE_TO_KIDNEY"]
                df1.at[index, "SAFETY_ADVICE_TO_LIVER"] = result["SAFETY_ADVICE_TO_LIVER"]
            
            processed += 1
            print(f"Processed {processed}/{total_rows}")
    
    df1.to_csv(r"src\data\main\drugs.csv", index=False)
    pass

if __name__ == "__main__":
    merging_more_data()
    # merging_indian_products()
    # df1 = pd.read_csv(r"src\data\main\indian_pharmaceutical_products_enhanced.csv")
    # print(df1.iloc[1])