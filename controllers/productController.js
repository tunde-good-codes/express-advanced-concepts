const Product = require("../models/Product");

const insertProductSample = async (req, res) => {
  // sampleProductData.js

  const sampleProducts = [
    {
      name: "Wireless Mouse",
      category: "Electronics",
      price: 25.99,
      inStock: true,
      tags: ["computer", "accessories", "wireless"],
    },
    {
      name: "Gaming Keyboard",
      category: "Electronics",
      price: 79.99,
      inStock: true,
      tags: ["computer", "gaming", "RGB"],
    },
    {
      name: "Office Chair",
      category: "Furniture",
      price: 149.5,
      inStock: false,
      tags: ["furniture", "office", "ergonomic"],
    },
    {
      name: "Running Shoes",
      category: "Sports",
      price: 89.0,
      inStock: true,
      tags: ["sportswear", "running", "fitness"],
    },
    {
      name: "Bluetooth Speaker",
      category: "Electronics",
      price: 45.75,
      inStock: true,
      tags: ["music", "portable", "wireless"],
    },
    {
      name: "Coffee Mug",
      category: "Kitchen",
      price: 12.0,
      inStock: true,
      tags: ["kitchen", "mug", "drinkware"],
    },
    {
      name: "Yoga Mat",
      category: "Sports",
      price: 29.99,
      inStock: true,
      tags: ["fitness", "exercise", "health"],
    },
    {
      name: "LED Desk Lamp",
      category: "Home Decor",
      price: 39.99,
      inStock: false,
      tags: ["lighting", "home", "study"],
    },
  ];

  try {
    const result = await Product.insertMany(sampleProducts);

    if (!result) {
      return res.status(400).json({
        success: false,
        message: "failed to insert data",
      });
    }
    res.status(201).json({
      success: true,
      data: result,
      message: `insert ${result.length} sample products`,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "ooops result not inserted!",
    });
  }
};

const getProductStat = async (req, res) => {
  try {
    const result = await Product.aggregate([
      //stage 1

      {
        $match: {
          inStock: true,
          price: {
            $gte: 45,
          },
        },
      },

      //stage 2 : group documents
      {
        $group: {
          _id: "$category",
          avgPrice: {
            $avg: "$price",
          },
          totalCount: {
            $sum: 1,
          },
        },
      },
    ]);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "no product with the characterization found",
      });
    }

    res.status(200).json({
      success: true,
      total: result?.length,
      data: result,
      message: "product found successfully",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "ooops result not inserted!",
    });
  }
};

const getProductAnalysis = async (req, res) => {
  try {
    const result = await Product.aggregate([
      {
        $match: {
          category: "Electronics",
        },
      },
       {
          $group: {
            _id: null,
            totalRevenue: {
              $sum: "$price",
            },
            averagePrice: {
              $avg: "$price",
            },
            maxProductPrice: {
              $max: "$price",
            },
            minProductPrice: {
              $min: "$price",
            },
          },
        },

        {
          $project: {
            _id: 0,
            totalRevenue: 1,
            averagePrice: 1,
            maxProductPrice: 1,
            minProductPrice: 1,
            priceRange: {
              $subtract: ["$maxProductPrice", "$minProductPrice"],
            },
          },
        },
    ]);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};
module.exports = {
  insertProductSample,
  getProductStat,getProductAnalysis
};
