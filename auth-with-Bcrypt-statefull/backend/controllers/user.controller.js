// controllers\user.controller.js
const db = require("../db/connection");
const { eq } = require("drizzle-orm");
const { userTable, userSessions } = require("../model/user.model");
const bcrypt = require("bcrypt");

// ---------------------- Signup Function
exports.signupFunction = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // find email in DB
    const [existingUser] = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, email));

    // user check validation

    if (existingUser) {
      return res
        .status(400)
        .json({ error: `user with email ${email} already exist` });
    }

    // hashing with bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    // save into DB
    const result = await db
      .insert(userTable)
      .values({
        username: username,
        email: email,
        password: hashedPassword,
      })
      .returning({ id: userTable.id });

    return res.status(201).json({ status: "Account Created", data: result });
  } catch (error) {
    res.status(500).json({ error: "🚫 Internal Server Error...!" });
  }
};

// ---------------------- Login Function
exports.loginFunction = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Email checking into Data Base
    const [existingUser] = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, email));
    // user check validation
    if (!existingUser) {
      return res
        .status(400)
        .json({ error: `🚫 User does not exist with this email...!` });
    }

    // Password Checking through bcript
    const isValidPassword = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isValidPassword) {
      return res.status(400).json({ error: `🚫 Invalid Password...!` });
    }

    // Create Expiration Date
    const expireAt = new Date(); // Current Date and Time
    expireAt.setDate(expireAt.getDate() + 7); // Update Date and Time

    // Create Session for user into DataBase
    const [session] = await db
      .insert(userSessions)
      .values({
        userId: existingUser.id,
        expireAt: expireAt,
      })
      .returning({ id: userSessions.id });

    // Setting cookie for 7 Days
    res.cookie("sessionId", session.id, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Days
    });

    return res.status(200).json({ status: "✅ Welcome to website...!" });
  } catch (error) {
    res.status(500).json({ error: "🚫 Internal Server Error...!" });
  }
};

// ---------------------- Home Function
exports.homeFunction = async (req, res) => {
  try {
    // Is user Data have in req.user
    const userData = req.user;

    if (!userData) {
      return res.status(401).json({ error: "🚫You are not logged in." });
    }

    // is sessionId available ✅

    // All information from userTable (Combine Data )
    return res
      .status(200)
      .json({ status: "✅ Here is your Data...!", data: userData });
  } catch (error) {
    res.status(500).json({ error: "🚫 Internal Server Error...!" });
  }
};

// --------------------------------- Logout Function
exports.logoutFunction = async (req, res) => {
  try {
    const sessionId = req.cookies.sessionId;
    // Update session status to False
    if (sessionId) {
      await db
        .update(userSessions)
        .set({
          isActive: false,
        })
        .where(eq(userSessions.id, sessionId));
    }

    res.clearCookie("sessionId");
    return res.status(200).json({ status: "✅ Logged Out!" });
    
  } catch (error) {
    res.status(500).json({ error: "🚫 Internal Server Error...!" });
  }
};
