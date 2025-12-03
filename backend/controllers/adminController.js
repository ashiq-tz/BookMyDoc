import validator from "validator"
import bcrypt from "bcrypt"
import {v2 as cloudinary} from "cloudinary"
import doctorModel from "../models/doctorModel.js"
import jwt from "jsonwebtoken"

//API for adding doctor

const addDoctor = async (req,res) => {
    try {

        const {name,email,password,speciality,degree,experience,about,fees,address} = req.body
        const imageFile = req.file

        //checking for all data to add doctor
        if(!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address){
            return res.status(400).json({success:false,message:"All fields are required"})
        }

        //validating email format
        if(!validator.isEmail(email)){
            return res.status(400).json({success:false,message:"Invalid email format"})
        }

        //validating password
        if(password.length < 8){
            return res.status(400).json({success:false,message:"Password must be at least 8 characters long"})
        }

        //hashing password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword =  await bcrypt.hash(password,salt)

        //upload image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type: "image"})
        const imageUrl = imageUpload.secure_url

        //create/save doctor in db
        const doctorData = {
            name,
            email,
            password:hashedPassword,
            image:imageUrl,
            speciality,
            degree,
            experience,
            about,
            fees,
            address:JSON.parse(address),
            date:Date.now()
        }

        const newDoctor = new doctorModel(doctorData)
        await newDoctor.save()

        return res.status(200).json({success:true,message:"Doctor added successfully"})

    } catch (error) {
        console.log(error);
        return res.status(500).json({success:false,message:error.message})
    }
}

//API for admin login
const loginAdmin = async (req,res) =>{
    try {

        const {email,password} = req.body
        if(!email || !password){
            return res.status(400).json({success:false,message:"All fields are required"})
        }

        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){

            const token = jwt.sign(email+password,process.env.JWT_SECRET)
            res.json({success:true,token})

        }else{
            return res.status(401).json({success:false,message:"Invalid credentials"})
        }
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({success:false,message:error.message})
    }
}

//API to get all doctors list for admin panel
const getAllDoctors = async (req,res) => {
    try {

        const doctors = await doctorModel.find({}).select("-password")
        return res.status(200).json({success:true, doctors})

    } catch (error) {
        console.log(error);
        return res.status(500).json({success:false,message:error.message})
    }
}

export {addDoctor,loginAdmin,getAllDoctors}