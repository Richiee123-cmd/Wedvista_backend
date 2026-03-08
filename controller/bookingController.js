const Booking = require("../models/bookingModels");
const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);


// USER → CREATE BOOKING
exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user.id,
      vendor: req.body.vendor,
      service: req.body.service,
      eventDate: req.body.eventDate,
    });

    res.status(201).json({
      message: "Booking request sent",
      booking,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// VENDOR → VIEW BOOKINGS
exports.getVendorBookings = async (req, res) => {
  const bookings = await Booking.find({ vendor: req.vendor.id })
    .populate("service")
    .populate("user", "name email");

  res.json(bookings);
};

// VENDOR → UPDATE STATUS
exports.updateBookingStatus = async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json({
    message: "Booking status updated",
    booking,
  });
};


//user - get bookings
exports.getUserBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({ user: req.user.id })
      .populate("vendor", "name email")
      .populate("service", "title price");

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// USER → CREATE STRIPE CHECKOUT SESSION
exports.createCheckoutSession = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id)
      .populate("service");

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (!booking.service || !booking.service.price) {
      return res.status(400).json({ error: "Service price missing" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: booking.service.title,
            },
            unit_amount: booking.service.price * 100,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `http://localhost:5173/payment-success/${booking._id}`,
      cancel_url: `http://localhost:5173/my-bookings`,
    });

    res.json({ url: session.url });

  } catch (error) {
    console.log("Stripe Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};



// USER → CONFIRM PAYMENT
exports.confirmPayment = async (req, res) => {
  try {

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: "paid" },
      { new: true }
    );

    res.json(booking);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



