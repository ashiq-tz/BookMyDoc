import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'

import {v2 as cloudinary} from 'cloudinary'

//API to register user

const registerUser = async (req, res) => {
    try {

        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.json({ success: false, message: "All fields are required" })
        }

        //validating email
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Invalid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Password must be at least 8 characters long" })
        }

        //checking if user already exists
        const existingUser = await userModel.findOne({ email })
        if (existingUser) {
            return res.json({ success: false, message: "User already exists" })
        }

        //hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            email,
            password: hashedPassword
        }

        const newUser = await userModel.create(userData)
        const user = await newUser.save()

        //token 
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

        return res.json({ success: true, message: "User registered successfully", user, token })

    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: error.message })
    }
}

//API to login user
const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body

        if (!email || !password) {
            return res.json({ success: false, message: "All fields are required" })
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Invalid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Password must be at least 8 characters long" })
        }

        const user = await userModel.findOne({ email })
        if (!user) {
            return res.json({ success: false, message: "User not found" })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.json({ success: false, message: "Invalid password" })
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

        return res.json({ success: true, message: "User logged in successfully", user, token })

    } catch (error) {
        console.log(error)
        return res.json({ success: false, message: error.message })
    }
}

//API to get user profile data
const getUserProfile = async (req, res) => {
    try {

        //userId is sent from frontend and set in req.body by authUser middleware
        const { userId } = req.body
        const userData = await userModel.findById(userId).select("-password")

        res.json({ success: true, message: "User profile data fetched successfully", userData })

    } catch (error) {
        console.log(error)
        return res.json({ success: false, message: error.message })
    }
}

//API to update user profile
const updateUserProfile = async (req, res) => {
    try {

        const { userId, name, phone, address, dob, gender } = req.body
        const imageFile = req.file

        if (!name || !phone || !dob || !gender) {
            return res.json({ success: false, message: "Data missinggg" })
        }

        await userModel.findByIdAndUpdate(userId, { name, phone, address: JSON.parse(address), dob, gender })

        if(imageFile){
            //upload image to cloudinary
            const imageUpload = await cloudinary.uploader.upload(imageFile.path,{resource_type:"image"})
            const imageURL = imageUpload.secure_url

            await userModel.findByIdAndUpdate(userId,{image:imageURL})
        }

        res.json({success:true,message:"User profile updated successfully"})

    } catch (error) {
        console.log(error)
        return res.json({ success: false, message: error.message })
    }
}

export {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile
}