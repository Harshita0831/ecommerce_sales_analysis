// E-COMMERCE SALES ANALYSIS USING MONGODB
// Database: ecommerce_db
// Collection: transactions

// ANALYSIS 1: DATASET OVERVIEW
db.transactions.aggregate([
  {
    $group: {
      _id: null,
      totalRecords: { $sum: 1 },
      invoices: { $addToSet: "$InvoiceNo" },
      products: { $addToSet: "$StockCode" },
      customers: { $addToSet: "$CustomerID" },
      totalRevenue: { $sum: "$TotalSales" }
    }
  },
  {
    $project: {
      _id: 0,
      totalRecords: 1,
      totalInvoices: { $size: "$invoices" },
      totalProducts: { $size: "$products" },
      totalCustomers: {
        $size: {
          $filter: {
            input: "$customers",
            as: "c",
            cond: {
              $and: [
                { $ne: ["$$c", null] },
                { $ne: ["$$c", ""] }
              ]
            }
          }
        }
      },
      totalRevenue: { $round: ["$totalRevenue", 2] }
    }
  }
]);

//ANALYSIS 2: COUNTRY-WISE SALES
db.transactions.aggregate([
  {
    $group: {
      _id: "$Country",
      totalRevenue: { $sum: "$TotalSales" }
    }
  },
  { $sort: { totalRevenue: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      Country: "$_id",
      totalRevenue: { $round: ["$totalRevenue", 2] }
    }
  }
]);

// ANALYSIS 3: BEST-SELLING PRODUCTS
db.transactions.aggregate([
  {
    $group: {
      _id: "$Description",
      totalQuantitySold: {
        $sum: { $toInt: "$Quantity" }
      },
      totalRevenue: { $sum: "$TotalSales" }
    }
  },
  { $sort: { totalQuantitySold: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      Product: "$_id",
      totalQuantitySold: 1,
      totalRevenue: { $round: ["$totalRevenue", 2] }
    }
  }
]);


// ANALYSIS 4: MONTHLY REVENUE

db.transactions.aggregate([
  {
    $addFields: {
      parsedDate: {
        $dateFromString: {
          dateString: "$InvoiceDate",
          format: "%Y-%m-%d %H:%M:%S"
        }
      }
    }
  },
  {
    $group: {
      _id: {
        $dateToString: {
          format: "%Y-%m",
          date: "$parsedDate"
        }
      },
      monthlyRevenue: { $sum: "$TotalSales" }
    }
  },
  { $sort: { _id: 1 } },
  {
    $project: {
      _id: 0,
      Month: "$_id",
      Revenue: { $round: ["$monthlyRevenue", 2] }
    }
  }
]);


// ANALYSIS 5: ORDER ANALYSIS
// Calculate total orders and average order value

db.transactions.aggregate([
  {
    $group: {
      _id: "$InvoiceNo",
      orderValue: { $sum: "$TotalSales" }
    }
  },
  {
    $group: {
      _id: null,
      totalOrders: { $sum: 1 },
      totalRevenue: { $sum: "$orderValue" },
      averageOrderValue: { $avg: "$orderValue" }
    }
  },
  {
    $project: {
      _id: 0,
      totalOrders: 1,
      totalRevenue: { $round: ["$totalRevenue", 2] },
      averageOrderValue: { $round: ["$averageOrderValue", 2] }
    }
  }
]);


// ANALYSIS 5: ORDER ANALYSIS
// Calculate total orders and average order value

db.transactions.aggregate([
  {
    $group: {
      _id: "$InvoiceNo",
      orderValue: { $sum: "$TotalSales" }
    }
  },
  {
    $group: {
      _id: null,
      totalOrders: { $sum: 1 },
      totalRevenue: { $sum: "$orderValue" },
      averageOrderValue: { $avg: "$orderValue" }
    }
  },
  {
    $project: {
      _id: 0,
      totalOrders: 1,
      totalRevenue: { $round: ["$totalRevenue", 2] },
      averageOrderValue: { $round: ["$averageOrderValue", 2] }
    }
  }
]);
