import orderModel from "../models/orderModel.js";
import userModel from "../models/userModels.js";
import Stripe from 'stripe'


//global variable
const currency = 'usd'
const deliveryCharges = 10

//gateway initialize
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

//Place order using COD method
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const orderData = {
      userId,
      items,
      amount,
      address,
      status: "Order Delivered",
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };
    const newOrder = new orderModel(orderData);
    await newOrder.save();

    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "order Placed" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

//Place order using Stripe method
const placeOrderStripe = async (req, res) => {

  try {
    const {userId, items, amount, address } = req.body
    const {origin} = req.headers
    const orderData = {
    userId,
    items,
    amount,
    address,
    status: "OrderPlaced",
    paymentMethod: "stripe",
    payment: false,
    date: Date.now(),
    };

    const newOrder = new orderModel(orderData)
    await newOrder.save()

    const line_items = items.map((item) =>({
      price_data :{
        currency:currency,
        product_data:{
          name:item.name
        },
        unit_amount:item.price * 100
      },
      quantity: item.quantity
    }))
    
    line_items.push({
      price_data:{
        currency:currency,
        product_data:{
          name:'Delivery Charge'
        },
        unit_amount:deliveryCharges * 100
      },
      quantity: 1
    })
    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      line_items,
      mode:'payment',
    })
    res.json({success:true, session_url:session.url});
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }

};

// verify Stripe 
const verifyStripe = async (req, res) =>{
  const {orderId, success, userId} = req.body
  try{
   if(success === 'true'){
    await orderModel.findByIdAndUpdate(orderId, {payment:true});
    await userModel.findByIdAndUpdate(userId, {cartData:{}})
    res.json({success:true})
   }else{
    await orderModel.findByIdAndDelete(orderId)
    res.json({success:false})
   }
  }catch(error){
    res.json({success:false, message:error.message})
  }
}



//Place order using Razorpay method
const placeOrderRazorPay = async (req, res) => {};

//All orders data for Admin Panel
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error.message);
    res.json({ succes: false, message: error.message });
  }
};

//orders data for frontend
const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = await orderModel.find({ userId });
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error.message);
  }
};

//update order Status for admin panel
const updateStatus = async (req, res) => {
  const { orderId, status } = req.body;
  console.log("ORDER STATUS",orderId, status)
  try {
    const result = await orderModel.findByIdAndUpdate(orderId, { status });
    console.log("RESULT:",result)
    res.json({ success: true, message: "status updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  placeOrder,
  placeOrderStripe,
  verifyStripe,
  placeOrderRazorPay,
  allOrders,
  userOrders,
  updateStatus,
};
