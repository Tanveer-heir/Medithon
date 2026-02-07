# india pharmaceutical products -- remove discontinued (rest proper --> mostly follow this structure)
# ignore - combined_clinical_dataset.csv
import pandas as pd
from concurrent.futures import ThreadPoolExecutor, as_completed

def process_row(index, row, lookup_dict):
    """Process a single row and return the results"""
    name = row["brand_name"].lower()
    
    if name not in lookup_dict:
        return index, None
    
    data = lookup_dict[name]
    
    return index, {
        "chemical_class": data["Chemical Class"],
        "habit_forming": data["Habit Forming"],
        "action_class": data["Action Class"],
        "substitutes": data["substitutes"],
        "side_effects": data["side_effects"],
        "uses": data["uses"]
    }

if __name__ == "__main__":
    df1 = pd.read_csv(r"src\data\other\indian_pharmaceutical_products_clean.csv")
    df2 = pd.read_csv(r"src\data\Drugs-Symptom\Drugs-Individual\medicine_dataset.csv")
    
    # Pre-build lookup dictionary
    lookup_dict = {}
    for _, row in df2.iterrows():
        name = row["name"].lower()
        lookup_dict[name] = {
            "Chemical Class": row["Chemical Class"],
            "Habit Forming": row["Habit Forming"],
            "Action Class": row["Action Class"],
            "substitutes": [row[f"substitute{i}"] for i in range(0, 5)],
            "side_effects": [row[f"sideEffect{i}"] for i in range(0, 42)],
            "uses": [row[f"use{i}"] for i in range(0, 5)]
        }
    
    df1["chemical_class"] = None
    df1["habit_forming"] = None
    df1["action_class"] = None
    df1["substitutes"] = None
    df1["side_effects"] = None
    df1["uses"] = None
    
    total_rows = df1.shape[0]
    processed = 0
    
    with ThreadPoolExecutor(max_workers=8) as executor:
        futures = {executor.submit(process_row, index, row, lookup_dict): index for index, row in df1.iterrows()}
        
        for future in as_completed(futures):
            index, result = future.result()
            if result:
                df1.at[index, "chemical_class"] = result["chemical_class"]
                df1.at[index, "habit_forming"] = result["habit_forming"]
                df1.at[index, "action_class"] = result["action_class"]
                df1.at[index, "substitutes"] = result["substitutes"]
                df1.at[index, "side_effects"] = result["side_effects"]
                df1.at[index, "uses"] = result["uses"]
            
            processed += 1
            print(f"Processed {processed}/{total_rows}")
    
    df1.to_csv(r"src\data\other\indian_pharmaceutical_products_enhanced.csv", index=False)