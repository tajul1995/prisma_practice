import { Request, Response } from "express";
import { postService } from "./post.service";

const createPost = async(req:Request,res:Response)=>{

        try {
            const user = req.user
            if(!user){
                return res.status(404).json({
                message:'unauthorized access',
                
            })
            }
            const result = await postService.createPost(req.body,user.id)
            res.status(200).json({
                message:'post  created successfully',
                data:result
            })

        } catch (error:any) {
            res.status(404).json({
                message:'post fail to create',
                data:error.message
            })
        }
}

export const postController={
    createPost

}
    