"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import { InquiryForm } from "./inquiry-form";
import { buttonClass } from "./ui";

/** The two buttons on a product page, and the dialog that holds their forms. */
export function ProductInquiry({ name }: { name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [callBack, setCallBack] = useState(true);
  const open = (asCallBack: boolean) => {
    setCallBack(asCallBack);
    dialog.current?.showModal();
  };
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => open(true)} className={buttonClass()}>
        Request a Call Back
      </button>
      <button type="button" aria-haspopup="dialog" onClick={() => open(false)} className={buttonClass("outline")}>
        Send Enquiry
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="product-inquiry-title"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="panel panel-rise m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-ctl border-t-4 border-brand bg-white text-body"
      >
        <div className="p-6 sm:p-9">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <h2 id="product-inquiry-title" className="t-h3 !text-2xl">
                {callBack ? "Request a call back" : "Send an enquiry"}
              </h2>
              <p className="mt-1">{name}</p>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-mt-2 -me-2 grid size-11 shrink-0 place-items-center text-ink hover:text-brand">
              <X aria-hidden className="size-6" />
            </button>
          </div>
          <InquiryForm key={String(callBack)} product={name} callBack={callBack} />
        </div>
      </dialog>
    </>
  );
}
