const Product = require("../models/product");

// add company filter in api and make api work better
// http://localhost:4001/api/products?company=apple&name=kuch bhi ulta pulta

// is case me hum jab company=ihone bhej rhe aur sath me name bhi bhej rhe h lekin hum jab hit kr kr rhe toh sirf empty data a raha
// isko avoid krne k liye humne query object banaya h

// const getAllProducts = async (req,res) =>{
//   const {company} = req.query;
//   const queryObject = {};

//   if(company){
//     queryObject.company  = company;
//   }
// }

// Add Advanced filtering searching functionality in api
// http://localhost:4001/api/products?company=apple&name=iphone
// pure data me jaha iphone aata hoga woh sb ayega for eg iphone 13 , iphone 14 etc.
// upar wale me ye sb nhi ata tha

// const getAllProducts = async (req, res) => {
//   const { company } = req.query;
//   const queryObject = {};

//   if (company) {
//     queryObject.company = company;
//   }

//   if (name) {
//     queryObject.name = {
//       $regex: name,
//       $options: "i",
//     };
//     console.log(queryObject);
//   }
//   if (price) {
//     queryObject.price = price;
//   }
// };

// ADD SORT FUNCTIONALITY IN API(ASC TO DESC )
// http://localhost:4001/api/products?sort=price

const getAllProducts = async (req, res) => {
  const { company, name, price, sort, select } = req.query;
  const queryObject = {};

  if (company) {
    queryObject.company = company;
  }

  if (name) {
    queryObject.name = {
      $regex: name,
      $options: "i",
    };
    console.log(queryObject);
  }
  if (price) {
    queryObject.price = price;
  }
  let apiData = Product.find(queryObject);

  // sort functionality
  if (sort) {
    // let sortFix = sort.replace(",", " ");
    let sortFix = sort.split(",").join(" ");
    apiData = apiData.sort(sortFix);
  }
  console.log(queryObject);

  // select functionality
  // select ={name,price}
  // ?select=name,company -> ye chal raha
  // ?select=name,price,company -> ye nhi chal raha
  // teen ka chalne k liye replace ki jgah pr split use krna pdega
  if (select) {
    // let selectFix = select.replace(",", " ");
    let selectFix = select.split(",").join(" ");
    apiData = apiData.select(selectFix);
  }

  let page = Number(req.query.page) || 1;
  let limit = Number(req.query.limit) || 3;

  let skip = (page - 1) * limit;

  apiData = apiData.skip(skip).limit(limit);

  console.log(queryObject);

  const mydata = await apiData;
  res.status(200).json({ success: true, count: mydata.length, mydata });
};

// const getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.status(200).json({ success: true, count: products.length, products });
//   } catch (error) {
//     res
//       .status(500)
//       .json({ success: false, message: "Server error", error: error.message });
//   }
// };

const getAllProductsTesting = async (req, res) => {
  // const mydata = await Product.find(req.query).sort("name -price");
  const mydata = await Product.find(req.query).select("name price");
  res.status(200).json({ message: "I get my products testing" });
};

const createProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    console.log("showind error if ", req.body);
    if (!name || price === undefined) {
      return res
        .status(400)
        .json({ success: false, message: "name and price are required" });
    }

    const product = await Product.create({ name, price, description });
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};

module.exports = { getAllProducts, getAllProductsTesting, createProduct };
