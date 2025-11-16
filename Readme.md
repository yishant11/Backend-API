# Express.js API Guide

## Understanding req.query, req.params, and req.body

### 1. Using req.params (for URL parameters)

Used for getting a specific item like a product by ID.

#### 📌 Route:
```javascript
app.get("/product/:id", (req, res) => {
  const productId = req.params.id;
  res.send(`You requested product ID: ${productId}`);
});
```

#### 📌 Request:
```
GET /product/15
```

#### 📌 Output:
```
You requested product ID: 15
```

#### Common Use:
- Get single product
- Get user profile
- Delete by ID
- Update by ID

### 2. Using req.query (for search, filter, pagination)

#### 📌 Route:
```javascript
app.get("/products", (req, res) => {
  const { category, price, sort } = req.query;
  res.json({ category, price, sort });
});
```

#### 📌 Request:
```
GET /products?category=mobile&price=500&sort=asc
```

#### 📌 Output:
```json
{
  "category": "mobile",
  "price": "500",
  "sort": "asc"
}
```

#### ✔ Common Use:
- Searching
- Filtering
- Sorting
- Pagination (?page=1&limit=10)

### 3. Using req.body (for POST, PUT, PATCH)

Used to send form data or JSON data from frontend or Postman.

#### 📌 Route:
```javascript
app.post("/products", (req, res) => {
  const { name, price } = req.body;
  res.json({ message: "Product received", name, price });
});
```

#### 📌 Request Body (JSON):
```json
{
  "name": "iPhone",
  "price": 99999
}
```

#### 📌 Output:
```json
{
  "message": "Product received",
  "name": "iPhone",
  "price": 99999
}
```

#### ✔ Common Use:
- Creating new product
- User registration
- Login
- Updating data


## Pagination Example Using req.query

#### 📌 Route:
```javascript
app.get("/products", async (req, res) => {
  // Get page and limit from query
  const page = Number(req.query.page) || 1;      // default page = 1
  const limit = Number(req.query.limit) || 10;   // default limit = 10

  const skip = (page - 1) * limit;               // formula: skip = (page - 1) * limit

  try {
    const products = await Product.find()
      .skip(skip)     // skip items
      .limit(limit);  // limit items

    res.json({
      success: true,
      page,
      limit,
      results: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

#### 📌 Example Requests

**👉 Page 1 with limit 5**
```
GET /products?page=1&limit=5
```
Meaning: show first 5 products  
`skip = (1 − 1) × 5 = 0`

**👉 Page 2 with limit 5**
```
GET /products?page=2&limit=5
```
Meaning: show next 5 products  
`skip = (2 − 1) × 5 = 5`

**👉 Page 3 with limit 10**
```
GET /products?page=3&limit=10
```
Meaning: show products from 21–30  
`skip = (3 − 1) × 10 = 20`

#### 📌 Simple Summary

| Query | Meaning |
|-------|--------|
| `page` | Which page you want |
| `limit` | How many items per page |
| `skip` | How many items to skip |