# ecommerce_sales_analysis

## Project Overview
This project focuses on analyzing e-commerce transaction data using MongoDB to extract meaningful business insights. It explores sales performance, product popularity, customer purchasing behavior, and monthly revenue trends using MongoDB queries and aggregation pipelines.

The goal is to transform raw transaction data into useful insights that can support data-driven business decisions.

## Objectives
- Analyze overall e-commerce sales performance.
- Identify top-selling products based on quantity sold.
- Calculate total revenue generated.
- Analyze monthly sales and order trends.
- Understand customer purchasing patterns.
- Practice MongoDB CRUD operations and aggregation pipelines.

## Technologies Used
- **Database:** MongoDB
- **Programming Language:** Python
- **Libraries:** Pandas, PyMongo
- **Tools:** MongoDB Compass, VS Code, Jupyter Notebook

## Dataset
The project uses an Online Retail transaction dataset containing information such as:
- Invoice Number
- Product Description
- Quantity
- Invoice Date
- Unit Price
- Customer ID
- Country

## Key Analysis Performed

### 1. Top-Selling Products
Identified products with the highest total quantity sold using MongoDB aggregation.

### 2. Revenue Analysis
Calculated total revenue generated from transactions using quantity and unit price.

### 3. Monthly Sales Analysis
Analyzed monthly revenue and order trends by extracting month information from invoice dates.

### 4. Customer Analysis
Explored customer transaction activity and purchasing patterns.

## MongoDB Concepts Used
- Database and Collection Creation
- CRUD Operations
- Query Operators
- Projection
- Sorting and Limiting
- Aggregation Framework
- `$match`, `$group`, `$project`
- `$sum`, `$avg`, `$sort`
- `$addFields`
- `$dateFromString`
- `$cond`

## Project Structure
Ecommerce_Sales_Analysis/
│
├── mongodb_queries/
│   └── analysis_queries.js
│
├── cse494report08.pdf
├── ecommerce_sales_analysis.pbix
├── Online Retail.xlsx
├── online_retail_mongodb.csv
├── prepare_data.py
└── README.md

## Key Learnings
- Working with real-world transactional datasets.
- Importing and managing data in MongoDB.
- Writing complex aggregation pipelines.
- Performing sales and revenue analysis.
- Extracting business insights from raw data.

## Future Improvements
- Develop an interactive sales dashboard.
- Perform advanced customer segmentation.
- Add sales forecasting using Machine Learning.
- Automate data analysis and reporting.
