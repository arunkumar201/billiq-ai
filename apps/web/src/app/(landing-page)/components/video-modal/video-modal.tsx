"use client";

import { Button } from "@billiq/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@billiq/ui/dialog";
import { oembed } from "@loomhq/loom-embed";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import type React from "react";
import { useState } from "react";

interface VideoModalProps {
  loomUrl: string;
  trigger?: React.ReactNode;
}

export function VideoModal({ loomUrl, trigger }: VideoModalProps) {
  const [embedHtml, setEmbedHtml] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (open && !embedHtml) {
      setIsLoading(true);
      oembed(loomUrl, { width: 1000, height: 1000 })
        .then((data) => {
          setEmbedHtml(data.html);
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
        });
    }
  };

  const defaultTrigger = (
    <Button size="lg" className="flex items-center gap-2">
      <Play className="h-5 w-5" fill="currentColor" />
      Watch Demo
    </Button>
  );

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger || defaultTrigger}</DialogTrigger>
      <DialogContent className="w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] p-0 border-0 bg-black">
        <div className="relative w-full h-full">
          <DialogClose asChild>
            <button
              type="button"
              className="absolute -top-12 right-0 z-50 w-10 h-10 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>
          </DialogClose>

          {isLoading ? (
            <div className="w-full h-full flex items-center justify-center bg-gray-900">
              <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            embedHtml && (
              <div
                className="w-full h-full [&_iframe]:w-full [&_iframe]:h-full"
                dangerouslySetInnerHTML={{ __html: embedHtml }}
              />
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
