import * as authserivce from "./auth.serivce.js";
export async function register(req,res,next) {
    try{
const{userName ,email ,password}=req.body;
const user = await authserivce.register(userName, email, password);
res.status(201).json({
  message: "user created successfully",
  success: true,
  data: user
});
    }
    catch(err)
    {
        next(err);
    }
    
}