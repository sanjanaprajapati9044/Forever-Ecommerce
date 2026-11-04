import express from 'express'
import authuser from '../middleware/auth.js'
import {addToCart, updateUserCart, getUserCart,}  from '../controllers/cartController.js'

const cartRouter = express.Router();
cartRouter.post('/get',authuser, getUserCart);
cartRouter.post('/add',authuser,addToCart);
cartRouter.post('/update',authuser,updateUserCart);

export default cartRouter