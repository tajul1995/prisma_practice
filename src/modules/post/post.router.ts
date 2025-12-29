
import express, { NextFunction, Request, Response } from 'express'
import { postController } from './post.controller'
import {auth as betterAuth} from '../../lib/auth'
const router = express.Router()
declare global{
    namespace Express{
        interface Request{
            user?:{
                id:string;
                name:string;
                email:string;
                role:string;
                mailVerified:boolean

            }
        }
    }
}

// MIDDLEWARE
const auth = (...roles:any)=>{
    return async(req:Request,res:Response,next:NextFunction)=>{
        try {
            const session = await betterAuth.api.getSession({
            headers:req.headers as any
        })
        if(!session){
            return res.status(401).json({
                success:false,
                message:'you are not authorized'
            })
        }
        if(!session.user.emailVerified){
            return res.status(401).json({
                success:false,
                message:'your  email is not authorized'
            })
        }

        req.user={
            id:session.user.id,
            name:session.user.name,
            email:session.user.email,
            role:session.user.role as string,
            mailVerified:session.user.emailVerified


        }
        if(roles.length&&!roles.includes(req.user.role)){
            return res.status(401).json({
                success:false,
                message:'forbidden access'
            }) 
        }

        next()
        } catch (error) {
            next(error)
        }
    }
}








router.post('/', auth("USER") ,  postController.createPost)

export const postRouter= router