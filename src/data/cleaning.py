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

if __name__ == "__main__":
    merging_indian_products()
    df1 = pd.read_csv(r"src\data\main\indian_pharmaceutical_products_enhanced.csv")
    print(df1.iloc[1])