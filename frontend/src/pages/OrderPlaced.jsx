
import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  FiCheckCircle,
  FiPackage,
  FiArrowRight,
  FiShoppingBag,
  FiCreditCard,
  FiCalendar
} from 'react-icons/fi'

const OrderPlaced = () => {
  const orders = useSelector(state => state.order.orders.products)
  
  console.log("orders",orders)
  const formatDate = (date) => {
    if (!date) return 'Recently placed'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-[#F5F1EB] px-4 py-10 sm:px-8 lg:px-16">

      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#E6D5C4]">
          <FiCheckCircle className="h-11 w-11 text-[#79563D]" />
        </div>

        <p className="text-sm font-semibold uppercase tracking-[4px] text-[#967052]">
          KickHub
        </p>

        <h1 className="mt-3 text-3xl font-bold text-[#191817] sm:text-4xl">
          Thank You For Your Order!
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#82776D]">
          Your order has been successfully placed. We're getting your
          sneakers ready. Get ready to step up your style!
        </p>
      </div>

      {/* Order Summary Header */}
      <div className="mx-auto max-w-5xl">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#191817]">
              Your Orders
            </h2>
            <p className="mt-1 text-sm text-[#82776D]">
              Here is a summary of your purchases.
            </p>
          </div>

          <span className="rounded-full bg-[#E6D5C4] px-4 py-2 text-sm font-semibold text-[#79563D]">
            {orders?.length} {orders.length === 1 ? 'Order' : 'Orders'}
          </span>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] px-5 py-16 text-center">
            <FiShoppingBag className="mx-auto h-14 w-14 text-[#B69A80]" />

            <h2 className="mt-5 text-xl font-bold text-[#191817]">
              No Orders Found
            </h2>

            <p className="mt-2 text-sm text-[#82776D]">
              Looks like you haven't placed any orders yet.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#967052] px-6 py-3 font-semibold text-white transition hover:bg-[#79563D]"
            >
              Explore Sneakers <FiArrowRight />
            </Link>
          </div>
        ) : (

          /* Order Cards */
          <div className="space-y-6">
            {orders.map((order, index) => (

              <div
                key={order._id || index}
                className="overflow-hidden rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] shadow-sm transition hover:shadow-md"
              >

                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5D9CD] bg-[#EFE6DC] px-5 py-5 sm:px-7">

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#82776D]">
                      Order ID
                    </p>

                    <h3 className="mt-1 font-bold text-[#191817]">
                      #{order._id}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 rounded-full bg-[#E2EAD9] px-4 py-2 text-sm font-semibold text-[#526C42]">
                    <FiCheckCircle />
                    Order Confirmed
                  </div>

                </div>

                {/* Customer Details */}
                <div className="grid gap-5 px-5 py-6 sm:grid-cols-3 sm:px-7">

                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#EADBCB] p-3">
                      <FiPackage className="h-5 w-5 text-[#79563D]" />
                    </div>

                    <div>
                      <p className="text-xs text-[#82776D]">Customer</p>
                      <p className="font-semibold text-[#191817]">
                        {order.shippingAddress?.fullName || 'Customer'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#EADBCB] p-3">
                      <FiCreditCard className="h-5 w-5 text-[#79563D]" />
                    </div>

                    <div>
                      <p className="text-xs text-[#82776D]">Payment Method</p>
                      <p className="font-semibold capitalize text-[#191817]">
                        {order?.paymentMethod}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#EADBCB] p-3">
                      <FiCalendar className="h-5 w-5 text-[#79563D]" />
                    </div>

                    <div>
                      <p className="text-xs text-[#82776D]">Order Date</p>
                      <p className="font-semibold text-[#191817]">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                  </div>

                </div>

                
                {/* Products */}
                {order.products?.length > 0 && (
                  <div className="mx-5 border-t border-[#E5D9CD] py-5 sm:mx-7">

                    <h4 className="mb-4 font-bold text-[#191817]">
                      Ordered Products
                    </h4>

                    <div className="space-y-4">
                      {order.products.map((product, productIndex) => (
                        <div
                          key={product._id || productIndex}
                          className="flex items-center gap-4"
                        >
                          <img
                            src={
                              Array.isArray(product.image)
                                ? product.image[0]
                                : product.image
                            }
                            alt={product.name}
                            className="h-20 w-20 rounded-xl bg-[#EFE6DC] object-contain"
                          />

                          <div className="min-w-0 flex-1">
                            <h5 className="font-semibold text-[#191817]">
                              {product.name}
                            </h5>

                            <p className="mt-1 text-sm text-[#82776D]">
                              Size: {product.selectedSize || 'N/A'} · Qty: {product.quantity || 1}
                            </p>
                          </div>

                          <p className="font-semibold text-[#191817]">
                            ₹{Number(product.price || 0).toLocaleString('en-IN')}
                          </p>
                        </div>
                      ))}
                    </div>

                  </div>
                )}


                {/* Total */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5D9CD] bg-[#F0E7DC] px-5 py-5 sm:px-7">

                  <div>
                    <p className="text-sm text-[#82776D]">
                      Total Amount
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-[#79563D]">
                      ₹{Number(order.totalPrice || 0).toLocaleString('en-IN')}
                    </h2>
                  </div>

                  <Link
                    to="/account/myorder"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#191817] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#79563D]"
                  >
                    View Order Details <FiArrowRight />
                  </Link>

                </div>

              </div>
            ))}
          </div>
        )}

        {/* Bottom Actions */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/shop"
            className="rounded-lg border border-[#967052] px-7 py-3 font-semibold text-[#79563D] transition hover:bg-[#EADBCB]"
          >
            Continue Shopping
          </Link>

          <Link
            to="/account/myorder"
            className="rounded-lg bg-[#967052] px-7 py-3 font-semibold text-white transition hover:bg-[#79563D]"
          >
            Track My Orders
          </Link>
        </div>

      </div>
    </div>
  )
}

export default OrderPlaced
