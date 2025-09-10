import expres   from 'express'
import {placeOrderStripe,placeOrderRazorpay,placeOrder,allOrders,userOrders,updateStatus} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRouter = expres.Router()

//admin Features
orderRouter.post('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)

//payment Features
orderRouter.post('/place',authUser,placeOrder)
// orderRouter.post('/place',placeOrder)

orderRouter.post('/stripe',authUser,placeOrderStripe)
orderRouter.post('/razorpay',authUser,placeOrderRazorpay)

//user feature
orderRouter.post('/userorders',authUser,userOrders)

export default orderRouter


