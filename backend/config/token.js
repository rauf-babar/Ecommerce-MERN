import jwt from 'jsonwebtoken';

export const generateToken = async (userID) => {
    try{
        let token = await jwt.sign({userID}, process.env.JWT_SECRET, {expiresIn: '7d'})
        return token
    }
    catch(error){
        console.log("Token generation failed")
    }
}

export const generateTokenAdmin = async (email) => {
    try{
        let token = await jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: '7d'})
        return token
    }
    catch(error){
        console.log("Token generation failed")
    }
}