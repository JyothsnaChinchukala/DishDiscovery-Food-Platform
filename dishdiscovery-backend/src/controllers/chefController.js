import { getPool } from "../config/dbLambda.js";

// Get all items of the logged-in chef
export const getChefItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub; // Cognito unique ID

    const query = `
      SELECT id, name, price, type, imageUrl, description, quantity, username
      FROM food
      WHERE user_id = ?
    `;
    const [rows] = await db.execute(query, [userSub]);
    res.status(200).json(rows);
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

// Add a new food item
export const addChefItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub;
    const username = req.user.name; // Get username from Cognito JWT
    const { name, price, type, description } = req.body;

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const query = `
      INSERT INTO food (user_id, username, name, price, type, imageUrl, description)
      VALUES (?,?,?,?,?,?,?)
    `;
    const [result] = await db.execute(query, [
      userSub,
      username,
      name,
      price,
      type,
      imageUrl,
      description,
    ]);

    res
      .status(201)
      .json({ id: result.insertId, message: "Item added successfully" });
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

// Edit a food item
export const editChefItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub;
    const username = req.user.name;
    const { name, price, type, description } = req.body;
    const { id } = req.params;

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    // 1️⃣ Check if another item with same name exists for same user
    const [existing] = await db.execute(
      `SELECT id FROM food WHERE name = ? AND user_id = ? AND id != ?`,
      [name, userSub, id]
    );

    if (existing.length > 0) {
      // 2️⃣ If found, update that record instead of creating duplicate
      const existingId = existing[0].id;
      const updateExisting = `
        UPDATE food 
        SET price = ?, type = ?, imageUrl = COALESCE(?, imageUrl), description = ?, username = ?
        WHERE id = ? AND user_id = ?
      `;
      await db.execute(updateExisting, [
        price,
        type,
        imageUrl,
        description,
        username,
        existingId,
        userSub,
      ]);
      return res.status(200).json({
        message: "Existing item updated (duplicate name detected)",
      });
    }

    // 3️⃣ Else, update current record normally
    const query = `
      UPDATE food 
      SET name = ?, price = ?, type = ?, imageUrl = COALESCE(?, imageUrl), description = ?, username = ?
      WHERE id = ? AND user_id = ?
    `;
    const [result] = await db.execute(query, [
      name,
      price,
      type,
      imageUrl,
      description,
      username,
      id,
      userSub,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Item not found or not yours" });
    }

    res.status(200).json({ message: "Item updated successfully" });
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

// Delete a food item
export const deleteChefItems = async (req, res) => {
  try {
    const db = getPool();
    const userSub = req.user.sub;
    const { id } = req.params;

    const query = `
      DELETE FROM food 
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
