
import React from 'react'
import { useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import {
  FiPackage,
  FiCheckCircle,
  FiTruck,
  FiMapPin,
  FiCreditCard,
  FiArrowLeft,
  FiShoppingBag
} from 'react-icons/fi'

const OrderDetails = () => {

  const { orderId } = useParams()

  const orders = useSelector(state => state.order.orders.products || [])

  // Find selected order
  const order = orders.find(
    item => String(item._id) === String(orderId)
  )

  if (!order) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
        <FiPackage className="h-16 w-16 text-[#B69A80]" />

        <h2 className="mt-5 text-2xl font-bold text-[#191817]">
          Order Not Found
        </h2>

        <p className="mt-2 text-sm text-[#82776D]">
          We couldn't find the order you're looking for.
        </p>

        <Link
          to="/account/myorder"
          className="mt-6 rounded-lg bg-[#967052] px-6 py-3 text-white"
        >
          Back to My Orders
        </Link>
      </div>
    )
  }

  const products = order.products || []

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  // Order tracking steps
  const steps = [
    { name: 'Order Placed', icon: FiCheckCircle },
    { name: 'Processing', icon: FiPackage },
    { name: 'Shipped', icon: FiTruck },
    { name: 'Delivered', icon: FiCheckCircle }
  ]

  const statusOrder = ['Processing', 'Shipped', 'Delivered']

  const currentStep = order.status === 'Delivered'
    ? 3
    : order.status === 'Shipped'
      ? 2
      : 1

  const isCancelled = order.status === 'Cancelled'

  return (
    <div className="min-h-screen">

      {/* Back Button */}
      <Link
        to="/account/myorder"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#79563D] hover:text-[#191817]"
      >
        <FiArrowLeft />
        Back to My Orders
      </Link>

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#191817]">
          Order Details
        </h1>

        <div className="mt-3 h-1 w-16 rounded-full bg-[#967052]" />

        <p className="mt-3 text-sm text-[#82776D]">
          View your order information and track your purchase.
        </p>
      </div>

      {/* Order Confirmation Banner */}
      <div className="rounded-2xl bg-[#191817] p-6 text-white sm:p-8">

        <div className="flex flex-wrap items-center justify-between gap-5">

          <div>
            <p className="text-sm text-[#B69A80]">
              Order Number
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              #{order._id}
            </h2>

            <p className="mt-2 text-sm text-gray-300">
              Placed on {formatDate(order.createdAt)}
            </p>
          </div>

          <div className="rounded-xl bg-[#EADBCB] p-4 text-center text-[#79563D]">
            <FiPackage className="mx-auto h-7 w-7" />

            <p className="mt-2 text-sm font-bold">
              {order.status || 'Processing'}
            </p>
          </div>

        </div>

      </div>

      {/* Order Tracking */}
      <div className="mt-7 rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] p-6 sm:p-8">

        <h2 className="text-xl font-bold text-[#191817]">
          Order Tracking
        </h2>

        {isCancelled ? (

          <p className="mt-5 rounded-lg bg-red-50 p-4 font-semibold text-red-700">
            This order has been cancelled.
          </p>

        ) : (

          <div className="mt-8 grid grid-cols-4 gap-2">

            {steps.map((step, index) => {
              const Icon = step.icon
              const completed = index <= currentStep

              return (
                <div
                  key={step.name}
                  className="relative flex flex-col items-center text-center"
                >

                  <div className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    completed
                      ? 'bg-[#967052] text-white'
                      : 'bg-[#EADBCB] text-[#A99582]'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className={`mt-3 text-xs font-semibold sm:text-sm ${
                    completed ? 'text-[#79563D]' : 'text-[#A99582]'
                  }`}>
                    {step.name}
                  </p>

                </div>
              )
            })}

          </div>

        )}

        <p className="mt-6 text-sm text-[#82776D]">
          {order.status === 'Delivered'
            ? 'Your order has been delivered.'
            : order.status === 'Shipped'
              ? 'Your order is on its way.'
              : order.status === 'Cancelled'
                ? 'Your order is cancelled.'
                : 'Your order is being processed.'}
        </p>

      </div>

      {/* Product Details */}
      <div className="mt-7 rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] p-6 sm:p-8">

        <h2 className="mb-6 text-xl font-bold text-[#191817]">
          Ordered Products
        </h2>

        <div className="space-y-6">

          {products.map((product, index) => (

            <div
              key={product._id || index}
              className="flex flex-wrap items-center gap-4 border-b border-[#E5D9CD] pb-5 last:border-0 last:pb-0"
            >

              <img
                src={
                  Array.isArray(product.image)
                    ? product.image[0]
                    : product.image
                }
                alt={product.name}
                className="h-24 w-24 rounded-xl bg-[#EFE6DC] object-contain"
              />

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-[#191817]">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-[#82776D]">
                  Size: {product.selectedSize || 'N/A'}
                </p>

                <p className="mt-1 text-sm text-[#82776D]">
                  Quantity: {product.quantity || 1}
                </p>
              </div>

              <p className="font-bold text-[#79563D]">
                ₹{(
                  Number(product.price || 0) *
                  Number(product.quantity || 1)
                ).toLocaleString('en-IN')}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Shipping and Payment */}
      <div className="mt-7 grid gap-6 md:grid-cols-2">

        {/* Shipping Address */}
        <div className="rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] p-6">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#EADBCB] p-3">
              <FiMapPin className="h-5 w-5 text-[#79563D]" />
            </div>

            <h2 className="text-lg font-bold text-[#191817]">
              Shipping Address
            </h2>
          </div>

          <div className="mt-5 space-y-2 text-sm text-[#82776D]">

            <p className="font-semibold text-[#191817]">
              {order.shippingAddress?.fullName || 'N/A'}
            </p>

            <p>{order.shippingAddress?.address || 'Address not available'}</p>

            <p>{order.shippingAddress?.phone || ''}</p>

            <p>{order.shippingAddress?.email || ''}</p>

          </div>

        </div>

        {/* Payment Details */}
        <div className="rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] p-6">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#EADBCB] p-3">
              <FiCreditCard className="h-5 w-5 text-[#79563D]" />
            </div>

            <h2 className="text-lg font-bold text-[#191817]">
              Payment Details
            </h2>
          </div>

          <div className="mt-5 space-y-4 text-sm">

            <div className="flex justify-between">
              <span className="text-[#82776D]">Payment Method</span>
              <span className="font-semibold capitalize text-[#191817]">
                {order.paymentMethod || 'N/A'}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#82776D]">Products</span>
              <span className="font-semibold text-[#191817]">
                {products.length}
              </span>
            </div>

            <div className="flex justify-between border-t border-[#E5D9CD] pt-4">
              <span className="font-semibold text-[#191817]">
                Total Amount
              </span>

              <span className="text-xl font-bold text-[#79563D]">
                ₹{Number(order.totalPrice || 0).toLocaleString('en-IN')}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Button */}
      <div className="mt-8 flex flex-wrap gap-4">

        <Link
          to="/shop"
          className="flex items-center gap-2 rounded-lg bg-[#967052] px-6 py-3 font-semibold text-white transition hover:bg-[#79563D]"
        >
          <FiShoppingBag />
          Continue Shopping
        </Link>

      </div>

    </div>
  )
}

export default OrderDetails
