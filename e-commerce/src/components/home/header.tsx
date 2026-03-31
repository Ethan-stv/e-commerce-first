"use client";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Header() {
  const t = useTranslations("header");
  const [isVisible, setIsVisible] = useState(false);
  const [typedDescription, setTypedDescription] = useState("");
  const [typedBrands, setTypedBrands] = useState("");
  const [typedProducts, setTypedProducts] = useState("");
  const [typedCustomers, setTypedCustomers] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [animationCompleted, setAnimationCompleted] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    if (!animationCompleted) {
      const timer1 = setTimeout(() => {
        typeText(t("description"), setTypedDescription, () => {
          setCurrentStep(1);
        });
      }, 800);

      return () => {
        clearTimeout(timer1);
      };
    }
  }, [t, animationCompleted]);

  useEffect(() => {
    if (currentStep >= 1 && !animationCompleted) {
      const timer2 = setTimeout(() => {
        typeText(t("stats.brands_number"), setTypedBrands, () => {
          setCurrentStep(2);
        });
      }, 300);
      return () => clearTimeout(timer2);
    }
  }, [currentStep, t, animationCompleted]);

  useEffect(() => {
    if (currentStep >= 2 && !animationCompleted) {
      const timer3 = setTimeout(() => {
        typeText(t("stats.products_number"), setTypedProducts, () => {
          setCurrentStep(3);
        });
      }, 300);
      return () => clearTimeout(timer3);
    }
  }, [currentStep, t, animationCompleted]);

  useEffect(() => {
    if (currentStep >= 3 && !animationCompleted) {
      const timer4 = setTimeout(() => {
        typeText(t("stats.customers_number"), setTypedCustomers, () => {
          setCurrentStep(4);
          setAnimationCompleted(true);
        });
      }, 300);
      return () => clearTimeout(timer4);
    }
  }, [currentStep, t, animationCompleted]);

  const typeText = (
    text: string,
    setter: (value: string) => void,
    onComplete?: () => void
  ) => {
    if (setter === setTypedDescription && typedDescription === text) return;
    if (setter === setTypedBrands && typedBrands === text) return;
    if (setter === setTypedProducts && typedProducts === text) return;
    if (setter === setTypedCustomers && typedCustomers === text) return;

    let index = 0;
    setter("");

    const typingInterval = setInterval(() => {
      if (index < text.length) {
        setter(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
        if (onComplete) onComplete();
      }
    }, 5);
  };

  const scrollToArrivals = () => {
    const arrivalsSection = document.getElementById("arrivals");
    if (arrivalsSection) {
      arrivalsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans text-black leading-tight text-center lg:text-left">
                <div
                  className={`transform transition-all duration-800 ease-out ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                >
                  {t("title_line1")}
                </div>
                {t("title_line2") && (
                  <div
                    className={`mt-4 transform transition-all duration-800 ease-out delay-200 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }`}
                  >
                    {t("title_line2")}
                  </div>
                )}
                {t("title_line3") && (
                  <div
                    className={`mt-3 transform transition-all duration-800 ease-out delay-400 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }`}
                  >
                    {t("title_line3")}
                  </div>
                )}
              </h1>

              <div
                className={`text-gray-600 font-satoshi font-regular text-center lg:text-left transform transition-all duration-800 ease-out delay-600 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <span>
                  {animationCompleted ? t("description") : typedDescription}
                </span>
                {!animationCompleted &&
                  typedDescription.length < t("description").length && (
                    <span className="animate-pulse">|</span>
                  )}
              </div>

              <div
                className={`flex justify-center lg:justify-start transform transition-all duration-800 ease-out delay-800 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <button
                  onClick={scrollToArrivals}
                  className="bg-black text-white font-satoshi font-regular px-12 py-3 rounded-full text-lg font-medium hover:bg-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  {t("shop_now")}
                </button>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 transform transition-all duration-800 ease-out delay-1000 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <div className="text-center md:text-left">
                <div className="text-3xl md:text-3xl font-satoshi font-bold text-black min-h-[2.5rem] flex items-center justify-center md:justify-start">
                  <span>
                    {animationCompleted
                      ? t("stats.brands_number")
                      : typedBrands}
                  </span>
                  {!animationCompleted &&
                    typedBrands.length < t("stats.brands_number").length && (
                      <span className="animate-pulse">|</span>
                    )}
                </div>
                <div className="text-gray-600 font-satoshi font-regular">
                  {t("stats.brands_label")}
                </div>
              </div>

              <div className="text-center md:text-left">
                <div className="text-3xl md:text-3xl font-satoshi font-bold text-black min-h-[2.5rem] flex items-center justify-center md:justify-start">
                  <span>
                    {animationCompleted
                      ? t("stats.products_number")
                      : typedProducts}
                  </span>
                  {!animationCompleted &&
                    typedProducts.length <
                      t("stats.products_number").length && (
                      <span className="animate-pulse">|</span>
                    )}
                </div>
                <div className="text-gray-600 font-satoshi font-regular">
                  {t("stats.products_label")}
                </div>
              </div>

              <div className="text-center md:text-left">
                <div className="text-3xl md:text-3xl font-satoshi font-bold text-black min-h-[2.5rem] flex items-center justify-center md:justify-start">
                  <span>
                    {animationCompleted
                      ? t("stats.customers_number")
                      : typedCustomers}
                  </span>
                  {!animationCompleted &&
                    typedCustomers.length <
                      t("stats.customers_number").length && (
                      <span className="animate-pulse">|</span>
                    )}
                </div>
                <div className="text-gray-600 font-satoshi font-regular">
                  {t("stats.customers_label")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`lg:hidden w-full flex justify-center mt-8 transform transition-all duration-1000 ease-out delay-1200 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <Image
          src="/man.png"
          alt={t("image_alt")}
          width={300}
          height={400}
          className="object-contain"
          priority
        />
      </div>

      <div
        className={`hidden lg:block absolute right-0 bottom-0 z-0 transform transition-all duration-1000 ease-out delay-1200 ${
          isVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
        }`}
      >
        <Image
          src="/man.png"
          alt={t("image_alt")}
          width={500}
          height={600}
          className="object-contain"
          priority
        />
      </div>
    </section>
  );
}
