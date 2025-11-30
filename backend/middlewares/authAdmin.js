import jwt from "jsonwebtoken"

//admin authentication middleware
const authAdmin = async (req,res,next) => {
    try {

        //atoken 'means' admin token
        const {atoken} = req.headers
        if(!atoken){
            return res.status(401).json({success:false,message:"Unauthorized!! not authorized, login again"})
        }

        const token_decode = jwt.verify(atoken,process.env.JWT_SECRET)

        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.status(401).json({success:false,message:"Unauthorized"})
        }

        next()
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({success:false,message:error.message})
    }
}

export default authAdmin