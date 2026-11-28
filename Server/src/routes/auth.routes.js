import router from 'express';
import authController from '../controllers/auth.controller.js';
import authenticateUser from '../middlewares/auth.middleware.js';

const AuthRouter = router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
AuthRouter.post('/register',authController.registerUser);

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */
AuthRouter.post('/login',authController.loginUser);


/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
AuthRouter.post('/logout', authController.logoutUser);

/**
 * @route GET /api/auth/get-me
 * @desc Get the current logged in user details
 * @access Private
 */
AuthRouter.get('/get-me', authenticateUser, authController.getMe);

export default AuthRouter;