
import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FiPackage, FiArrowRight } from 'react-icons/fi'

const MyOrders = () => {

  const orders = useSelector(state => state.order.orders.products || [])
  console.log(orders)

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700'
      case 'Shipped':
        return 'bg-[#EADBCB] text-[#79563D]'
      case 'Cancelled':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-[#EADBCB] text-[#79563D]'
    }
  }

  return (
    <div>

      {/* Heading */}
      <h1 className="text-3xl font-bold text-[#191817]">
        My Orders
      </h1>

      <div className="mt-3 h-1 w-16 rounded-full bg-[#967052]" />

      <p className="mt-3 text-sm text-[#82776D]">
        Track and manage your orders.
      </p>

      {/* Empty Orders */}
      {orders.length === 0 ? (

        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl bg-[#F5F1EB] py-16 text-center">

          <FiPackage className="mb-4 h-14 w-14 text-[#B69A80]" />

          <h2 className="text-xl font-semibold text-[#191817]">
            No Orders Yet
          </h2>

          <p className="mt-2 text-sm text-[#82776D]">
            You haven't placed any orders yet.
          </p>

          <Link
            to="/shop"
            className="mt-6 rounded-lg bg-[#967052] px-6 py-3 text-white transition hover:bg-[#79563D]"
          >
            Start Shopping
          </Link>

        </div>

      ) : (

        /* Orders List */
        <div className="mt-8 space-y-5">

          {orders.map((order) => (

            <div
              key={order.orderID}
              className="rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] p-5 shadow-sm"
            >

              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D9CD] pb-4">

                <div>
                  <p className="text-sm text-[#82776D]">
                    Order ID
                  </p>

                  <h3 className="font-semibold text-[#191817]">
                    #{order._id}
                  </h3>
                </div>

                <div>
                  <p className="text-sm text-[#82776D]">
                    Order Date
                  </p>

                  <p className="font-medium text-[#191817]">
                    {formatDate(order.createdAt)}
                  </p>
                </div>

                <span className={`rounded-full px-4 py-2 text-sm font-medium ${getStatusStyle(order.status)}`}>
                  {order.status || 'Processing'}
                </span>

              </div>

              {/* Products */}
              <div className="space-y-4 py-5">

                {(order.products || []).map((item, index) => (

                  <div
                    key={item.id || index}
                    className="flex items-center gap-4"
                  >

                    <img
                      src={
                        Array.isArray(item.image)
                          ? item.image[0]
                          : item.image
                      }
                      alt={item.name}
                      className="h-20 w-20 rounded-xl bg-[#F0E7DC] object-contain"
                    />

                    <div className="min-w-0 flex-1">

                      <h3 className="font-semibold text-[#191817]">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-[#82776D]">
                        Size: {item.size || 'N/A'} · Qty: {item.quantity || 1}
                      </p>

                    </div>

                    <p className="font-semibold text-[#191817]">
                      ₹{(
                        Number(item.price || 0) *
                        Number(item.quantity || 1)
                      ).toLocaleString('en-IN')}
                    </p>

                  </div>

                ))}

              </div>

              {/* Order Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5D9CD] pt-4">

                <div>
                  <p className="text-sm text-[#82776D]">
                    Total Amount
                  </p>

                  <h3 className="text-xl font-bold text-[#191817]">
                    ₹{Number(order.totalPrice || 0).toLocaleString('en-IN')}
                  </h3>
                </div>

                <Link
                  to={`/account/myorder/${order._id}`}
                  className="flex items-center gap-2 rounded-lg bg-[#967052] px-5 py-3 font-medium text-white transition hover:bg-[#79563D]"
                >
                  View Details
                  <FiArrowRight />
                </Link>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  )
}

export default MyOrders
