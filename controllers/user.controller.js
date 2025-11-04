/** load model for `users` table */
const userModel = require(`../models/index`).user
const md5 = require(`md5`)

/** load Operation from  Sequelize  */
const Op = require(`sequelize`).Op

/** create main controller object */
let userController = {}
/** method for get all users data */
userController.getAllUsers = async (request, response) => {
  /** try-catch for error handling */
    try {
    /** get all users data */
    let users = await userModel.findAll()
    /** send response */
    return response.json({
        success: true,
        data: users,
        message: `All users have been loaded`
    })
    } catch (error) {
    /** send error response */
    return response.json({
        success: false,
        message: error.message
    })
    }
}

/** method for add new user */
userController.addNewUser = async (request, response) => {
  /** try-catch for error handling */
    try {
    /** prepare new user data from request */
    let newUser = {
        username: request.body.username,
        name: request.body.name,
        email: request.body.email,
        password: md5(request.body.password),
        role: request.body.role
    }
    /** save new user data */
    await userModel.create(newUser)
    /** send response */
    return response.json({
        success: true,
        message: `New user has been added`
    })
    } catch (error) {
    /** send error response */
    return response.json({
        success: false,
        message: error.message
    })
    }
}

//Put method for update user data
userController.updateUser = async (request, response) => {
  /** try-catch for error handling */
    try {
    /** prepare updated user data from request */
    let updatedUser = {
        username: request.body.username,
        name: request.body.name,
        email: request.body.email,
        password: md5(request.body.password),
        role: request.body.role
    }
    /** update user data */
    await userModel.update(updatedUser,
        { where: { userID: request.params.userID } })
    /** send response */
    return response.json({  
        success: true,
        message: `User has been updated`
    })
    } catch (error) {
    /** send error response */
    return response.json({
        success: false,
        message: error.message
    })
    }
}
//Delete method for delete user data
userController.deleteUser = async (request, response) => {
  /** try-catch for error handling */
    try {
    /** delete user data */
    await userModel.destroy(
        { where: { userID: request.params.userID } })
    /** send response */
    return response.json({
        success: true,
        message: `User has been deleted`
    })
    } catch (error) {
    /** send error response */
    return response.json({
        success: false,
        message: error.message
    })
    }
}


/** export controller object */
module.exports = userController
