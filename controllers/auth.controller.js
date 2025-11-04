
const md5 = require('md5');

const { user: userModel } = require('../controllers/user.controller');


/** create main controller object */
let authController = {}
/** method for login */
authController.login = async (request, response) => {
  /** try-catch for error handling */   
    try {
    /** get username and password from request */
    let username = request.body.username
    let password = request.body.password
    /** find user by username and password */
    let user = await userModel.findOne({
        where: {
        username: username,
        password: md5(password)
        }
    })  
    /** if user not found */
    if (!user) {
        return response.json({
        success: false,
        message: `Invalid username or password`
        })
    }
    /** create JWT token */
    let token = jwt.sign({
        userID: user.userID,
        username: user.username,
        role: user.role
    }, tokenSecret)
    /** send response */
    return response.json({
        success: true,
        message: `Login successful`,
        token: token
    })
    } catch (error) {
    /** send error response */
    return response.json({
        success: false,
        message: error.message
    })
    }
    
}
//Get method for verify token
authController.verifyToken = async (request, response) => {
  /** try-catch for error handling */
    try {
    /** get token from request header */
    const authHeader = request.headers && request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return response.status(401).json({
            success: false,
            message: 'Authorization header missing or malformed'
        });
    }
    let token = authHeader.split(' ')[1];
    /** verify token */
    let decoded = jwt.verify(token, tokenSecret);
    /** send response */
    return response.json({
        success: true,
        message: `Token is valid`,
        data: decoded
    })
    } catch (error) {
    /** send error response */
    return response.status(401).json({
        success: false,
        message: error.message
    })
    }   
}


//Delete method for logout
authController.logout = async (request, response) => {
  /** try-catch for error handling */
    try {
    /** send response */
    return response.json({
        success: true,
        message: `Logout successful`
    })
    } catch (error) {
    /** send error response */
    return response.json({  
        success: false,
        message: error.message
    })
    }
}

module.exports = authController