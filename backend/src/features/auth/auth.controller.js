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
