import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getOrder } from "@/lib/cms-client";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import { imageUrl } from "@/lib/imageUrl";

interface OrderPageProps {
  params: Promise<{
    orderNumber: string;
  }>;
}

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PROCESSING: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  REFUNDED: "bg-stone-100 text-stone-800",
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Payment pending",
  PROCESSING: "Processing",
  COMPLETED: "Paid",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

export default async function OrderPage({ params }: OrderPageProps) {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  const { orderNumber } = await params;
  const order = await getOrder(orderNumber, userId);

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-stone-50 p-4">
        <h1 className="text-2xl font-bold text-stone-900">Order not found</h1>
        <p className="text-stone-600 mt-2">
          The order you are looking for does not exist or you do not have
          permission to view it.
        </p>
      </div>
    );
  }

  const orderItems = order.items || [];
  const discountAmount = order.discountAmount || 0; // currency amount, not a percentage
  const currency = order.currency || "ZAR";
  const address = order.shippingAddress || {};

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-stone-50 p-4">
      <div className="bg-white p-4 sm:p-8 rounded-xl shadow-lg w-full max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
            Order Details
          </h1>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              STATUS_STYLES[order.status] ?? "bg-stone-100 text-stone-800"
            }`}
          >
            {STATUS_LABELS[order.status] ?? order.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-lg font-semibold text-stone-900 mb-2">
              Order Information
            </h2>
            <p className="text-sm text-stone-600">
              <span className="font-medium">Order Number:</span>{" "}
              {order.orderNumber}
            </p>
            <p className="text-sm text-stone-600">
              <span className="font-medium">Date:</span>{" "}
              {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : "N/A"}
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-stone-900 mb-2">
              Customer Information
            </h2>
            <p className="text-sm text-stone-600">
              <span className="font-medium">Name:</span> {order.customerName}
            </p>
            <p className="text-sm text-stone-600">
              <span className="font-medium">Email:</span> {order.customerEmail}
            </p>
             {order.customerPhone && (
                <p className="text-sm text-stone-600">
                  <span className="font-medium">Phone:</span> {order.customerPhone}
                </p>
             )}
            <div className="text-sm text-stone-600 mt-2">
              <span className="font-medium">Address:</span>
              <p>{address.streetAddress}</p>
              <p>
                {[address.city, address.province].filter(Boolean).join(", ")}
                {address.postalCode ? ` ${address.postalCode}` : ""}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-8">
          <h2 className="text-lg font-semibold text-stone-900 mb-4">
            Order Items
          </h2>
          <div className="space-y-4">
            {orderItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b border-stone-100 pb-4 last:border-0 last:pb-0"
              >
                <div className="flex items-center space-x-4">
                  {item.image && (
                    <div className="relative w-16 h-16 rounded-md overflow-hidden border border-stone-200">
                      <Image
                        src={imageUrl(item.image).url()}
                        alt={item.name || "Product Image"}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-stone-900">
                      {item.name || "Unknown Product"}
                    </p>
                    <p className="text-sm text-stone-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <p className="font-medium text-stone-900">
                    {formatCurrency(item.price * item.quantity, currency)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-stone-200 pt-8 mt-8 flex justify-end">
          <div className="w-full md:w-1/3">
            <div className="flex justify-between items-center py-2">
              <span className="text-stone-600">Subtotal</span>
              <span className="font-medium text-stone-900">
                {formatCurrency(order.subtotal, currency)}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between items-center py-2">
                <span className="text-stone-600">
                  Discount {order.couponCode ? `(${order.couponCode})` : ""}
                </span>
                <span className="font-medium text-red-600">
                  -{formatCurrency(discountAmount, currency)}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center py-2 border-t border-stone-200 mt-2">
              <span className="text-lg font-bold text-stone-900">Total</span>
              <span className="text-lg font-bold text-stone-900">
                {formatCurrency(order.total, currency)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
