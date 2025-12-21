const express = require('express');
const app = express();
const setupDB = require("./config/db.js");
const cors = require("cors");
const authRouter = require("./routes/userRoutes/AuthRoute.js");
const bookRouter = require("./routes/userRoutes/BookRoute.js");
const cartRouter = require("./routes/userRoutes/CartRoute.js");
const imageRouter = require("./routes/userRoutes/ImageStreamingRoute.js");
const paymentRouter = require("./routes/userRoutes/PaymentRoute.js");
const searchRouter = require("./routes/userRoutes/SearchRoute.js");
const wishlistRouter = require("./routes/userRoutes/WishlistRoute.js");
const reviewRouter = require("./routes/userRoutes/ReviewRoute.js");
const orderRouter = require("./routes/userRoutes/OrderRoute.js");
const manageBookRouter = require("./routes/adminRoutes/ManageBooksRoute.js");
const userRouter = require("./routes/userRoutes/UserRoute.js");
const manageOrderRoute = require("./routes/adminRoutes/ManageOrderRoute.js");
const manageUserRoute = require("./routes/adminRoutes/ManageUsersRoute.js")
// const initializedDataForTest = require("./utils/VectorInitializing.js")
require("dotenv").config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
setupDB();
// initializedDataForTest();
app.use("/auth/api",authRouter);
app.use("/book/api",bookRouter);
app.use("/cart/api",cartRouter);
app.use("/stream/api",imageRouter);
app.use("/payment/api",paymentRouter)
app.use(searchRouter);
app.use("/wishlist/api",wishlistRouter);
app.use("/review/api", reviewRouter);
app.use("/order/api",orderRouter);
app.use("/manage-book/api",manageBookRouter);
app.use("/user/api",userRouter);
app.use("/manage-order/api",manageOrderRoute);
app.use("/manage-user/api",manageUserRoute);
app.listen(8080);

