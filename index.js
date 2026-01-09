/*
CREATE DATABASE store

CREATE TABLE products (
product_id INT PRIMERY KEY AUTOINCREMENT,
product_name VARCHAR(55) NOT NULL,
price DECIMAL(10,3) ,
stockQuantity INIT,
supplierId INT,

CONSTRAINT FK-S-P FORGIEN KEY (supplierId) REFERANCE suppliers(supplierId)
)


CREATE TABLE suppliers(
supplierId INT PRIMERY KEY AUTOINCREMENT,
suplierName VARCHAR(55) NOT NULL,
contactNumb  VARCHAR(55) ,
)

CREATE TABLE sales(
salesId INT PRIMERY KEY AUTOINCREMENT,
soldQuantity INT NOT NULL,
saleDate DATE ,
productId  INT ,


CONSTRAINT FK-Sales-P FORGIEN KEY (productId) REFERANCE products(product_id)
)

*/
//2. ALTER TABLE projects ADD  Category VARCHAR(100)
// 3.ALTER TABLE projects DROP column Category
// 4. ALTER TABLE suppliers MODIFY  COLUMN ContactNumber VARCHAR(15)
// 5.ALTER TABLE projects MODIFY COLUMN productName VARCHAR(55) NOT NULL
//6.INSERT INTO `suppliers`(`supplierName`, `contactNumber`) VALUES ('FreshFoods','01001234567')
//6.2.2. INSERT INTO Products (product_name, price, stockQuality, Category,supplierId)VALUES('Milk', 15.00, 50, 'FreshFoods',1),('Bread', 10.00, 30, 'FreshFoods',1),('Eggs', 20.00, 40, 'FreshFoods',1);
//6.2.3. INSERT INTO Sales (ProductID, QuantitySold, SaleDate)VALUES (4, 2, '2025-05-20');
//7.UPDATE Products SET Price = 25.00 WHERE product_name = 'Bread';
const express = require("express");
const sql = require("mysql2");
const connection = sql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "store",
});
connection.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("database connected");
  }
});
const app = express();
app.use(express.json());

// update price
app.patch("/update/price/:id", (req, res) => {
  let { id } = req.params;
  let { price } = req.body;
  connection.query(
    `UPDATE products SET price='${price}' WHERE product_id = '${id}'`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "something went wrong" });
        return;
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "price updated successfully" });
          return;
        } else {
          res.json({ message: "server down" });
          return;
        }
      }
    }
  );
});

//delete product
app.delete("/delete/product/:id", (req, res) => {
  let { id } = req.params;
  connection.query(
    `DELETE FROM products WHERE product_id ='${id}'`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "something went wrong" });
        return;
      } else {
        if (affectedRows > 0) {
          res.json({ message: "deleted successuffly" });
          return;
        } else {
          res.json({ message: "server down" });
        }
      }
    }
  );
});

//total quantity sold
app.get("/all/sold/quantity", (req, res) => {
  connection.query(
    `SELECT productId, SUM(quantitySold) AS total_sold FROM sales GROUP BY productId;`,
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json({ message: "something went wrong" });
      }
      res.json(result);
    }
  );
});
//max stock
app.get("/max/stock/product", (req, res) => {
  connection.query(
    `SELECT MAX(stockQuality) AS max_stock FROM products`,
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json({ message: "something went wrong" });
      }
      res.json(result);
    }
  );
});
//supplier with start f
app.get("/find/supplier/name", (req, res) => {
  connection.query(
    `SELECT * FROM suppliers WHERE supplierName LIKE 'F%';`,
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json({ message: "something went wrong" });
      }
      res.json(result);
    }
  );
});
// show empty sold
app.get("/find/empty/sold", (req, res) => {
  connection.query(
    `SELECT p.* FROM products p LEFT JOIN sales s ON p.product_id = s.productId WHERE s.quantitySold IS NULL`,
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json({ message: "something went wrong" });
      }
      res.json(result);
    }
  );
});
//get all sales
app.get("/all/sales", (req, res) => {
  connection.query(
    `SELECT s.*, p.product_name FROM sales s JOIN products p ON s.productId = p.product_id`,
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json({ message: "something went wrong" });
      }
      res.json(result);
    }
  );
});
app.listen("3000", () => {
  console.log("server is running");
});
