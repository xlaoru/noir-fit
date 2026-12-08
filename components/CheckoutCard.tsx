import { ICheckoutCardProps } from "@/utils/models";
import Image from "next/image";
import React from "react";

export default function CheckoutCard({ image, title, price, quantity }: ICheckoutCardProps) {
    return (
        <div className="flex justify-between gap-3">
            <div className="flex gap-3 sm:gap-5 min-w-0">
                <div className="relative w-14 h-14 shrink-0">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover rounded"
                    />
                </div>
                <div className="min-w-0">
                    <h6 className="line-clamp-2">{title}</h6>
                    <p>Quantity: {quantity}</p>
                </div>
            </div>
            <div className="shrink-0">
                <h6>${price}</h6>
            </div>
        </div>
    )
}
