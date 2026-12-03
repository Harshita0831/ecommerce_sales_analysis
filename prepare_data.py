
import pandas as pd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

# Load dataset
df = pd.read_excel(BASE_DIR / "Online Retail.xlsx")

# Remove cancelled transactions
df = df[~df["InvoiceNo"].astype(str).str.startswith("C")]

# Remove invalid quantities and prices
df = df[(df["Quantity"] > 0) & (df["UnitPrice"] > 0)].copy()

# Calculate total sales
df["TotalSales"] = df["Quantity"] * df["UnitPrice"]

# Export cleaned dataset
df.to_csv(
    BASE_DIR / "online_retail_mongodb.csv",
    index=False,
    encoding="utf-8-sig"
)

print("Cleaning completed!")
print("Total records:", len(df))
print("Total revenue:", round(df["TotalSales"].sum(), 2))
print("CSV created successfully!")
