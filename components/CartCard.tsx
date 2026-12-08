import { useCart } from "@/context/cart-context";
import { ICartCardProps } from "@/utils/models";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartCard({ id, title, price, images, gender, slug, type, quantity }: ICartCardProps) {
    const { remove, increase, decrease } = useCart()
    return (
        <div className="flex justify-between gap-3 bg-zinc-900 border border-zinc-800 rounded-sm p-3">
            <div className="flex gap-3 min-w-0">
                <Link className="shrink-0" href={`/categories/${type.toLowerCase()}/${gender ? `${gender.toLowerCase()}/` : ""}${slug}`}>
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-sm overflow-hidden bg-zinc-800">
                        <Image
                            src={images[0]}
                            alt={title}
                            fill
                            className="object-cover"
                        />
                    </div>
                </Link>
                <div className="flex flex-col gap-3 min-w-0">
                    <h6 className="line-clamp-2">{title}</h6>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => decrease(id)}
                            className="p-1 bg-zinc-800 cursor-pointer text-zinc-500 rounded-sm hover:bg-zinc-700 hover:text-zinc-400 transition-colors"
                        >
                            <Minus className="w-5 h-5" />
                        </button>
                        <h6 className="font-normal">{quantity}</h6>
                        <button
                            onClick={() => increase(id)}
                            className="p-1 bg-zinc-800 cursor-pointer text-zinc-500 rounded-sm hover:bg-zinc-700 hover:text-zinc-400 transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="shrink-0 grid h-full grid-rows-[1fr_auto_1fr] place-items-end">
                <h6 className="self-start">${price}</h6>
                <button
                    onClick={() => remove(id)}
                    className="cursor-pointer"
                >
                    <Trash2 className="text-zinc-300 w-5 h-5 hover:text-red-600 transition-colors" />
                </button>
            </div>
        </div >
    )
}
