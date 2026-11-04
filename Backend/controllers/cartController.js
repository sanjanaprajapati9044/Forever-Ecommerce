import userModel from "../models/userModels.js";

// add products to user cart
const addToCart = async (req, res) => {
  
    const {userId, itemId, size} = req.body
    const userData = await userModel.findById(userId);
    let cartData = await userData.cartData || {};
    
    try{

      if(cartData[itemId]){
        if(cartData[itemId][size]){
            cartData[itemId][size] += 1;
        }else{
            cartData[itemId][size] = 1
        }
      }else{
        cartData[itemId] = {}
        cartData[itemId][size] = 1
      }

      await userModel.findByIdAndUpdate(userId, {cartData})
      res.json({succes:true, message:'added to cart'})

    }catch(error){
        console.log(error)
        res.json({success:false, message:error.message})
      
    }

}

//update products to user cart
const updateUserCart = async (req, res) => {
  try{
    const {userId, itemId, size, quantity } = req.body
    const userData = await userModel.findById(userId);
    let cartData = await userData.cartData;

    cartData[itemId][size] = quantity
    await userModel.findByIdAndUpdate(userId, {cartData})
    res.json({succes:true, message:'cart updated'})

  }catch(error){
    console.log(error)
    res.json({success:false, message:error.message})
  }
}

//get products to user cart
const getUserCart = async (req, res) => {
    try {
      const {userId} = req.body
      const userData = await userModel.findById(userId);
      let cartData = await userData.cartData
      res.json({success:true, cartData})

    } catch (error) {
      console.log(error.message);
      res.json({success:false, message:error.message});
    }

}
export  {addToCart, updateUserCart, getUserCart}