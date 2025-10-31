import { getPool } from "../config/dbLambda.js";

export const getCartItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub; // Cognito unique ID

    // get all food items of user from cart table
    // we store user_id in cart table as Cognito sub now
    const query = `
      SELECT c.id AS id, f.name AS name, f.price AS price, f.type AS type, 
             f.imageUrl AS imageUrl, f.description AS description, c.quantity AS quantity
      FROM cart AS c
      JOIN food AS f ON c.food_id = f.id 
      WHERE c.user_id = ?
    `;
    const [rows] = await db.execute(query, [userSub]);
    res.status(200).json(rows);
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

export const addCartItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub; // Cognito ID
    const { food_id, quantity } = req.body;

    // check if food item already exists in cart table
    const isItemExists = `
      SELECT * FROM cart
      WHERE food_id = ? AND user_id = ?
    `;
    const [existing] = await db.execute(isItemExists, [food_id, userSub]);

    if (existing.length > 0) {
      const updateQuery = `
        UPDATE cart 
        SET quantity = quantity +  ? 
        WHERE food_id = ? AND user_id = ?
      `;
      await db.execute(updateQuery, [quantity, food_id, userSub]);
      return res.status(200).json({ message: "Cart updated successfully" });
    }

    // insert if food item not present
    const query = `
      INSERT INTO cart (user_id, food_id, quantity)
      VALUES (?,?,?)
    `;
    const [result] = await db.execute(query, [userSub, food_id, quantity]);
    res
      .status(201)
      .json({ id: result.insertId, message: "Item added successfully" });
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

export const editCartItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub;
    const { quantity } = req.body;
    const { id } = req.params;

    const query = `
      UPDATE cart 
      SET quantity = ?
      WHERE id = ? AND user_id = ?
    `;
    const [result] = await db.execute(query, [quantity, id, userSub]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Item not found or not yours" });
    }

    res.status(200).json({ message: "Item updated successfully" });
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

export const deleteCartItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub;
    const { id } = req.params;

    const query = `
      DELETE FROM cart 
      WHERE id = ? AND user_id = ?
    `;
    const [result] = await db.execute(query, [id, userSub]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Item not found or not yours" });
    }

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};
