const { authenticateAdmin } = require("./auth.service");
const { createActivityLog } = require("../activity-log/activityLog.service");

async function recordAuthActivity({ admin, action }) {
  try {
    await createActivityLog({
      adminId: admin.id,
      action,
      entityType: "admin",
      entityId: admin.id,
      metadata: {
        email: admin.email,
      },
    });
  } catch (error) {
    // Kegagalan pencatatan log tidak boleh menggagalkan proses autentikasi.
    console.error("Failed to record authentication activity:", error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password ||
      password.length > 128
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const admin = await authenticateAdmin(email, password);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      req.session.admin = admin;

      req.session.save(async (saveError) => {
        if (saveError) {
          return next(saveError);
        }

        await recordAuthActivity({
          admin,
          action: "auth.login",
        });

        return res.json({
          success: true,
          message: "Login successful",
          admin: req.session.admin,
        });
      });
    });
  } catch (error) {
    next(error);
  }
}

function getCurrentAdmin(req, res) {
  if (!req.session?.admin) {
    return res.status(401).json({
      success: false,
      message: "Not authenticated",
    });
  }

  return res.json({
    success: true,
    admin: req.session.admin,
  });
}

function logout(req, res, next) {
  if (!req.session) {
    res.clearCookie("hmif.sid");

    return res.json({
      success: true,
      message: "Logout successful",
    });
  }

  const admin = req.session.admin;

  req.session.destroy(async (error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie("hmif.sid", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    if (admin) {
      await recordAuthActivity({
        admin,
        action: "auth.logout",
      });
    }

    return res.json({
      success: true,
      message: "Logout successful",
    });
  });
}

module.exports = {
  login,
  getCurrentAdmin,
  logout,
};
