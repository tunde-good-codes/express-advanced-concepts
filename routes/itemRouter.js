const express = require("express");
const { asyncHandler, ApiError } = require("../middleware/ErrorHandler");
const router = express.Router();

const items = [
  {
    id: 1,
    name: "tao1",
  },
  {
    id: 2,
    name: "tao2",
  },
  {
    id: 3,
    name: "tao3",
  },
  {
    id: 4,
    name: "tao4",
  },
  {
    id: 5,
    name: "tao5",
  },
];

router.get(
  "/items",
  asyncHandler(async (req, res) => {
    res.json(items);
  })
);

router.post(
  "/items",
  asyncHandler(async (req, res) => {
    if (!req.body.name) {
      throw new ApiError("item name is required", 400);
    }

    const newItems = {
      id: items.length + 1,
      name: req.body.name,
    };

    items.push(newItems)

    res.status(201).json({
        data:newItems
    })
  })
);

module.exports = router;
