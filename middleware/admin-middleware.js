const isAdminUser = (req,res,next) =>{
  if(req.emailInfo.role!== "admin"){
    return res.status(409).json({
      success:false,
      message:"Access Denied Admin Rights Required"
    })
  }
  next()
}

module.exports = isAdminUser