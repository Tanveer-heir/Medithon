import pandas as pd

parquet_paths = [
	"src/data/other/db_1.parquet",
	"src/data/other/db_2.parquet",
	"src/data/other/db_3.parquet",
	"src/data/other/db_4.parquet",
]
output_path = "src/data/main/dbfinal.parquet"

dataframes = [pd.read_parquet(path) for path in parquet_paths]
combined = pd.concat(dataframes, ignore_index=True)
combined.to_parquet(output_path, index=False)

print(combined.head(2))