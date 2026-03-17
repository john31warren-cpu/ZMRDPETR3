"use client";

import clsx from "clsx";
import { Dialog, Transition } from "@headlessui/react";
import { ShoppingCartIcon, XMarkIcon } from "@heroicons/react/24/outline";
import LoadingDots from "components/loading-dots";
import Price from "components/price";
import { DEFAULT_OPTION } from "lib/constants";
import { toColorSlug } from "lib/editor/mockups";
import { createUrl } from "lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { createCartAndSetCookie, redirectToCheckout } from "./actions";
import { useCart } from "./cart-context";
import { useCartOpen } from "./cart-open-context";
import { DeleteItemButton } from "./delete-item-button";
import { EditItemQuantityButton } from "./edit-item-quantity-button";
import OpenCart from "./open-cart";
import {
  useWorkwearCart,
  type WorkwearCartLine,
} from "./workwear-cart-context";

function formatSizeBreakdown(sizeBreakdown: Record<string, number>): string {
  return Object.entries(sizeBreakdown)
    .filter(([, q]) => q > 0)
    .map(([s, q]) => `${s}×${q}`)
    .join(", ");
}

function workwearLineSubtotal(line: WorkwearCartLine): number {
  const qty = Object.values(line.sizeBreakdown).reduce((a, b) => a + b, 0);
  return line.unitPrice * qty;
}

type MerchandiseSearchParams = {
  [key: string]: string;
};

export default function CartModal({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const { cart, updateCartItem } = useCart();
  const { lines: workwearLines, removeLine } = useWorkwearCart();
  const { registerOpenCart } = useCartOpen();
  const [isOpen, setIsOpen] = useState(false);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = () => setIsOpen(false);

  useEffect(() => {
    return registerOpenCart(openCart);
  }, [registerOpenCart, openCart]);

  const combinedItemCount = (cart?.lines?.length ?? 0) + workwearLines.length;
  const hasAnyItems =
    (cart?.lines?.length ?? 0) > 0 || workwearLines.length > 0;

  useEffect(() => {
    if (!cart) {
      createCartAndSetCookie();
    }
  }, [cart]);

  return (
    <>
      <button aria-label="Open cart" onClick={openCart}>
        <OpenCart quantity={combinedItemCount} variant={variant} />
      </button>
      <Transition show={isOpen}>
        <Dialog onClose={closeCart} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="fixed bottom-0 right-0 top-0 flex h-full w-full flex-col border-l border-neutral-200 bg-white/80 p-6 text-black backdrop-blur-xl md:w-[390px]">
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">My Cart</p>
                <button aria-label="Close cart" onClick={closeCart}>
                  <CloseCart />
                </button>
              </div>

              {!hasAnyItems ? (
                <div className="mt-20 flex w-full flex-col items-center justify-center overflow-hidden">
                  <ShoppingCartIcon className="h-16" />
                  <p className="mt-6 text-center text-2xl font-bold">
                    Your cart is empty.
                  </p>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between overflow-hidden p-1">
                  <ul className="grow overflow-auto py-4">
                    {workwearLines.map((line) => {
                      const qty = Object.values(line.sizeBreakdown).reduce(
                        (a, b) => a + b,
                        0
                      );
                      const subtotal = workwearLineSubtotal(line);
                      const colorSlug = toColorSlug(line.colorName);
                      const editorHref = `/editor/start?lineId=${encodeURIComponent(line.id)}&sku=${encodeURIComponent(line.representativeSku)}&productSlug=${encodeURIComponent(line.productSlug)}&color=${encodeURIComponent(colorSlug)}`;
                      return (
                        <li
                          key={line.id}
                          className="flex w-full flex-col border-b border-neutral-300"
                        >
                          <div className="relative flex w-full flex-row justify-between px-1 py-4">
                            <button
                              type="button"
                              aria-label="Remove item"
                              onClick={() => removeLine(line.id)}
                              className="absolute -ml-1 -mt-2 z-40 flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100"
                            >
                              <XMarkIcon className="h-3 w-3" />
                            </button>
                            <div className="flex flex-row flex-1 min-w-0">
                              {line.image ? (
                                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-neutral-300 bg-neutral-100">
                                  <img
                                    src={line.image}
                                    alt=""
                                    className="h-full w-full object-contain"
                                  />
                                </div>
                              ) : null}
                              <div className="ml-2 flex flex-1 flex-col min-w-0">
                                <span className="text-base font-medium leading-tight">
                                  {line.productName}
                                </span>
                                <p className="text-sm text-neutral-500">
                                  {line.colorName} · {formatSizeBreakdown(line.sizeBreakdown)}
                                </p>
                                <p className="mt-1 text-sm text-neutral-700">
                                  {qty}× {line.unitPrice.toFixed(2)} {line.currency} = {subtotal.toFixed(2)} {line.currency}
                                </p>
                                <Link
                                  href={editorHref}
                                  onClick={closeCart}
                                  className="mt-2 inline-block w-fit rounded bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-neutral-800"
                                >
                                  Edit design
                                </Link>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                    {(cart?.lines?.length ?? 0) > 0
                      ? cart!.lines
                      .sort((a, b) =>
                        a.merchandise.product.title.localeCompare(
                          b.merchandise.product.title,
                        ),
                      )
                      .map((item, i) => {
                        const merchandiseSearchParams =
                          {} as MerchandiseSearchParams;

                        item.merchandise.selectedOptions.forEach(
                          ({ name, value }) => {
                            if (value !== DEFAULT_OPTION) {
                              merchandiseSearchParams[name.toLowerCase()] =
                                value;
                            }
                          },
                        );

                        const merchandiseUrl = createUrl(
                          `/product/${item.merchandise.product.handle}`,
                          new URLSearchParams(merchandiseSearchParams),
                        );

                        return (
                          <li
                            key={i}
                            className="flex w-full flex-col border-b border-neutral-300"
                          >
                            <div className="relative flex w-full flex-row justify-between px-1 py-4">
                              <div className="absolute z-40 -ml-1 -mt-2">
                                <DeleteItemButton
                                  item={item}
                                  optimisticUpdate={updateCartItem}
                                />
                              </div>
                              <div className="flex flex-row">
                                <div className="relative h-16 w-16 overflow-hidden rounded-md border border-neutral-300 bg-neutral-300">
                                  <Image
                                    className="h-full w-full object-cover"
                                    width={64}
                                    height={64}
                                    alt={
                                      item.merchandise.product.featuredImage
                                        .altText ||
                                      item.merchandise.product.title
                                    }
                                    src={
                                      item.merchandise.product.featuredImage.url
                                    }
                                  />
                                </div>
                                <Link
                                  href={merchandiseUrl}
                                  onClick={closeCart}
                                  className="z-30 ml-2 flex flex-row space-x-4"
                                >
                                  <div className="flex flex-1 flex-col text-base">
                                    <span className="leading-tight">
                                      {item.merchandise.product.title}
                                    </span>
                                    {item.merchandise.title !==
                                    DEFAULT_OPTION ? (
                                      <p className="text-sm text-neutral-500">
                                        {item.merchandise.title}
                                      </p>
                                    ) : null}
                                  </div>
                                </Link>
                              </div>
                              <div className="flex h-16 flex-col justify-between">
                                <Price
                                  className="flex justify-end space-y-2 text-right text-sm"
                                  amount={item.cost.totalAmount.amount}
                                  currencyCode={
                                    item.cost.totalAmount.currencyCode
                                  }
                                />
                                <div className="ml-auto flex h-9 flex-row items-center rounded-full border border-neutral-200">
                                  <EditItemQuantityButton
                                    item={item}
                                    type="minus"
                                    optimisticUpdate={updateCartItem}
                                  />
                                  <p className="w-6 text-center">
                                    <span className="w-full text-sm">
                                      {item.quantity}
                                    </span>
                                  </p>
                                  <EditItemQuantityButton
                                    item={item}
                                    type="plus"
                                    optimisticUpdate={updateCartItem}
                                  />
                                </div>
                              </div>
                            </div>
                          </li>
                        );
                      })
                      : null}
                  </ul>
                  {workwearLines.length > 0 ? (
                    <div className="flex flex-col gap-3 border-t border-neutral-200 py-4">
                      <button
                        type="button"
                        onClick={closeCart}
                        className="block w-full rounded-full border border-neutral-300 bg-white p-3 text-center text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
                      >
                        Continue shopping
                      </button>
                      <Link
                        href="/checkout/start"
                        onClick={closeCart}
                        className="block w-full rounded-full bg-amber-500 p-3 text-center text-sm font-semibold text-neutral-900 hover:bg-amber-400"
                      >
                        Proceed to checkout
                      </Link>
                    </div>
                  ) : null}
                  {(cart?.lines?.length ?? 0) > 0 ? (
                    <>
                      <div className="py-4 text-sm text-neutral-500">
                        <div className="mb-3 flex items-center justify-between border-b border-neutral-200 pb-1">
                          <p>Taxes</p>
                          <Price
                            className="text-right text-base text-black"
                            amount={cart!.cost.totalTaxAmount.amount}
                            currencyCode={cart!.cost.totalTaxAmount.currencyCode}
                          />
                        </div>
                        <div className="mb-3 flex items-center justify-between border-b border-neutral-200 pb-1 pt-1">
                          <p>Shipping</p>
                          <p className="text-right">Calculated at checkout</p>
                        </div>
                        <div className="mb-3 flex items-center justify-between border-b border-neutral-200 pb-1 pt-1">
                          <p>Total</p>
                          <Price
                            className="text-right text-base text-black"
                            amount={cart!.cost.totalAmount.amount}
                            currencyCode={cart!.cost.totalAmount.currencyCode}
                          />
                        </div>
                      </div>
                      <form action={redirectToCheckout}>
                        <CheckoutButton />
                      </form>
                    </>
                  ) : null}
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}

function CloseCart({ className }: { className?: string }) {
  return (
    <div className="relative flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-black transition-colors">
      <XMarkIcon
        className={clsx(
          "h-6 transition-all ease-in-out hover:scale-110",
          className,
        )}
      />
    </div>
  );
}

function CheckoutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="block w-full rounded-full bg-blue-600 p-3 text-center text-sm font-medium text-white opacity-90 hover:opacity-100"
      type="submit"
      disabled={pending}
    >
      {pending ? <LoadingDots className="bg-white" /> : "Proceed to Checkout"}
    </button>
  );
}
