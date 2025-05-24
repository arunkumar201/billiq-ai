"use client";

import {
  DEFAULT_ONLOAD_NAME,
  DEFAULT_SCRIPT_ID,
  SCRIPT_URL,
  Turnstile,
  type TurnstileInstance,
  type TurnstileProps,
} from "@marsidev/react-turnstile";
import Script from "next/script";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export interface TurnstileCaptchaProps
  extends Omit<TurnstileProps, "siteKey" | "injectScript" | "scriptOptions"> {
  onSuccess?: (token: string) => void;
  onError?: () => void;
  onExpire?: () => void;
  theme?: "light" | "dark" | "auto";
  responseField?: boolean;
  responseFieldName?: string;
}

export interface TurnstileCaptchaRef {
  reset: () => void;
  getToken: () => string | null;
}

const TurnstileCaptcha = forwardRef<TurnstileCaptchaRef, TurnstileCaptchaProps>(
  (
    { onSuccess, onError, onExpire, theme = "auto", responseField, responseFieldName, ...props },
    ref,
  ) => {
    const [_isDarkTheme, setIsDarkTheme] = useState(false);
    const turnstileRef = useRef<TurnstileInstance>(null);
    const [token, setToken] = useState<string | null>(null);

    // Expose methods to parent component
    useImperativeHandle(ref, () => ({
      reset: () => {
        if (turnstileRef.current) {
          turnstileRef.current.reset();
          setToken(null);
        }
      },
      getToken: () => token,
    }));

    useEffect(() => {
      if (theme === "auto") {
        const darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");
        setIsDarkTheme(darkModeQuery.matches);

        const handleThemeChange = (e: MediaQueryListEvent) => {
          setIsDarkTheme(e.matches);
        };

        darkModeQuery.addEventListener("change", handleThemeChange);
        return () => darkModeQuery.removeEventListener("change", handleThemeChange);
        // biome-ignore lint/style/noUselessElse: <explanation>
      } else {
        setIsDarkTheme(theme === "dark");
      }
    }, [theme]);

    const handleSuccess = (token: string) => {
      setToken(token);
      onSuccess?.(token);
    };

    const handleError = () => {
      setToken(null);
      onError?.();
    };

    const handleExpire = () => {
      setToken(null);
      onExpire?.();
    };

    return (
      <div>
        <Script
          id={DEFAULT_SCRIPT_ID}
          src={SCRIPT_URL}
          strategy="afterInteractive"
          onLoad={() => {
            window[DEFAULT_ONLOAD_NAME as keyof Window]?.();
          }}
        />

        <div className="flex justify-center mt-4 -mb-4">
          <Turnstile
            ref={turnstileRef}
            siteKey={
              process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY ?? "0x4AAAAAABbmrfEDH-ne6LaL"
            }
            injectScript={false}
            scriptOptions={{ id: DEFAULT_SCRIPT_ID }}
            onSuccess={handleSuccess}
            onError={handleError}
            onExpire={handleExpire}
            // theme={isDarkTheme ? 'dark' : 'light'}
            // appearance="interaction-only"
            // responseField={responseField}
            // responseFieldName={responseFieldName}
            {...props}
          />
        </div>
      </div>
    );
  },
);

TurnstileCaptcha.displayName = "TurnstileCaptcha";

export { TurnstileCaptcha };
