'use client';

import React, { useState, useCallback, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { createPortal } from 'react-dom';

const API_BASE_URL = 'https://api-internal-2.sellauth.com/v1';

export interface CartItem {
  productId: number;
  variantId: number;
  quantity: number;
}

export interface CheckoutOptions {
  cart: CartItem[];
  shopId: number;
  modal?: boolean;
  scrollTop?: boolean;
}

export interface SellAuthEmbedHook {
  checkout: (options: CheckoutOptions) => Promise<void>;
  isLoading: boolean;
  closeModal: () => void;
  captcha: React.ReactElement;
  modal: React.ReactElement | null;
}

const HiddenAltcha = forwardRef<{ value: string | null }, { onStateChange?: (ev: any) => void }>(
  ({ onStateChange }, ref) => {
    const widgetRef = useRef<HTMLElement>(null);
    const [value, setValue] = useState<string | null>(null);
    const [isReady, setIsReady] = useState(false);

    useImperativeHandle(ref, () => {
      return {
        get value() {
          return value;
        }
      };
    }, [value]);

    useEffect(() => {
      const load = async () => {
        try {
          await import('altcha');
          await customElements.whenDefined('altcha-widget');
          setIsReady(true);
        } catch (error) {
          console.error('Failed to load altcha:', error);
        }
      };
      load();
    }, []);

    useEffect(() => {
      if (!isReady || !widgetRef.current) return;
      const widget = widgetRef.current;
      const handleStateChange = (ev: any) => {
        if ('detail' in ev) {
          const payload = ev.detail.payload || null;
          setValue(payload);
          onStateChange?.(ev);
        }
      };
      widget.addEventListener('statechange', handleStateChange);
      return () => {
        widget.removeEventListener('statechange', handleStateChange);
      };
    }, [isReady, onStateChange]);

    if (!isReady) return null;

    return createPortal(
      <altcha-widget
        ref={widgetRef}
        challengeurl={`${API_BASE_URL}/altcha`}
        auto="onload"
        hidefooter={true}
        hidelogo={true}
        style={{
          display: 'none',
          position: 'absolute',
          top: '-9999px',
          left: '-9999px',
          '--altcha-max-width': '100%',
        }}
      />,
      document.body
    );
  }
);

HiddenAltcha.displayName = 'HiddenAltcha';

function CheckoutModal({ url, onClose }: { url: string; onClose: () => void }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-[#141414] text-white rounded-xl max-w-[98vw] md:max-w-[32rem] w-full max-h-[90vh] overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-6 right-[1.125rem] z-10 p-1 text-white hover:text-gray-300 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
            <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
          </svg>
        </button>
        <div className="w-full h-full">
          <iframe
            src={url}
            title="SellAuth Embed"
            referrerPolicy="no-referrer"
            allow="payment; clipboard-write"
            className="w-full h-[46rem] md:h-[52rem] border-0"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

export function useSellAuthEmbed(): SellAuthEmbedHook {
  const [isLoading, setIsLoading] = useState(false);
  const [modalUrl, setModalUrl] = useState<string | null>(null);
  const [altchaToken, setAltchaToken] = useState<string | null>(null);
  const [altchaKey, setAltchaKey] = useState(0);
  const altchaRef = useRef<{ value: string | null; reset: () => void }>(null);

  const handleCaptchaStateChange = useCallback((ev: any) => {
    if (ev.detail?.state === 'verified') {
      setAltchaToken(ev.detail.payload);
    }
  }, []);

  const closeModal = useCallback(() => {
    setModalUrl(null);
  }, []);

  const checkout = useCallback(async ({ cart, shopId, modal = true, scrollTop = true }: CheckoutOptions) => {
    if (isLoading) return;

    if (!altchaToken) {
      alert('Captcha not ready. Please try again in a moment.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart, shopId, altcha: altchaToken }),
      });

      const responseData = await response.json();

      if (responseData.error) throw new Error(responseData.error);
      if (!responseData.url) throw new Error('No checkout URL returned. Please try again.');

      if (modal) {
        setModalUrl(responseData.url);
        if (scrollTop) window.scrollTo(0, 0);
      } else {
        window.open(responseData.url, '_blank');
      }
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'An error occurred during checkout');
    } finally {
      setIsLoading(false);
      setAltchaKey(prev => prev + 1);
      setAltchaToken(null);
    }
  }, [isLoading, altchaToken]);

  return {
    checkout,
    isLoading,
    closeModal,
    captcha: <HiddenAltcha key={altchaKey} ref={altchaRef} onStateChange={handleCaptchaStateChange} />,
    modal: modalUrl ? <CheckoutModal url={modalUrl} onClose={closeModal} /> : null,
  };
}
